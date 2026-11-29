import './Footer.css';

const footerMarkup = `<footer>
<div class="container">
<div class="footer-grid">
<div>
<a class="footer-logo" href="/">
<img class="footer-logo-mark" src="/assets/astrubal-mark.svg" alt="" width="40" height="36" />
ASTRUBAL <span class="gold-text">ABOGADOS</span>
</a>
<p class="footer-desc" data-lang="footer_desc">Corporación Astrubal: abogados y contadores al servicio de personas y empresas, con sedes en Barranca y Pueblo Libre.</p>
<ul class="footer-social">
<li><a href="https://www.facebook.com/astrubalabogados" target="_blank" rel="noopener noreferrer" aria-label="Facebook de Corporación Astrubal"><i class="fa-brands fa-facebook-f" aria-hidden="true"></i></a></li>
<li><a href="https://www.instagram.com/astrubalabogados" target="_blank" rel="noopener noreferrer" aria-label="Instagram de Corporación Astrubal"><i class="fa-brands fa-instagram" aria-hidden="true"></i></a></li>
<li><a href="https://www.tiktok.com/@astrubal.abogados" target="_blank" rel="noopener noreferrer" aria-label="TikTok de Corporación Astrubal"><i class="fa-brands fa-tiktok" aria-hidden="true"></i></a></li>
</ul>
</div>
<div>
<h3 class="footer-title" data-lang="foot_nav">Navegación</h3>
<ul class="footer-links">
<li><a data-lang="nav_firm" href="/la-firma">La Firma</a></li>
<li><a data-lang="nav_practices" href="/areas">Áreas de Práctica</a></li>
<li><a data-lang="nav_team" href="/equipo">Nuestros Abogados</a></li>
<li><a data-lang="nav_calculator" href="/cotizador">Servicios y Honorarios</a></li>
</ul>
</div>
<div>
<h3 class="footer-title" data-lang="foot_contact">Contacto</h3>
<ul class="footer-links footer-contact">
<li><i class="fa-solid fa-location-dot" aria-hidden="true"></i> Jr. Progreso N° 256, Int. 101 — Barranca</li>
<li><i class="fa-solid fa-location-dot" aria-hidden="true"></i> Av. Del Río N° 103 — Pueblo Libre</li>
<li><a href="tel:+5116542206"><i class="fa-solid fa-phone" aria-hidden="true"></i> 016 542 206</a></li>
<li><a href="tel:+51994102571"><i class="fa-solid fa-mobile-screen" aria-hidden="true"></i> 994 102 571</a></li>
<li><a href="tel:+51996645793"><i class="fa-solid fa-mobile-screen" aria-hidden="true"></i> 996 645 793</a></li>
<li><a href="mailto:astrubal.amp@gmail.com"><i class="fa-solid fa-envelope" aria-hidden="true"></i> astrubal.amp@gmail.com</a></li>
</ul>
</div>
<div>
<h3 class="footer-title" data-lang="foot_legal">Legal</h3>
<ul class="footer-links">
<li><a data-en="Terms of Service" data-es="Términos de Servicio" data-fr="Conditions d’utilisation" data-zh="服务条款" href="/legal#terminos">Términos de Servicio</a></li>
<li><a data-en="Privacy Policy" data-es="Política de Privacidad" data-fr="Politique de confidentialité" data-zh="隐私政策" href="/legal#privacidad">Política de Privacidad</a></li>
<li><a data-en="Code of Ethics" data-es="Código de Ética" data-fr="Code d’éthique" data-zh="职业道德准则" href="/legal#etica">Código de Ética</a></li>
</ul>
</div>
</div>
<div class="footer-bottom">
<div data-en="© 2026 Corporación Astrubal. All rights reserved." data-es="© 2026 Corporación Astrubal. Todos los derechos reservados." data-fr="© 2026 Corporación Astrubal. Tous droits réservés." data-zh="© 2026 Corporación Astrubal. 版权所有。">© 2026 Corporación Astrubal. Todos los derechos reservados.</div>
<div data-en="Lawyers and accountants · Barranca and Pueblo Libre" data-es="Abogados y contadores · Barranca y Pueblo Libre" data-fr="Avocats et comptables · Barranca et Pueblo Libre" data-zh="律师与会计师 · Barranca 与 Pueblo Libre">Abogados y contadores · Barranca y Pueblo Libre</div>
</div>
</div>
</footer>`;

export default function Footer() {
  return <div dangerouslySetInnerHTML={{ __html: footerMarkup }} />;
}
