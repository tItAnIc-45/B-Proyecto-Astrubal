import { Link } from 'react-router-dom';
import useLanguage from '../../i18n/useLanguage';
import { pick } from '../../i18n/languages';
import './Banner.css';

const T = (es, en, fr, zh) => ({ es, en, fr, zh });

const hero = {
  eyebrow: T('Corporación Astrubal', 'Corporación Astrubal', 'Corporación Astrubal', 'Corporación Astrubal'),
  titleLead: T('Defensa legal con', 'Legal defense backed by', 'Une défense juridique avec', '专业法律辩护'),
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
};

export default function Banner() {
  const lang = useLanguage();

  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="hero-bg" aria-hidden="true" />
      <div className="hero-overlay" aria-hidden="true" />

      <div className="container hero-container">
        <div className="hero-copy">
          <span className="hero-eyebrow">{pick(hero.eyebrow, lang)}</span>

          <h1 className="hero-title" id="hero-title">
            <span className="hero-title-lead">{pick(hero.titleLead, lang)}</span>
            <span className="hero-title-accent">{pick(hero.titleAccent, lang)}</span>
          </h1>

          <p className="hero-tagline">{pick(hero.tagline, lang)}</p>

          <p className="hero-desc">{pick(hero.desc, lang)}</p>

          <div className="hero-actions">
            <Link className="btn-gold" to="/contacto">
              {pick(hero.primary, lang)}
            </Link>
            <Link className="btn-outline" to="/areas">
              {pick(hero.secondary, lang)}
            </Link>
          </div>

          <ul className="hero-stats" aria-label={pick(hero.statsLabel, lang)}>
            {hero.stats.map((stat) => (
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
            {pick(hero.badgeTop, lang)}
            <strong>{pick(hero.badgeBottom, lang)}</strong>
          </span>
        </div>
      </div>
    </section>
  );
}
