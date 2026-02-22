import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine } from 'recharts';

const tabStyle = (active) => ({
  padding: '8px 20px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: '600', fontSize: '0.85rem',
  background: active ? '#4ade80' : '#1f2937', color: active ? '#030712' : '#9ca3af'
});

export default function StockChart({ stockData, ticker }) {
  const [activeTab, setActiveTab] = useState('price');

  return (
    <div style={{ background: '#111827', borderRadius: '12px', padding: '24px', border: '1px solid #1f2937', marginBottom: '24px' }}>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
        <button style={tabStyle(activeTab === 'price')} onClick={() => setActiveTab('price')}>Price + MA</button>
        <button style={tabStyle(activeTab === 'rsi')} onClick={() => setActiveTab('rsi')}>RSI</button>
      </div>

      {activeTab === 'price' && (
        <>
          <h2 style={{ marginBottom: '4px', fontSize: '1.1rem', fontWeight: '600' }}>{ticker} — 30 Day Price Chart</h2>
          <p style={{ color: '#6b7280', fontSize: '0.8rem', marginBottom: '20px' }}>Close price with MA7 and MA20 trend lines</p>
          <ResponsiveContainer width="100%" height={320}>
            <LineChart data={stockData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
              <XAxis dataKey="date" stroke="#6b7280" tick={{ fontSize: 11 }} />
              <YAxis stroke="#6b7280" tick={{ fontSize: 11 }} domain={['auto', 'auto']} />
              <Tooltip contentStyle={{ background: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }} />
              <Legend />
              <Line type="monotone" dataKey="close" stroke="#4ade80" strokeWidth={2} dot={false} name="Close Price" />
              <Line type="monotone" dataKey="MA7" stroke="#facc15" strokeWidth={1.5} dot={false} name="MA7" strokeDasharray="4 2" />
              <Line type="monotone" dataKey="MA20" stroke="#60a5fa" strokeWidth={1.5} dot={false} name="MA20" strokeDasharray="4 2" />
            </LineChart>
          </ResponsiveContainer>
          <p style={{ color: '#6b7280', fontSize: '0.8rem', marginTop: '12px' }}>
            💡 MA7 above MA20 → Bullish 🟢 &nbsp;|&nbsp; MA7 below MA20 → Bearish 🔴
          </p>
        </>
      )}

      {activeTab === 'rsi' && (
        <>
          <h2 style={{ marginBottom: '4px', fontSize: '1.1rem', fontWeight: '600' }}>RSI (14) — Momentum Indicator</h2>
          <p style={{ color: '#6b7280', fontSize: '0.8rem', marginBottom: '20px' }}>Above 70 = Overbought 🔴 &nbsp;|&nbsp; Below 30 = Oversold 🟢</p>
          <ResponsiveContainer width="100%" height={320}>
            <LineChart data={stockData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
              <XAxis dataKey="date" stroke="#6b7280" tick={{ fontSize: 11 }} />
              <YAxis stroke="#6b7280" tick={{ fontSize: 11 }} domain={[0, 100]} />
              <Tooltip contentStyle={{ background: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }} />
              <ReferenceLine y={70} stroke="#f87171" strokeDasharray="4 2" label={{ value: 'Overbought 70', fill: '#f87171', fontSize: 11 }} />
              <ReferenceLine y={30} stroke="#4ade80" strokeDasharray="4 2" label={{ value: 'Oversold 30', fill: '#4ade80', fontSize: 11 }} />
              <Line type="monotone" dataKey="RSI" stroke="#a78bfa" strokeWidth={2} dot={false} name="RSI" />
            </LineChart>
          </ResponsiveContainer>
        </>
      )}
    </div>
  );
}