import { Redirect } from 'expo-router';
import { useAuthStore } from '../state/authStore';
import { useProfileStore } from '../state/profileStore';

/**
 * Entry flow: intro tour → sign in / sign up (required) → profile setup → app.
 * A build without a server (EXPO_PUBLIC_API_URL) has no sign-in, so the sign-in page is skipped.
 */
export default function Index() {
  const profile = useProfileStore((s) => s.profile);
  const { status, introSeen } = useAuthStore();
  const firstLaunch = !introSeen && !profile;
  if (status === 'unavailable') {
    if (firstLaunch) return <Redirect href="/intro" />;
  } else if (status !== 'signedIn') {
    return <Redirect href={firstLaunch ? '/intro' : '/auth'} />;
  }
  return <Redirect href={profile?.onboardingCompletedAt ? '/today' : '/onboarding'} />;
}
