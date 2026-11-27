/* =========================================================
   WINDSOR — LAYOUT CENTRALIZADO
========================================================= */
(function () {
  const headerHTML = `
<header class="header">
<a class="logo" href="index.html">
<img alt="Windsor" class="logo-icon" src="assets/favicon.png">
<span class="logo-name">WINDSOR</span>
</a>
<nav class="desktop-nav">
<ul class="nav-list">
<li><a href="index.html">Inicio</a></li>
<li class="dropdown">
<a href="metodologia.html">Sobre</a>
<ul class="submenu">
<li><a href="metodologia.html">Metodología</a></li>
<li><a href="sedes.html">Sedes</a></li>
<li><a href="movilidad.html">Movilidad</a></li>
<li><a href="careers.html">Careers</a></li>
</ul>
</li>
<li class="dropdown">
<a href="windsor-one.html">Servicios</a>
<ul class="submenu">
<li><a href="windsor-one.html">Windsor One</a></li>
<li><a href="windsor-scale.html">Windsor Scale</a></li>
<li><a href="BeQueer.html">BeQueer</a></li>
<li><a href="reincubadora.html">ReIncubadora</a></li>
<li><a href="paquetes.html">Paquetes</a></li>
</ul>
</li>
<li><a href="bolsa-talento.html">Bolsa de Talento</a></li>
<li><a href="contacto.html">Contacto</a></li>
</ul>
</nav>
<div class="header-actions">
<a class="header-button" href="contacto.html">
Hablemos
<img src="assets/flechasinfondo.svg" class="icon-white" alt="" style="width: 16px; height: 16px;">
</a>
</div>
<button aria-expanded="false" aria-label="Abrir menú" class="menu-button"><span></span><span></span></button>
</header>
<div class="mobile-menu">
<div class="mobile-menu-inner">
<div class="mobile-menu-label">NAVEGACIÓN</div>
<a href="index.html">Inicio</a>
<div class="mobile-group-title">Sobre</div>
<a href="metodologia.html">Metodología</a>
<a href="sedes.html">Sedes</a>
<a href="movilidad.html">Movilidad</a>
<a href="careers.html">Careers</a>
<div class="mobile-group-title">Servicios</div>
<a href="windsor-one.html">Windsor One</a>
<a href="windsor-scale.html">Windsor Scale</a>
<a href="BeQueer.html">BeQueer</a>
<a href="reincubadora.html">ReIncubadora</a>
<a href="paquetes.html">Paquetes</a>
<div class="mobile-group-title">Talento</div>
<a href="bolsa-talento.html">Bolsa de Talento</a>
<div class="mobile-group-title">Contacto</div>
<a href="contacto.html">Contacto</a>
</div>
</div>
  `;

  const footerHTML = `
<footer class="footer">
<div class="footer-logo">
<img alt="Windsor" src="assets/favicon.png" style="width:34px; height:34px; display:block;">
<span>WINDSOR</span>
</div>
<div class="footer-groups">
<div class="footer-group">
<h4>Sobre</h4>
<a href="metodologia.html">Metodología</a>
<a href="sedes.html">Sedes</a>
<a href="movilidad.html">Movilidad</a>
<a href="careers.html">Careers</a>
</div>
<div class="footer-group">
<h4>Servicios</h4>
<a href="windsor-one.html">Windsor One</a>
<a href="windsor-scale.html">Windsor Scale</a>
<a href="BeQueer.html">BeQueer</a>
<a href="reincubadora.html">ReIncubadora</a>
<a href="paquetes.html">Paquetes</a>
</div>
<div class="footer-group">
<h4>Red</h4>
<a href="bolsa-talento.html">Bolsa de Talento</a>
</div>
<div class="footer-group">
<h4>Legal</h4>
<a href="transparencia.html">Términos y Transparencia</a>
<a href="contacto.html">Contacto</a>
</div>
</div>
<div class="footer-tagline">Precisión aplicada.</div>
</footer>
  `;

  const headerSlot = document.getElementById('site-header');
  const footerSlot = document.getElementById('site-footer');

  if (headerSlot) headerSlot.outerHTML = headerHTML;
  if (footerSlot) footerSlot.outerHTML = footerHTML;

  const currentPath = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
  document.querySelectorAll('.nav-list a, .submenu a, .mobile-menu a, .footer-group a').forEach(function (link) {
    const href = (link.getAttribute('href') || '').split('#')[0].toLowerCase();
    if (href && href === currentPath) link.classList.add('active');
  });
})();
