const { pickRandom, filterByTags } = require('./utils');
const yesterday = require('../data/yesterday.json');
const today = require('../data/today.json');
const blockers = require('../data/blockers.json');
const moods = require('../data/moods.json');

const VALID_ROLES = ['frontend', 'backend', 'devops', 'fullstack', 'data', 'mobile', 'manager', 'intern'];
const VALID_MOODS = ['motivated', 'burned-out', 'lying', 'overachiever', 'first-day', 'last-day', 'passive-aggressive'];
const VALID_VIBES = ['startup', 'corporate', 'remote', 'chaotic', 'agile-cult'];

function generateStandup({ role, mood, vibe } = {}) {
  const filters = {};
  if (role) filters.roles = role;
  if (mood) filters.moods = mood;
  if (vibe) filters.vibes = vibe;

  let yesterdayPool = filterByTags(yesterday, filters);
  let todayPool = filterByTags(today, filters);
  let blockersPool = filterByTags(blockers, filters);

  // Fall back to full pool if filters are too restrictive
  if (yesterdayPool.length === 0) yesterdayPool = yesterday;
  if (todayPool.length === 0) todayPool = today;
  if (blockersPool.length === 0) blockersPool = blockers;

  const result = {
    yesterday: pickRandom(yesterdayPool).text,
    today: pickRandom(todayPool).text,
    blockers: pickRandom(blockersPool).text,
  };

  // Apply mood overlay if available
  if (mood) {
    const overlay = moods.find((m) => m.mood === mood);
    if (overlay) {
      result.mood = overlay.mood;
      result.emoji = overlay.emoji;
    }
  }

  return result;
}

function generateRandomField({ role, mood, vibe } = {}) {
  const standup = generateStandup({ role, mood, vibe });
  const fields = ['yesterday', 'today', 'blockers'];
  const field = fields[Math.floor(Math.random() * fields.length)];
  return { field, value: standup[field] };
}

function validateParams({ role, mood, vibe }) {
  const errors = [];
  if (role && !VALID_ROLES.includes(role)) {
    errors.push(`Invalid role '${role}'. Valid: ${VALID_ROLES.join(', ')}`);
  }
  if (mood && !VALID_MOODS.includes(mood)) {
    errors.push(`Invalid mood '${mood}'. Valid: ${VALID_MOODS.join(', ')}`);
  }
  if (vibe && !VALID_VIBES.includes(vibe)) {
    errors.push(`Invalid vibe '${vibe}'. Valid: ${VALID_VIBES.join(', ')}`);
  }
  return errors;
}

module.exports = {
  generateStandup,
  generateRandomField,
  validateParams,
  VALID_ROLES,
  VALID_MOODS,
  VALID_VIBES,
};
