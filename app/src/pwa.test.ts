import { afterEach, describe, expect, it, vi } from 'vitest';
import { canOfferInstall, isIos } from './pwa';

const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 27_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.2 Mobile/15E148 Safari/604.1';
const IPAD = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.2 Safari/605.1.15';
const MAC = IPAD;
const ANDROID = 'Mozilla/5.0 (Linux; Android 15) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Mobile Safari/537.36';

function env(userAgent: string, { touch = 0, standalone = false } = {}) {
  vi.stubGlobal('navigator', { userAgent, maxTouchPoints: touch, standalone });
  vi.stubGlobal('window', { matchMedia: () => ({ matches: standalone }) });
  vi.stubGlobal('location', { search: '' });
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('install hint', () => {
  it('knows an iPhone and an iPad (which reports itself as a Mac with touch)', () => {
    env(IPHONE);
    expect(isIos()).toBe(true);
    env(IPAD, { touch: 5 });
    expect(isIos()).toBe(true);
    env(MAC);
    expect(isIos()).toBe(false);
    env(ANDROID);
    expect(isIos()).toBe(false);
  });

  it('is offered only in an iPhone browser tab, not in the Home Screen app', () => {
    env(IPHONE);
    expect(canOfferInstall()).toBe(true);
    env(IPHONE, { standalone: true });
    expect(canOfferInstall()).toBe(false);
    env(MAC);
    expect(canOfferInstall()).toBe(false);
  });
});
