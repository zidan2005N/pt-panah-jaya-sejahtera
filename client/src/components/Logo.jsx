export default function Logo({ lightText = true }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '12px' }}>
      <div
        style={{
          background: '#ffffff',
          borderRadius: '10px',
          padding: '4px 6px',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)',
          border: '1px solid rgba(249, 115, 22, 0.45)',
          flexShrink: 0
        }}
      >
        <img
          src="/images/pjs-logo.jpg"
          alt="PT. Panah Jaya Sejahtera Logo"
          style={{ height: '42px', width: 'auto', display: 'block', objectFit: 'contain' }}
        />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.12, whiteSpace: 'nowrap' }}>
        <span
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 800,
            fontSize: '17px',
            letterSpacing: '0.02em',
            color: lightText ? '#FFFFFF' : '#0E2344'
          }}
        >
          PANAH <span style={{ color: '#F97316' }}>JAYA</span>
        </span>
        <span
          style={{
            fontSize: '10px',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: lightText ? '#94A3B8' : '#475569',
            fontWeight: 600
          }}
        >
          PT. Panah Jaya Sejahtera
        </span>
      </div>
    </div>
  );
}
