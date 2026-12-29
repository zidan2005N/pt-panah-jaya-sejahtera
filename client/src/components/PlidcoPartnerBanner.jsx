import { ExternalLink } from 'lucide-react';
import { companyInfo } from '../data/siteContent';

export default function PlidcoPartnerBanner({ compact = false }) {
  const resourcesHref = companyInfo.plidcoResourcesUrl;
  const refurbHref = companyInfo.plidcoRefurbishmentUrl;
  const texsteamHref = companyInfo.texsteamCatalogUrl;

  if (compact) {
    return (
      <div style={{ marginTop: '16px', display: 'grid', gap: '8px' }}>
        <div className="partner-resources-heading" style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#F97316' }}>
          Official Product &amp; Refurbishment Resources
        </div>
        <div className="partner-resources-logos" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
          <a
            className="partner-resources-link"
            href={resourcesHref}
            target="_blank"
            rel="noopener noreferrer"
            title="Visit PLIDCO® Product Resources"
            style={{
              background: '#ffffff',
              padding: '6px 10px',
              borderRadius: '6px',
              display: 'inline-flex',
              alignItems: 'center'
            }}
          >
            <img
              className="partner-resources-logo"
              src="/images/plidco-logo-hd.png"
              alt="PLIDCO®"
              style={{ height: '20px', width: 'auto', display: 'block' }}
            />
          </a>
          <a
            className="partner-resources-link"
            href={refurbHref}
            target="_blank"
            rel="noopener noreferrer"
            title="PLIDCO® Authorised Refurbishment Service Centre — View Refurbishing Services"
            style={{
              background: '#ffffff',
              padding: '6px 10px',
              borderRadius: '6px',
              display: 'inline-flex',
              alignItems: 'center'
            }}
          >
            <img
              className="partner-resources-logo"
              src="/images/plidco-authorised-refurbishment.png"
              alt="PLIDCO® Authorised Refurbishment Service Centre"
              style={{ height: '20px', width: 'auto', display: 'block' }}
            />
          </a>
          <a
            className="partner-resources-link"
            href={texsteamHref}
            target="_blank"
            rel="noopener noreferrer"
            title="Texsteam™ Chemical Injection Pump — Product Guide PDF"
            style={{
              background: '#ffffff',
              padding: '5px 10px',
              borderRadius: '6px',
              display: 'inline-flex',
              alignItems: 'center'
            }}
          >
            <img
              className="partner-resources-logo"
              src="/images/texsteam-logo-hd.png"
              alt="Texsteam Chemical Injection Pump"
              style={{ height: '22px', width: 'auto', display: 'block' }}
            />
          </a>
        </div>
      </div>
    );
  }

  return (
    <div
      className="card partner-banner"
      style={{
        padding: '24px 28px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '20px',
        borderLeft: '5px solid #F97316'
      }}
    >
      <div>
        <div
          style={{
            fontSize: '11px',
            fontWeight: 700,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: '#F97316',
            marginBottom: '4px'
          }}
        >
          Authorized Principal &amp; Service Center
        </div>
        <h3 style={{ fontSize: '18px', marginBottom: '4px' }}>
          PLIDCO® Pipeline Repair &amp; TEXSTEAM™ Chemical Injection Systems
        </h3>
        <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
          Click the logos to access official PLIDCO® Product Resources, Refurbishing Services, and Texsteam™ Pump PDF.
        </p>
      </div>

      <div className="partner-banner-logos" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '14px' }}>
        <a
          className="partner-banner-link"
          href={resourcesHref}
          target="_blank"
          rel="noopener noreferrer"
          title="Open PLIDCO® Product Resources"
          style={{
            background: '#ffffff',
            border: '1px solid #e2e8f0',
            borderRadius: '10px',
            padding: '12px 18px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            boxShadow: '0 2px 8px rgba(14,35,68,0.06)',
            transition: 'transform 0.2s ease, box-shadow 0.2s ease'
          }}
        >
          <img
            className="partner-banner-logo"
            src="/images/plidco-logo-hd.png"
            alt="PLIDCO® Logo"
            style={{ height: '34px', width: 'auto', display: 'block' }}
          />
          <ExternalLink size={14} color="#64748b" />
        </a>

        <a
          className="partner-banner-link"
          href={refurbHref}
          target="_blank"
          rel="noopener noreferrer"
          title="Open PLIDCO® Refurbishing Services"
          style={{
            background: '#ffffff',
            border: '1px solid #e2e8f0',
            borderRadius: '10px',
            padding: '12px 18px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            boxShadow: '0 2px 8px rgba(14,35,68,0.06)',
            transition: 'transform 0.2s ease, box-shadow 0.2s ease'
          }}
        >
          <img
            className="partner-banner-logo"
            src="/images/plidco-authorised-refurbishment.png"
            alt="PLIDCO® Authorised Refurbishment Service Centre"
            style={{ height: '26px', width: 'auto', maxWidth: '100%', display: 'block', objectFit: 'contain' }}
          />
          <ExternalLink size={14} color="#64748b" />
        </a>

        <a
          className="partner-banner-link"
          href={texsteamHref}
          target="_blank"
          rel="noopener noreferrer"
          title="Open Texsteam Chemical Injection Pump Guide (PDF)"
          style={{
            background: '#ffffff',
            border: '1px solid #e2e8f0',
            borderRadius: '10px',
            padding: '10px 16px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            boxShadow: '0 2px 8px rgba(14,35,68,0.06)',
            transition: 'transform 0.2s ease, box-shadow 0.2s ease'
          }}
        >
          <img
            className="partner-banner-logo"
            src="/images/texsteam-logo-hd.png"
            alt="Texsteam Chemical Injection Pump"
            style={{ height: '38px', width: 'auto', display: 'block' }}
          />
          <ExternalLink size={14} color="#64748b" />
        </a>
      </div>
    </div>
  );
}
