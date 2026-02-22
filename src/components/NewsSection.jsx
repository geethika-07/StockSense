import { getSentiment } from '../utils';

export default function NewsSection({ news, companyName }) {
  return (
    <div style={{ background: '#111827', borderRadius: '12px', padding: '24px', border: '1px solid #1f2937', marginBottom: '24px' }}>
      <h2 style={{ marginBottom: '4px', fontSize: '1.1rem', fontWeight: '600' }}>📰 Latest News — {companyName}</h2>
      <p style={{ color: '#6b7280', fontSize: '0.8rem', marginBottom: '20px' }}>Sentiment analysis based on headline keywords</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {news.map((article, i) => {
          const sentiment = getSentiment(article.title + ' ' + (article.description || ''));
          return (
            <a key={i} href={article.url} target="_blank" rel="noreferrer" style={{ textDecoration: 'none' }}>
              <div style={{ background: '#0f172a', borderRadius: '8px', padding: '16px', border: '1px solid #1f2937', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px' }}>
                <div>
                  <p style={{ color: 'white', fontSize: '0.9rem', fontWeight: '500', marginBottom: '4px' }}>{article.title}</p>
                  <p style={{ color: '#6b7280', fontSize: '0.75rem' }}>{article.source.name} · {new Date(article.publishedAt).toLocaleDateString()}</p>
                </div>
                <span style={{ color: sentiment.color, fontSize: '0.75rem', fontWeight: 'bold', whiteSpace: 'nowrap', background: '#1f2937', padding: '4px 10px', borderRadius: '20px' }}>
                  {sentiment.emoji} {sentiment.label}
                </span>
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
}