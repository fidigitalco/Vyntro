# Vyntro — iCloud / CloudKit Integration Audit

Status: architecture proposal only. No code, entitlements, or build settings have been changed.

## Summary

CloudKit sync is feasible with the current stack. It needs one custom Swift Expo module, one config plugin, and a sync-tracking migration in SQLite. Supabase Auth stays as it is. CloudKit uses the device's iCloud account, separate from the Vyntro account.

Three things need a decision:
- **Minimum iOS version.** It is 16.4 today. `CKSyncEngine` requires iOS 17. Recommendation: raise the minimum to iOS 17.
- **Android.** CloudKit is iOS-only, so Android users get no sync from this work.
- **Account deletion.** Vyntro can delete a user's CloudKit data only from an iPhone signed in to the same iCloud account.

---

## 1. Compatibility report

| # | Question | Answer |
|---|----------|--------|
| 1 | Does the Expo architecture support native CloudKit? | **Yes.** The project uses Continuous Native Generation (`ios/` is generated) with dev and production builds, not Expo Go. A local Expo module compiles into the app at prebuild. |
| 2 | Is a Swift native module needed? | **Yes.** No first-party Expo or maintained community module covers CloudKit and `CKSyncEngine`. Build a local Expo Module in Swift (`modules/vyntro-cloud`). |
| 3 | Does EAS Build support the iCloud entitlements? | **Yes.** Entitlements are declared in `app.json` (`ios.entitlements`) or a config plugin. EAS capability sync enables iCloud and Push on the bundle ID. The iCloud container (`iCloud.com.fidigital.vyntro`) must exist in the Apple Developer portal. Check this once in the portal on the first build. |
| 4 | Can the local database sync with CloudKit? | **Yes, with a migration.** All 17 tables use TEXT UUID primary keys, which map directly to CloudKit record names, so there are no duplicates by design. Missing today: per-row `updated_at` (only 3 tables have it), deletion tombstones, and a change queue. |
| 5 | Can Supabase Auth stay independent? | **Yes.** CloudKit authenticates with the device's iCloud account, not with Supabase. The Supabase user ID is written into a CloudKit zone record so the cloud data is bound to the Vyntro account (see §5). |
| 6 | Can account deletion remove CloudKit records? | **Partly.** Deleting the user's custom zone removes all its records in one call. This works only from a device signed in to the same iCloud account. From another platform or a signed-out device, it can't be done; the user removes it in Settings → [name] → iCloud → Manage Storage. Account deletion stays compliant because the CloudKit private database is the user's own storage. The privacy policy must say this. |

Other findings:
- **Android:** no CloudKit. Treat sync as an iOS feature. A cross-platform backup can come later (Supabase Storage or Google Drive app data), which is out of scope here.
- **Apple Health:** stays local and is never synced. This matches the brief and Apple's HealthKit rules.
- **Current privacy policy:** says data never leaves the device. It must be updated before sync ships: opt-in iCloud sync, private database only, and the deletion behavior from row 6.

## 2. Expo / React Native integration strategy

```
React Native (TS)
  └─ src/services/cloudSync.ts   ← JS facade: enable/disable, status, syncNow, deleteCloudData
        │ (Expo Modules API: async functions + events)
  modules/vyntro-cloud (Swift)
  └─ CKSyncEngine (iOS 17+) on CKContainer(identifier:).privateCloudDatabase
        │
  SQLite (expo-sqlite)  ← stays the only UI data source
```

- **Swift owns CloudKit. JS owns the data.** The module exposes `pendingChanges()` and `applyRemoteChanges(records)` bridges. JS reads the change queue from SQLite and writes server changes in transactions. The schema stays in one place, the existing TS repositories.
- **Events to JS:** `onStatus` (idle, syncing, error with code), `onAccountChange`, and `onRemoteChanges`.
- **Triggers:** app foreground, after each local write (debounced 5 s), silent push from CloudKit (`CKSyncEngine` handles subscriptions), and a manual "Sync now".
- **Settings UI:** Profile → Data → "iCloud sync" toggle (off by default), last sync time, status and errors, "Delete iCloud data".

## 3. Required native modules and entitlements

| Item | Value |
|------|-------|
| Local Expo module | `modules/vyntro-cloud` (Swift, Expo Modules API) |
| Minimum iOS | 17.0 via `expo-build-properties` (`ios.deploymentTarget`), needed for `CKSyncEngine` |
| `com.apple.developer.icloud-services` | `["CloudKit"]` |
| `com.apple.developer.icloud-container-identifiers` | `["iCloud.com.fidigital.vyntro"]` |
| `aps-environment` | `production` (silent pushes for remote changes) |
| `UIBackgroundModes` | `remote-notification` |
| CloudKit Dashboard | Create the record types (§4) in Development, then **deploy the schema to Production** before App Store release |

Credentials: none are stored in the app. CloudKit uses the user's iCloud session, so there are no API keys.

## 4. Database mapping

One custom zone per Vyntro account in the **private** database: `vyntro-<supabaseUserId>`. Record name = local row UUID. Every record also carries `modifiedAt` (ms) and `deviceId`.

| Local table | CloudKit record type | Notes |
|-------------|----------------------|-------|
| profile | `Profile` | Single record `profile`; field-level merge |
| settings | `Setting` | Record name = key. Only user preferences sync; device keys (`account_owner_id`, `intro_seen`, usage counters, dev flags) are excluded |
| plans, plan_days, plan_exercises | `Plan`, `PlanDay`, `PlanExercise` | Parent links stored as `CKRecord.Reference` (action `.deleteSelf`) |
| day_programs, day_program_exercises | `DayProgram`, `DayProgramExercise` | `day` is unique: the record name is derived from it (`dp-2026-12-02`) so two devices can't create duplicates |
| workouts, workout_exercises, workout_sets | `Workout`, `WorkoutExercise`, `WorkoutSet` | Only `completed` workouts sync; the single active workout stays local |
| exercises (custom only) | `Exercise` | The built-in library is not synced |
| foods (custom), food_entries | `Food`, `FoodEntry` | |
| water_entries | `WaterEntry` | |
| body_weight_entries | `WeightEntry` | One per day: record name derived from the day. Health-imported rows are excluded |
| body_measurements | `Measurement` | Unique (day, site): record name `m-<day>-<site>` |
| progress_photos | `ProgressPhoto` + `CKAsset` | **Separate opt-in toggle**, off by default |

SQLite migration v7:
- `updated_at` on every synced table, maintained by repository writes;
- `sync_tombstones(table, id, deleted_at)` for deletions;
- `sync_queue(table, id, op)` filled by triggers;
- `sync_state(zone, engine_state BLOB)` for the serialized `CKSyncEngine.State`.

## 5. Sync and conflict-resolution design

- **Offline first.** The UI reads and writes only SQLite. The sync engine retries automatically when connectivity returns, and `CKSyncEngine` schedules this itself.
- **Duplicates.** Deterministic record names (UUIDs, or natural keys for unique-per-day rows) make re-uploads idempotent.
- **Conflicts.** On `serverRecordChanged`, merge per field using last-writer-wins on `modifiedAt`. Exceptions:
  - Deletes win over edits older than the tombstone.
  - Workout sets in completed workouts are append-only, so they almost never conflict.
  - Profile targets use field-level last-writer-wins.
- **New device restore.** Sign in to Vyntro → device-owner check (existing) → enable iCloud sync → fetch the full zone → apply in one transaction per batch → show progress.
- **Account binding.** The zone holds a `Owner` record with the Supabase user ID. If it differs from the signed-in Vyntro user, sync stops and asks the user. This matches the existing one-account-per-device rule.
- **No iCloud account or restricted account:** the toggle is disabled and shows "Sign in to iCloud in Settings". Local use continues unchanged.
- **iCloud account changed** (`CKAccountChanged`): pause sync, keep local data, and ask the user. Never merge two iCloud accounts' data silently.
- **Errors shown to the user:**
  - `quotaExceeded` → "iCloud storage is full"
  - `networkUnavailable` → queued silently
  - `notAuthenticated`
  - `zoneNotFound` → recreate after confirmation

## 6. Storage limitations

- The private database counts against the **user's** iCloud storage (5 GB free tier). Vyntro must never promise unlimited storage.
- Text data is tiny: years of workouts and food logs take well under 50 MB. Progress photos dominate (about 0.3–1 MB each after compression). Pro's 200-photo limit means about 200 MB worst case.
- CloudKit limits:
  - about 1 MB per record, not counting assets;
  - 400 records per modify operation (batched by `CKSyncEngine`);
  - assets go as `CKAsset`;
  - request-rate throttling (`requestRateLimited`) means backing off with `retryAfterSeconds`.
- On a full quota, stop uploading photos first and keep syncing text records.

## 7. Implementation roadmap

| Phase | Scope | Estimate |
|-------|-------|----------|
| 0 | Decisions: iOS 17 minimum, iOS-only sync, privacy text | — |
| 1 | Migration v7 (updated_at, tombstones, queue, triggers) + repository updates + tests (node:sqlite) | 3–4 days |
| 2 | Local Expo module + config plugin (entitlements, iOS 17), CloudKit Dashboard schema | 3–4 days |
| 3 | CKSyncEngine delegate: send/fetch, deterministic record names, merge rules | 5–7 days |
| 4 | Settings UI: toggle, status, sync now, delete iCloud data, error messages (EN/RU/AZ/TR) | 2 days |
| 5 | Restore on new device, owner/zone binding, account-change handling | 2–3 days |
| 6 | Optional photo sync (CKAsset), quota handling | 2 days |
| 7 | QA on two devices + TestFlight, deploy CloudKit schema to Production, privacy policy update | 3 days |

Total: about **4–5 weeks** for one developer. Supabase stays untouched throughout.

## 8. Estimated ongoing costs

| Item | Cost |
|------|------|
| CloudKit private database (storage and transfer) | **$0 to the developer.** It uses each user's own iCloud quota. |
| CloudKit public database | Not used |
| Apple Developer Program | $99 / year (already required) |
| Supabase | Unchanged (Auth only; free tier is enough at launch) |
| Push notifications for sync | $0 (APNs) |

The main cost is the one-time development effort plus maintenance of the Swift module across Expo SDK upgrades: about 1–2 days per SDK release.
