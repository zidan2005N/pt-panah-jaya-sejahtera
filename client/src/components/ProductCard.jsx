import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';
import { productCategoryDisplayNames } from '../data/siteContent';

export default function ProductCard({ product, onSelect, showDetails = false }) {
  const categoryDisplayName = productCategoryDisplayNames[product.category] || product.category;
  const images =
    Array.isArray(product.gallery) && product.gallery.length > 0
      ? product.gallery
      : product.image_url
        ? [product.image_url]
        : [];
  const [imgIdx, setImgIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const currentImg = images[imgIdx] || product.image_url;
  const hasGallery = images.length > 1;
  const isLogoImage = Boolean(!hasGallery && currentImg && (currentImg.includes('logo') || currentImg.includes('texsteam')));
  const isFullPhoto = Boolean(
    currentImg &&
    (currentImg.includes('authorised-refurbishment-centre') ||
      currentImg.includes('ecitb-training') ||
      currentImg.includes('plidco-authorised-refurbishment-exterior-v2') ||
      currentImg.includes('plidco-authorised-refurbishment-exterior-v3') ||
      currentImg.includes('plidco-authorised-refurbishment-exterior-v4') ||
      currentImg.includes('plidco-authorised-refurbishment-certificate') ||
      currentImg.includes('plidco-authorised-refurbishment-team') ||
      currentImg.includes('about-plidco-facility'))
  );

  useEffect(() => {
    if (!hasGallery || isHovered) return undefined;
    const timer = setInterval(() => {
      setImgIdx((prev) => (prev + 1) % images.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [hasGallery, isHovered, images.length]);

  const prevImage = (e) => {
    e.stopPropagation();
    setImgIdx((prev) => (prev - 1 + images.length) % images.length);
  };

  const nextImage = (e) => {
    e.stopPropagation();
    setImgIdx((prev) => (prev + 1) % images.length);
  };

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
        height: showDetails ? '210px' : '195px',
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
          {categoryDisplayName}
        </span>
        {product.sub_category && (
          <span style={{ fontSize: '11px', color: '#475569', fontWeight: 700 }}>{product.sub_category}</span>
        )}
      </div>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: '8px' }}>
        <img
          src={currentImg}
          alt={product.name}
          draggable="false"
          onContextMenu={(e) => e.preventDefault()}
          onDragStart={(e) => e.preventDefault()}
          style={{ maxHeight: '112px', maxWidth: '100%', objectFit: 'contain', display: 'block' }}
        />
      </div>
    </a>
  ) : (
    <div
      onClick={() => onSelect(product)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        position: 'relative',
        height: showDetails ? '220px' : '205px',
        padding: isFullPhoto ? '14px' : '14px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        cursor: 'pointer',
        overflow: 'hidden',
        backgroundColor: isFullPhoto ? '#071B34' : '#071B34'
      }}
    >
      {images.map((src, idx) => (
        <img
          key={src}
          src={src}
          alt={`${product.name} ${idx + 1}`}
          draggable="false"
          onContextMenu={(e) => e.preventDefault()}
          onDragStart={(e) => e.preventDefault()}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: isFullPhoto || currentImg.includes('logo') || currentImg.includes('texsteam') ? 'contain' : 'cover',
            opacity: idx === imgIdx ? 1 : 0,
            transition: 'opacity 0.55s ease',
            pointerEvents: 'none'
          }}
        />
      ))}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, rgba(7,27,52,0.82) 0%, rgba(7,27,52,0.12) 55%)',
          pointerEvents: 'none'
        }}
      />

      <div style={{ position: 'relative', zIndex: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
        <span />
      </div>

      {hasGallery && (
        <>
          <button
            type="button"
            onClick={prevImage}
            aria-label="Previous photo"
            style={{
              position: 'absolute',
              zIndex: 2,
              left: '10px',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              border: 'none',
              background: 'rgba(7, 27, 52, 0.75)',
              color: '#fff',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={nextImage}
            aria-label="Next photo"
            style={{
              position: 'absolute',
              zIndex: 2,
              right: '10px',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              border: 'none',
              background: 'rgba(7, 27, 52, 0.75)',
              color: '#fff',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
          >
            <ChevronRight size={18} />
          </button>
        </>
      )}

      <div style={{ position: 'relative', zIndex: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '8px' }}>
        <span className="badge" style={{ background: '#F97316', color: '#fff' }}>
          {categoryDisplayName}
        </span>
        {hasGallery ? (
          <div style={{ display: 'flex', gap: '5px' }} onClick={(e) => e.stopPropagation()}>
            {images.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Photo ${idx + 1}`}
                onClick={() => setImgIdx(idx)}
                style={{
                  width: idx === imgIdx ? '16px' : '7px',
                  height: '7px',
                  borderRadius: '999px',
                  border: 'none',
                  background: idx === imgIdx ? '#F97316' : 'rgba(255,255,255,0.65)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              />
            ))}
          </div>
        ) : (
          showDetails &&
          product.sub_category && (
            <span style={{ fontSize: '11px', color: '#e2e8f0', fontWeight: 600 }}>{product.sub_category}</span>
          )
        )}
      </div>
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
        <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '18px', flex: 1 }}>
          {product.short_description}
        </p>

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
              {showDetails ? 'Details' : 'View Details'}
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
