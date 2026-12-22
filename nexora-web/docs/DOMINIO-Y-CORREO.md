# nexolinea.com: dominio, correo y publicación

Datos de infraestructura de la web de Nexora. **No guardes contraseñas en este archivo** porque va al repo.

## Datos clave

| Qué | Valor |
|---|---|
| Dominio | `nexolinea.com` |
| Registrador | Hostinger (hpanel.hostinger.com → Dominios → nexolinea.com) |
| Nameservers | `aster.dns-parking.com`, `helios.dns-parking.com` (DNS administrado en Hostinger) |
| Titular | Nehuen Barrios |
| Correo | Zoho Mail. Casilla principal `nehuen@nexolinea.com` (superadmin) |
| Panel de correo | mailadmin.zoho.com · Webmail: mail.zoho.com · App: Zoho Mail |
| Plan de correo | Prueba Mail Premium desde 20/12/2026. **Pasar a Forever Free antes del 4/1/2027** |

## Registros DNS actuales (no tocar los de correo)

| Tipo | Nombre | Valor | Prio | Uso |
|---|---|---|---|---|
| A | @ | 75.2.60.5 | – | **Web** (Netlify) |
| CNAME | www | nexora-web-l0oo.netlify.app | – | **Web** (Netlify, redirige a nexolinea.com) |
| MX | @ | mx.zoho.com | 10 | Correo |
| MX | @ | mx2.zoho.com | 20 | Correo |
| MX | @ | mx3.zoho.com | 50 | Correo |
| TXT | @ | v=spf1 include:zohomail.com ~all | – | Correo (SPF) |
| TXT | zmail._domainkey | v=DKIM1; k=rsa; p=… (clave de Zoho) | – | Correo (DKIM) |
| TXT | _dmarc | v=DMARC1; p=none | – | Correo (DMARC) |
| TXT | @ | zoho-verification=zb10041232.zmverify.zoho.com | – | Verificación de Zoho |

⚠️ Para la web **solo se usan el A `@` y el CNAME `www`**. Nunca usar "Restablecer registros DNS" en Hostinger, porque borra la configuración del correo.

## Datos para usar en el sitio

- Email de contacto: `nehuen@nexolinea.com` (opcional: crear el alias `contacto@nexolinea.com` en Zoho, gratis)
- URL canónica: `https://nexolinea.com`
- Zona de trabajo: CABA, Argentina

## Publicación (hecha el 21/12/2026)

- **Hosting:** Netlify, proyecto `nexora-web-l0oo` (app.netlify.com), conectado al repo de GitHub `nehuen233/nexora-web`.
- **Publish directory:** `nexora-web/frontend` · sin build command.
- **Visibilidad:** pública.
- **Dominio:** `nexolinea.com` (principal) y `www.nexolinea.com` (redirige al principal).
- **HTTPS:** certificado de Let's Encrypt, se renueva solo. Force HTTPS activado.
- **Actualizar la web:** cada cambio que se sube a `main` en GitHub se publica solo.

## Pendientes

- [x] Ver todos los registros en verde en Zoho
- [ ] Probar recepción: mandar un mail desde Gmail a nehuen@nexolinea.com
- [ ] Pasar Zoho a Forever Free antes del 4/1/2027 (recordatorio en Calendar el 30/12)
- [x] Subir el repo a GitHub
- [x] Publicar la web y cambiar A / CNAME
- [ ] (Opcional) Endurecer DMARC a `p=quarantine` cuando todo funcione
