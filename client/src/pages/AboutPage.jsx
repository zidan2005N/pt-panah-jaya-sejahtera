import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, ShieldCheck, Target, Compass } from 'lucide-react';
import { whyChoosePjs, industriesServed } from '../data/siteContent';

export default function AboutPage() {
  const coreSolutions = [
    {
      number: '01',
      title: 'PLIDCO Pipeline Repair & Maintenance',
      items: [
        'Pipeline repair clamps and sleeves',
        'Emergency pipeline repair solutions',
        'Authorized PLIDCO refurbishment services'
      ]
    },
    {
      number: '02',
      title: 'Texsteam Chemical Injection Pumps',
      items: [
        'Chemical injection pumps',
        'Replacement spare parts',
        'Chemical dosing equipment'
      ]
    },
    {
      number: '03',
      title: 'Hydraulic Torque Wrench Rental',
      items: [
        'Hydraulic torque wrench rental',
        'Equipment for controlled bolting',
        'Industrial maintenance support'
      ]
    },
    {
      number: '04',
      title: 'ECITB Mechanical Joint Integrity Technicians',
      items: [
        'ECITB MJI Level 1 and Level 3 personnel, as specified',
        'Controlled bolting support',
        'Flange and mechanical joint integrity services'
      ]
    }
  ];

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow">Corporate Overview</span>
          <h1>Reliable Solutions. Stronger Operations.</h1>
          <p>About PT Panah Jaya Sejahtera</p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container grid-2" style={{ gap: '48px', alignItems: 'center' }}>
          <div>
            <span className="section-eyebrow">Who We Are</span>
            <h2 className="section-title" style={{ textAlign: 'left' }}>
              Your Trusted Partner in Pipeline Integrity, Chemical Injection &amp; Mechanical Joint Solutions.
            </h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '16px' }}>
              PT Panah Jaya Sejahtera (PJS) is an Indonesian industrial equipment supplier and technical service provider
              specializing in pipeline integrity, chemical injection systems, and mechanical joint maintenance.
            </p>
            <p style={{ color: 'var(--text-muted)', marginBottom: '22px' }}>
              We provide integrated products and technical services for onshore and offshore oil &amp; gas operations,
              petrochemical facilities, and industrial applications.
            </p>
            <ul className="check-list" style={{ marginBottom: '28px' }}>
              {[
                'Integrated product supply & technical field service under one roof',
                'Workshop clamp refurbishment with hydrostatic test & MTR traceability',
                'Independent installation inspection & calibrated bolt torque validation',
                'API 675 & industrial chemical injection metering pump expertise'
              ].map((item) => (
                <li key={item}>
                  <CheckCircle2 size={18} color="#F97316" style={{ flexShrink: 0 }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link to="/contact" className="btn btn-primary">
              Connect With Our Engineering Team <ArrowRight size={16} />
            </Link>
          </div>

          <div style={{ display: 'grid', gap: '20px' }}>
            <div className="card" style={{ padding: '26px', borderLeft: '4px solid #F97316' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                <Target size={22} color="#F97316" />
                <h3 style={{ fontSize: '19px' }}>Our Mission</h3>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
                To deliver fast-response, quality-certified pipeline repair products, refurbishment programs, inspection
                services, and precision chemical injection systems that reduce operational risk and maintenance cost.
              </p>
            </div>

            <div className="card" style={{ padding: '26px', borderLeft: '4px solid #0E2344' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                <Compass size={22} color="#F97316" />
                <h3 style={{ fontSize: '19px' }}>Our Vision</h3>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
                To be Indonesia&apos;s most trusted integrated engineering partner for pipeline integrity management and
                industrial chemical injection solutions.
              </p>
            </div>

            <div className="card" style={{ padding: '26px', borderLeft: '4px solid #10b981' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                <ShieldCheck size={22} color="#10b981" />
                <h3 style={{ fontSize: '19px' }}>QA/QC &amp; Safety Commitment</h3>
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
            <span className="section-eyebrow">Our Four Core Solutions</span>
            <h2 className="section-title">Integrated Solutions for Critical Industrial Operations</h2>
          </div>
          <div className="grid-4 core-solutions-grid">
            {coreSolutions.map((solution) => (
              <div key={solution.number} className="card core-solution-card">
                <span className="core-solution-number">{solution.number}</span>
                <h3>{solution.title}</h3>
                <ul className="check-list">
                  {solution.items.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={16} color="#F97316" style={{ flexShrink: 0 }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="core-solutions-note">
            ECITB&apos;s official standards include controlled bolting techniques for mechanical joints.
          </p>
        </div>
      </section>

      <section className="section-pad" style={{ background: 'var(--bg-subtle)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Why Choose PJS</span>
            <h2 className="section-title">Core Competitive Strengths</h2>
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
