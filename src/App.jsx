import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import './index.css';
import Navbar from './components/Navbar/Navbar';
import LaFirma from './components/LaFirma/LaFirma';
import Practicas from './components/Practicas/Practicas';
import AreaDetalle from './components/AreaDetalle/AreaDetalle';
import Equipo from './components/Equipo/Equipo';
import Cotizador from './components/Cotizador/Cotizador';
import Contacto from './components/Contacto/Contacto';
import Home from './components/Home/Home';
import WhatsappFloat from './components/WhatsappFloat/WhatsappFloat';
import MobileCta from './components/MobileCta/MobileCta';
import { getPracticeArea } from './data/practiceAreas';

import Footer from './components/Footer/Footer';
import Legal from './components/Legal/Legal';
import ScrollTop from './components/ScrollTop/ScrollTop';
import './responsive/responsive.css'; // debe ir después de los CSS de los componentes
import useLanguage, { readLanguage } from './i18n/useLanguage';
import { pick } from './i18n/languages';
import './scripts/main.js';

const pageTitles = {
  '/': {
    es: 'Corporación Astrubal | Abogados y Contadores',
    en: 'Corporación Astrubal | Lawyers and Accountants',
    fr: 'Corporación Astrubal | Avocats et comptables',
    zh: 'Corporación Astrubal | 律师与会计师',
  },
  '/la-firma': {
    es: 'La Firma | Corporación Astrubal',
    en: 'The Firm | Corporación Astrubal',
    fr: 'Le Cabinet | Corporación Astrubal',
    zh: '本所简介 | Corporación Astrubal',
  },
  '/areas': {
    es: 'Áreas de Práctica | Corporación Astrubal',
    en: 'Practice Areas | Corporación Astrubal',
    fr: 'Domaines d’activité | Corporación Astrubal',
    zh: '业务领域 | Corporación Astrubal',
  },
  '/equipo': {
    es: 'Equipo | Corporación Astrubal',
    en: 'Team | Corporación Astrubal',
    fr: 'Équipe | Corporación Astrubal',
    zh: '团队 | Corporación Astrubal',
  },
  '/cotizador': {
    es: 'Servicios y Honorarios | Corporación Astrubal',
    en: 'Services & Fees | Corporación Astrubal',
    fr: 'Services et honoraires | Corporación Astrubal',
    zh: '服务与收费 | Corporación Astrubal',
  },
  '/contacto': {
    es: 'Contacto | Corporación Astrubal',
    en: 'Contact | Corporación Astrubal',
    fr: 'Contact | Corporación Astrubal',
    zh: '联系我们 | Corporación Astrubal',
  },
  '/legal': {
    es: 'Marco Legal | Corporación Astrubal',
    en: 'Legal Framework | Corporación Astrubal',
    fr: 'Cadre juridique | Corporación Astrubal',
    zh: '法律信息 | Corporación Astrubal',
  },
  '/perfil': {
    es: 'Perfil | Corporación Astrubal',
    en: 'Profile | Corporación Astrubal',
    fr: 'Profil | Corporación Astrubal',
    zh: '个人简介 | Corporación Astrubal',
  },
};

const skipLabels = {
  es: 'Saltar al contenido',
  en: 'Skip to content',
  fr: 'Aller au contenu',
  zh: '跳至主要内容',
};

function getPageTitle(pathname, lang) {
  const exact = pageTitles[pathname];
  if (exact) return pick(exact, lang);

  if (pathname.startsWith('/areas/')) {
    const area = getPracticeArea(pathname.replace('/areas/', ''));
    if (area) return `${pick(area.title, lang)} | Corporación Astrubal`;
  }

  return 'Corporación Astrubal';
}

export default function App() {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  const lang = useLanguage();

  useEffect(() => {
    document.documentElement.dataset.theme ||= 'dark';

    const saved = window.localStorage.getItem('astrubal-theme');
    if (saved === 'light' || saved === 'dark') {
      document.documentElement.dataset.theme = saved;
      const icon = document.getElementById('themeIcon');
      if (icon) icon.className = saved === 'light' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    }

    // Aplica el idioma guardado en la primera carga.
    window.setLanguage?.(readLanguage());
  }, []);

  useEffect(() => {
    document.title = getPageTitle(pathname, lang);
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname, hash, lang]);

  // Las páginas heredadas (dangerouslySetInnerHTML) se traducen con data-lang.
  // Al cambiar de ruta hay que reaplicar el idioma activo.
  useEffect(() => {
    window.applyLanguage?.();
    const timer = window.setTimeout(() => window.applyLanguage?.(), 80);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  // Los componentes heredados usan enlaces <a href="/...">. Se interceptan
  // para navegar como SPA sin recargar la página completa.
  useEffect(() => {
    const onClick = (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target instanceof Element ? event.target : null;
      const anchor = target?.closest('a');
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href || !href.startsWith('/') || href.startsWith('//')) return;
      if (anchor.target && anchor.target !== '_self') return;
      if (anchor.hasAttribute('download')) return;

      event.preventDefault();
      navigate(href);
    };

    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [navigate]);

  return (
    <>
      <a className="skip-link" href="#main">
        {pick(skipLabels, lang)}
      </a>

      <Navbar />
      <WhatsappFloat />
      <MobileCta />
      <ScrollTop />

      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/la-firma" element={<LaFirma />} />
          <Route path="/areas" element={<Practicas />} />
          <Route path="/areas/:slug" element={<AreaDetalle />} />
          <Route path="/equipo" element={<Equipo />} />
          <Route path="/cotizador" element={<Cotizador />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/legal" element={<Legal />} />
          <Route path="/perfil" element={<Navigate to="/equipo" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}
