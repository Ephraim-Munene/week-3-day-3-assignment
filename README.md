# JavaScript API Integration Assignment: Currency Converter, GitHub Viewer & News Aggregator

## Overview

This assignment consists of three tasks focused on building interactive web applications that consume real-world APIs. You'll practice fetch requests, DOM manipulation, error handling, loading states, and dynamic UI updates.

---

## Task 1: Currency Converter (25 points)

**File:** `currency-converter.html` / `currency-converter.js`

Build a live currency converter using a free exchange rate API.

### API
`https://open.er-api.com/v6/latest/KES` (free, no API key required)

### Features
- **Dropdown selects** for "From" and "To" currencies: KES, USD, EUR, GBP, TZS, UGX
- **Amount input** field for the value to convert
- **Convert button** to trigger the calculation
- **Result display** formatted as: `KES 10,000 = USD 77.52`
- **Swap button** to instantly swap the From and To currencies
- **Error handling** — show a user-friendly message if the API fails
- **Loading state** — show a spinner or text while fetching the rate

### Expected Behavior
User enters an amount, selects currencies, clicks Convert, and sees the live converted value based on current exchange rates.

**Key Skills:** Fetch API, form handling, DOM updates, error states, loading UI, currency formatting.

---

## Task 2: GitHub Profile Viewer (25 points)

**File:** `github-viewer.html` / `github-viewer.js`

Build a GitHub profile search and display tool using the GitHub REST API.

### APIs
- Profile: `https://api.github.com/users/{username}`
- Top repos: `https://api.github.com/users/{username}/repos?sort=stars&per_page=5`

### Features
- **Search input** where the user types a GitHub username
- On submit, fetch and display:
  - **Avatar image**
  - **Name and bio**
  - **Stats:** follower count, following count, public repo count
  - **Top 5 repositories** sorted by stars — each showing:
    - Repo name (as a clickable link)
    - Description
    - Star count
    - Primary language
- **Error handling** — clear message for "user not found" (404)
- **Loading state** while fetching data
- **Dynamic DOM creation** using `createElement` (not innerHTML)

### Test Case
Typing `"torvalds"` and clicking Search should display Linus Torvalds' GitHub profile with avatar, bio, stats, and top repos.

**Key Skills:** GitHub API, dynamic DOM generation, search functionality, 404 handling, loading states, data formatting.

---

## Task 3: News Headline Aggregator (20 points)

**File:** `news-aggregator.html` / `news-aggregator.js`

Build a news headline viewer with category filtering.

### API Options (choose one)
- **GNews:** `https://gnews.io/api/v4/top-headlines?category=technology&lang=en&apikey=YOUR_KEY`
- **Sample data** (provided below) if you prefer not to sign up for an API key

### Sample Data Structure
```javascript
const sampleArticles = [
  { title: "Safaricom Launches New M-Pesa Feature", source: "Business Daily", date: "2026-05-03", url: "#", category: "technology" },
  { title: "Kenya's Tech Hub Growth Surges in 2026", source: "TechCrunch", date: "2026-05-02", url: "#", category: "technology" },
  // ... add 8 more articles across categories
];
```

### Features
- Display **10 headlines** in a clean list or card layout
- Each headline shows:
  - **Title**
  - **Source name**
  - **Published date** (formatted nicely)
  - **"Read More" link** that opens the article in a new tab
- **Category filter:** Technology, Business, Sports, Health (buttons or dropdown)
- **Loading state** while fetching
- **Error handling** — graceful message if the API fails

### Expected Behavior
A list of 10 news headlines with source, date, and clickable links. Changing the category filter updates the displayed articles.

**Key Skills:** News API integration, category filtering, date formatting, card/list layouts, external links, loading/error states.

---

## File Structure

```
├── currency-converter.html    # Task 1: Currency Converter UI
├── currency-converter.js      # Task 1: Converter logic
├── github-viewer.html         # Task 2: GitHub Profile Viewer UI
├── github-viewer.js           # Task 2: GitHub API integration
├── news-aggregator.html       # Task 3: News Headline Aggregator UI
├── news-aggregator.js         # Task 3: News API & filtering logic
└── README.md                  # This file
```

## Running the Code

These are **browser-based applications**. Open each `.html` file in a modern web browser:

```bash
# Or serve via a simple HTTP server for CORS compliance
npx serve .
# Then visit http://localhost:3000/currency-converter.html
```

> **Note:** Some APIs may require CORS. If running locally, use a simple HTTP server rather than opening files directly.


