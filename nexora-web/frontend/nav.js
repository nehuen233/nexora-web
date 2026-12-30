(function () {
  var r = document.currentScript.dataset.root || './';
  var WA = 'https://wa.me/5491134259272?text=Hola%2C%20quiero%20consultar%20por%20un%20servicio%20de%20Nexora';
  var items = [['Inicio', r], ['Servicios 3D', r + 'sala/'], ['Detalle QR', r + 'detalle-qr/'], ['Demo', r + 'demo-gastro/'], ['Demo café 3D', r + 'demo-cafe/'], ['Precios', r + 'precios/'], ['Cómo trabajamos', r + 'como-trabajamos/'], ['FAQ', r + 'preguntas/'], ['Contacto', r + 'contacto/']];
  var cur = location.pathname.replace(/index\.html$/, '');
  var esDemo = /\/demo-gastro\/$/.test(cur);
  var esSala = /\/sala\/$/.test(cur);
  var esHome = new URL(r, location.href).pathname === cur;
  var usa3D = !!document.getElementById('root') || !!document.getElementById('c');

  var s = document.createElement('style');
  s.textContent =
    '.nx-nav{position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:9999;display:flex;align-items:center;gap:4px;padding:4px;border-radius:99px;background:rgba(5,10,34,.82);backdrop-filter:blur(12px);border:1px solid rgba(156,182,240,.25);font:400 12px Inter,system-ui,sans-serif}' +
    '.nx-links{display:flex;gap:4px}' +
    '.nx-nav a,.nx-nav button{color:#E8EEF0;text-decoration:none;padding:7px 12px;border-radius:99px;white-space:nowrap;font:inherit;background:none;border:0;cursor:pointer}' +
    '.nx-nav a.on{background:#E8EEF0;color:#050A22}' +
    '.nx-nav a.nx-wa{background:#C6F432;color:#0b1200;font-weight:600}' +
    '.nx-nav a:focus-visible,.nx-nav button:focus-visible{outline:2px solid #C6F432;outline-offset:2px}' +
    '.nx-nav .nx-tog{display:none}' +
    '.nx-nav.demo{top:auto;bottom:14px}' +
    '@media(max-width:1200px){.nx-nav{top:auto;bottom:calc(10px + env(safe-area-inset-bottom));font-size:14px}.nx-nav .nx-tog{display:block}.nx-nav a,.nx-nav button{padding:0 18px;min-height:44px;display:flex;align-items:center}.nx-nav .nx-tog{display:flex}' +
    '.nx-links{display:none;position:absolute;bottom:calc(100% + 8px);left:50%;transform:translateX(-50%);flex-direction:column;width:230px;padding:8px;border-radius:20px;background:#070d29;border:1px solid rgba(156,182,240,.25)}.nx-nav.open .nx-links{display:flex}.nx-nav.sala{top:14px;bottom:auto}.nx-nav.sala .nx-links{bottom:auto;top:calc(100% + 8px)}}' +
    '@media(min-width:601px) and (max-width:1200px){.nx-nav:not(.demo){top:14px;bottom:auto}.nx-nav:not(.demo) .nx-links{bottom:auto;top:calc(100% + 8px)}}' +
    '@media(max-width:600px){.nx-nav.det{bottom:54px}.nx-nav.home{top:8px;bottom:auto;left:auto;right:10px;transform:none;font-size:13px}.nx-nav.home a,.nx-nav.home button{padding:0 12px}.nx-nav.home .nx-links{bottom:auto;top:calc(100% + 8px);left:auto;right:0;transform:none}}' +
    '@media(max-width:400px){.nx-nav.sala{left:auto;right:72px;transform:none;font-size:13px}.nx-nav.sala a,.nx-nav.sala button{padding:0 11px}}' +
    '@media(max-height:500px) and (min-width:601px) and (max-width:1200px){.nx-nav.sala{left:96px;transform:none;font-size:13px}.nx-nav.sala a,.nx-nav.sala button{padding:0 13px}.nx-nav .nx-links{max-height:calc(100vh - 90px);overflow:auto}}' +
    '.nx-fb{position:fixed;inset:0;z-index:9000;overflow:auto;display:flex;flex-direction:column;justify-content:center;padding:90px 24px;box-sizing:border-box;background:radial-gradient(circle at 75% 15%,#17337d,#050A22 60%);color:#E8EEF0;font:400 17px/1.6 Inter,system-ui,sans-serif}' +
    '.nx-fb>div{width:100%;max-width:760px;margin:auto}.nx-fb h1{font-size:clamp(36px,7vw,68px);line-height:1.05;letter-spacing:-.04em;font-weight:500;margin:0 0 20px}.nx-fb a{display:inline-block;margin:18px 10px 0 0;padding:14px 24px;border-radius:99px;text-decoration:none;font-weight:600;color:#E8EEF0;border:1px solid rgba(156,182,240,.4)}.nx-fb a.p{background:#C6F432;color:#0b1200;border-color:#C6F432}';
  document.head.appendChild(s);

  function link(txt, href, cls) {
    var a = document.createElement('a');
    a.href = href; a.textContent = txt; if (cls) a.className = cls;
    if (href === WA) { a.target = '_blank'; a.rel = 'noopener'; }
    return a;
  }

  var n = document.createElement('nav');
  n.className = 'nx-nav' + (esDemo ? ' demo' : esSala ? ' sala' : esHome ? ' home' : document.getElementById('c') ? ' det' : '');
  n.setAttribute('aria-label', 'Principal');
  var t = document.createElement('button');
  t.type = 'button'; t.className = 'nx-tog'; t.textContent = 'Menú';
  t.setAttribute('aria-expanded', 'false');
  var l = document.createElement('div'); l.className = 'nx-links';
  items.forEach(function (it) {
    var a = link(it[0], it[1]);
    if (new URL(it[1], location.href).pathname === cur) { a.className = 'on'; a.setAttribute('aria-current', 'page'); }
    l.appendChild(a);
  });
  function abrir(v) { n.classList.toggle('open', v); t.setAttribute('aria-expanded', String(v)); }
  t.addEventListener('click', function () { abrir(!n.classList.contains('open')); });
  document.addEventListener('click', function (e) { if (!n.contains(e.target)) abrir(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') abrir(false); });
  n.append(t, l, link('WhatsApp', WA, 'nx-wa'));
  document.body.appendChild(n);

  // Cartel de Netlify: más chico (75%) y sin tapar textos ni el menú. Si se apaga en Netlify, esto no hace nada.
  if (esHome) document.body.classList.add('nx-home');
  var nb = document.createElement('style');
  nb.textContent =
    '#nl-badge-frame{left:0!important;right:auto!important;transform:scale(.75)!important;transform-origin:0 100%!important;z-index:9998!important}' +
    '.nx-home #nl-badge-frame{left:auto!important;right:0!important;transform-origin:100% 100%!important}' +
    '@media(max-width:600px){body:not(.nx-home) #nl-badge-frame{bottom:calc(62px + env(safe-area-inset-bottom))!important}body:has(.nx-nav.det) #nl-badge-frame{bottom:108px!important}body:has(.nx-nav.sala) #nl-badge-frame{bottom:0!important}}' +
    '@media(max-width:820px){body:has(.nx-nav.sala) #nl-badge-frame{left:calc(50% - 70px)!important;bottom:-4px!important}body:has(#nl-badge-frame) .reveal{margin-bottom:12px}}' +
    '@media(min-width:821px){body:has(#nl-badge-frame) .model{margin-bottom:28px}}';
  document.head.appendChild(nb);

  // Versión simple para navegadores sin WebGL
  if (usa3D) {
    var ok = false;
    try {
      var g = document.createElement('canvas').getContext('webgl2');
      ok = !!g;
      var x = g && g.getExtension('WEBGL_lose_context'); if (x) x.loseContext();
    } catch (e) {}
    if (!ok) {
      var f = document.createElement('main'); f.className = 'nx-fb';
      var d = document.createElement('div'), h = document.createElement('h1'), p = document.createElement('p');
      h.textContent = 'Todo negocio empieza con un clic.';
      p.textContent = 'QR para menú y reseñas, páginas web y agentes de WhatsApp. Todo lo que tu negocio necesita para que lo encuentren y le escriban.';
      d.append(h, p, link('Escribinos por WhatsApp', WA, 'p'), link('Ver precios', r + 'precios/'));
      f.appendChild(d); document.body.appendChild(f);
    }
  }
})();
