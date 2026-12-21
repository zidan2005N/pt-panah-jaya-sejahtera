import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Mail, Phone, Globe, Send, CheckCircle2, AlertCircle, MessageCircle } from 'lucide-react';
import { api } from '../api/client';
import { companyInfo } from '../data/siteContent';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../data/translations';

export default function ContactPage() {
  const { language } = useLanguage();
  const t = translations[language];
  const [searchParams] = useSearchParams();
  const initialProduct = searchParams.get('product') || '';
  const initialService = searchParams.get('service') || 'Pipeline Repair Clamp Supply';

  const [form, setForm] = useState({
    company_name: '',
    contact_person: '',
    email: '',
    phone: '',
    industry: 'Oil & Gas',
    service_interest: initialService,
    product_reference: initialProduct,
    urgency: 'Normal',
    message: ''
  });

  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      product_reference: initialProduct || prev.product_reference,
      service_interest: initialService || prev.service_interest
    }));
  }, [initialProduct, initialService]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    setResult(null);

    try {
      const response = await api.submitInquiry(form);
      setResult(response);
      setForm({
        company_name: '',
        contact_person: '',
        email: '',
        phone: '',
        industry: 'Oil & Gas',
        service_interest: 'Pipeline Repair Clamp Supply',
        product_reference: '',
        urgency: 'Normal',
        message: ''
      });
    } catch (err) {
      setError(err.message || (language === 'id' ? 'Gagal mengirim permintaan.' : 'Failed to submit inquiry.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow">{language === 'id' ? 'Permintaan Penawaran & Dukungan' : 'Request For Quotation & Support'}</span>
          <h1>{t.contactTitle}</h1>
          <p>
            {t.contactDesc}
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container grid-2" style={{ gap: '40px', alignItems: 'start' }}>
          {/* Contact Information */}
          <div style={{ display: 'grid', gap: '20px' }}>
            <div className="card" style={{ padding: '30px' }}>
              <h2 style={{ fontSize: '24px', marginBottom: '8px' }}>PT. Panah Jaya Sejahtera</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '24px' }}>
                {companyInfo.positioning}
              </p>

              <div style={{ display: 'grid', gap: '16px' }}>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <Mail size={20} color="#F97316" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '14px' }}>{language === 'id' ? 'Email Sales & Engineering' : 'Sales & Engineering Email'}</div>
                    <a href={`mailto:${companyInfo.email}`} style={{ fontSize: '14px', color: '#F97316', fontWeight: 600 }}>
                      {companyInfo.email}
                    </a>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <Globe size={20} color="#F97316" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '14px' }}>{language === 'id' ? 'Website Resmi' : 'Official Website'}</div>
                    <div style={{ fontSize: '14px', color: 'var(--text-muted)' }}>{companyInfo.website}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <Phone size={20} color="#F97316" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '14px' }}>{language === 'id' ? 'Hotline Langsung' : 'Direct Hotline'}</div>
                    <div style={{ fontSize: '14px', color: 'var(--text-muted)' }}>{companyInfo.phone}</div>
                  </div>
                </div>
              </div>
            </div>

            <div
              className="card"
              style={{
                padding: '26px',
                background: 'linear-gradient(125deg, #071B34, #16325C)',
                color: '#fff',
                border: 'none'
              }}
            >
              <h3 style={{ fontSize: '19px', marginBottom: '8px', color: '#F97316' }}>24/7 Emergency Pipeline Leak Support</h3>
              <p style={{ fontSize: '14px', color: '#cbd5e1', marginBottom: '18px' }}>
                Experiencing an active pipeline leak or urgent turnaround need? Reach our emergency response team
                directly via WhatsApp.
              </p>
              <a
                href={`https://wa.me/${companyInfo.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
                style={{ background: '#25d366' }}
              >
                <MessageCircle size={17} /> {language === 'id' ? 'Chat WhatsApp Sekarang' : 'Chat on WhatsApp Now'}
              </a>
            </div>
          </div>

          {/* RFQ Form */}
          <div className="card" style={{ padding: '34px' }}>
            <h2 style={{ fontSize: '24px', marginBottom: '6px' }}>{t.rfqTitle}</h2>
            <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '24px' }}>
              {t.rfqDesc}
            </p>

            {result && (
              <div
                style={{
                  background: 'rgba(16, 185, 129, 0.12)',
                  border: '1px solid #10b981',
                  borderRadius: '10px',
                  padding: '16px',
                  marginBottom: '20px',
                  display: 'flex',
                  gap: '12px',
                  alignItems: 'flex-start'
                }}
              >
                <CheckCircle2 size={22} color="#10b981" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <div style={{ fontWeight: 700, color: '#10b981' }}>
                    Inquiry Submitted! Reference: {result.data?.inquiry_code}
                  </div>
                  <div style={{ fontSize: '13px', marginTop: '4px' }}>{result.message}</div>
                </div>
              </div>
            )}

            {error && (
              <div
                style={{
                  background: 'rgba(239, 68, 68, 0.12)',
                  border: '1px solid #ef4444',
                  borderRadius: '10px',
                  padding: '14px',
                  marginBottom: '20px',
                  display: 'flex',
                  gap: '10px',
                  alignItems: 'center',
                  color: '#ef4444',
                  fontSize: '14px'
                }}
              >
                <AlertCircle size={18} />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="grid-2" style={{ gap: '14px' }}>
                <div className="form-group">
                  <label className="form-label">{language === 'id' ? 'Nama Perusahaan *' : 'Company Name *'}</label>
                  <input
                    type="text"
                    name="company_name"
                    className="form-control"
                    placeholder="e.g. PT Pertamina Hulu Energi"
                    value={form.company_name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Contact Person *</label>
                  <input
                    type="text"
                    name="contact_person"
                    className="form-control"
                    placeholder="Full Name"
                    value={form.contact_person}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="grid-2" style={{ gap: '14px' }}>
                <div className="form-group">
                  <label className="form-label">Business Email *</label>
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    placeholder="name@company.co.id"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Phone / WhatsApp</label>
                  <input
                    type="text"
                    name="phone"
                    className="form-control"
                    placeholder="+62 812 xxxx xxxx"
                    value={form.phone}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="grid-2" style={{ gap: '14px' }}>
                <div className="form-group">
                  <label className="form-label">{language === 'id' ? 'Sektor Industri' : 'Industry Sector'}</label>
                  <select name="industry" className="form-control" value={form.industry} onChange={handleChange}>
                    <option>Oil &amp; Gas</option>
                    <option>Petrochemical</option>
                    <option>LNG Facilities</option>
                    <option>Power Generation</option>
                    <option>Water &amp; Wastewater</option>
                    <option>Industrial Manufacturing</option>
                    <option>EPC Contractor</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Urgency Level</label>
                  <select name="urgency" className="form-control" value={form.urgency} onChange={handleChange}>
                    <option value="Normal">Normal</option>
                    <option value="Planned Turnaround">Planned Turnaround</option>
                    <option value="Emergency 24/7">Emergency 24/7</option>
                  </select>
                </div>
              </div>

              <div className="grid-2" style={{ gap: '14px' }}>
                <div className="form-group">
                  <label className="form-label">Service / Solution Interest</label>
                  <select
                    name="service_interest"
                    className="form-control"
                    value={form.service_interest}
                    onChange={handleChange}
                  >
                    <option>Pipeline Repair Clamp Supply</option>
                    <option>Clamp Refurbishment</option>
                    <option>Clamp Installation Inspection</option>
                    <option>Installation Supervision</option>
                    <option>Chemical Injection Pumps</option>
                    <option>Technical Consultation</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Product Reference (Optional)</label>
                  <input
                    type="text"
                    name="product_reference"
                    className="form-control"
                    placeholder='e.g. Emergency Repair Clamp / Texsteam Pump / Torque Wrench'
                    value={form.product_reference}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">{language === 'id' ? 'Detail Teknis / Pesan Permintaan *' : 'Technical Details / Inquiry Message *'}</label>
                <textarea
                  name="message"
                  rows="5"
                  className="form-control"
                  placeholder="Include pipe size (NPS), operating pressure, temperature, fluid/chemical type, or quantity..."
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={submitting}>
                <Send size={16} /> {submitting
                  ? (language === 'id' ? 'Mengirim Permintaan...' : 'Submitting Inquiry...')
                  : (language === 'id' ? 'Kirim Permintaan / Minta Penawaran' : 'Submit Inquiry / Request Quotation')}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
