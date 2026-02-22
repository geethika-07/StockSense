export default function SearchBar({ ticker, setTicker, onSearch, loading, onAddPortfolio, hasData }) {
  return (
    <div style={{ display: 'flex', gap: '12px', marginBottom: '32px' }}>
      <input
        type="text"
        placeholder="Enter ticker (e.g. AAPL, TSLA, GOOGL)"
        value={ticker}
        onChange={(e) => setTicker(e.target.value.toUpperCase())}
        onKeyDown={(e) => e.key === 'Enter' && onSearch()}
        style={{ padding: '12px 16px', borderRadius: '8px', border: '1px solid #374151', background: '#111827', color: 'white', fontSize: '1rem', width: '320px', outline: 'none' }}
      />
      <button onClick={onSearch} style={{ padding: '12px 24px', borderRadius: '8px', background: '#4ade80', color: '#030712', fontWeight: 'bold', border: 'none', cursor: 'pointer', fontSize: '1rem' }}>
        {loading ? 'Loading...' : 'Search'}
      </button>
      {hasData && (
        <button onClick={onAddPortfolio} style={{ padding: '12px 20px', borderRadius: '8px', background: '#1f2937', color: '#4ade80', fontWeight: 'bold', border: '1px solid #4ade80', cursor: 'pointer', fontSize: '0.9rem' }}>
          + Add to Portfolio
        </button>
      )}
    </div>
  );
}