# Zegarra Competition — sitio web

Sitio estático (mobile first) del taller **Zegarra Competition**, Cochabamba, Bolivia:
información del taller, servicios, marcas, contacto y catálogo de motorizados con consulta
por WhatsApp.

**Tecnología:** [Vite](https://vitejs.dev) + HTML/CSS/JavaScript sin framework. Sin backend:
la consulta de un vehículo arma un mensaje y abre `https://wa.me/59167410829?text=...`.

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # genera dist/
npm run preview  # sirve dist/ localmente
```

## Editar contenido

| Qué | Dónde |
| --- | --- |
| Teléfono / WhatsApp, horarios, ciudad | `src/data/config.js` → `BUSINESS` |
| Servicios y marcas | `src/data/config.js` → `SERVICES`, `BRANDS` |
| Catálogo de vehículos | `src/data/vehicles.js` |
| Texto del mensaje de WhatsApp | `src/whatsapp.js` |

### Fotos reales
Por ahora cada vehículo se muestra con una ilustración SVG de su color. Para usar una foto:
1. Copia la imagen a `public/img/` (p. ej. `public/img/xr150l.jpg`, idealmente 1200×750, formato 16:10).
2. En `src/data/vehicles.js` agrega `image: 'img/xr150l.jpg'` al vehículo.

Cada vehículo tiene un enlace directo que se puede compartir: `.../#vehiculo/<id>`.

## Despliegue en GitHub Pages

1. Crea el repositorio en GitHub y sube el código a la rama `main`.
2. En GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Cada push a `main` ejecuta `.github/workflows/deploy.yml` y publica `dist/`.

El proyecto usa `base: './'` en `vite.config.js`, así que funciona tanto en
`https://<usuario>.github.io/<repo>/` como en un dominio propio sin cambios.
