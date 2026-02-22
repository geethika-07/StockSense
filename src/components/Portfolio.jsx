export default function Portfolio({ portfolio, onRemove }) {
  const totalValue = portfolio.reduce((sum, p) => sum + p.shares * p.currentPrice, 0);
  const totalCost = portfolio.reduce((sum, p) => sum + p.shares * p.buyPrice, 0);
  const totalPnL = totalValue - totalCost;

  return (
    <div style={{ background: '#111827', borderRadius: '12px', padding: '24px', border: '1px solid #1f2937', marginBottom: '24px' }}>
      <h2 style={{ marginBottom: '20px', fontSize: '1.1rem', fontWeight: '600' }}>💼 My Portfolio</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {portfolio.map((p) => {
          const pnl = (p.currentPrice - p.buyPrice) * p.shares;
          const pnlPct = ((p.currentPrice - p.buyPrice) / p.buyPrice * 100).toFixed(2);
          const pos = pnl >= 0;
          return (
            <div key={p.ticker} style={{ background: '#0f172a', borderRadius: '10px', padding: '16px 20px', border: '1px solid #1f2937', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <p style={{ fontWeight: 'bold', fontSize: '1rem' }}>{p.ticker} <span style={{ color: '#6b7280', fontWeight: 'normal', fontSize: '0.85rem' }}>{p.companyName}</span></p>
                <p style={{ color: '#9ca3af', fontSize: '0.8rem', marginTop: '4px' }}>{p.shares} shares · Bought @ ${p.buyPrice}</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontWeight: 'bold' }}>${(p.currentPrice * p.shares).toFixed(2)}</p>
                <p style={{ color: pos ? '#4ade80' : '#f87171', fontSize: '0.85rem' }}>{pos ? '+' : ''}{pnl.toFixed(2)} ({pnlPct}%)</p>
              </div>
              <button onClick={() => onRemove(p.ticker)} style={{ background: 'transparent', border: '1px solid #374151', color: '#9ca3af', borderRadius: '6px', padding: '6px 12px', cursor: 'pointer', fontSize: '0.8rem' }}>Remove</button>
            </div>
          );
        })}
      </div>
      <div style={{ marginTop: '16px', padding: '16px 20px', background: '#0f172a', borderRadius: '10px', border: '1px solid #1f2937', display: 'flex', justifyContent: 'space-between' }}>
        <div><p style={{ color: '#9ca3af', fontSize: '0.8rem' }}>Total Invested</p><p style={{ fontWeight: 'bold' }}>${totalCost.toFixed(2)}</p></div>
        <div><p style={{ color: '#9ca3af', fontSize: '0.8rem' }}>Total Value</p><p style={{ fontWeight: 'bold' }}>${totalValue.toFixed(2)}</p></div>
        <div><p style={{ color: '#9ca3af', fontSize: '0.8rem' }}>Total P&L</p><p style={{ fontWeight: 'bold', color: totalPnL >= 0 ? '#4ade80' : '#f87171' }}>{totalPnL >= 0 ? '+' : ''}{totalPnL.toFixed(2)}</p></div>
      </div>
    </div>
  );
}