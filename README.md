# StockSense 📈
A real-time stock analytics dashboard built with React.js

🚀 **Live Demo:** https://stock-sense-khaki.vercel.app

---

## Features

- 📊 **30-Day Price Chart** with interactive line visualization
- 📉 **Moving Averages** — MA7 and MA20 crossover signals for buy/sell detection
- 💹 **RSI (14) Indicator** — momentum-based overbought/oversold signals
- 💼 **Portfolio Tracker** — add stocks with buy price and track real-time P&L
- 📰 **News Sentiment Analysis** — classify headlines as Positive, Neutral, or Negative
- 🔍 **Search any stock ticker** — supports all NYSE/NASDAQ listed stocks

---

## Tech Stack

| Technology | Usage |
|------------|-------|
| React.js | Frontend UI |
| Recharts | Data visualization |
| Axios | API calls |
| Alpha Vantage API | Real-time stock data |
| NewsAPI | Financial news headlines |
| Vercel | Deployment |

---

## Project Structure
```
src/
├── components/
│   ├── SearchBar.jsx        # Ticker search input
│   ├── SummaryCards.jsx     # Price, volume, RSI cards
│   ├── StockChart.jsx       # Price + MA and RSI charts
│   ├── Portfolio.jsx        # Portfolio tracker with P&L
│   ├── NewsSection.jsx      # News with sentiment badges
│   └── AddPortfolioModal.jsx # Modal to add stocks
├── utils.js                 # MA, RSI calculations, sentiment logic
└── App.js                   # Root component
```

---

## Technical Highlights

- **RSI Calculation** — Implemented RSI(14) from scratch using average gain/loss over rolling windows without any financial libraries
- **Moving Average Crossover** — MA7 and MA20 computed manually to detect bullish/bearish signals
- **Sentiment Classification** — Keyword-based NLP classifier built without external ML libraries
- **Modular Architecture** — Fully componentized codebase with separation of concerns between UI, logic, and API layers

---

## Getting Started
```bash
# Clone the repo
git clone https://github.com/geethika-07/StockSense.git
cd StockSense

# Install dependencies
npm install

# Add environment variables
# Create a .env file with:
REACT_APP_ALPHA_VANTAGE_KEY=your_key_here
REACT_APP_NEWS_KEY=your_key_here

# Run locally
npm start
```

Get your free API keys:
- Alpha Vantage: https://www.alphavantage.co/support/#api-key
- NewsAPI: https://newsapi.org/register

---

## Screenshots

> Search any stock ticker to get live price data, technical indicators, and news sentiment

![StockSense Dashboard](screenshot.png)

---

## Author

**Geethika** — [GitHub](https://github.com/geethika-07) · [LinkedIn](https://linkedin.com/in/your-profile)
