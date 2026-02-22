import { useState } from 'react';
import axios from 'axios';
import './App.css';

import SearchBar from './components/SearchBar';
import SummaryCards from './components/SummaryCards';
import StockChart from './components/StockChart';
import Portfolio from './components/Portfolio';
import NewsSection from './components/NewsSection';
import AddPortfolioModal from './components/AddPortfolioModal';
import { calculateMA, calculateRSI, tickerToName } from './utils';

const API_KEY = process.env.REACT_APP_ALPHA_VANTAGE_KEY;
const NEWS_KEY = process.env.REACT_APP_NEWS_KEY;

export default function App() {
  const [ticker, setTicker] = useState('');
  const [stockData, setStockData] = useState(null);
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [portfolio, setPortfolio] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [buyPrice, setBuyPrice] = useState('');
  const [buyShares, setBuyShares] = useState('');

  const fetchStock = async () => {
    if (!ticker) return;
    setLoading(true);
    setError('');
    setStockData(null);
    setNews([]);

    try {
      const stockRes = await axios.get(
        `https://www.alphavantage.co/query?function=TIME_SERIES_DAILY&symbol=${ticker}&apikey=${API_KEY}`
      );
      const timeSeries = stockRes.data['Time Series (Daily)'];
      if (!timeSeries) { setError('Stock not found. Try AAPL, TSLA, GOOGL...'); setLoading(false); return; }

      let parsed = Object.entries(timeSeries).slice(0, 60).map(([date, values]) => ({
        date: date.slice(5),
        open: parseFloat(values['1. open']),
        high: parseFloat(values['2. high']),
        low: parseFloat(values['3. low']),
        close: parseFloat(values['4. close']),
        volume: parseInt(values['5. volume']),
      })).reverse();

      parsed = calculateMA(parsed, 7);
      parsed = calculateMA(parsed, 20);
      parsed = calculateRSI(parsed, 14);
      parsed = parsed.slice(-30);

      setStockData(parsed);
      setCompanyName(tickerToName[ticker] || ticker);

      try {
        const newsRes = await axios.get(
          `https://newsapi.org/v2/everything?q=${tickerToName[ticker] || ticker}&sortBy=publishedAt&pageSize=5&language=en&apiKey=${NEWS_KEY}`
        );
        if (newsRes.data.articles) setNews(newsRes.data.articles.slice(0, 5));
      } catch { console.log('News unavailable'); }

    } catch { setError('Something went wrong. Try again.'); }
    setLoading(false);
  };

  const addToPortfolio = () => {
    if (!ticker || !buyPrice || !buyShares || !stockData) return;
    const latest = stockData[stockData.length - 1];
    setPortfolio(prev => {
      const existing = prev.find(p => p.ticker === ticker);
      if (existing) return prev.map(p => p.ticker === ticker ? { ...p, shares: p.shares + parseFloat(buyShares), buyPrice: parseFloat(buyPrice) } : p);
      return [...prev, { ticker, companyName, shares: parseFloat(buyShares), buyPrice: parseFloat(buyPrice), currentPrice: latest.close }];
    });
    setShowAddModal(false);
    setBuyPrice(''); setBuyShares('');
  };

  const latest = stockData?.[stockData.length - 1];
  const prev = stockData?.[stockData.length - 2];
  const totalPortfolioValue = portfolio.reduce((sum, p) => sum + p.shares * p.currentPrice, 0);
  const totalPnL = totalPortfolioValue - portfolio.reduce((sum, p) => sum + p.shares * p.buyPrice, 0);

  return (
    <div style={{ minHeight: '100vh', background: '#030712', color: 'white', padding: '24px', fontFamily: 'Segoe UI, sans-serif', maxWidth: '1200px', margin: '0 auto' }}>

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#4ade80' }}>StockSense 📈</h1>
          <p style={{ color: '#9ca3af', marginTop: '4px' }}>Real-time Stock Analytics Dashboard</p>
        </div>
        {portfolio.length > 0 && (
          <div style={{ textAlign: 'right', background: '#111827', padding: '12px 20px', borderRadius: '12px', border: '1px solid #1f2937' }}>
            <p style={{ color: '#9ca3af', fontSize: '0.75rem' }}>Portfolio Value</p>
            <p style={{ fontSize: '1.4rem', fontWeight: 'bold', color: totalPnL >= 0 ? '#4ade80' : '#f87171' }}>${totalPortfolioValue.toFixed(2)}</p>
            <p style={{ fontSize: '0.8rem', color: totalPnL >= 0 ? '#4ade80' : '#f87171' }}>{totalPnL >= 0 ? '+' : ''}{totalPnL.toFixed(2)} P&L</p>
          </div>
        )}
      </div>

      <SearchBar ticker={ticker} setTicker={setTicker} onSearch={fetchStock} loading={loading} onAddPortfolio={() => setShowAddModal(true)} hasData={!!stockData} />

      {error && <p style={{ color: '#f87171', marginBottom: '16px' }}>{error}</p>}

      {latest && <SummaryCards latest={latest} prev={prev} />}
      {stockData && <StockChart stockData={stockData} ticker={ticker} />}
      {portfolio.length > 0 && <Portfolio portfolio={portfolio} onRemove={(t) => setPortfolio(portfolio.filter(p => p.ticker !== t))} />}
      {news.length > 0 && <NewsSection news={news} companyName={companyName} />}

      {showAddModal && (
        <AddPortfolioModal
          ticker={ticker} buyPrice={buyPrice} setBuyPrice={setBuyPrice}
          buyShares={buyShares} setBuyShares={setBuyShares}
          onAdd={addToPortfolio} onClose={() => setShowAddModal(false)}
        />
      )}
    </div>
  );
}
