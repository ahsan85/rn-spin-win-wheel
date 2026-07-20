import { adjustBrightness } from '../utils/color';

describe('adjustBrightness', () => {
  it('increases brightness by amount', () => {
    // #000000 + 15 = #0f0f0f
    expect(adjustBrightness('#000000', 15)).toBe('#0f0f0f');
  });

  it('clamps at 255', () => {
    expect(adjustBrightness('#FFFFFF', 50)).toBe('#ffffff');
  });

  it('handles lowercase hex', () => {
    const result = adjustBrightness('#ff6b6b', 15);
    expect(result).toMatch(/^#[0-9a-f]{6}$/);
  });

  it('handles uppercase hex', () => {
    const result = adjustBrightness('#FF6B6B', 15);
    expect(result).toMatch(/^#[0-9a-f]{6}$/);
  });

  it('returns valid 6-char hex', () => {
    const result = adjustBrightness('#4ECDC4', 15);
    expect(result).toMatch(/^#[0-9a-f]{6}$/);
  });

  it('can decrease brightness with negative amount', () => {
    // #0f0f0f - 15 = #000000
    expect(adjustBrightness('#0f0f0f', -15)).toBe('#000000');
  });

  it('clamps at 0 when decreasing', () => {
    expect(adjustBrightness('#000000', -50)).toBe('#000000');
  });
});
