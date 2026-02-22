export default function AddPortfolioModal({ ticker, buyPrice, setBuyPrice, buyShares, setBuyShares, onAdd, onClose }) {
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 }}>
      <div style={{ background: '#111827', borderRadius: '16px', padding: '32px', border: '1px solid #1f2937', width: '360px' }}>
        <h3 style={{ marginBottom: '20px', fontSize: '1.1rem' }}>Add {ticker} to Portfolio</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div>
            <p style={{ color: '#9ca3af', fontSize: '0.8rem', marginBottom: '6px' }}>Buy Price ($)</p>
            <input type="number" value={buyPrice} onChange={(e) => setBuyPrice(e.target.value)} placeholder="e.g. 150.00"
              style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #374151', background: '#0f172a', color: 'white', outline: 'none', boxSizing: 'border-box' }} />
          </div>
          <div>
            <p style={{ color: '#9ca3af', fontSize: '0.8rem', marginBottom: '6px' }}>Number of Shares</p>
            <input type="number" value={buyShares} onChange={(e) => setBuyShares(e.target.value)} placeholder="e.g. 10"
              style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #374151', background: '#0f172a', color: 'white', outline: 'none', boxSizing: 'border-box' }} />
          </div>
          <div style={{ display: 'flex', gap: '10px', marginTop: '8px' }}>
            <button onClick={onAdd} style={{ flex: 1, padding: '12px', borderRadius: '8px', background: '#4ade80', color: '#030712', fontWeight: 'bold', border: 'none', cursor: 'pointer' }}>Add</button>
            <button onClick={onClose} style={{ flex: 1, padding: '12px', borderRadius: '8px', background: '#1f2937', color: 'white', border: 'none', cursor: 'pointer' }}>Cancel</button>
          </div>
        </div>
      </div>
    </div>
  );
}