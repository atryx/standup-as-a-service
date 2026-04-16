# Contributing to Standup-as-a-Service

Thanks for wanting to make standups less painful! Here's how to help out.

## Adding New Standup Templates

Templates live in `data/` as JSON files. Each entry follows this schema:

```json
{
  "category": "yesterday | today | blocker",
  "text": "Mass-refactored the CSS. It's still ugly, but now it's *consistently* ugly.",
  "roles": ["frontend", "designer", "intern"],
  "moods": ["sarcastic", "tired", "caffeinated"],
  "vibes": ["chaotic", "chill", "corporate"]
}
```

- **`roles`** — who would say this (e.g. `"backend"`, `"devops"`, `"manager"`)
- **`moods`** — the emotional energy (e.g. `"defeated"`, `"optimistic"`, `"unhinged"`)
- **`vibes`** — the overall tone (e.g. `"startup"`, `"enterprise"`, `"remote"`)

Arrays can have as many values as you like — the more tags, the more discoverable the template.

## Running Locally

```bash
npm install   # install dependencies
npm start     # start the dev server
npm test      # run the test suite
```

## Pull Request Guidelines

- **One template category per PR is perfectly fine.** Small PRs are easy to review.
- **Keep it funny.** The whole point is to bring joy to standups.
- **Make sure your JSON parses.** Run `npm test` before pushing — broken JSON will fail CI.
- Descriptive PR titles help, e.g. *"Add sarcastic blocker templates for devops"*.

## Code of Conduct

Be kind. Keep it PG-13. We're here to make people laugh during standups, not to make anyone uncomfortable. Offensive, discriminatory, or mean-spirited content will be removed.

---

Happy contributing! 🎤
