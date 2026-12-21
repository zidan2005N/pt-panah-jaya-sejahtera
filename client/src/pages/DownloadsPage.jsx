import { useEffect, useState } from 'react';
import { FileText, Download, ExternalLink, BarChart3 } from 'lucide-react';
import { api } from '../api/client';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../data/translations';

export default function DownloadsPage() {
  const { language } = useLanguage();
  const t = translations[language];
  const [downloads, setDownloads] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .getDownloads()
      .then((res) => setDownloads(res.data || []))
      .finally(() => setLoading(false));
  }, []);

  const handleOpenDocument = async (item) => {
    try {
      const res = await api.trackDownload(item.id);
      if (res.data) {
        setDownloads((prev) =>
          prev.map((d) => (d.id === item.id ? { ...d, download_count: res.data.download_count } : d))
        );
      }
    } catch {
      // Ignore tracking failure so document still opens
    }
    window.open(item.file_url, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow">{language === 'id' ? 'Dokumentasi Teknis' : 'Technical Documentation'}</span>
          <h1>{t.downloadTitle}</h1>
          <p>
            {t.downloadDesc}
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          {loading ? (
            <div style={{ textAlign: 'center', padding: '50px', color: 'var(--text-muted)' }}>
              {t.loadingDocs}
            </div>
          ) : (
            <div className="grid-3">
              {downloads.map((doc) => (
                <div key={doc.id} className="card" style={{ padding: '28px', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <div
                      style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: '12px',
                        background: 'rgba(249, 115, 22, 0.14)',
                        color: '#F97316',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <FileText size={24} />
                    </div>
                    <span className="badge badge-orange">{doc.category}</span>
                  </div>

                  <h3 style={{ fontSize: '19px', marginBottom: '10px' }}>{doc.title}</h3>
                  <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '20px', flex: 1 }}>
                    {doc.description}
                  </p>

                  <div
                    style={{
                      background: 'var(--bg-subtle)',
                      borderRadius: '8px',
                      padding: '12px',
                      fontSize: '12px',
                      color: 'var(--text-muted)',
                      marginBottom: '18px',
                      display: 'grid',
                      gap: '4px'
                    }}
                  >
                    <div><strong>Format:</strong> {doc.file_size}</div>
                    <div><strong>Version:</strong> {doc.version}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                      <BarChart3 size={13} color="#F97316" />
                      <span><strong>Downloads:</strong> {doc.download_count}</span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button
                      type="button"
                      className="btn btn-primary"
                      style={{ flex: 1, fontSize: '14px' }}
                      onClick={() => handleOpenDocument(doc)}
                    >
                      <Download size={16} /> {t.openPrint}
                    </button>
                    <a
                      href={doc.file_url}
                      download={doc.file_name}
                      className="btn btn-outline"
                      style={{ padding: '12px 14px' }}
                      title="Download HTML File"
                    >
                      <ExternalLink size={16} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
