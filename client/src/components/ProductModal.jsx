import { Link } from 'react-router-dom';
import { X, CheckCircle2, ArrowRight, FileText } from 'lucide-react';
import { useEffect, useState } from 'react';
import { productCategoryDisplayNames } from '../data/siteContent';

export default function ProductModal({ product, onClose }) {
  const images =
    product && Array.isArray(product.gallery) && product.gallery.length > 0
      ? product.gallery
      : product?.image_url
        ? [product.image_url]
        : [];
  const [activeIdx, setActiveIdx] = useState(0);
  const hasGallery = images.length > 1;

  useEffect(() => {
    setActiveIdx(0);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return undefined;

    const preventModalCopy = (event) => {
      if (
      event.key.toLowerCase() === 'printscreen' ||
        (event.ctrlKey && ['c', 's', 'u', 'p'].includes(event.key.toLowerCase())) ||
        (event.metaKey && ['c', 's', 'u', 'p'].includes(event.key.toLowerCase()))
      ) {
        event.preventDefault();
      }
    };

    document.addEventListener('keydown', preventModalCopy);
    return () => document.removeEventListener('keydown', preventModalCopy);
  }, [product]);

  if (!product) return null;

  const currentImg = images[activeIdx] || product.image_url;
  const isLogoImage = Boolean(!hasGallery && currentImg && (currentImg.includes('logo') || currentImg.includes('texsteam')));
  const isFullPhoto = Boolean(
    currentImg &&
    (currentImg.includes('authorised-refurbishment-centre') ||
      currentImg.includes('ecitb-training') ||
      currentImg.includes('plidco-authorised-refurbishment-exterior-v2') ||
      currentImg.includes('plidco-authorised-refurbishment-exterior-v3') ||
      currentImg.includes('plidco-authorised-refurbishment-exterior-v4') ||
      currentImg.includes('about-plidco-facility'))
  );

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      onContextMenu={(e) => e.preventDefault()}
      onCopy={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
    >
      <div className="modal-box" onClick={(e) => e.stopPropagation()} onContextMenu={(e) => e.preventDefault()}>
        <div
          style={{
            position: 'relative',
            height: isLogoImage ? '230px' : '300px',
            background: isLogoImage
              ? '#0E2344'
              : '#071B34',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end'
          }}
        >
          {!isLogoImage && (
            <>
              <img
                src={currentImg}
                alt={product.name}
                draggable="false"
                onContextMenu={(e) => e.preventDefault()}
                onDragStart={(e) => e.preventDefault()}
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: isFullPhoto ? 'contain' : 'cover',
                  background: isFullPhoto ? '#071B34' : '#071B34',
                  pointerEvents: 'none'
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(7,27,52,0.9) 0%, rgba(7,27,52,0.18) 55%)',
                  pointerEvents: 'none'
                }}
              />
            </>
          )}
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
                src={currentImg}
                alt={product.name}
                draggable="false"
                onContextMenu={(e) => e.preventDefault()}
                onDragStart={(e) => e.preventDefault()}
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
              {productCategoryDisplayNames[product.category] || product.category}
              {product.sub_category ? ` • ${product.sub_category}` : ''}
            </span>
            <h2 style={{ fontSize: '26px', fontWeight: 800 }}>{product.name}</h2>
          </div>
        </div>

        <div style={{ padding: '28px' }}>
          {images.length > 1 && (
            <div style={{ marginBottom: '22px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(96px, 1fr))', gap: '10px' }}>
                {images.map((src, idx) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    style={{
                      padding: 0,
                      borderRadius: '8px',
                      overflow: 'hidden',
                      border: idx === activeIdx ? '3px solid #F97316' : '1px solid var(--border-color)',
                      cursor: 'pointer',
                      height: '72px',
                      background: 'transparent'
                    }}
                  >
                    <img
                      src={src}
                      alt={product.name}
                      draggable="false"
                      onContextMenu={(e) => e.preventDefault()}
                      onDragStart={(e) => e.preventDefault()}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                  </button>
                ))}
              </div>
            </div>
          )}

          <p style={{ color: 'var(--text-muted)', marginBottom: '24px', fontSize: '15px' }}>
            {product.full_description}
          </p>

          <div className="grid-2" style={{ gap: '20px', marginBottom: '26px' }}>
            <div>
              <h4 style={{ fontSize: '15px', marginBottom: '10px', color: 'var(--text-main)' }}>Key Features &amp; Scope</h4>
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
