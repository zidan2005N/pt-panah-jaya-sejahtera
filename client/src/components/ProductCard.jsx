import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';

export default function ProductCard({ product, onSelect, showDetails = false }) {
  const isLogoImage = Boolean(product.image_url && product.image_url.startsWith('/images/'));

  const mediaHeader = isLogoImage ? (
    <a
      href={product.datasheet_url || '#'}
      target={product.datasheet_url ? '_blank' : undefined}
      rel={product.datasheet_url ? 'noopener noreferrer' : undefined}
      onClick={(e) => {
        if (!product.datasheet_url) {
          e.preventDefault();
          onSelect(product);
        }
      }}
      title={product.datasheet_url ? `Open ${product.name} PDF` : product.name}
      style={{
        height: showDetails ? '200px' : '190px',
        background: '#ffffff',
        borderBottom: '1px solid var(--border-color)',
        padding: '18px 20px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
        <span className="badge" style={{ background: '#F97316', color: '#fff' }}>
          {product.category}
        </span>
        {product.sub_category && (
          <span style={{ fontSize: '11px', color: '#475569', fontWeight: 700 }}>{product.sub_category}</span>
        )}
      </div>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: '8px' }}>
        <img
          src={product.image_url}
          alt={product.name}
          style={{ maxHeight: '112px', maxWidth: '100%', objectFit: 'contain', display: 'block' }}
        />
      </div>
    </a>
  ) : (
    <div
      style={{
        height: showDetails ? '200px' : '190px',
        background: `linear-gradient(to top, rgba(7,27,52,0.86), rgba(7,27,52,0.12)), url('${product.image_url}') center/cover`,
        padding: '16px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-end'
      }}
    >
      <span className="badge" style={{ background: '#F97316', color: '#fff' }}>
        {product.category}
      </span>
      {showDetails && product.sub_category && (
        <span style={{ fontSize: '11px', color: '#e2e8f0', fontWeight: 600 }}>{product.sub_category}</span>
      )}
    </div>
  );

  return (
    <div className="card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      {mediaHeader}
      <div style={{ padding: '22px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <h3 style={{ fontSize: '18px', marginBottom: '8px' }}>
          {product.datasheet_url ? (
            <a
              href={product.datasheet_url}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'inherit', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
              title={`Open ${product.name} PDF`}
            >
              <span>{product.name}</span>
              <ExternalLink size={15} color="#F97316" style={{ flexShrink: 0 }} />
            </a>
          ) : (
            product.name
          )}
        </h3>
        <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '16px', flex: 1 }}>
          {product.short_description}
        </p>
        <div
          style={{
            background: 'var(--bg-subtle)',
            borderRadius: '8px',
            padding: '10px 12px',
            fontSize: '12px',
            marginBottom: '16px',
            display: 'grid',
            gap: '4px'
          }}
        >
          <div><strong>Pressure:</strong> {product.pressure_rating}</div>
          <div><strong>{showDetails ? 'Size / Flow:' : 'Range:'}</strong> {product.size_range}</div>
          {showDetails && <div><strong>Standards:</strong> {product.standards}</div>}
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {product.datasheet_url ? (
            <a
              href={product.datasheet_url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
              style={{ flex: 1, padding: '10px 12px', fontSize: '13px' }}
            >
              View Product PDF <ExternalLink size={14} />
            </a>
          ) : (
            <button
              type="button"
              className="btn btn-outline"
              style={{ flex: 1, padding: '10px 12px', fontSize: '13px' }}
              onClick={() => onSelect(product)}
            >
              {showDetails ? 'Specs' : 'View Technical Specs'}
            </button>
          )}
          {showDetails && (
            <Link
              to={`/contact?product=${encodeURIComponent(product.name)}`}
              className="btn btn-primary"
              style={{ flex: 1, padding: '10px 12px', fontSize: '13px' }}
            >
              Quote <ArrowRight size={14} />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
