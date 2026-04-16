<!-- GitAds-Verify: VNYGXK7PRQXJG6AGELEKVB6I9KXNYW4F -->

# 🎤 Standup-as-a-Service

<p align="center">
  <strong>Because "I continued working on the same thing" needs 47 different ways to be said.</strong>
</p>

<!-- GitAds Sponsorship Badge -->
<p align="center">
  <a href="https://gitads.dev/v1/ad-track?source=atryx/standup-as-a-service@github">
    <img src="https://gitads.dev/v1/ad-serve?source=atryx/standup-as-a-service@github" alt="Sponsored by GitAds" />
  </a>
</p>

<p align="center">
  <a href="#-api-usage"><img src="https://img.shields.io/badge/API-Live-brightgreen" alt="API Live" /></a>
  <a href="https://github.com/atryx/standup-as-a-service/actions"><img src="https://github.com/atryx/standup-as-a-service/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <a href="https://github.com/atryx/standup-as-a-service/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="License: MIT" /></a>
  <a href="https://github.com/atryx/standup-as-a-service/stargazers"><img src="https://img.shields.io/github/stars/atryx/standup-as-a-service?style=social" alt="Stars" /></a>
</p>

---

Ever sat in a standup meeting and blanked on what to say?  
This tiny API generates random, realistic, and sometimes hilariously vague standup updates — perfectly suited for any developer, any role, any mood.

Built for humans, meetings, and procrastination.

> ⭐ **Star this repo** to bookmark it — you'll need it before your next standup.

---

## 🚀 API Usage

**Base URL**
```
https://standup-as-a-service.vercel.app
```

**Method:** `GET`  
**Rate Limit:** `120 requests per minute per IP`

### 🔄 Basic Request

```http
GET /standup
```

### ✅ Example Response

```json
{
  "yesterday": "Mass-reviewed 47 PRs. Approved all of them. Don't ask me what they do.",
  "today": "Planning to mass-approve all remaining PRs before anyone notices.",
  "blockers": "The CI pipeline has been broken since before I joined."
}
```

---

## 🎛️ Query Parameters

Customize your standup with filters:

| Parameter | Description | Values |
|-----------|-------------|--------|
| `role` | Filter by developer role | `frontend`, `backend`, `devops`, `fullstack`, `data`, `mobile`, `manager`, `intern` |
| `mood` | Set the tone | `motivated`, `burned-out`, `lying`, `overachiever`, `first-day`, `last-day`, `passive-aggressive` |
| `vibe` | Workplace energy | `startup`, `corporate`, `remote`, `chaotic`, `agile-cult` |

### 🎯 Filtered Examples

**The Burned-Out DevOps Engineer:**
```http
GET /standup?role=devops&mood=burned-out
```
```json
{
  "yesterday": "Investigated a production incident that turned out to be a DNS issue. Again.",
  "today": "Same thing. Probably. Who knows anymore.",
  "blockers": "Everything is on fire but the monitoring says we're fine."
}
```

**The Corporate Manager:**
```http
GET /standup?role=manager&vibe=corporate
```
```json
{
  "yesterday": "Aligned cross-functional deliverables with Q2 OKR milestones.",
  "today": "Synergizing sprint velocity across parallel workstreams.",
  "blockers": "Awaiting stakeholder alignment on the go-forward strategy."
}
```

**The Lying Intern:**
```http
GET /standup?role=intern&mood=lying
```
```json
{
  "yesterday": "Reviewed the entire codebase and I totally understand the architecture now.",
  "today": "Will be implementing the feature from scratch — shouldn't take long.",
  "blockers": "No blockers! Everything is crystal clear."
}
```

---

## 📡 Other Endpoints

| Endpoint | Description |
|----------|-------------|
| `GET /standup` | Full standup (yesterday + today + blockers) |
| `GET /standup/random` | Single random field |
| `GET /meta` | List all valid roles, moods, and vibes |
| `GET /health` | Health check |

### Random Field

```http
GET /standup/random
```

```json
{
  "field": "blockers",
  "value": "Existential dread."
}
```

---

## 🛠️ Self-Hosting

### 1. Clone this repository

```bash
git clone https://github.com/atryx/standup-as-a-service.git
cd standup-as-a-service
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the server

```bash
npm start
```

The API will be live at:
```
http://localhost:3000/standup
```

Change the port:
```bash
PORT=5000 npm start
```

---

## ▲ Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fatryx%2Fstandup-as-a-service)

One click. Zero config. Free tier.

---

## 📁 Project Structure

```
standup-as-a-service/
├── api/
│   └── index.js          # Vercel serverless entry point
├── src/
│   ├── app.js            # Express API
│   ├── generator.js      # Standup generation logic
│   └── utils.js          # Helper functions
├── data/
│   ├── yesterday.json    # 80 "what I did" templates
│   ├── today.json        # 80 "what I'm doing" templates
│   ├── blockers.json     # 50 blocker templates
│   └── moods.json        # 7 mood definitions
├── test/                 # Jest tests
├── vercel.json
├── package.json
└── README.md
```

---

## 🤝 Contributing

**Adding new standups is the easiest way to contribute!**

1. Pick a category: `yesterday.json`, `today.json`, or `blockers.json`
2. Add your entry following the schema:

```json
{
  "text": "Your hilarious standup message here",
  "roles": ["backend", "devops"],
  "vibes": ["chaotic"],
  "moods": ["burned-out"]
}
```

3. Open a PR — that's it!

See [CONTRIBUTING.md](CONTRIBUTING.md) for full guidelines.

---

## 💡 Use Cases

- 🤖 **Slack/Discord bots** — Post a daily standup to your channel
- 🎮 **Standup roulette** — Random standup for team-building laughs
- 📱 **Mobile apps** — Build a standup companion app
- 🧪 **CI/CD pipelines** — Add a standup to your deploy notifications
- 📝 **When you genuinely forgot** — We won't tell anyone

---

## 🌍 Projects Using Standup-as-a-Service

_Be the first!_ If you're using this API in your project, [open a PR](https://github.com/atryx/standup-as-a-service/pulls) to be featured here.

1. **[Your Project Here?](https://github.com/YOUR_REPO)** — Open a PR to be featured!

---

## ⭐ Star History

<a href="https://star-history.com/#atryx/standup-as-a-service&Date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=atryx/standup-as-a-service&type=Date&theme=dark" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=atryx/standup-as-a-service&type=Date" />
    <img alt="Star History Chart" src="https://api.star-history.com/svg?repos=atryx/standup-as-a-service&type=Date" />
  </picture>
</a>

---

## 👤 Author

Created with standup fatigue by [atryx](https://github.com/atryx)

---

## 📄 License

MIT — do whatever, just don't blame us when your manager asks why your standup sounds AI-generated.
