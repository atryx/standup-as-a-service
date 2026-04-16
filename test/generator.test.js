const { validateParams, VALID_ROLES, VALID_MOODS, VALID_VIBES } = require('../src/generator');

describe('validateParams', () => {
  it('returns no errors for valid params', () => {
    expect(validateParams({ role: 'backend', mood: 'motivated', vibe: 'startup' })).toEqual([]);
  });

  it('returns no errors for empty params', () => {
    expect(validateParams({})).toEqual([]);
  });

  it('returns error for invalid role', () => {
    const errors = validateParams({ role: 'wizard' });
    expect(errors).toHaveLength(1);
    expect(errors[0]).toContain('Invalid role');
  });

  it('returns error for invalid mood', () => {
    const errors = validateParams({ mood: 'euphoric' });
    expect(errors).toHaveLength(1);
    expect(errors[0]).toContain('Invalid mood');
  });

  it('returns error for invalid vibe', () => {
    const errors = validateParams({ vibe: 'zen' });
    expect(errors).toHaveLength(1);
    expect(errors[0]).toContain('Invalid vibe');
  });

  it('returns multiple errors for multiple invalid params', () => {
    const errors = validateParams({ role: 'wizard', mood: 'euphoric' });
    expect(errors).toHaveLength(2);
  });
});

describe('constants', () => {
  it('exports valid roles', () => {
    expect(VALID_ROLES).toContain('backend');
    expect(VALID_ROLES).toContain('frontend');
    expect(VALID_ROLES.length).toBeGreaterThan(5);
  });

  it('exports valid moods', () => {
    expect(VALID_MOODS).toContain('burned-out');
    expect(VALID_MOODS).toContain('motivated');
  });

  it('exports valid vibes', () => {
    expect(VALID_VIBES).toContain('corporate');
    expect(VALID_VIBES).toContain('startup');
  });
});
