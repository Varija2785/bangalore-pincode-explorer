# 📍 Bangalore Pincode Explorer

A full-stack web app to look up Bengaluru (Bangalore) area names by pincode, or search pincodes by area name.

**Tech stack:** Node.js (core `http` module only, zero dependencies) for the backend + vanilla HTML/CSS/JS for the frontend. No build step, no `npm install` required — just run and go.

## ✨ Features

- 🔎 **Search by Pincode** — enter a 6-digit pincode (e.g. `560034`) to get the matching area.
- 🔎 **Search by Area** — enter an area name (e.g. `Koramangala`) to get the matching pincode(s).
- 📋 **Browse all pincodes** — scrollable list of the full dataset.
- 🎨 Clean, responsive, mobile-friendly UI.
- ⚡ REST API backend with three endpoints, no external packages needed.

## 📂 Project Structure

```
bangalore-pincode-explorer/
├── server.js           # Node.js backend (HTTP server + REST API)
├── data/
│   └── pincodes.json   # Bangalore pincode → area dataset
├── public/
│   ├── index.html       # Frontend UI
│   ├── style.css         # Styling
│   └── script.js       # Frontend logic (fetches from API)
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) v14 or higher (no other dependencies needed)

### Run locally

```bash
git clone https://github.com/<your-username>/bangalore-pincode-explorer.git
cd bangalore-pincode-explorer
node server.js
```

Then open **http://localhost:3000** in your browser.

> Optional: set a custom port with `PORT=4000 node server.js`

## 🔌 API Reference

| Method | Endpoint | Description | Example |
|--------|----------|-------------|---------|
| GET | `/api/pincode?code=560034` | Get area(s) for a given pincode | `/api/pincode?code=560034` |
| GET | `/api/search?area=koramangala` | Get pincode(s) matching an area name (partial match) | `/api/search?area=indira` |
| GET | `/api/pincodes` | Get the full dataset | `/api/pincodes` |

**Sample response:**
```json
{
  "query": "560034",
  "results": [
    { "pincode": "560034", "area": "Koramangala", "region": "South-East" }
  ]
}
```

## 🗂 About the Data

The dataset in `data/pincodes.json` is a curated sample of ~60 well-known Bengaluru pincodes covering major localities (Koramangala, Indiranagar, Whitefield, Jayanagar, HSR Layout, Electronic City, etc.), compiled for demo purposes.

To extend it with the complete, authoritative list of Bengaluru pincodes, you can pull data from:
- [India Post Pincode API](https://api.postalpincode.in/) (e.g. `GET https://api.postalpincode.in/pincode/560034`)
- [data.gov.in All India Pincode Directory](https://www.data.gov.in/)

Simply append more `{ "pincode": ..., "area": ..., "region": ... }` objects to `data/pincodes.json` — no code changes required.

## 🛠 Design Choices

- **No frameworks/dependencies**: Built with Node's built-in `http` module and vanilla JS so it runs anywhere with zero `npm install`, keeping setup instant.
- **Simple JSON file as the data store**: Fast, transparent, and easy to swap for a real database (e.g. SQLite/MongoDB) later — the API layer is already decoupled from storage.
- **Two search modes**: Reverse lookup (pincode → area) and forward lookup (area → pincode) since both are common real-world use cases.

## 📈 Possible Future Improvements

- Swap the JSON file for SQLite/PostgreSQL for larger datasets.
- Add pagination for the "browse all" view.
- Integrate a live pincode API for full India-wide coverage.
- Add a map view (Leaflet/Google Maps) pinning each area.

## 📄 License

MIT
