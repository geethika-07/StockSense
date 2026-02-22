export function calculateMA(data, window) {
  return data.map((item, index) => {
    if (index < window - 1) return { ...item, [`MA${window}`]: null };
    const slice = data.slice(index - window + 1, index + 1);
    const avg = slice.reduce((sum, d) => sum + d.close, 0) / window;
    return { ...item, [`MA${window}`]: parseFloat(avg.toFixed(2)) };
  });
}

export function calculateRSI(data, period = 14) {
  return data.map((item, index) => {
    if (index < period) return { ...item, RSI: null };
    const slice = data.slice(index - period, index);
    const gains = slice.map((d, i) => i === 0 ? 0 : Math.max(0, d.close - slice[i-1].close));
    const losses = slice.map((d, i) => i === 0 ? 0 : Math.max(0, slice[i-1].close - d.close));
    const avgGain = gains.reduce((a, b) => a + b, 0) / period;
    const avgLoss = losses.reduce((a, b) => a + b, 0) / period;
    if (avgLoss === 0) return { ...item, RSI: 100 };
    const rs = avgGain / avgLoss;
    return { ...item, RSI: parseFloat((100 - 100 / (1 + rs)).toFixed(2)) };
  });
}

export function getSentiment(text) {
  const positive = ['surge', 'gain', 'rally', 'bullish', 'up', 'rise', 'growth', 'profit', 'beat', 'strong', 'high', 'record', 'soar'];
  const negative = ['crash', 'drop', 'fall', 'bearish', 'down', 'loss', 'weak', 'miss', 'plunge', 'decline', 'cut', 'fear', 'risk'];
  const lower = text.toLowerCase();
  const pos = positive.filter(w => lower.includes(w)).length;
  const neg = negative.filter(w => lower.includes(w)).length;
  if (pos > neg) return { label: 'Positive', color: '#4ade80', emoji: '🟢' };
  if (neg > pos) return { label: 'Negative', color: '#f87171', emoji: '🔴' };
  return { label: 'Neutral', color: '#facc15', emoji: '🟡' };
}

export const tickerToName = {
  AAPL: 'Apple', TSLA: 'Tesla', GOOGL: 'Google', MSFT: 'Microsoft',
  AMZN: 'Amazon', META: 'Meta', NVDA: 'NVIDIA', NFLX: 'Netflix',
  AMD: 'AMD', INTC: 'Intel', UBER: 'Uber', PYPL: 'PayPal',
  SHOP: 'Shopify', ZOOM: 'Zoom', ABNB: 'Airbnb', COIN: 'Coinbase',
  DIS: 'Disney', BA: 'Boeing', JPM: 'JPMorgan', GS: 'Goldman Sachs'
};