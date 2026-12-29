import { Link } from 'react-router-dom';
import { Mail, Phone, Globe, MapPin } from 'lucide-react';
import Logo from './Logo';
import PlidcoPartnerBanner from './PlidcoPartnerBanner';
import { companyInfo } from '../data/siteContent';
import { useLanguage } from '../contexts/LanguageContext';

export default function Footer() {
  const { language } = useLanguage();
  return (
    <footer
      style={{
        background: '#061529',
        color: '#cbd5e1',
        borderTop: '4px solid #F97316',
        paddingTop: '64px',
        paddingBottom: '28px'
      }}
    >
      <div className="container">
        <div
          className="footer-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '36px',
            paddingBottom: '44px',
            borderBottom: '1px solid rgba(255,255,255,0.1)'
          }}
        >
          <div>
            <Logo lightText />
            <p style={{ marginTop: '16px', fontSize: '14px', color: '#94a3b8' }}>
              {language === 'id'
                ? 'Mitra tepercaya untuk integritas pipa, chemical injection, dan solusi sambungan mekanik. Mendukung fasilitas Oil & Gas, Petrokimia, LNG, Pembangkitan Tenaga, dan industri di Indonesia.'
                : `${companyInfo.positioning}. Supporting Oil & Gas, Petrochemical, LNG, Power Generation, and Industrial facilities across Indonesia.`}
            </p>
            <p style={{ marginTop: '12px', fontSize: '13px', fontStyle: 'italic', color: '#fdba74' }}>
              &ldquo;{companyInfo.tagline}&rdquo;
            </p>
            <PlidcoPartnerBanner compact />
          </div>

          <div>
            <h4 style={{ color: '#fff', fontSize: '15px', marginBottom: '14px' }}>
              {language === 'id' ? 'Navigasi' : 'Navigation'}
            </h4>
            <ul style={{ listStyle: 'none', display: 'grid', gap: '8px', fontSize: '14px' }}>
              <li><Link to="/">{language === 'id' ? 'Beranda' : 'Home'}</Link></li>
              <li><Link to="/about">{language === 'id' ? 'Tentang Kami' : 'About Us'}</Link></li>
              <li><Link to="/products">{language === 'id' ? 'Katalog Produk' : 'Products Catalog'}</Link></li>
              <li><Link to="/services">{language === 'id' ? 'Layanan & Kemampuan' : 'Services & Capabilities'}</Link></li>
              <li><Link to="/projects">{language === 'id' ? 'Portofolio Proyek' : 'Project Portfolio'}</Link></li>
              <li><Link to="/downloads">{language === 'id' ? 'Pusat Unduhan' : 'Download Center'}</Link></li>
            </ul>
          </div>

          <div>
            <h4 style={{ color: '#fff', fontSize: '15px', marginBottom: '14px' }}>
              {language === 'id' ? 'Solusi Utama' : 'Core Solutions'}
            </h4>
            <ul style={{ listStyle: 'none', display: 'grid', gap: '8px', fontSize: '14px', color: '#94a3b8' }}>
              <li><Link to="/products?category=Repair+Clamps">Pipeline Repair Clamps</Link></li>
              <li><Link to="/services#clamp-refurbishment">Clamp Refurbishment</Link></li>
              <li><Link to="/services#installation-inspection">Installation Inspection</Link></li>
              <li><Link to="/products?category=Chemical+Injection+Pumps">Chemical Injection Pumps</Link></li>
              <li><Link to="/products?category=Torque+Wrench+%26+ECITB">Rental Bolting Equipment &amp; ECITB Approved Provider.</Link></li>
            </ul>
          </div>

          <div>
            <h4 style={{ color: '#fff', fontSize: '15px', marginBottom: '14px' }}>
              {language === 'id' ? 'Kontak Kantor' : 'Contact Office'}
            </h4>
            <ul style={{ listStyle: 'none', display: 'grid', gap: '10px', fontSize: '14px' }}>
              <li style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                <MapPin size={16} color="#F97316" style={{ flexShrink: 0, marginTop: '3px' }} />
                <span style={{ whiteSpace: 'pre-line' }}>{companyInfo.location}</span>
              </li>
              <li style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <Mail size={16} color="#F97316" />
                <a href={`mailto:${companyInfo.email}`}>{companyInfo.email}</a>
              </li>
              <li style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <Globe size={16} color="#F97316" />
                <span>{companyInfo.website}</span>
              </li>
              <li style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <Phone size={16} color="#F97316" />
                <span>{companyInfo.phone}</span>
              </li>
            </ul>
          </div>
        </div>

        <div
          style={{
            paddingTop: '22px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            fontSize: '13px',
            color: '#94a3b8'
          }}
        >
          <span>© 2026 PT. Panah Jaya Sejahtera. All Rights Reserved.</span>
          <Link to="/admin" style={{ color: '#cbd5e1', fontWeight: 500 }}>
            Internal RFQ &amp; Database Portal →
          </Link>
        </div>
      </div>
    </footer>
  );
}
