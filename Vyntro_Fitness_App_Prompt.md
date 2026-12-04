# Fitness App --- Product & Development Prompt

> **Working product name:** RepForge\
> **Tagline:** Train with purpose. Track real progress.
>
> **Naming note:** RepForge is a working name, not a confirmed available
> trademark or App Store / Google Play title. Before publishing, check
> exact-name availability in both stores, domain availability, and
> relevant trademark databases.

------------------------------------------------------------------------

## 1. Role

Act as a senior product designer, fitness product strategist, UX
researcher, and experienced React Native engineer.

Build a polished, production-minded **offline-first fitness app** for
iOS and Android. The app should help regular gym users build muscle, get
stronger, and understand whether their training is progressing.

Do not build a generic workout logger or a copy of Hevy, Strong, Fitbod,
MyFitnessPal, or other existing products. The central product value is:

**Turn workout history into clear, cautious, useful next-step
guidance.**

The app must be useful without an account, without our own backend, and
without AI in the first release.

## 2. Product positioning

**Target users** - Beginner and intermediate gym-goers. - People focused
on muscle growth, strength, and body composition. - Men and women who
train consistently and want to track measurable progress.

**Core user problem** People forget previous weights and reps, train
without a clear progression plan, do not know whether each muscle group
is receiving enough work, and struggle to connect training consistency
with body measurements and nutrition habits.

**Product promise** Help users answer: 1. What should I train today? 2.
Am I getting stronger? 3. Which muscle groups am I training too little
or too often? 4. What is a sensible next target for my next session? 5.
Am I consistently reaching my protein and calorie goals? 6. Is my body
changing over time?

Never promise guaranteed muscle gain, fat loss, or medical outcomes.

## 3. Visual direction --- Matrix-inspired, but premium fitness

Use a sophisticated **black + deep green + neon green** visual identity
inspired by a subtle Matrix aesthetic. It must still look like a premium
fitness product, not a hacker terminal or gaming dashboard.

### Color palette

-   App background: `#070B08`
-   Primary surface: `#101812`
-   Elevated surface: `#16231A`
-   Primary green: `#39FF78`
-   Secondary green: `#18B85A`
-   Muted green: `#8BA995`
-   Main text: `#F2F7F3`
-   Secondary text: `#A0AEA4`
-   Dividers: `#24352A`
-   Warning: warm amber `#F2B84B`
-   Error: restrained red `#F06A6A`

Use neon green selectively for key actions, progress, active states, and
important metrics. Avoid flooding every screen with bright green.

### Design principles

-   Premium, athletic, clean, confident, modern.
-   Strong typography and clear hierarchy.
-   Dark mode as the default visual identity.
-   High contrast and accessible text sizes.
-   Rounded cards, restrained borders, subtle shadows/glows.
-   Simple charts with readable labels.
-   Use real exercise illustrations or licensed/available assets where
    appropriate; do not use random decorative imagery.
-   Avoid clutter, excessive gradients, excessive glassmorphism, and
    tiny text.
-   Add light haptic feedback for key workout interactions where
    supported.
-   Support safe areas, dynamic text where practical, and small phone
    screens.

## 4. App structure and navigation

Use a bottom tab bar with five sections:

1.  **Today** --- daily overview and next action.
2.  **Train** --- workout plans, exercise library, active workout.
3.  **Progress** --- strength, training volume, body measurements,
    trends.
4.  **Nutrition** --- calories, protein, carbs, fats, food diary.
5.  **Profile** --- goals, units, reminders, data export, settings.

The navigation must be intuitive and consistent. Avoid putting every
feature on the home screen.

## 5. First-launch onboarding

Create a short, friendly onboarding flow. Collect only information
needed to personalize targets:

-   Training goal: build muscle, get stronger, lose fat, maintain.
-   Experience: beginner, intermediate, advanced.
-   Training days per week.
-   Available equipment: full gym, dumbbells, bodyweight, mixed.
-   Preferred units: kg/cm or lb/in.
-   Age, height, current weight (optional where appropriate).
-   Sex may be requested only if required for the selected
    calorie-estimation formula; explain why and allow users to skip
    where possible.
-   Optional target weight.
-   Optional focus areas: chest, back, shoulders, arms, legs, glutes,
    core.

Explain that calorie and macro estimates are starting estimates, not
medical advice. Let users edit all profile values later.

Do not force account creation. The app should open into a usable local
profile.

## 6. Today dashboard

Design a dashboard that answers "What matters today?" at a glance.

Include: - Greeting and date. - Today's planned workout or rest day. -
Start workout primary action. - Weekly training consistency. - Protein
progress. - Calorie progress (optional goal). - Last workout summary. -
A small "Next progression target" card based on actual logged history. -
Quick actions: log body weight, add food, start workout.

Do not invent user stats. Show helpful empty states for new users.

## 7. Workout system --- core feature

### Workout plans

-   Include editable starter plans for 2, 3, 4, and 5 days per week.
-   Include full-body, upper/lower, push/pull/legs, and
    beginner-friendly templates.
-   Allow users to create, rename, duplicate, reorder, and delete their
    own plans.
-   Let users choose training days and move sessions.
-   Clearly mark rest days.
-   Do not prescribe extreme volume or train every muscle hard every
    day.

### Exercise library

Each exercise should include: - Name. - Primary muscle group. -
Secondary muscle groups. - Equipment. - Exercise type. - Instructions
and safety notes. - Optional image/illustration asset reference. -
Whether it is a compound or isolation movement.

Seed the first version with a useful, curated library of common gym
exercises. Organize by muscle group and equipment. Avoid making
unsupported claims about perfect technique.

### Active workout logging

For each exercise: - Set number. - Weight. - Reps. - Optional RPE or
difficulty rating. - Set completion state. - Rest timer. - Previous
session performance shown nearby. - Ability to add, edit, reorder, or
remove sets. - Support bodyweight exercises and assisted movements. -
Save workout locally as the user goes, so accidental app closure does
not lose the session.

At workout completion show: - Duration. - Exercises and completed
sets. - Total volume where meaningful. - Personal records, only when
actually achieved. - Comparison with the previous comparable session. -
A short, factual summary.

### Progressive overload guidance

This is the key differentiator.

Create a transparent, rule-based progression engine. It must: - Use the
user's previous logged performance for the same exercise. - Respect the
target rep range and equipment increments. - Suggest a small weight
increase only when the user has achieved the top of the rep range across
the required sets with good reported difficulty. - Otherwise suggest
repeating the weight and trying to add a rep. - If performance drops,
suggest maintaining or reducing load rather than pushing harder. - Never
increase load automatically; the user must accept the suggestion. -
Never claim to assess form, injury risk, or recovery from workout logs
alone. - Let users disable progression suggestions.

Example: If the target is 3 sets of 8--12 reps and the user logs 12, 12,
12 at a manageable difficulty, suggest a small increase next time. If
they log 10, 9, 8, recommend repeating the load and gradually improving
reps.

Show a short explanation for every suggestion: "You reached the top of
your target rep range in all sets last time."

## 8. Muscle volume and training balance

Track weekly hard sets by primary muscle group, with clear assumptions.

Include: - Weekly sets per muscle group. - Training frequency per muscle
group. - A weekly overview chart. - A simple indicator for low,
moderate, or high logged volume based on configurable guidance ranges.

Important: - Do not present one universal "optimal" set target as
scientifically certain. - Explain that effective volume varies by
person, exercise selection, effort, experience, and recovery. - Avoid
double-counting secondary muscles as full hard sets by default. - Let
users inspect which exercises contributed to each muscle group's
total. - Provide cautious suggestions such as "You logged fewer direct
sets for back this week," not medical or absolute judgments.

## 9. Progress section

Track progress using real user-entered data: - Exercise strength
history. - Estimated 1RM only if clearly labelled as an estimate. - Best
weight and rep performance. - Weekly training volume. - Workout
consistency. - Body weight trend. - Measurements: waist, chest,
hips/glutes, arms, thighs, calves. - Progress photos stored privately on
device. - Compare selected dates side by side.

Use trend lines and date ranges (7 days, 30 days, 90 days, all time).
Avoid misleading charts when data is sparse. Distinguish actual
measurements from estimates.

Privacy: - Progress photos must remain local in the first version. - Do
not upload photos or personal measurements. - Include delete and export
options.

## 10. Nutrition --- simple first release

Nutrition is supportive, not the main identity of the product.

Include: - Daily calorie target (optional). - Protein target. -
Carbohydrate and fat tracking. - Meal categories: breakfast, lunch,
dinner, snacks. - Manual food entry. - Custom foods with serving size
and nutrition values. - Recent and favorite foods. - Daily summary and
history.

Do not attempt AI food photo recognition in v1. Do not pretend food
values are exact. Allow users to edit entries and serving sizes.

Include a simple protein-first view so users can quickly see how much
protein remains to reach their daily target.

A large commercial food database, barcode scanning, AI meal recognition,
and cloud food sync are future features, not MVP requirements.

## 11. Reminders and habit support

Use local notifications only: - Planned workout reminder. - Optional
weigh-in reminder. - Optional nutrition logging reminder.

All reminders must be opt-in and easy to disable. Do not send
guilt-based or manipulative notifications.

## 12. Offline-first technical architecture

The first version must not require our own backend server.

Preferred stack: - React Native with Expo and TypeScript. - Expo Router
or a similarly maintainable navigation solution. - SQLite for structured
local data. - Secure local storage for sensitive settings where
appropriate. - Local file storage for progress photos. - Zustand or
another lightweight state solution if needed. - A clear
repository/service layer so cloud sync can be added later without
rewriting the app.

Requirements: - All core workout, progress, and nutrition features work
offline. - Persist data reliably. - Handle app restarts and interrupted
workouts. - Include database migrations. - Validate user input. -
Provide local backup/export and restore where feasible. - Do not add
Supabase, Firebase, custom Node.js backend, or mandatory account
registration in v1.

Potential external integrations such as RevenueCat, AdMob, Apple
HealthKit, and Android Health Connect may be added behind well-defined
interfaces. Do not make the core app dependent on them.

## 13. Monetization

Use a fair freemium model.

### Free

-   Workout logging.
-   A small number of starter plans.
-   Basic exercise history.
-   Basic body weight tracking.
-   Basic protein and calorie diary.

### Pro

-   Unlimited custom plans.
-   Advanced progression history.
-   Detailed muscle-volume analytics.
-   Full measurement history and comparison.
-   Advanced charts and reports.
-   More templates and customization.
-   Export and backup enhancements where appropriate.

Proposed prices to test, not guaranteed market prices: - Monthly: USD
4.99. - Yearly: USD 29.99. - Lifetime: USD 49.99.

Do not block users from accessing their own historical data if they
cancel Pro. Clearly disclose subscriptions and renewal terms. Use
RevenueCat only when implementing real purchases; never fake purchase
success.

Avoid intrusive ads during active workouts. If AdMob is added, keep ads
out of workout logging and other high-focus flows.

## 14. Accessibility, quality, and safety

-   Make all primary flows usable with one hand.
-   Buttons must have clear labels and comfortable touch targets.
-   Support screen readers and accessible contrast.
-   Handle empty, loading, error, and offline states.
-   Prevent accidental loss of workout data.
-   Use kg/cm and lb/in consistently.
-   Add unit tests for progression calculations, volume calculations,
    nutrition totals, and data persistence.
-   Add UI tests for onboarding, starting a workout, logging sets,
    finishing a workout, and adding food.
-   Do not ship placeholder buttons or fake charts.
-   Do not use fabricated testimonials, fake reviews, or guaranteed
    transformation claims.
-   Include a clear disclaimer that the app is for general fitness
    tracking and does not replace qualified medical or coaching advice.

## 15. Development process

Work in small, testable phases. Do not generate the entire app in one
unreviewed code dump.

### Phase 1 --- Foundation

-   Inspect the existing repository before changing anything.
-   Report current stack, structure, and constraints.
-   Propose architecture and data model.
-   Set up navigation, theme, local database, and onboarding.

### Phase 2 --- Workout MVP

-   Exercise library.
-   Workout plans.
-   Active workout logger.
-   Rest timer.
-   Workout history.
-   Local persistence.

### Phase 3 --- Progress intelligence

-   Progressive overload rules.
-   Muscle volume tracking.
-   Strength history and charts.
-   Body measurements and weight trends.

### Phase 4 --- Nutrition

-   Food diary.
-   Custom foods.
-   Calories and macros.
-   Protein goal.

### Phase 5 --- Polish and release readiness

-   Reminders.
-   Accessibility.
-   Backup/export.
-   Monetization integration.
-   Testing on real iOS and Android devices.
-   App Store and Google Play preparation.

At the end of each phase: 1. Summarize what was implemented. 2. List
files changed. 3. Run relevant tests and report actual results. 4.
Identify known issues. 5. Ask before making major product or
architecture changes.

## 16. First task

Do not start coding immediately.

First: 1. Inspect the project repository and existing app setup. 2.
Identify whether this is a new or existing project. 3. Recommend the
simplest maintainable architecture for the requirements above. 4.
Propose the local database schema and core TypeScript models. 5. Outline
the main screens and navigation. 6. Identify technical risks and any
Expo/native-module constraints. 7. Present a concise implementation
plan.

Wait for approval before implementing the first phase.

------------------------------------------------------------------------

## Product principle

Build a trustworthy training companion that helps people make better
training decisions from their own history. Keep the experience fast,
private, offline-first, and visually premium. The product must earn
trust through useful guidance and honest data---not through exaggerated
AI claims or flashy dashboards.
