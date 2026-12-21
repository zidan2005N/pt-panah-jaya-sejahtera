import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Wrench,
  ShieldCheck,
  SearchCheck,
  HardHat,
  Droplets,
  Factory,
  Flame,
  Zap,
  Waves,
  Building2,
  ClipboardList,
  FileCheck2,
  Settings2,
  Award
} from 'lucide-react';
import { api } from '../api/client';
import {
  companyInfo,
  heroHighlights,
  statsMetrics,
  industriesServed,
  detailedServices,
  executionFlow,
  whyChoosePjs
} from '../data/siteContent';
import ProductModal from '../components/ProductModal';
import ProductCard from '../components/ProductCard';
import PlidcoPartnerBanner from '../components/PlidcoPartnerBanner';

const serviceIcons = [Wrench, Settings2, SearchCheck, HardHat, Droplets];
const industryIcons = [Flame, Factory, Building2, Zap, Waves, Settings2];

const refurbishmentFacilityImages = [
  { src: '/images/refurb-1.jpg', alt: 'PLIDCO Authorised Refurbishment Service Centre exterior' },
  { src: '/images/refurb-2.jpg', alt: 'PLIDCO authorised refurbishment facility workshop' },
  { src: '/images/refurb-3.jpg', alt: 'Refurbishment facility blasting and painting area' },
  { src: '/images/refurb-4.jpg', alt: 'Facility painting area and safety signage' },
  { src: '/images/refurb-5.jpg', alt: 'Refurbishment workshop storage and equipment' },
  { src: '/images/refurb-6.jpg', alt: 'PLIDCO refurbishment workshop floor and work area' }
];

const coreSolutions = [
  {
    number: '01',
    title: 'PLIDCO Pipeline Repair & Maintenance',
    items: ['Pipeline repair clamps and sleeves', 'Emergency pipeline repair solutions', 'Authorized PLIDCO refurbishment services']
  },
  {
    number: '02',
    title: 'Texsteam Chemical Injection Pumps',
    items: ['Chemical injection pumps', 'Replacement spare parts', 'Chemical dosing equipment']
  },
  {
    number: '03',
    title: 'Hydraulic Torque Wrench Rental',
    items: ['Hydraulic torque wrench rental', 'Equipment for controlled bolting', 'Industrial maintenance support']
  },
  {
    number: '04',
    title: 'ECITB Mechanical Joint Integrity Technicians',
    items: ['ECITB MJI Level 1 and Level 3 personnel, as specified', 'Controlled bolting support', 'Flange and mechanical joint integrity services']
  }
];

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [projects, setProjects] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeFacilityImage, setActiveFacilityImage] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveFacilityImage((current) => (current + 1) % refurbishmentFacilityImages.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    api
      .getProducts()
      .then((res) => setProducts(res.data || []))
      .catch(() => {});

    api
      .getProjects()
      .then((res) => setProjects((res.data || []).slice(0, 3)))
      .catch(() => {});
  }, []);

  const categories = [
    'All',
    'Repair Clamps',
    'Chemical Injection Pumps',
    'Torque Wrench & ECITB'
  ];

  const filteredProducts =
    activeCategory === 'All'
      ? products.slice(0, 8)
      : products.filter((p) => p.category === activeCategory);

  const activeService = detailedServices[activeServiceIdx];

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-grid-overlay" />
        <div className="container hero-layout">
          <div>
            <div className="hero-pillars">
              {companyInfo.pillars.map((p, idx) => (
                <span key={p}>
                  {p}
                  {idx < companyInfo.pillars.length - 1 ? '  •' : ''}
                </span>
              ))}
            </div>
            <h1 className="hero-title">{companyInfo.heroTitle}</h1>
            <h2 className="hero-subtitle">{companyInfo.heroSubtitle}</h2>
            <p className="hero-desc">
              {companyInfo.heroDescription} Serving Oil &amp; Gas, Petrochemical, LNG, Power Plants, Water
              Treatment, and Industrial Facilities nationwide.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
              <Link to="/contact" className="btn btn-primary">
                Request Quotation <ArrowRight size={17} />
              </Link>
              <Link to="/products" className="btn btn-outline-light">
                Explore Products
              </Link>
            </div>
          </div>

          <div className="hero-highlights-panel">
            <div style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.12em', color: '#F97316', marginBottom: '12px' }}>
              WHY CHOOSE US
            </div>
            <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '18px' }}>
              {companyInfo.positioning}
            </h3>
            <ul className="check-list">
              {heroHighlights.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={18} color="#22c55e" style={{ flexShrink: 0 }} />
                  <span style={{ color: '#e2e8f0' }}>{item}</span>
                </li>
              ))}
            </ul>
            <div
              style={{
                marginTop: '22px',
                paddingTop: '16px',
                borderTop: '1px solid rgba(255,255,255,0.14)',
                fontSize: '13px',
                color: '#fdba74',
                fontStyle: 'italic'
              }}
            >
              &ldquo;{companyInfo.tagline}&rdquo;
            </div>
          </div>
        </div>
      </section>

      {/* STATS BANNER */}
      <section style={{ background: '#0E2344', color: '#fff', padding: '44px 0', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        <div className="container grid-4">
          {statsMetrics.map((stat) => (
            <div key={stat.label} style={{ textAlign: 'center', padding: '8px' }}>
              <div style={{ fontSize: '36px', fontWeight: 800, color: '#F97316' }}>{stat.value}</div>
              <div style={{ fontSize: '14px', color: '#cbd5e1', marginTop: '4px' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* AUTHORIZED PARTNER BANNER */}
      <section style={{ padding: '36px 0 0' }}>
        <div className="container">
          <PlidcoPartnerBanner />
        </div>
      </section>

      {/* ABOUT US */}
      <section className="section-pad">
        <div className="container grid-2" style={{ alignItems: 'center', gap: '48px' }}>
          <div className="facility-carousel" aria-label="Refurbishment facility photo gallery">
            {refurbishmentFacilityImages.map((image, idx) => (
              <img
                key={image.src}
                src={image.src}
                alt={image.alt}
                className={idx === activeFacilityImage ? 'facility-slide active' : 'facility-slide'}
              />
            ))}
            <button
              type="button"
              className="facility-carousel-arrow facility-carousel-prev"
              onClick={() => setActiveFacilityImage((activeFacilityImage - 1 + refurbishmentFacilityImages.length) % refurbishmentFacilityImages.length)}
              aria-label="Previous facility photo"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              className="facility-carousel-arrow facility-carousel-next"
              onClick={() => setActiveFacilityImage((activeFacilityImage + 1) % refurbishmentFacilityImages.length)}
              aria-label="Next facility photo"
            >
              <ChevronRight size={20} />
            </button>
            <div className="facility-carousel-dots">
              {refurbishmentFacilityImages.map((image, idx) => (
                <button
                  key={image.src}
                  type="button"
                  className={idx === activeFacilityImage ? 'active' : ''}
                  onClick={() => setActiveFacilityImage(idx)}
                  aria-label={`View facility photo ${idx + 1}`}
                />
              ))}
            </div>
            <div
              style={{
                position: 'absolute',
                bottom: '20px',
                left: '20px',
                background: 'rgba(7, 27, 52, 0.92)',
                color: '#fff',
                padding: '14px 20px',
                borderRadius: '12px',
                borderLeft: '4px solid #F97316'
              }}
            >
              <div style={{ fontWeight: 800, fontSize: '16px' }}>Asset Integrity Partner</div>
              <div style={{ fontSize: '12px', color: '#cbd5e1' }}>Supply • Service • Refurbishment • Inspection • Rental • Training</div>
            </div>
          </div>

          <div>
            <span className="section-eyebrow">About Us</span>
            <h2 className="section-title" style={{ textAlign: 'left' }}>
              Your Trusted Partner in Pipeline Integrity, Chemical Injection &amp; Mechanical Joint Solutions
            </h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '16px' }}>
              <strong>PT Panah Jaya Sejahtera (PJS)</strong> is an Indonesian industrial equipment supplier and technical
              service provider specializing in pipeline integrity, chemical injection systems, and mechanical joint maintenance.
            </p>
            <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>
              We provide integrated products and technical services for onshore and offshore oil &amp; gas operations,
              petrochemical facilities, and industrial applications.
              {' '}<br /><br />
              We help our clients maintain asset integrity, reduce operational risks, minimize unplanned downtime, and
              optimize maintenance budgets across upstream, midstream, and downstream industrial facilities.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '28px' }}>
              {[
                'Oil & Gas',
                'Petrochemical',
                'LNG Facilities',
                'Power Plants',
                'Water Treatment',
                'Industrial Manufacturing',
                'Energy Infrastructure'
              ].map((tag) => (
                <span key={tag} className="badge badge-navy">
                  {tag}
                </span>
              ))}
            </div>
            <Link to="/about" className="btn btn-navy">
              More About PJS <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* OUR FOUR CORE SOLUTIONS */}
      <section className="section-pad" style={{ background: 'var(--bg-subtle)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Our Four Core Solutions</span>
            <h2 className="section-title">Integrated Support for Critical Industrial Assets</h2>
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

      {/* OUR SERVICES INTERACTIVE SHOWCASE */}
      <section className="section-pad" style={{ background: 'var(--bg-subtle)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Our Services</span>
            <h2 className="section-title">Integrated Pipeline &amp; Chemical Dosing Services</h2>
            <p className="section-subtitle">
              From emergency repair clamp supply and workshop refurbishment to independent field inspection and
              high-pressure chemical injection pumps.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(260px, 0.9fr) 1.5fr', gap: '28px' }} className="service-tabs-layout">
            <div style={{ display: 'grid', gap: '10px', alignContent: 'start' }}>
              {detailedServices.map((srv, idx) => {
                const Icon = serviceIcons[idx] || Wrench;
                const isActive = idx === activeServiceIdx;
                return (
                  <button
                    key={srv.id}
                    type="button"
                    onClick={() => setActiveServiceIdx(idx)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '14px',
                      textAlign: 'left',
                      padding: '16px 18px',
                      borderRadius: '12px',
                      border: isActive ? '2px solid #F97316' : '1px solid var(--border-color)',
                      background: isActive ? '#0E2344' : 'var(--bg-card)',
                      color: isActive ? '#ffffff' : 'var(--text-main)',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <div
                      style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '10px',
                        background: isActive ? '#F97316' : 'rgba(249,115,22,0.12)',
                        color: isActive ? '#fff' : '#F97316',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}
                    >
                      <Icon size={20} />
                    </div>
                    <div>
                      <div style={{ fontSize: '11px', fontWeight: 700, opacity: 0.75 }}>SERVICE {srv.number}</div>
                      <div style={{ fontWeight: 700, fontSize: '15px' }}>{srv.title}</div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="card" style={{ padding: '34px' }}>
              <span className="badge badge-orange" style={{ marginBottom: '12px' }}>
                Service {activeService.number}
              </span>
              <h3 style={{ fontSize: '26px', marginBottom: '8px' }}>{activeService.title}</h3>
              <div style={{ color: '#F97316', fontWeight: 700, marginBottom: '14px' }}>{activeService.headline}</div>
              <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>{activeService.summary}</p>

              <div className="grid-2" style={{ gap: '20px', marginBottom: '26px' }}>
                <div style={{ background: 'var(--bg-subtle)', padding: '18px', borderRadius: '12px' }}>
                  <h4 style={{ fontSize: '14px', marginBottom: '12px', color: '#F97316' }}>{activeService.itemsTitle}</h4>
                  <ul className="check-list">
                    {activeService.items.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={15} color="#F97316" style={{ flexShrink: 0 }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div style={{ background: 'var(--bg-subtle)', padding: '18px', borderRadius: '12px' }}>
                  <h4 style={{ fontSize: '14px', marginBottom: '12px', color: '#10b981' }}>{activeService.benefitsTitle}</h4>
                  <ul className="check-list">
                    {activeService.benefits.map((item) => (
                      <li key={item}>
                        <ShieldCheck size={15} color="#10b981" style={{ flexShrink: 0 }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                <Link to={`/services#${activeService.id}`} className="btn btn-navy">
                  View Full Scope <ArrowRight size={16} />
                </Link>
                <Link to={`/contact?service=${encodeURIComponent(activeService.title)}`} className="btn btn-primary">
                  Request Service Quote
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS CATALOG PREVIEW */}
      <section className="section-pad">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Product Portfolio</span>
            <h2 className="section-title">Pipeline Repair &amp; Chemical Injection Products</h2>
            <p className="section-subtitle">
              Filter our engineered product lines stored in our MySQL catalog. Click any product for full technical
              specifications.
            </p>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '36px' }}>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={activeCategory === cat ? 'btn btn-primary' : 'btn btn-outline'}
                style={{ padding: '9px 18px', fontSize: '13px' }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} onSelect={setSelectedProduct} />
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '36px' }}>
            <Link to="/products" className="btn btn-navy">
              View All Products in Catalog <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* INDUSTRIES WE SERVE */}
      <section className="section-pad" style={{ background: '#071B34', color: '#fff' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Industries We Serve</span>
            <h2 className="section-title" style={{ color: '#fff' }}>
              Built for High-Consequence Industrial Sectors
            </h2>
            <p className="section-subtitle" style={{ color: '#94a3b8' }}>
              Trusted across Indonesia&apos;s energy, petrochemical, power, and utility infrastructure.
            </p>
          </div>

          <div className="grid-3">
            {industriesServed.map((ind, idx) => {
              const Icon = industryIcons[idx] || Factory;
              return (
                <div
                  key={ind.name}
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '14px',
                    padding: '26px'
                  }}
                >
                  <Icon size={30} color="#F97316" style={{ marginBottom: '14px' }} />
                  <h3 style={{ fontSize: '19px', marginBottom: '8px', color: '#fff' }}>{ind.name}</h3>
                  <p style={{ fontSize: '14px', color: '#cbd5e1' }}>{ind.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROJECT EXECUTION FLOW */}
      <section className="section-pad" style={{ background: 'var(--bg-subtle)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Project Execution Flow</span>
            <h2 className="section-title">Structured 6-Step Engineering Delivery</h2>
            <p className="section-subtitle">
              From initial client inquiry through technical evaluation, QA inspection, and final documentation handover.
            </p>
          </div>

          <div className="grid-3">
            {executionFlow.map((item) => (
              <div key={item.step} className="card" style={{ padding: '24px', borderTop: '4px solid #F97316' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                  <span className="badge badge-orange">{item.step}</span>
                  <ClipboardList size={18} color="#F97316" />
                </div>
                <h3 style={{ fontSize: '18px', marginBottom: '8px' }}>{item.title}</h3>
                <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY PT. PANAH JAYA SEJAHTERA */}
      <section className="section-pad">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Why PT. Panah Jaya Sejahtera</span>
            <h2 className="section-title">One Partner for Product &amp; Service Solutions</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
            {whyChoosePjs.map((item) => (
              <div key={item.title} className="card" style={{ padding: '24px', borderLeft: '4px solid #F97316' }}>
                <Award size={26} color="#F97316" style={{ marginBottom: '12px' }} />
                <h3 style={{ fontSize: '17px', marginBottom: '8px' }}>{item.title}</h3>
                <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      {projects.length > 0 && (
        <section className="section-pad" style={{ background: 'var(--bg-subtle)' }}>
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">Track Record</span>
              <h2 className="section-title">Featured Field &amp; Workshop Projects</h2>
            </div>

            <div className="grid-3">
              {projects.map((proj) => (
                <div key={proj.id} className="card" style={{ overflow: 'hidden' }}>
                  <img
                    src={proj.image_url}
                    alt={proj.title}
                    style={{ width: '100%', height: '200px', objectFit: 'cover' }}
                  />
                  <div style={{ padding: '22px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', gap: '8px' }}>
                      <span className="badge badge-orange">{proj.client_sector}</span>
                      <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 600 }}>{proj.year}</span>
                    </div>
                    <h3 style={{ fontSize: '17px', marginBottom: '8px' }}>{proj.title}</h3>
                    <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '12px' }}>{proj.summary}</p>
                    <div style={{ fontSize: '12px', fontWeight: 600, color: '#F97316' }}>
                      <FileCheck2 size={14} style={{ verticalAlign: 'middle', marginRight: '4px' }} />
                      {proj.service_type} • {proj.location}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ textAlign: 'center', marginTop: '34px' }}>
              <Link to="/projects" className="btn btn-navy">
                Explore All Projects <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* CALL TO ACTION */}
      <section
        style={{
          background: 'linear-gradient(125deg, #071B34 0%, #16325C 100%)',
          color: '#fff',
          padding: '84px 0',
          textAlign: 'center'
        }}
      >
        <div className="container" style={{ maxWidth: '820px' }}>
          <span className="section-eyebrow">Ready to Support Your Operation</span>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 800, marginBottom: '16px' }}>
            Need Pipeline Repair Solutions or Chemical Injection Systems?
          </h2>
          <p style={{ color: '#cbd5e1', fontSize: '17px', marginBottom: '30px' }}>
            Whether you need emergency repair clamps, refurbishment services, installation inspection, or chemical
            injection pump systems, our engineering team is ready to assist.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '14px' }}>
            <Link to="/contact" className="btn btn-primary">
              Contact Our Team Today <ArrowRight size={17} />
            </Link>
            <Link to="/downloads" className="btn btn-outline-light">
              Download Catalog &amp; Profile
            </Link>
          </div>
        </div>
      </section>

      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />

      <style>{`
        @media (max-width: 900px) {
          .service-tabs-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </>
  );
}
