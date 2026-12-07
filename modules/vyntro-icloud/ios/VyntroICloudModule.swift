import ExpoModulesCore
import Foundation

internal final class ICloudUnavailableException: Exception, @unchecked Sendable {
  override var reason: String {
    "iCloud Drive is not available. Sign in to iCloud and turn on iCloud Drive."
  }
}

internal final class InvalidBackupNameException: Exception, @unchecked Sendable {
  override var reason: String {
    "Invalid backup file name"
  }
}

/// Writes backup files into the app's iCloud Drive folder (Files → iCloud Drive → Vyntro).
public final class VyntroICloudModule: Module {
  public func definition() -> ModuleDefinition {
    Name("VyntroICloud")

    /// True when the user is signed in to iCloud with iCloud Drive on.
    Function("isAvailable") { () -> Bool in
      FileManager.default.ubiquityIdentityToken != nil
    }

    /// Saves `contents` as `name`, then keeps only the newest `keep` files that start with `prefix`.
    AsyncFunction("writeBackupAsync") { (name: String, contents: String, prefix: String, keep: Int) throws -> String in
      guard !name.isEmpty, !name.contains("/"), !name.hasPrefix(".") else { throw InvalidBackupNameException() }
      // Must run off the main thread: the first call can take a while.
      guard let container = FileManager.default.url(forUbiquityContainerIdentifier: nil) else {
        throw ICloudUnavailableException()
      }
      let dir = container.appendingPathComponent("Documents", isDirectory: true)
      try FileManager.default.createDirectory(at: dir, withIntermediateDirectories: true)
      let url = dir.appendingPathComponent(name)
      try coordinate(url, options: .forReplacing) { target in
        try Data(contents.utf8).write(to: target, options: .atomic)
      }
      try prune(dir, prefix: prefix, keep: keep)
      return url.lastPathComponent
    }
  }
}

private func coordinate(_ url: URL, options: NSFileCoordinator.WritingOptions, _ body: (URL) throws -> Void) throws {
  var coordinationError: NSError?
  var bodyError: Error?
  NSFileCoordinator(filePresenter: nil).coordinate(writingItemAt: url, options: options, error: &coordinationError) { target in
    do {
      try body(target)
    } catch {
      bodyError = error
    }
  }
  if let error = coordinationError ?? bodyError { throw error }
}

/// Deletes all but the newest `keep` backups. Names carry the date, so name order is age order.
/// Files not downloaded to this device appear as ".<name>.icloud" placeholders and are counted too.
private func prune(_ dir: URL, prefix: String, keep: Int) throws {
  let names = try FileManager.default.contentsOfDirectory(atPath: dir.path)
  var backups: [(key: String, file: String)] = []
  for file in names {
    var key = file
    if key.hasPrefix("."), key.hasSuffix(".icloud") {
      key = String(key.dropFirst().dropLast(".icloud".count))
    }
    // Backups are CSV now; older ones were JSON. Both count.
    if key.hasPrefix(prefix), key.hasSuffix(".csv") || key.hasSuffix(".json") { backups.append((key, file)) }
  }
  // Newest date first; on the same day the CSV is the newer one.
  backups.sort { ($0.key.replacingOccurrences(of: ".json", with: ".a"), $0.key) > ($1.key.replacingOccurrences(of: ".json", with: ".a"), $1.key) }
  for old in backups.dropFirst(max(keep, 1)) {
    try? coordinate(dir.appendingPathComponent(old.file), options: .forDeleting) { target in
      try FileManager.default.removeItem(at: target)
    }
  }
}
