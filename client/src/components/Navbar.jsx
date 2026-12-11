import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ChevronDown, Menu, X, Sun, Moon, Mail, Phone, ShieldCheck } from 'lucide-react';
import Logo from './Logo';
import { companyInfo } from '../data/siteContent';

export default function Navbar({ theme, toggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="top-bar">
        <div className="container top-bar-inner">
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center', flexWrap: 'wrap' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <Mail size={13} color="#F97316" /> {companyInfo.email}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <Phone size={13} color="#F97316" /> {companyInfo.phone}
            </span>
          </div>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <span style={{ color: '#F97316', fontWeight: 600 }}>
              Supply • Service • Refurbishment • Inspection
            </span>
            <Link
              to="/admin"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                color: '#cbd5e1',
                fontWeight: 600
              }}
            >
              <ShieldCheck size={13} /> Admin RFQ
            </Link>
          </div>
        </div>
      </div>

      <div className="container navbar-inner">
        <Link to="/" onClick={() => setMobileOpen(false)}>
          <Logo lightText />
        </Link>

        <ul className="nav-menu">
          <li className="nav-item">
            <NavLink to="/" end className="nav-link">
              Home
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/about" className="nav-link">
              About Us
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/products" className="nav-link">
              Products <ChevronDown size={14} />
            </NavLink>
            <div className="dropdown-panel">
              <Link to="/products?category=Repair+Clamps" className="dropdown-link">
                <strong>Repair Clamps</strong>
                <span>Emergency, leak repair &amp; custom clamps</span>
              </Link>
              <Link to="/products?category=Split+Sleeves" className="dropdown-link">
                <strong>Split Sleeves</strong>
                <span>Permanent structural pipe reinforcement</span>
              </Link>
              <Link to="/products?category=Encapsulation+Systems" className="dropdown-link">
                <strong>Encapsulation Systems</strong>
                <span>Custom flange, valve &amp; tee enclosures</span>
              </Link>
              <Link to="/products?category=Chemical+Injection+Pumps" className="dropdown-link">
                <strong>Chemical Injection Pumps</strong>
                <span>Mechanical, hydraulic diaphragm &amp; plunger</span>
              </Link>
            </div>
          </li>
          <li className="nav-item">
            <NavLink to="/services" className="nav-link">
              Services <ChevronDown size={14} />
            </NavLink>
            <div className="dropdown-panel">
              <Link to="/services#clamp-refurbishment" className="dropdown-link">
                <strong>Clamp Refurbishment</strong>
                <span>8-step restoration &amp; hydrotest certification</span>
              </Link>
              <Link to="/services#installation-inspection" className="dropdown-link">
                <strong>Installation Inspection</strong>
                <span>Fit-up, surface &amp; torque verification</span>
              </Link>
              <Link to="/services#installation-supervision" className="dropdown-link">
                <strong>Installation Supervision</strong>
                <span>On-site field monitoring &amp; QA support</span>
              </Link>
              <Link to="/services#chemical-injection-pumps" className="dropdown-link">
                <strong>Technical Support</strong>
                <span>Engineering review &amp; dosing selection</span>
              </Link>
            </div>
          </li>
          <li className="nav-item">
            <NavLink to="/projects" className="nav-link">
              Projects
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/downloads" className="nav-link">
              Downloads
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/contact" className="nav-link">
              Contact Us
            </NavLink>
          </li>
        </ul>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle dark/light mode"
            style={{
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.16)',
              color: '#fff',
              width: '38px',
              height: '38px',
              borderRadius: '8px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
          >
            {theme === 'dark' ? <Sun size={17} color="#F97316" /> : <Moon size={17} />}
          </button>

          <Link to="/contact" className="btn btn-primary nav-cta-desktop" style={{ padding: '10px 18px', fontSize: '13px' }}>
            Request Quotation
          </Link>

          <button
            type="button"
            className="mobile-toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          style={{
            background: '#071b34',
            borderTop: '1px solid rgba(255,255,255,0.1)',
            padding: '16px 20px 24px',
            display: 'grid',
            gap: '8px'
          }}
        >
          {[
            ['Home', '/'],
            ['About Us', '/about'],
            ['Products Catalog', '/products'],
            ['Our Services', '/services'],
            ['Projects Portfolio', '/projects'],
            ['Download Center', '/downloads'],
            ['Contact Us / RFQ', '/contact'],
            ['Admin Dashboard', '/admin']
          ].map(([label, path]) => (
            <NavLink
              key={path}
              to={path}
              onClick={() => setMobileOpen(false)}
              style={{
                padding: '11px 14px',
                borderRadius: '8px',
                color: '#f8fafc',
                background: 'rgba(255,255,255,0.04)',
                fontWeight: 600
              }}
            >
              {label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
}
