# Portafolio de Bernal Baltodano

Mi sitio personal: experiencia, tecnologías, proyectos y formación en una sola página, para equipos y clientes que buscan un desarrollador full stack.

**[Ver el sitio en vivo](https://bbaltodano-portafolio.vercel.app)**

![React 19](https://img.shields.io/badge/React-19-20232A?style=flat&logo=react&logoColor=61DAFB)
![TypeScript 5.8](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat&logo=typescript&logoColor=white)
![Vite 7](https://img.shields.io/badge/Vite-7-646CFF?style=flat&logo=vite&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind%20CSS-4-0B1120?style=flat&logo=tailwindcss&logoColor=38BDF8)
![Three.js 0.179](https://img.shields.io/badge/Three.js-0.179-000000?style=flat&logo=threedotjs&logoColor=white)
![Framer Motion 12](https://img.shields.io/badge/Framer%20Motion-12-0055FF?style=flat&logo=framer&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat&logo=vercel&logoColor=white)

![Portada del portafolio de Bernal Baltodano](docs/portada.webp)

## Qué incluye

- **Cubo 3D interactivo** de 27 piezas hecho con Three.js, una por tecnología. Se gira con el mouse, el dedo o las flechas del teclado, con inercia independiente de los FPS.
- **Alternativa sin WebGL**: si el navegador no puede crear el contexto 3D, se muestra una cuadrícula con las mismas tecnologías.
- **Carrusel infinito de proyectos** con arrastre, gestos, rueda horizontal y visor de imágenes que se cierra con Escape.
- **Portada con parallax** ligada al desplazamiento, sobre una primera pintura estática que se ve antes de que cargue React.
- **Contenido legible sin JavaScript**: el HTML inicial ya lleva la presentación, la experiencia y los enlaces.
- **SEO técnico**: datos estructurados JSON-LD, Open Graph, sitemap y URL canónica.

## Decisiones técnicas

- **Carga diferida.** Las secciones bajo la portada se importan con `React.lazy` y Three.js va en su propio paquete. El cubo solo se crea cuando está por entrar en pantalla.
- **Consumo controlado.** El cubo y el carrusel dejan de dibujar fuera de pantalla o con la pestaña oculta. En táctiles o con ahorro de datos bajan la resolución de texturas y se apagan las sombras.
- **CSP verificada en cada compilación.** `scripts/security-policy.mjs` comprueba que el hash del JSON-LD coincida con el de `vercel.json`; si no coincide, la compilación falla.
- **Analítica sin publicidad.** Google Analytics 4 funciona sin Google Signals ni personalización de anuncios, y no carga en desarrollo.

## Tecnologías

| Área | Herramientas |
| --- | --- |
| Interfaz | React 19, TypeScript 5.8, Tailwind CSS 4 |
| 3D y movimiento | Three.js, Framer Motion 12, Lenis |
| Compilación | Vite 7 con SWC |
| Calidad | ESLint 9, `tsc` y verificación de la CSP |
| Publicación | Vercel |

## Estructura

```text
├── index.html          Primera pintura, SEO y datos estructurados
├── src/
│   ├── components/     Portada, experiencia, cubo, proyectos y formación
│   ├── data/           Proyectos y configuración de analítica
│   ├── i18n/           Textos de la interfaz
│   └── utils/          Detección de WebGL
├── public/             Imágenes, íconos, sitemap y robots
├── scripts/            Sincronización y revisión de la CSP
└── vercel.json         Cabeceras de seguridad y caché
```

## Ejecutar en local

Requiere Node.js 20.19 o superior.

```bash
git clone https://github.com/bbaltodanodev-lang/vite-portafolio-main.git
cd vite-portafolio-main
npm ci
npm run dev
```

Se abre en `http://127.0.0.1:4050`.

| Comando | Uso |
| --- | --- |
| `npm run build` | Revisa tipos, compila y verifica la CSP |
| `npm run typecheck` | Revisa los tipos |
| `npm run lint` | Analiza el código con ESLint |
| `npm run preview` | Sirve la versión compilada |
| `npm run security:sync` | Actualiza el hash de la CSP tras editar el JSON-LD |

`VITE_GA_MEASUREMENT_ID` es opcional: cambia el ID de Analytics al compilar, y vacío lo desactiva. Rollup está fijado en 4.59.0 porque una versión posterior bloqueaba la compilación; conviene revisarlo antes de actualizar.

## Seguridad y accesibilidad

- Cabeceras CSP, HSTS, `X-Frame-Options`, `Referrer-Policy` y `Permissions-Policy`.
- El cubo respeta `prefers-reduced-motion`, se maneja con teclado y no bloquea el desplazamiento vertical en el teléfono.
- Etiquetas ARIA en enlaces, controles y secciones.

## Autor

**Bernal Baltodano**, ingeniero de sistemas y desarrollador full stack en Costa Rica.

[Portafolio](https://bbaltodano-portafolio.vercel.app) · [LinkedIn](https://www.linkedin.com/in/bernal-baltodano) · [GitHub](https://github.com/bbaltodanodev-lang)
