export default function SummaryCards({ latest, prev }) {
  const change = prev ? (latest.close - prev.close).toFixed(2) : null;
  const changePct = prev ? (((latest.close - prev.close) / prev.close) * 100).toFixed(2) : null;
  const isPositive = change > 0;
  const rsiSignal = latest.RSI > 70
    ? { label: 'Overbought', color: '#f87171' }
    : latest.RSI < 30
    ? { label: 'Oversold', color: '#4ade80' }
    : { label: 'Neutral', color: '#facc15' };

  const cards = [
    { label: 'Current Price', value: `$${latest.close.toFixed(2)}` },
    { label: 'Change', value: `${isPositive ? '+' : ''}${change} (${changePct}%)`, color: isPositive ? '#4ade80' : '#f87171' },
    { label: "Today's High", value: `$${latest.high.toFixed(2)}` },
    { label: "Today's Low", value: `$${latest.low.toFixed(2)}` },
    { label: 'Volume', value: latest.volume.toLocaleString() },
    { label: 'RSI (14)', value: latest.RSI ? `${latest.RSI} — ${rsiSignal.label}` : 'N/A', color: rsiSignal.color },
  ];

  return (
    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '32px' }}>
      {cards.map((card) => (
        <div key={card.label} style={{ background: '#111827', borderRadius: '12px', padding: '20px 24px', border: '1px solid #1f2937', minWidth: '160px' }}>
          <p style={{ color: '#9ca3af', fontSize: '0.8rem', marginBottom: '8px' }}>{card.label}</p>
          <p style={{ fontSize: '1.1rem', fontWeight: 'bold', color: card.color || 'white' }}>{card.value}</p>
        </div>
      ))}
    </div>
  );
}