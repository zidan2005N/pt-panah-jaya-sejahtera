import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, ArrowRight, Database } from 'lucide-react';
import { api } from '../api/client';
import ProductModal from '../components/ProductModal';
import PlidcoPartnerBanner from '../components/PlidcoPartnerBanner';

const categories = [
  'All',
  'Repair Clamps',
  'Split Sleeves',
  'Encapsulation Systems',
  'Chemical Injection Pumps'
];

export default function ProductsPage() {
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
          <span className="section-eyebrow">Product Catalog</span>
          <h1>Pipeline Repair &amp; Chemical Injection Products</h1>
          <p>
            Engineered emergency repair clamps, split sleeves, encapsulation enclosures, and API 675 chemical injection
            pumps for high-consequence industrial pipelines.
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
                  {cat}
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
                placeholder="Search clamps, sleeves, pumps..."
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
                Catalog source: <strong>{dataSource === 'mysql' ? 'MySQL Database (Live)' : 'Local Preview Fallback (Start MySQL & run npm run db:init)'}</strong>
              </span>
            </div>
          )}

          {loading ? (
            <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-muted)' }}>
              Loading product catalog...
            </div>
          ) : products.length === 0 ? (
            <div className="card" style={{ padding: '48px', textAlign: 'center' }}>
              <h3 style={{ marginBottom: '8px' }}>No matching products found</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>
                Need a custom engineered clamp or specific chemical injection pump configuration?
              </p>
              <Link to="/contact" className="btn btn-primary">
                Send Custom Inquiry
              </Link>
            </div>
          ) : (
            <div className="grid-3">
              {products.map((product) => (
                <div key={product.id} className="card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                  <div
                    style={{
                      height: '200px',
                      background: `linear-gradient(to top, rgba(7,27,52,0.86), rgba(7,27,52,0.12)), url('${product.image_url}') center/cover`,
                      padding: '16px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-end'
                    }}
                  >
                    <span className="badge" style={{ background: '#F97316', color: '#fff' }}>
                      {product.category}
                    </span>
                    {product.sub_category && (
                      <span style={{ fontSize: '11px', color: '#e2e8f0', fontWeight: 600 }}>{product.sub_category}</span>
                    )}
                  </div>
                  <div style={{ padding: '22px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                    <h3 style={{ fontSize: '18px', marginBottom: '8px' }}>{product.name}</h3>
                    <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '16px', flex: 1 }}>
                      {product.short_description}
                    </p>
                    <div
                      style={{
                        background: 'var(--bg-subtle)',
                        borderRadius: '8px',
                        padding: '10px 12px',
                        fontSize: '12px',
                        marginBottom: '16px',
                        display: 'grid',
                        gap: '4px'
                      }}
                    >
                      <div><strong>Pressure:</strong> {product.pressure_rating}</div>
                      <div><strong>Size / Flow:</strong> {product.size_range}</div>
                      <div><strong>Standards:</strong> {product.standards}</div>
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        type="button"
                        className="btn btn-outline"
                        style={{ flex: 1, padding: '10px 12px', fontSize: '13px' }}
                        onClick={() => setSelectedProduct(product)}
                      >
                        Specs
                      </button>
                      <Link
                        to={`/contact?product=${encodeURIComponent(product.name)}`}
                        className="btn btn-primary"
                        style={{ flex: 1, padding: '10px 12px', fontSize: '13px' }}
                      >
                        Quote <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </>
  );
}
