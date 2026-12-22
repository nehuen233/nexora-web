# Nexora · web (nexolinea.com)

Sitio de Nexora: sistemas web, apps y QR para negocios de CABA.

Es un sitio **estático**: HTML, CSS y JS, sin frameworks, sin build y sin backend. Los clientes contactan por **WhatsApp** (botones con el mensaje ya escrito) o por mail a nehuen@nexolinea.com. No hay formulario.

## Estructura

```
nexora-web/
├── frontend/
│   ├── index.html          ← home (diseño de Figma "Nexora — Home web")
│   ├── servicios.html
│   ├── qr-para-negocios.html
│   ├── como-trabajamos.html
│   ├── contacto.html       ← botones de WhatsApp por servicio, mail y redes
│   ├── demo-menu.html
│   ├── css/estilos.css
│   ├── css/home.css        ← estilos de la home
│   ├── js/main.js          ← menú del celular y calculador del QR (resto de páginas)
│   ├── js/home.js          ← menú, QR animado, demo del menú y copiar mail
│   ├── assets/             ← logo, favicon, imagen para redes y video del QR
│   ├── robots.txt
│   └── sitemap.xml
├── docs/
│   └── DOMINIO-Y-CORREO.md ← dominio, DNS y correo (Hostinger + Zoho)
├── .gitignore
└── README.md
```

## Verlo en tu compu

Abrí `frontend/index.html` en el navegador, o levantá un servidor local:

```bash
npx serve frontend
```

## Subirlo a GitHub

1. En github.com, tocá **New repository**, ponele `nexora-web` y crealo vacío (sin README ni .gitignore).
2. Desde la carpeta `nexora-web`:

```bash
git remote add origin https://github.com/TU-USUARIO/nexora-web.git
git push -u origin main
```

(El repo ya está inicializado y tiene commits. Si empezás de cero: `git init`, `git add .`, `git commit -m "Web de Nexora"` y `git branch -M main` antes de esos dos comandos.)

## Publicarlo (gratis)

Cualquier hosting de sitios estáticos sirve. Por ejemplo, **Cloudflare Pages** o **Netlify**:

- Conectá el repo de GitHub.
- Build command: *(vacío)*.
- Directorio de salida / publish directory: `frontend`.
- Agregá los dominios `nexolinea.com` y `www.nexolinea.com` en el panel. Te va a dar los valores para el DNS.

Cada `git push` a `main` vuelve a publicar el sitio solo.

### DNS en Hostinger

El dominio está en Hostinger y el correo en Zoho. Para apuntar la web:

- Cambiá **solo** el registro **A** de `@` y el **CNAME** de `www`, con los valores que te dé el hosting.
- No toques los registros MX ni TXT (SPF, DKIM, DMARC, verificación de Zoho).
- **Nunca uses "Restablecer registros DNS"**: borra la configuración del correo de Zoho y dejás de recibir mails.

Los cambios de DNS pueden tardar unas horas en verse. Más detalle en `docs/DOMINIO-Y-CORREO.md`.
