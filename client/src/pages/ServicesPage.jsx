import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, ShieldCheck, Wrench, SearchCheck, HardHat, Droplets } from 'lucide-react';
import { detailedServices, executionFlow } from '../data/siteContent';
import PlidcoPartnerBanner from '../components/PlidcoPartnerBanner';

const icons = [Wrench, ShieldCheck, SearchCheck, HardHat, Droplets];

export default function ServicesPage() {
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow">Engineering &amp; Field Capabilities</span>
          <h1>Our Services</h1>
          <p>
            Comprehensive pipeline maintenance support: Repair Clamp Supply, Workshop Clamp Refurbishment, Installation
            Inspection, On-Site Supervision, and Chemical Injection Pump Supply.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container" style={{ display: 'grid', gap: '32px' }}>
          <PlidcoPartnerBanner />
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
                    Request Quotation <ArrowRight size={16} />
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

                {srv.id === 'clamp-refurbishment' && (
                  <div style={{ marginTop: '26px' }}>
                    <h3 style={{ fontSize: '16px', marginBottom: '12px', color: '#F97316' }}>
                      Refurbishment Facility — PLIDCO® Authorised Refurbishment Service Centre
                    </h3>
                    <div className="grid-3" style={{ gap: '14px' }}>
                      {[
                        ['/images/refurb-1.jpg', 'PLIDCO Authorised Refurbishment Service Centre Exterior'],
                        ['/images/refurb-2.jpg', 'Main Refurbishment Workshop Bay'],
                        ['/images/refurb-3.jpg', 'Dedicated Sandblasting Area'],
                        ['/images/refurb-4.jpg', 'Dedicated Coating & Painting Area'],
                        ['/images/refurb-5.jpg', 'Controlled Parts & Seal Storage'],
                        ['/images/refurb-6.jpg', 'Forklift & Material Handling Bay']
                      ].map(([src, label]) => (
                        <div
                          key={src}
                          style={{
                            borderRadius: '10px',
                            overflow: 'hidden',
                            border: '1px solid var(--border-color)',
                            background: 'var(--bg-subtle)'
                          }}
                        >
                          <img
                            src={src}
                            alt={label}
                            style={{ width: '100%', height: '190px', objectFit: 'cover', display: 'block' }}
                          />
                          <div style={{ padding: '8px 12px', fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)' }}>
                            {label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section className="section-pad" style={{ background: 'var(--bg-subtle)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Execution Workflow</span>
            <h2 className="section-title">Project Execution Flow</h2>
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
