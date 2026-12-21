import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, Database } from 'lucide-react';
import { api } from '../api/client';
import ProductModal from '../components/ProductModal';
import ProductCard from '../components/ProductCard';
import PlidcoPartnerBanner from '../components/PlidcoPartnerBanner';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../data/translations';

const categories = [
  'All',
  'Repair Clamps',
  'Chemical Injection Pumps',
  'Torque Wrench & ECITB'
];

export default function ProductsPage() {
  const { language } = useLanguage();
  const t = translations[language];
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';

  const [category, setCategory] = useState(initialCategory);
  const [searchTerm, setSearchTerm] = useState('');
  const [products, setProducts] = useState([]);
  const [dataSource, setDataSource] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    const paramCat = searchParams.get('category') || 'All';
    setCategory(paramCat);
  }, [searchParams]);

  useEffect(() => {
    setLoading(true);
    const params = {};
    if (category !== 'All') params.category = category;
    if (searchTerm.trim()) params.search = searchTerm.trim();

    api
      .getProducts(params)
      .then((res) => {
        setProducts(res.data || []);
        setDataSource(res.source || '');
      })
      .finally(() => setLoading(false));
  }, [category, searchTerm]);

  const handleCategoryChange = (cat) => {
    setCategory(cat);
    if (cat === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow">{language === 'id' ? 'Katalog Produk' : 'Product Catalog'}</span>
          <h1>{language === 'id' ? 'Produk Repair Pipa & Chemical Injection' : 'Pipeline Repair & Chemical Injection Products'}</h1>
          <p>
            {language === 'id'
              ? 'Repair clamp darurat, pompa chemical injection, sewa hydraulic torque wrench, dan teknisi tersertifikasi ECITB Mechanical Joint Integrity Level 1 & 3.'
              : 'Engineered emergency repair clamps, chemical injection pumps, hydraulic torque wrench rentals, and ECITB Mechanical Joint Integrity (Level 1 & 3) certified technicians.'}
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div style={{ marginBottom: '28px' }}>
            <PlidcoPartnerBanner />
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '16px',
              marginBottom: '32px'
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryChange(cat)}
                  className={category === cat ? 'btn btn-primary' : 'btn btn-outline'}
                  style={{ padding: '9px 16px', fontSize: '13px' }}
                >
                  {language === 'id'
                    ? ({ All: 'Semua', 'Repair Clamps': 'Repair Clamp', 'Chemical Injection Pumps': 'Pompa Chemical Injection', 'Torque Wrench & ECITB': 'Torque Wrench & ECITB' }[cat])
                    : cat}
                </button>
              ))}
            </div>

            <div style={{ position: 'relative', minWidth: '260px', flex: '0 1 320px' }}>
              <Search
                size={16}
                style={{
                  position: 'absolute',
                  left: '13px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)'
                }}
              />
              <input
                type="text"
                className="form-control"
                placeholder={language === 'id' ? 'Cari clamp, sleeve, pompa...' : 'Search clamps, sleeves, pumps...'}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ paddingLeft: '38px' }}
              />
            </div>
          </div>

          {dataSource && (
            <div style={{ marginBottom: '20px', fontSize: '12px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Database size={14} color={dataSource === 'mysql' ? '#10b981' : '#F97316'} />
              <span>
                {language === 'id' ? 'Sumber katalog' : 'Catalog source'}: <strong>{dataSource === 'mysql' ? 'MySQL Database (Live)' : 'Local Preview Fallback'}</strong>
              </span>
            </div>
          )}

          {loading ? (
            <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-muted)' }}>
              {language === 'id' ? 'Memuat katalog produk...' : 'Loading product catalog...'}
            </div>
          ) : products.length === 0 ? (
            <div className="card" style={{ padding: '48px', textAlign: 'center' }}>
              <h3 style={{ marginBottom: '8px' }}>{language === 'id' ? 'Produk tidak ditemukan' : 'No matching products found'}</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>
                {language === 'id'
                  ? 'Memerlukan clamp rekayasa khusus atau konfigurasi pompa chemical injection tertentu?'
                  : 'Need a custom engineered clamp or specific chemical injection pump configuration?'}
              </p>
              <Link to="/contact" className="btn btn-primary">
                {language === 'id' ? 'Kirim Permintaan Khusus' : 'Send Custom Inquiry'}
              </Link>
            </div>
          ) : (
            <div className="grid-3">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} onSelect={setSelectedProduct} showDetails />
              ))}
            </div>
          )}
        </div>
      </section>

      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </>
  );
}
