import { Link } from 'react-router-dom';
import { X, CheckCircle2, Gauge, Ruler, Thermometer, ShieldCheck, ArrowRight, FileText } from 'lucide-react';

export default function ProductModal({ product, onClose }) {
  if (!product) return null;

  const isLogoImage = Boolean(product.image_url && product.image_url.startsWith('/images/'));

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            position: 'relative',
            height: isLogoImage ? '230px' : '240px',
            background: isLogoImage
              ? '#0E2344'
              : `linear-gradient(to top, rgba(7,27,52,0.92), rgba(7,27,52,0.35)), url('${product.image_url}') center/cover`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end'
          }}
        >
          {isLogoImage && (
            <div
              style={{
                background: '#ffffff',
                padding: '18px 24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flex: 1
              }}
            >
              <img
                src={product.image_url}
                alt={product.name}
                style={{ maxHeight: '95px', maxWidth: '100%', objectFit: 'contain' }}
              />
            </div>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product modal"
            style={{
              position: 'absolute',
              top: '16px',
              right: '16px',
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              border: 'none',
              background: 'rgba(15, 23, 42, 0.75)',
              color: '#fff',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
          >
            <X size={18} />
          </button>
          <div
            style={
              isLogoImage
                ? { padding: '14px 24px 16px', color: '#fff' }
                : { position: 'absolute', bottom: '20px', left: '24px', right: '24px', color: '#fff' }
            }
          >
            <span className="badge badge-orange" style={{ marginBottom: '8px', background: '#F97316', color: '#fff' }}>
              {product.category} {product.sub_category ? `• ${product.sub_category}` : ''}
            </span>
            <h2 style={{ fontSize: '26px', fontWeight: 800 }}>{product.name}</h2>
          </div>
        </div>

        <div style={{ padding: '28px' }}>
          <p style={{ color: 'var(--text-muted)', marginBottom: '24px', fontSize: '15px' }}>
            {product.full_description}
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
              gap: '12px',
              marginBottom: '24px'
            }}
          >
            {[
              [Gauge, 'Pressure Rating', product.pressure_rating],
              [Ruler, 'Size / Flow Range', product.size_range],
              [Thermometer, 'Temp. Range', product.temperature_range],
              [ShieldCheck, 'Codes & Standards', product.standards]
            ].map(([Icon, label, value]) => (
              <div
                key={label}
                style={{
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '10px',
                  padding: '12px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#F97316', fontWeight: 700 }}>
                  <Icon size={14} /> {label}
                </div>
                <div style={{ fontSize: '13px', fontWeight: 600, marginTop: '4px' }}>{value || 'Standard'}</div>
              </div>
            ))}
          </div>

          <div className="grid-2" style={{ gap: '20px', marginBottom: '26px' }}>
            <div>
              <h4 style={{ fontSize: '15px', marginBottom: '10px', color: 'var(--text-main)' }}>Key Engineering Features</h4>
              <ul className="check-list">
                {(product.features || []).map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={16} color="#F97316" style={{ flexShrink: 0 }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 style={{ fontSize: '15px', marginBottom: '10px', color: 'var(--text-main)' }}>Typical Applications</h4>
              <ul className="check-list">
                {(product.applications || []).map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={16} color="#10b981" style={{ flexShrink: 0 }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '12px',
              paddingTop: '18px',
              borderTop: '1px solid var(--border-color)'
            }}
          >
            <button type="button" className="btn btn-outline" onClick={onClose}>
              Close
            </button>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {product.datasheet_url && (
                <a
                  href={product.datasheet_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-navy"
                >
                  <FileText size={16} /> Open Product PDF
                </a>
              )}
              <Link
                to={`/contact?product=${encodeURIComponent(product.name)}`}
                className="btn btn-primary"
                onClick={onClose}
              >
                Request Quotation for This Product <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
