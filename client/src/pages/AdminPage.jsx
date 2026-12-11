import { useEffect, useState } from 'react';
import { Database, RefreshCw, PlusCircle, CheckCircle2, AlertTriangle } from 'lucide-react';
import { api } from '../api/client';

export default function AdminPage() {
  const [health, setHealth] = useState(null);
  const [inquiries, setInquiries] = useState([]);
  const [downloads, setDownloads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [productMsg, setProductMsg] = useState('');

  const [newProduct, setNewProduct] = useState({
    name: '',
    category: 'Repair Clamps',
    sub_category: '',
    short_description: '',
    pressure_rating: '',
    size_range: ''
  });

  const loadData = async () => {
    setLoading(true);
    try {
      const [hRes, iRes, dRes] = await Promise.all([
        api.getHealth(),
        api.getInquiries(),
        api.getDownloads()
      ]);
      setHealth(hRes);
      setInquiries(iRes.data || []);
      setDownloads(dRes.data || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleStatusChange = async (id, status) => {
    await api.updateInquiryStatus(id, status);
    setInquiries((prev) => prev.map((inq) => (inq.id === id ? { ...inq, status } : inq)));
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    setProductMsg('');
    try {
      const res = await api.createProduct(newProduct);
      setProductMsg(`✅ Product added to MySQL (ID: ${res.id})`);
      setNewProduct({
        name: '',
        category: 'Repair Clamps',
        sub_category: '',
        short_description: '',
        pressure_rating: '',
        size_range: ''
      });
    } catch (err) {
      setProductMsg(`❌ ${err.message}`);
    }
  };

  const mysqlConnected = health?.mysql?.connected;

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow">Internal Management Portal</span>
          <h1>PJS RFQ &amp; MySQL Operations Dashboard</h1>
          <p>
            Monitor incoming client quotation requests (RFQs), update inquiry statuses, check download metrics, and
            manage the MySQL product catalog.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container" style={{ display: 'grid', gap: '32px' }}>
          {/* DB Connection Banner */}
          <div
            className="card"
            style={{
              padding: '20px 24px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '16px',
              borderLeft: `5px solid ${mysqlConnected ? '#10b981' : '#F97316'}`
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              {mysqlConnected ? (
                <CheckCircle2 size={24} color="#10b981" />
              ) : (
                <AlertTriangle size={24} color="#F97316" />
              )}
              <div>
                <div style={{ fontWeight: 700, fontSize: '15px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Database size={16} />
                  MySQL Status: {mysqlConnected ? 'Connected (pjs_website)' : 'Offline — Using Memory Fallback'}
                </div>
                <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                  {mysqlConnected
                    ? 'All RFQs, products, projects, and download counters are persisted in MySQL.'
                    : `Start MySQL (e.g. Laragon) and run "npm run db:init" to activate persistent MySQL storage. (${health?.mysql?.error || ''})`}
                </div>
              </div>
            </div>

            <button type="button" className="btn btn-outline" onClick={loadData}>
              <RefreshCw size={15} /> Refresh
            </button>
          </div>

          {/* Inquiries Table */}
          <div className="card" style={{ padding: '26px', overflowX: 'auto' }}>
            <h2 style={{ fontSize: '20px', marginBottom: '16px' }}>Client Inquiries &amp; RFQ Queue ({inquiries.length})</h2>
            {loading ? (
              <p style={{ color: 'var(--text-muted)' }}>Loading inquiries...</p>
            ) : (
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid var(--border-color)', textAlign: 'left' }}>
                    <th style={{ padding: '10px' }}>Code</th>
                    <th style={{ padding: '10px' }}>Company &amp; Contact</th>
                    <th style={{ padding: '10px' }}>Service / Product</th>
                    <th style={{ padding: '10px' }}>Urgency</th>
                    <th style={{ padding: '10px' }}>Message</th>
                    <th style={{ padding: '10px' }}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {inquiries.map((inq) => (
                    <tr key={inq.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                      <td style={{ padding: '12px 10px', fontWeight: 700, color: '#F97316', whiteSpace: 'nowrap' }}>
                        {inq.inquiry_code}
                      </td>
                      <td style={{ padding: '12px 10px' }}>
                        <strong>{inq.company_name}</strong>
                        <div style={{ color: 'var(--text-muted)' }}>{inq.contact_person}</div>
                        <div style={{ color: 'var(--text-muted)', fontSize: '12px' }}>{inq.email}</div>
                      </td>
                      <td style={{ padding: '12px 10px' }}>
                        <div><strong>{inq.service_interest || '-'}</strong></div>
                        <div style={{ color: 'var(--text-muted)', fontSize: '12px' }}>{inq.product_reference || '-'}</div>
                      </td>
                      <td style={{ padding: '12px 10px', whiteSpace: 'nowrap' }}>
                        <span className="badge badge-orange">{inq.urgency}</span>
                      </td>
                      <td style={{ padding: '12px 10px', maxWidth: '280px' }}>{inq.message}</td>
                      <td style={{ padding: '12px 10px' }}>
                        <select
                          className="form-control"
                          value={inq.status}
                          onChange={(e) => handleStatusChange(inq.id, e.target.value)}
                          style={{ padding: '6px 10px', fontSize: '12px', minWidth: '110px' }}
                        >
                          <option value="New">New</option>
                          <option value="Reviewed">Reviewed</option>
                          <option value="Quoted">Quoted</option>
                          <option value="Closed">Closed</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          {/* Bottom Grid: Add Product + Download Stats */}
          <div className="grid-2" style={{ alignItems: 'start' }}>
            <div className="card" style={{ padding: '26px' }}>
              <h2 style={{ fontSize: '20px', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <PlusCircle size={20} color="#F97316" /> Add Product to MySQL Catalog
              </h2>
              <form onSubmit={handleAddProduct}>
                <div className="form-group">
                  <label className="form-label">Product Name *</label>
                  <input
                    className="form-control"
                    value={newProduct.name}
                    onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                    placeholder="e.g. Subsea Hinged Repair Clamp"
                    required
                  />
                </div>
                <div className="grid-2" style={{ gap: '12px' }}>
                  <div className="form-group">
                    <label className="form-label">Category</label>
                    <select
                      className="form-control"
                      value={newProduct.category}
                      onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                    >
                      <option>Repair Clamps</option>
                      <option>Split Sleeves</option>
                      <option>Encapsulation Systems</option>
                      <option>Chemical Injection Pumps</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Sub Category</label>
                    <input
                      className="form-control"
                      value={newProduct.sub_category}
                      onChange={(e) => setNewProduct({ ...newProduct, sub_category: e.target.value })}
                      placeholder="e.g. Subsea Repair"
                    />
                  </div>
                </div>
                <div className="grid-2" style={{ gap: '12px' }}>
                  <div className="form-group">
                    <label className="form-label">Pressure Rating</label>
                    <input
                      className="form-control"
                      value={newProduct.pressure_rating}
                      onChange={(e) => setNewProduct({ ...newProduct, pressure_rating: e.target.value })}
                      placeholder="Up to ANSI Class 900"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Size / Flow Range</label>
                    <input
                      className="form-control"
                      value={newProduct.size_range}
                      onChange={(e) => setNewProduct({ ...newProduct, size_range: e.target.value })}
                      placeholder='4" to 36" NPS'
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Short Description *</label>
                  <textarea
                    rows="3"
                    className="form-control"
                    value={newProduct.short_description}
                    onChange={(e) => setNewProduct({ ...newProduct, short_description: e.target.value })}
                    required
                  />
                </div>
                {productMsg && <p style={{ fontSize: '13px', marginBottom: '12px', fontWeight: 600 }}>{productMsg}</p>}
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  Save Product to MySQL
                </button>
              </form>
            </div>

            <div className="card" style={{ padding: '26px' }}>
              <h2 style={{ fontSize: '20px', marginBottom: '14px' }}>Download Center Analytics</h2>
              <div style={{ display: 'grid', gap: '12px' }}>
                {downloads.map((doc) => (
                  <div
                    key={doc.id}
                    style={{
                      background: 'var(--bg-subtle)',
                      padding: '14px 16px',
                      borderRadius: '10px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '12px'
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '14px' }}>{doc.title}</div>
                      <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                        {doc.category} • {doc.version}
                      </div>
                    </div>
                    <span className="badge badge-orange" style={{ fontSize: '13px' }}>
                      {doc.download_count} downloads
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
