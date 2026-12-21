import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, ShieldCheck, Target, Compass } from 'lucide-react';
import { whyChoosePjs, industriesServed } from '../data/siteContent';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../data/translations';

export default function AboutPage() {
  const { language } = useLanguage();
  const t = translations[language];
  const coreSolutions = [
    {
      number: '01',
      title: 'PLIDCO Pipeline Repair & Maintenance',
      items: [
        'Pipeline repair clamps and sleeves',
        'Emergency pipeline repair solutions',
        'Authorized PLIDCO refurbishment services centre'
      ]
    },
    {
      number: '02',
      title: 'Texsteam Chemical Injection Pumps',
      items: [
        'Chemical injection pumps',
        'Supply spare parts',
        'Chemical dosing equipment'
      ]
    },
    {
      number: '03',
      title: 'Hydraulic Torque Wrench Rental',
      items: [
        'Hydraulic torque wrench rental and certified technician approved ECITB',
        'Flange and mechanical joint integrity services',
        'Industrial maintenance support'
      ]
    },
    {
      number: '04',
      title: 'ECITB Mechanical Joint Integrity Training',
      items: [
        'ECITB MJI Level 1 and Level 3,'
      ]
    }
  ];

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow">{t.corporate}</span>
          <h1>Reliable Solutions. Stronger Operations.</h1>
          <p>{language === 'id' ? 'Tentang PT Panah Jaya Sejahtera' : 'About PT Panah Jaya Sejahtera'}</p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container grid-2" style={{ gap: '48px', alignItems: 'center' }}>
          <div>
            <span className="section-eyebrow">{t.who}</span>
            <h2 className="section-title" style={{ textAlign: 'left' }}>
              {language === 'id'
                ? 'Mitra Tepercaya Anda untuk Integritas Pipa, Chemical Injection & Solusi Sambungan Mekanik.'
                : 'Your Trusted Partner in Pipeline Integrity, Chemical Injection & Mechanical Joint Solutions.'}
            </h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '16px' }}>
              {language === 'id'
                ? 'PT Panah Jaya Sejahtera (PJS) adalah pemasok peralatan industri dan penyedia layanan teknis Indonesia yang berspesialisasi dalam integritas pipa, sistem chemical injection, dan pemeliharaan sambungan mekanik.'
                : 'PT Panah Jaya Sejahtera (PJS) is an Indonesian industrial equipment supplier and technical service provider specializing in pipeline integrity, chemical injection systems, and mechanical joint maintenance.'}
            </p>
            <p style={{ color: 'var(--text-muted)', marginBottom: '22px' }}>
              {language === 'id'
                ? 'Kami menyediakan produk dan layanan teknis terintegrasi untuk operasi oil & gas onshore dan offshore, fasilitas petrokimia, serta aplikasi industri.'
                : 'We provide integrated products and technical services for onshore and offshore oil & gas operations, petrochemical facilities, and industrial applications.'}
            </p>
            <div style={{ marginBottom: '28px' }}>
              <h3 style={{ fontSize: '18px', marginBottom: '14px' }}>{t.fourSolutions}</h3>
              <div style={{ display: 'grid', gap: '10px' }}>
                {coreSolutions.map((solution) => (
                  <div key={solution.number} style={{ borderLeft: '3px solid #F97316', paddingLeft: '12px' }}>
                    <h4 style={{ fontSize: '14px', marginBottom: '6px' }}>
                      {solution.number}. {solution.title}
                    </h4>
                    <ul className="check-list" style={{ gap: '5px' }}>
                      {solution.items.map((item) => (
                        <li key={item} style={{ fontSize: '13px' }}>
                          <CheckCircle2 size={14} color="#F97316" style={{ flexShrink: 0 }} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '13px', marginTop: '12px' }}>
                ECITB&apos;s official standards include controlled bolting techniques for mechanical joints.
              </p>
            </div>
            <Link to="/contact" className="btn btn-primary">
              {language === 'id' ? 'Hubungi Tim Engineering Kami' : 'Connect With Our Engineering Team'} <ArrowRight size={16} />
            </Link>
          </div>

          <div style={{ display: 'grid', gap: '20px' }}>
            <div className="card" style={{ padding: '26px', borderLeft: '4px solid #F97316' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                <Target size={22} color="#F97316" />
                <h3 style={{ fontSize: '19px' }}>{t.mission}</h3>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
                To deliver fast-response, quality-certified pipeline repair products, refurbishment programs, inspection
                services, and precision chemical injection systems that reduce operational risk and maintenance cost.
              </p>
            </div>

            <div className="card" style={{ padding: '26px', borderLeft: '4px solid #0E2344' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                <Compass size={22} color="#F97316" />
                <h3 style={{ fontSize: '19px' }}>{t.vision}</h3>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
                To be Indonesia&apos;s most trusted integrated engineering partner for pipeline integrity management and
                industrial chemical injection solutions.
              </p>
            </div>

            <div className="card" style={{ padding: '26px', borderLeft: '4px solid #10b981' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                <ShieldCheck size={22} color="#10b981" />
                <h3 style={{ fontSize: '19px' }}>{t.qa}</h3>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
                Every clamp supply, refurbishment batch, and field inspection is backed by traceable Material Test
                Records, hydrotest verification, and documented QA/QC checklists.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad" style={{ background: 'var(--bg-subtle)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">{t.whyChoose}</span>
            <h2 className="section-title">{t.strengths}</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
            {whyChoosePjs.map((w) => (
              <div key={w.title} className="card" style={{ padding: '24px' }}>
                <h3 style={{ fontSize: '17px', marginBottom: '8px', color: '#F97316' }}>{w.title}</h3>
                <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Sectors</span>
            <h2 className="section-title">Industries We Support</h2>
          </div>
          <div className="grid-3">
            {industriesServed.map((ind) => (
              <div key={ind.name} className="card" style={{ padding: '24px' }}>
                <h3 style={{ fontSize: '18px', marginBottom: '8px' }}>{ind.name}</h3>
                <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>{ind.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
