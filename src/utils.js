function pickRandom(arr) {
  if (!arr || arr.length === 0) {
    throw new Error('pickRandom called with empty array');
  }
  return arr[Math.floor(Math.random() * arr.length)];
}

function filterByTags(items, filters) {
  if (!filters || Object.keys(filters).length === 0) return items;

  return items.filter((item) => {
    for (const [key, value] of Object.entries(filters)) {
      if (item[key] && Array.isArray(item[key]) && !item[key].includes(value)) {
        return false;
      }
    }
    return true;
  });
}

module.exports = { pickRandom, filterByTags };
