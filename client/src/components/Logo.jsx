export default function Logo({ lightText = true }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '12px' }}>
      <svg
        width="40"
        height="40"
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="PT. Panah Jaya Sejahtera Logo"
      >
        <rect width="44" height="44" rx="10" fill="#0E2344" stroke="#F97316" strokeWidth="1.5" />
        {/* Pipeline ring */}
        <circle cx="22" cy="22" r="12" stroke="#E5E7EB" strokeWidth="3" strokeDasharray="52 14" />
        {/* Stylized Panah (Arrow) */}
        <path
          d="M14 27L28 15M28 15H19M28 15V24"
          stroke="#F97316"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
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
