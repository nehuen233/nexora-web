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
| A | @ | 2.57.91.91 | – | **Web** (parking de Hostinger, se reemplaza al publicar) |
| CNAME | www | nexolinea.com | – | **Web** (se reemplaza al publicar) |
| MX | @ | mx.zoho.com | 10 | Correo |
| MX | @ | mx2.zoho.com | 20 | Correo |
| MX | @ | mx3.zoho.com | 50 | Correo |
| TXT | @ | v=spf1 include:zohomail.com ~all | – | Correo (SPF) |
| TXT | zmail._domainkey | v=DKIM1; k=rsa; p=… (clave de Zoho) | – | Correo (DKIM) |
| TXT | _dmarc | v=DMARC1; p=none | – | Correo (DMARC) |
| TXT | @ | zoho-verification=zb10041232.zmverify.zoho.com | – | Verificación de Zoho |

⚠️ Al publicar la web **solo se cambian el A `@` y el CNAME `www`**. Nunca usar "Restablecer registros DNS" en Hostinger, porque borra la configuración del correo.

## Datos para usar en el sitio

- Email de contacto: `nehuen@nexolinea.com` (opcional: crear el alias `contacto@nexolinea.com` en Zoho, gratis)
- URL canónica: `https://nexolinea.com`
- Zona de trabajo: CABA, Argentina

## Pasos para publicar

El sitio es estático (sin backend ni formulario). Detalle en el `README.md`.

1. **GitHub:** crear el repo vacío `nexora-web` y hacer `git push` (el repo local ya tiene commits).
2. **Hosting gratis:** Cloudflare Pages o Netlify. Conectar el repo, build vacío, directorio de salida `frontend`.
3. **Dominio:** agregar `nexolinea.com` y `www.nexolinea.com` en el panel del hosting y copiar los valores de DNS que te dé.
4. **Hostinger:** editar **solo** el A `@` y el CNAME `www` con esos valores. No tocar MX ni TXT.
5. Esperar la propagación (minutos a algunas horas). El hosting emite el certificado HTTPS automáticamente.

## Pendientes

- [ ] Ver todos los registros en verde en Zoho (Asignación de DNS → Verificar todos los registros)
- [ ] Probar recepción: mandar un mail desde Gmail a nehuen@nexolinea.com
- [ ] Pasar Zoho a Forever Free antes del 4/1/2027 (recordatorio en Calendar el 30/12)
- [ ] Subir el repo a GitHub
- [ ] Publicar la web y cambiar A / CNAME
- [ ] (Opcional) Endurecer DMARC a `p=quarantine` cuando todo funcione
