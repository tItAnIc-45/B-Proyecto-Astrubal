import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import useLanguage from '../../i18n/useLanguage';
import { pick } from '../../i18n/languages';
import './Banner.css';

const T = (es, en, fr, zh) => ({ es, en, fr, zh });

const SLIDE_COUNT = 3;
const AUTOPLAY_MS = 7000;

const hero = {
  brand: {
    eyebrow: T(
      'Corporación Astrubal',
      'Corporación Astrubal',
      'Corporación Astrubal',
      'Corporación Astrubal',
    ),
    titleLead: T(
      'Defensa legal con',
      'Legal defense backed by',
      'Une défense juridique avec',
      '专业法律辩护',
    ),
    titleAccent: T(
      'experiencia que respalda',
      'experience that backs you',
      'une expérience qui vous soutient',
      '以经验为后盾',
    ),
    tagline: T(
      'Soluciones legales con excelencia y compromiso',
      'Legal solutions with excellence and commitment',
      'Des solutions juridiques avec excellence et engagement',
      '卓越与承诺的法律解决方案',
    ),
    desc: T(
      'Acompañamos a personas y empresas en la defensa de sus derechos, con atención directa, criterio estratégico y respuesta oportuna.',
      'We support individuals and companies in defending their rights, with direct attention, strategic judgment and a timely response.',
      'Nous accompagnons particuliers et entreprises dans la défense de leurs droits, avec un suivi direct, un regard stratégique et une réponse rapide.',
      '我们以直接沟通、战略判断与及时回应，协助个人和企业维护自身权利。',
    ),
    primary: T('Contáctanos', 'Contact us', 'Contactez-nous', '联系我们'),
    secondary: T(
      'Ver áreas de práctica',
      'Explore practice areas',
      'Voir les domaines d’activité',
      '查看业务领域',
    ),
    stats: [
      {
        value: T('+20 años', '+20 years', '+20 ans', '20 余年'),
        label: T('de trayectoria', 'of experience', 'd’expérience', '从业经验'),
      },
      {
        value: T('2 sedes', '2 offices', '2 bureaux', '2 个办公点'),
        label: T('en el Perú', 'in Peru', 'au Pérou', '位于秘鲁'),
      },
      {
        value: T('24 horas', '24 hours', '24 heures', '24 小时'),
        label: T('de respuesta', 'response time', 'de réponse', '响应时间'),
      },
    ],
    badgeTop: T('Abogados', 'Lawyers', 'Avocats', '律师'),
    badgeBottom: T('24 horas', '24 hours', '24 heures', '24 小时'),
    statsLabel: T('Nuestra firma en cifras', 'Our firm in numbers', 'Le cabinet en chiffres', '我们的数据'),
    slideName: T('La firma', 'The firm', 'Le cabinet', '律所'),
  },

  founder: {
    eyebrow: T('Socio fundador · CEO', 'Founding partner · CEO', 'Associé fondateur · CEO', '创始合伙人 · 首席执行官'),
    titleLead: T('Detrás de cada caso,', 'Behind every case,', 'Derrière chaque dossier,', '每一个案件背后，'),
    titleAccent: T(
      'un compromiso personal',
      'a personal commitment',
      'un engagement personnel',
      '都是一份个人承诺',
    ),
    desc: T(
      'Más de veinte años defendiendo los derechos de personas y empresas. Atención directa del fundador, criterio estratégico y absoluta reserva en cada etapa del proceso.',
      'More than twenty years defending the rights of individuals and companies. Direct attention from the founder, strategic judgment and complete discretion at every stage.',
      'Plus de vingt ans à défendre les droits des particuliers et des entreprises. Un suivi direct par le fondateur, un regard stratégique et une discrétion absolue à chaque étape.',
      '二十余年来，我们为个人与企业维护合法权益。由创始人亲自跟进，秉持战略判断，全程严格保密。',
    ),
    primary: T('Agendar consulta', 'Book a consultation', 'Prendre rendez-vous', '预约咨询'),
    secondary: T('Conocer la firma', 'Meet the firm', 'Découvrir le cabinet', '了解本所'),
    signatureRole: T('Dirección general', 'Managing direction', 'Direction générale', '管理层'),
    signatureFirm: T('Corporación Astrubal', 'Corporación Astrubal', 'Corporación Astrubal', 'Corporación Astrubal'),
    tag: T('Socio fundador', 'Founding partner', 'Associé fondateur', '创始合伙人'),
    alt: T(
      'Retrato del socio fundador y CEO de Corporación Astrubal',
      'Portrait of the founding partner and CEO of Corporación Astrubal',
      'Portrait de l’associé fondateur et CEO de Corporación Astrubal',
      'Corporación Astrubal 创始合伙人兼首席执行官肖像',
    ),
    slideName: T('Socio fundador', 'Founding partner', 'Associé fondateur', '创始合伙人'),
  },

  offices: {
    eyebrow: T('Cobertura y atención', 'Coverage and service', 'Présence et service', '服务网络'),
    titleLead: T('Dos sedes,', 'Two offices,', 'Deux bureaux,', '两个办公点，'),
    titleAccent: T('una misma firma', 'one same firm', 'un même cabinet', '同一家律所'),
    desc: T(
      'Atendemos en Barranca y Pueblo Libre, con reuniones presenciales o virtuales y respuesta en menos de 24 horas hábiles.',
      'We serve clients in Barranca and Pueblo Libre, with in-person or online meetings and a response within 24 business hours.',
      'Nous vous accueillons à Barranca et Pueblo Libre, en présentiel ou à distance, avec une réponse sous 24 heures ouvrables.',
      '我们在巴兰卡和普韦布洛利布雷为您服务，可现场或线上会谈，并在 24 个工作小时内回复。',
    ),
    primary: T('Ver contacto', 'View contact', 'Voir le contact', '查看联系方式'),
    secondary: T('Llamar ahora', 'Call now', 'Appeler maintenant', '立即致电'),
    officeLabel: T('Sede', 'Office', 'Bureau', '办公点'),
    note: T(
      'Abogados 24 horas · Atención presencial y virtual',
      'Lawyers available 24 hours · In person and online',
      'Avocats 24 heures · En présentiel et à distance',
      '24 小时律师服务 · 现场与线上',
    ),
    offices: [
      {
        city: T('Barranca · Lima', 'Barranca · Lima', 'Barranca · Lima', '巴兰卡 · 利马'),
        address: T('Jr. Progreso N° 256, Int. 101', 'Jr. Progreso No. 256, Suite 101', 'Jr. Progreso n° 256, bureau 101', '进步街 256 号 101 室'),
        phone: '016 542 206',
        tel: '+5116542206',
      },
      {
        city: T('Pueblo Libre · Lima', 'Pueblo Libre · Lima', 'Pueblo Libre · Lima', '普韦布洛利布雷 · 利马'),
        address: T('Av. Del Río N° 103', 'Av. Del Río No. 103', 'Av. Del Río n° 103', '德尔里奥大道 103 号'),
        phone: '994 102 571',
        tel: '+51994102571',
      },
    ],
    slideName: T('Nuestras sedes', 'Our offices', 'Nos bureaux', '我们的办公点'),
  },

  ui: {
    carousel: T(
      'Contenido destacado de Corporación Astrubal',
      'Featured content from Corporación Astrubal',
      'À la une chez Corporación Astrubal',
      'Corporación Astrubal 精选内容',
    ),
    previous: T('Diapositiva anterior', 'Previous slide', 'Diapositive précédente', '上一张'),
    next: T('Diapositiva siguiente', 'Next slide', 'Diapositive suivante', '下一张'),
    pause: T('Pausar el recorrido automático', 'Pause automatic rotation', 'Mettre en pause le défilement', '暂停自动轮播'),
    play: T('Reanudar el recorrido automático', 'Resume automatic rotation', 'Reprendre le défilement', '继续自动轮播'),
    goTo: T('Ir a la diapositiva', 'Go to slide', 'Aller à la diapositive', '转到第'),
    of: T('de', 'of', 'sur', '共'),
    slideOf: T('Diapositiva', 'Slide', 'Diapositive', '第'),
  },
};

const slideNames = [hero.brand.slideName, hero.founder.slideName, hero.offices.slideName];

function slidePositionLabel(position, lang) {
  const total = SLIDE_COUNT;
  if (lang === 'zh') return `第 ${position} 张，共 ${total} 张`;
  if (lang === 'fr') return `Diapositive ${position} sur ${total}`;
  if (lang === 'en') return `Slide ${position} of ${total}`;
  return `Diapositiva ${position} de ${total}`;
}

function goToLabel(position, lang) {
  if (lang === 'zh') return `转到第 ${position} 张`;
  return `${pick(hero.ui.goTo, lang)} ${position}`;
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(query.matches);
    query.addEventListener?.('change', onChange);
    return () => query.removeEventListener?.('change', onChange);
  }, []);

  return reduced;
}

export default function Banner() {
  const lang = useLanguage();
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [paused, setPaused] = useState(false);
  const [hidden, setHidden] = useState(
    () => typeof document !== 'undefined' && document.hidden,
  );
  const [inView, setInView] = useState(true);
  const [announce, setAnnounce] = useState('');

  const reducedMotion = usePrefersReducedMotion();
  const sectionRef = useRef(null);
  const touchX = useRef(null);

  const running = !reducedMotion && !hovered && !focused && !paused && !hidden && inView;

  useEffect(() => {
    if (!running) return undefined;
    const timer = window.setTimeout(() => {
      setIndex((current) => (current + 1) % SLIDE_COUNT);
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [running, index]);

  useEffect(() => {
    const onVisibility = () => setHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.15 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const goTo = (next, manual = false) => {
    const normalized = ((next % SLIDE_COUNT) + SLIDE_COUNT) % SLIDE_COUNT;
    setIndex(normalized);
    if (manual) {
      setAnnounce(
        `${slidePositionLabel(normalized + 1, lang)}: ${pick(slideNames[normalized], lang)}`,
      );
    }
  };

  const onFocus = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setFocused(true);
  };

  const onBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
  };

  const onTouchStart = (event) => {
    touchX.current = event.touches[0]?.clientX ?? null;
  };

  const onTouchEnd = (event) => {
    if (touchX.current == null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchX.current;
    const delta = endX - touchX.current;
    touchX.current = null;
    if (Math.abs(delta) < 45) return;
    goTo(index + (delta < 0 ? 1 : -1), true);
  };

  const isActive = (position) => position === index;

  return (
    <section
      ref={sectionRef}
      className="hero"
      id="inicio"
      role="region"
      aria-roledescription="carousel"
      aria-label={pick(hero.ui.carousel, lang)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={onFocus}
      onBlur={onBlur}
    >
      <div className="hero-viewport" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        {/* 01 — La firma ------------------------------------------------ */}
        <article
          id="hero-slide-1"
          className={`hero-slide hero-slide--brand${isActive(0) ? ' is-active' : ''}`}
          role="group"
          aria-roledescription="slide"
          aria-label={slidePositionLabel(1, lang)}
          aria-hidden={!isActive(0)}
        >
          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="hero-eyebrow">{pick(hero.brand.eyebrow, lang)}</span>

              <h1 className="hero-title" id="hero-title">
                <span className="hero-title-lead">{pick(hero.brand.titleLead, lang)}</span>{' '}
                <span className="hero-title-accent">{pick(hero.brand.titleAccent, lang)}</span>
              </h1>

              <p className="hero-tagline">{pick(hero.brand.tagline, lang)}</p>

              <p className="hero-desc">{pick(hero.brand.desc, lang)}</p>

              <div className="hero-actions">
                <Link className="btn-gold" to="/contacto">
                  {pick(hero.brand.primary, lang)}
                </Link>
                <Link className="btn-outline" to="/areas">
                  {pick(hero.brand.secondary, lang)}
                </Link>
              </div>

              <ul className="hero-stats" aria-label={pick(hero.brand.statsLabel, lang)}>
                {hero.brand.stats.map((stat) => (
                  <li key={pick(stat.label, 'es')}>
                    <strong>{pick(stat.value, lang)}</strong>
                    <span>{pick(stat.label, lang)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="hero-badge">
              <span className="hero-badge-icon">
                <i className="fa-regular fa-clock" aria-hidden="true" />
              </span>
              <span className="hero-badge-text">
                {pick(hero.brand.badgeTop, lang)}
                <strong>{pick(hero.brand.badgeBottom, lang)}</strong>
              </span>
            </div>
          </div>
        </article>

        {/* 02 — Socio fundador ----------------------------------------- */}
        <article
          id="hero-slide-2"
          className={`hero-slide hero-slide--founder${isActive(1) ? ' is-active' : ''}`}
          role="group"
          aria-roledescription="slide"
          aria-label={slidePositionLabel(2, lang)}
          aria-hidden={!isActive(1)}
        >
          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="hero-eyebrow">{pick(hero.founder.eyebrow, lang)}</span>

              <h2 className="hero-title">
                <span className="hero-title-lead">{pick(hero.founder.titleLead, lang)}</span>{' '}
                <span className="hero-title-accent">{pick(hero.founder.titleAccent, lang)}</span>
              </h2>

              <p className="hero-desc">{pick(hero.founder.desc, lang)}</p>

              <div className="hero-actions">
                <Link className="btn-gold" to="/contacto">
                  {pick(hero.founder.primary, lang)}
                </Link>
                <Link className="btn-outline" to="/la-firma">
                  {pick(hero.founder.secondary, lang)}
                </Link>
              </div>

              <div className="hero-signature">
                <span className="hero-signature-line" aria-hidden="true" />
                <span className="hero-signature-text">
                  <strong>{pick(hero.founder.signatureRole, lang)}</strong>
                  <span>{pick(hero.founder.signatureFirm, lang)}</span>
                </span>
              </div>
            </div>

            <div className="hero-portrait">
              <picture>
                <source srcSet="/assets/hero/fundador.webp" type="image/webp" />
                <img
                  src="/assets/hero/fundador.png"
                  alt={pick(hero.founder.alt, lang)}
                  width="520"
                  height="758"
                  loading="eager"
                  decoding="async"
                />
              </picture>
              <span className="hero-portrait-tag">{pick(hero.founder.tag, lang)}</span>
            </div>
          </div>
        </article>

        {/* 03 — Sedes --------------------------------------------------- */}
        <article
          id="hero-slide-3"
          className={`hero-slide hero-slide--offices${isActive(2) ? ' is-active' : ''}`}
          role="group"
          aria-roledescription="slide"
          aria-label={slidePositionLabel(3, lang)}
          aria-hidden={!isActive(2)}
        >
          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="hero-eyebrow">{pick(hero.offices.eyebrow, lang)}</span>

              <h2 className="hero-title">
                <span className="hero-title-lead">{pick(hero.offices.titleLead, lang)}</span>{' '}
                <span className="hero-title-accent">{pick(hero.offices.titleAccent, lang)}</span>
              </h2>

              <p className="hero-desc">{pick(hero.offices.desc, lang)}</p>

              <div className="hero-actions">
                <Link className="btn-gold" to="/contacto">
                  {pick(hero.offices.primary, lang)}
                </Link>
                <a className="btn-outline" href="tel:+5116542206">
                  <i className="fa-solid fa-phone" aria-hidden="true" />
                  {pick(hero.offices.secondary, lang)}
                </a>
              </div>
            </div>

            <div className="hero-offices">
              {hero.offices.offices.map((office) => (
                <article className="hero-office" key={office.phone}>
                  <span className="hero-office-icon" aria-hidden="true">
                    <i className="fa-solid fa-location-dot" />
                  </span>
                  <div className="hero-office-body">
                    <span className="hero-office-label">
                      {pick(hero.offices.officeLabel, lang)} · {pick(office.city, lang)}
                    </span>
                    <p>{pick(office.address, lang)}</p>
                    <a href={`tel:${office.tel}`}>
                      <i className="fa-solid fa-phone" aria-hidden="true" />
                      {office.phone}
                    </a>
                  </div>
                </article>
              ))}

              <p className="hero-office-note">
                <i className="fa-regular fa-clock" aria-hidden="true" />
                {pick(hero.offices.note, lang)}
              </p>
            </div>
          </div>
        </article>
      </div>

      <div className="hero-controls">
        <div className="container hero-controls-inner">
          <div className="hero-progress">
            <div className="hero-dots">
              {slideNames.map((name, position) => (
                <button
                  key={pick(name, 'es')}
                  type="button"
                  className={`hero-dot${isActive(position) ? ' is-active' : ''}`}
                  aria-label={`${goToLabel(position + 1, lang)}: ${pick(name, lang)}`}
                  aria-current={isActive(position) ? 'true' : undefined}
                  onClick={() => goTo(position, true)}
                />
              ))}
            </div>

            <span className="hero-count" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
              <i>/</i>
              {String(SLIDE_COUNT).padStart(2, '0')}
            </span>
          </div>

          <div className="hero-nav">
            {!reducedMotion && (
              <button
                type="button"
                className="hero-nav-btn hero-toggle"
                aria-label={pick(paused ? hero.ui.play : hero.ui.pause, lang)}
                onClick={() => setPaused((value) => !value)}
              >
                <i
                  className={paused ? 'fa-solid fa-play' : 'fa-solid fa-pause'}
                  aria-hidden="true"
                />
              </button>
            )}

            <button
              type="button"
              className="hero-nav-btn"
              aria-label={pick(hero.ui.previous, lang)}
              onClick={() => goTo(index - 1, true)}
            >
              <i className="fa-solid fa-arrow-left" aria-hidden="true" />
            </button>

            <button
              type="button"
              className="hero-nav-btn"
              aria-label={pick(hero.ui.next, lang)}
              onClick={() => goTo(index + 1, true)}
            >
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {announce}
      </p>
    </section>
  );
}
