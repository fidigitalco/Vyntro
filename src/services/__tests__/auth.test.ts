import { authService, mapServerError, paramsFromUrl, toBase64Url, validateEmail, validatePassword } from '../auth/authService';
import { fromServer } from '../auth/session';

describe('auth helpers', () => {
  it('is unavailable without a server URL (accounts stay hidden)', () => {
    expect(authService.available).toBe(false);
  });

  it('validates email and password', () => {
    expect(validateEmail(' a@b.co ')).toBeNull();
    expect(validateEmail('nope')).not.toBeNull();
    expect(validatePassword('1234567')).not.toBeNull();
    expect(validatePassword('12345678')).toBeNull();
  });

  it('reads an auth code or an error from the redirect URL', () => {
    expect(paramsFromUrl('vyntro://auth-callback?code=abc123')).toEqual({ code: 'abc123' });
    expect(paramsFromUrl('exp://127.0.0.1:8081/--/auth-callback?code=a%2Bb')).toEqual({ code: 'a+b' });
    expect(paramsFromUrl('vyntro://auth-callback?error=access_denied&error_description=No+way')).toMatchObject({ error: 'access_denied', error_description: 'No way' });
  });

  it('makes a URL-safe PKCE challenge', () => {
    expect(toBase64Url('ab+/cd==')).toBe('ab-_cd');
  });

  it('maps a server session to the account shown in Profile', () => {
    const s = fromServer({
      access_token: 'a',
      refresh_token: 'r',
      expires_at: 100,
      user: { id: 'u1', email: 'x@y.z', provider: 'google', name: ' Aysel M ' },
    });
    expect(s).toEqual({ accessToken: 'a', refreshToken: 'r', expiresAt: 100, user: { id: 'u1', email: 'x@y.z', provider: 'google', name: 'Aysel M' } });
    expect(fromServer({ ...{ access_token: 'a', refresh_token: 'r', expires_at: 1 }, user: { id: 'u', email: null, provider: 'x', name: null } }).user.provider).toBe('email');
  });

  it('maps server error codes to translated errors', () => {
    expect(mapServerError(400, 'invalid_credentials').key).toBe('errors.wrongCredentials');
    expect(mapServerError(409, 'user_already_exists').key).toBe('errors.emailTaken');
    expect(mapServerError(403, 'email_not_confirmed').key).toBe('errors.emailNotConfirmed');
    expect(mapServerError(429, 'rate_limited').key).toBe('errors.tooManyAttempts');
    expect(mapServerError(500, undefined).key).toBe('errors.signInFailed');
  });
});
