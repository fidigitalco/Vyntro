// Adds the Google iOS OAuth client's reversed id as a URL scheme, so Google can return to
// the app after "Connect Google Drive" (Data & backup). Without the env var nothing changes.
module.exports = ({ config }) => {
  const id = process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID?.trim();
  if (!id) return config;
  const reversed = id.split('.').reverse().join('.');
  const schemes = Array.isArray(config.scheme) ? config.scheme : [config.scheme];
  return { ...config, scheme: [...schemes.filter(Boolean), reversed] };
};
