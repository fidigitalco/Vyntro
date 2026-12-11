import { Linking, Platform } from 'react-native';
import { openTelegramSupport, telegramSupportUrl } from '../support';

describe('Telegram support link', () => {
  it('builds the bot link with the vyntro start parameter', () => {
    expect(telegramSupportUrl('vyntro_support_bot')).toBe('https://t.me/vyntro_support_bot?start=vyntro');
    expect(telegramSupportUrl('  @vyntro_support_bot ')).toBe('https://t.me/vyntro_support_bot?start=vyntro');
  });

  it('has no link when the username is empty or not a Telegram username', () => {
    for (const raw of [undefined, '', '   ', '@', 'abc', 'bad name', 'evil.com/x', '1startsWithDigit']) {
      expect(telegramSupportUrl(raw)).toBeNull();
    }
  });

  describe('opening', () => {
    const os = Platform.OS;
    beforeEach(() => jest.clearAllMocks());
    afterEach(() => {
      Platform.OS = os;
      jest.restoreAllMocks();
    });

    it('uses Linking on a phone', async () => {
      Platform.OS = 'ios';
      const open = jest.spyOn(Linking, 'openURL').mockResolvedValue(undefined);
      await openTelegramSupport('https://t.me/x_bot?start=vyntro');
      expect(open).toHaveBeenCalledWith('https://t.me/x_bot?start=vyntro');
    });

    it('opens a new tab on the web', async () => {
      Platform.OS = 'web';
      const winOpen = jest.fn();
      (globalThis as { window?: unknown }).window = Object.assign(globalThis.window ?? {}, { open: winOpen });
      const linking = jest.spyOn(Linking, 'openURL').mockResolvedValue(undefined);
      await openTelegramSupport('https://t.me/x_bot?start=vyntro');
      expect(winOpen).toHaveBeenCalledWith('https://t.me/x_bot?start=vyntro', '_blank', 'noopener,noreferrer');
      expect(linking).not.toHaveBeenCalled();
    });

    it('does nothing without a link', async () => {
      const open = jest.spyOn(Linking, 'openURL').mockResolvedValue(undefined);
      await openTelegramSupport(null);
      expect(open).not.toHaveBeenCalled();
    });
  });
});
