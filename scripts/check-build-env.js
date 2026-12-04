/**
 * Runs on EAS before installing dependencies ("eas-build-pre-install").
 * A production build without the server URL would ship with no sign-in and no
 * log out, so it fails here with a clear message instead.
 */
const profile = process.env.EAS_BUILD_PROFILE;
const missing = ['EXPO_PUBLIC_API_URL'].filter((k) => !process.env[k]);
const recommended = ['EXPO_PUBLIC_REVENUECAT_IOS_KEY'].filter((k) => !process.env[k]);

if (profile === 'production' && missing.length) {
  console.error(`\nMissing for a production build: ${missing.join(', ')}`);
  console.error('Add them with: npx eas-cli env:create --environment production --name <NAME> --value <VALUE> --visibility plaintext\n');
  process.exit(1);
}
if (recommended.length) console.warn(`Warning: ${recommended.join(', ')} not set — Pro purchases will be unavailable in this build.`);
