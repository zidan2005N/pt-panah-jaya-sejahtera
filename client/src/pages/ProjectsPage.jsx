import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Calendar, CheckCircle2, ArrowRight } from 'lucide-react';
import { api } from '../api/client';
import { useLanguage } from '../contexts/LanguageContext';

const sectors = ['All', 'Oil & Gas', 'Petrochemical', 'LNG Facilities', 'Power Generation', 'Water & Industrial'];

export default function ProjectsPage() {
  const { language } = useLanguage();
  const [sector, setSector] = useState('All');
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const params = sector !== 'All' ? { sector } : {};
    api
      .getProjects(params)
      .then((res) => setProjects(res.data || []))
      .finally(() => setLoading(false));
  }, [sector]);

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow">
            {language === 'id' ? 'Portofolio & Studi Kasus' : 'Portfolio & Case Studies'}
          </span>
          <h1>{language === 'id' ? 'Proyek & Rekam Jejak Lapangan' : 'Projects & Field Track Record'}</h1>
          <p>
            {language === 'id'
              ? 'Proyek supply repair clamp, refurbishment workshop, inspeksi instalasi, dan pompa chemical injection yang telah diselesaikan di seluruh Indonesia.'
              : 'Selected pipeline repair clamp supply, workshop refurbishment, installation inspection, and chemical injection pump projects delivered across Indonesia.'}
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '34px' }}>
            {sectors.map((sec) => (
              <button
                key={sec}
                type="button"
                onClick={() => setSector(sec)}
                className={sector === sec ? 'btn btn-primary' : 'btn btn-outline'}
                style={{ padding: '9px 16px', fontSize: '13px' }}
              >
                {sec}
              </button>
            ))}
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '50px', color: 'var(--text-muted)' }}>
              Loading projects...
            </div>
          ) : (
            <div className="grid-2">
              {projects.map((proj) => (
                <div key={proj.id} className="card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ padding: '26px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
                      <span className="badge badge-orange">{proj.client_sector}</span>
                      <span className="badge badge-navy">{proj.service_type}</span>
                    </div>
                    <h3 style={{ fontSize: '20px', marginBottom: '10px' }}>{proj.title}</h3>
                    <div style={{ display: 'flex', gap: '16px', fontSize: '13px', color: 'var(--text-muted)', marginBottom: '14px' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                        <MapPin size={14} color="#F97316" /> {proj.location}
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                        <Calendar size={14} color="#F97316" /> {proj.year}
                      </span>
                    </div>
                    <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '18px' }}>{proj.summary}</p>
                    <div style={{ background: 'var(--bg-subtle)', borderRadius: '10px', padding: '14px', marginTop: 'auto' }}>
                      <div style={{ fontSize: '12px', fontWeight: 700, marginBottom: '8px', color: '#F97316' }}>
                        KEY DELIVERABLES
                      </div>
                      <ul className="check-list" style={{ gap: '6px' }}>
                        {(proj.deliverables || []).map((del) => (
                          <li key={del} style={{ fontSize: '13px' }}>
                            <CheckCircle2 size={14} color="#10b981" style={{ flexShrink: 0 }} />
                            <span>{del}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="card" style={{ marginTop: '48px', padding: '32px', textAlign: 'center', background: 'var(--bg-subtle)' }}>
            <h3 style={{ fontSize: '22px', marginBottom: '8px' }}>
              {language === 'id'
                ? 'Merencanakan Program Maintenance atau Refurbishment Pipa?'
                : 'Planning a Pipeline Maintenance or Refurbishment Campaign?'}
            </h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>
              Share your pipeline diameter, pressure class, or chemical injection duty with our team for a prompt proposal.
            </p>
            <Link to="/contact" className="btn btn-primary">
              Request Project Consultation <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
