import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, ShieldCheck, Wrench, SearchCheck, HardHat, Droplets } from 'lucide-react';
import { detailedServices, executionFlow } from '../data/siteContent';
import PlidcoPartnerBanner from '../components/PlidcoPartnerBanner';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../data/translations';

const icons = [Wrench, ShieldCheck, SearchCheck, HardHat, Droplets];

const refurbishmentFacilityImages = [
  {
    src: '/images/plidco-authorised-refurbishment-exterior-v4.jpg',
    title: 'PLIDCO Authorised Refurbishment Service Centre Exterior'
  },
  { src: '/images/refurb-2.jpg', title: 'Main Refurbishment Workshop Bay' },
  { src: '/images/refurb-3.jpg', title: 'Dedicated Sandblasting Area' },
  { src: '/images/refurb-4.jpg', title: 'Dedicated Coating & Painting Area' },
  { src: '/images/refurb-5.jpg', title: 'Controlled Parts & Seal Storage' },
  { src: '/images/refurb-6.jpg', title: 'Forklift & Material Handling Bay' }
];

export default function ServicesPage() {
  const { language } = useLanguage();
  const t = translations[language];
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow">{t.servicesEyebrow}</span>
          <h1>{t.servicesTitle}</h1>
          <p>
            {t.servicesDesc}
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container" style={{ display: 'grid', gap: '32px' }}>
          <PlidcoPartnerBanner />
          <div className="card" style={{ padding: '28px', borderTop: '4px solid #F97316' }}>
            <div className="section-header" style={{ marginBottom: '24px' }}>
              <span className="section-eyebrow">{language === 'id' ? 'Fasilitas Refurbishment' : 'Refurbishment Facility'}</span>
              <h2 className="section-title">{t.facilityTitle}</h2>
            </div>
            <div className="grid-3" style={{ gap: '16px' }}>
              {refurbishmentFacilityImages.map((image, index) => (
                <div key={image.src} className="card" style={{ overflow: 'hidden', borderRadius: '10px' }}>
                  <div
                    style={{
                      height: '180px',
                      padding: index === 0 ? '8px' : '0',
                      background: index === 0 ? '#F8FAFC' : '#071B34',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <img
                      src={image.src}
                      alt={image.title}
                      draggable="false"
                      onContextMenu={(e) => e.preventDefault()}
                      onDragStart={(e) => e.preventDefault()}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain',
                        objectPosition: 'center',
                        display: 'block'
                      }}
                    />
                  </div>
                  <div style={{ padding: '12px 14px', fontSize: '13px', fontWeight: 700, color: '#1e293b' }}>
                    {image.title}
                  </div>
                </div>
              ))}
            </div>
          </div>
          {detailedServices.map((srv, idx) => {
            const Icon = icons[idx] || Wrench;
            return (
              <div
                key={srv.id}
                id={srv.id}
                className="card"
                style={{ padding: '36px', borderLeft: '6px solid #F97316', scrollMarginTop: '110px' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px', marginBottom: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div
                      style={{
                        width: '54px',
                        height: '54px',
                        borderRadius: '12px',
                        background: 'rgba(249, 115, 22, 0.14)',
                        color: '#F97316',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <Icon size={26} />
                    </div>
                    <div>
                      <span className="badge badge-orange">Service {srv.number}</span>
                      <h2 style={{ fontSize: '26px', marginTop: '4px' }}>{srv.title}</h2>
                      <div style={{ color: '#F97316', fontWeight: 700, fontSize: '15px' }}>{srv.headline}</div>
                    </div>
                  </div>
                  <Link to={`/contact?service=${encodeURIComponent(srv.title)}`} className="btn btn-primary">
                    {t.serviceQuotation} <ArrowRight size={16} />
                  </Link>
                </div>

                <p style={{ color: 'var(--text-muted)', marginBottom: '24px', maxWidth: '880px' }}>{srv.summary}</p>

                <div className="grid-2" style={{ gap: '24px' }}>
                  <div style={{ background: 'var(--bg-subtle)', padding: '22px', borderRadius: '12px' }}>
                    <h3 style={{ fontSize: '16px', marginBottom: '14px', color: '#F97316' }}>{srv.itemsTitle}</h3>
                    <ul className="check-list">
                      {srv.items.map((item) => (
                        <li key={item}>
                          <CheckCircle2 size={16} color="#F97316" style={{ flexShrink: 0 }} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div style={{ background: 'var(--bg-subtle)', padding: '22px', borderRadius: '12px' }}>
                    <h3 style={{ fontSize: '16px', marginBottom: '14px', color: '#10b981' }}>{srv.benefitsTitle}</h3>
                    <ul className="check-list">
                      {srv.benefits.map((item) => (
                        <li key={item}>
                          <ShieldCheck size={16} color="#10b981" style={{ flexShrink: 0 }} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="section-pad" style={{ background: 'var(--bg-subtle)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">{language === 'id' ? 'Alur Pelaksanaan' : 'Execution Workflow'}</span>
            <h2 className="section-title">{t.executionTitle}</h2>
          </div>
          <div className="grid-3">
            {executionFlow.map((step) => (
              <div key={step.step} className="card" style={{ padding: '24px' }}>
                <span className="badge badge-orange" style={{ marginBottom: '10px' }}>{step.step}</span>
                <h3 style={{ fontSize: '18px', marginBottom: '8px' }}>{step.title}</h3>
                <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
