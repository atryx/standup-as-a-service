const { pickRandom, filterByTags } = require('../src/utils');

describe('pickRandom', () => {
  it('returns an element from the array', () => {
    const arr = [{ text: 'a' }, { text: 'b' }, { text: 'c' }];
    const result = pickRandom(arr);
    expect(arr).toContainEqual(result);
  });

  it('handles single-element arrays', () => {
    const arr = [{ text: 'only' }];
    expect(pickRandom(arr)).toEqual({ text: 'only' });
  });
});

describe('filterByTags', () => {
  const items = [
    { text: 'a', roles: ['backend'], moods: ['motivated'] },
    { text: 'b', roles: ['frontend'], moods: ['burned-out'] },
    { text: 'c', roles: ['backend', 'devops'], moods: ['motivated', 'burned-out'] },
    { text: 'd' }, // no tags
  ];

  it('returns all items when no filters', () => {
    expect(filterByTags(items, {})).toHaveLength(4);
    expect(filterByTags(items)).toHaveLength(4);
  });

  it('filters by single tag', () => {
    const result = filterByTags(items, { roles: 'backend' });
    expect(result).toHaveLength(3); // a, c, d (d has no roles = passes)
    expect(result.map((i) => i.text)).toEqual(['a', 'c', 'd']);
  });

  it('filters by multiple tags (AND logic)', () => {
    const result = filterByTags(items, { roles: 'backend', moods: 'burned-out' });
    expect(result).toHaveLength(2); // c matches both, d has neither field
    expect(result.map((i) => i.text)).toEqual(['c', 'd']);
  });

  it('includes items without the tag field', () => {
    const result = filterByTags(items, { vibes: 'startup' });
    // items without 'vibes' field pass the filter (no restriction)
    expect(result).toHaveLength(4);
  });
});
