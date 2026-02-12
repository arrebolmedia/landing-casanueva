# Casanueva by Las Mañanitas - Landing Page

Landing page de alta conversión para Casanueva, enfocada en bodas de lujo. Construida con Next.js y TailwindCSS.

## Stack Tecnológico

- **Framework**: Next.js 14 (App Router)
- **Estilos**: TailwindCSS
- **Lenguaje**: TypeScript
- **Deployment**: Vercel (recomendado)

## Instalación

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Compilar para producción
npm run build

# Iniciar servidor de producción
npm start
```

El sitio estará disponible en [http://localhost:3000](http://localhost:3000)

## Estructura del Proyecto

```
Landing-Casanueva/
├── app/
│   ├── (site)/
│   │   └── casanueva/
│   │       └── page.tsx        # Página principal
│   ├── globals.css             # Estilos globales
│   └── layout.tsx              # Layout raíz
├── components/
│   └── casanueva/
│       ├── Navbar.tsx
│       ├── HeroEditorial.tsx
│       ├── SectionManifesto.tsx
│       ├── SectionSpacesGallery.tsx
│       ├── SectionExperience.tsx
│       ├── SectionSignature.tsx
│       ├── SectionTestimonials.tsx
│       ├── SectionDetailsFAQ.tsx
│       ├── SectionContactForm.tsx
│       └── Footer.tsx
└── public/
    ├── images/
    │   └── casanueva/           # Imágenes del proyecto
    └── videos/                  # Videos del proyecto
```

## Características

- ✅ Diseño editorial, atemporal y elegante
- ✅ Optimizado para conversión con múltiples CTAs
- ✅ Formulario de contacto con validación
- ✅ FAQ con accordion interactivo
- ✅ Responsive design
- ✅ SEO optimizado
- ✅ Accesibilidad (ARIA labels, alt texts)
- ✅ Performance optimizado (next/image, lazy loading)

## Secciones de la Página

1. **Hero** - Video editorial con CTAs principales
2. **Manifiesto** - Esencia y valores de la marca
3. **Espacios** - Galería de naturaleza y arquitectura
4. **Experiencia** - Etapas de la celebración
5. **Respaldo** - Herencia de Las Mañanitas
6. **Testimonios** - Historias de parejas
7. **Detalles** - FAQ y filtro "Ideal para ustedes si..."
8. **Contacto** - Formulario y CTAs finales
9. **Footer** - Links y contacto

## Assets Multimedia

Para que la página funcione completamente, agrega tus assets en:

- `/public/videos/casanueva-hero.mp4` - Video del hero
- `/public/images/casanueva/01.jpg` a `06.jpg` - Galería de espacios
- `/public/images/casanueva/manifesto.jpg` - Imagen del manifiesto
- `/public/images/casanueva/hero-poster.jpg` - Poster del video

Los componentes incluyen fallbacks para assets faltantes durante el desarrollo.

## Configuración

### Metadata SEO
Edita el archivo `app/(site)/casanueva/page.tsx` para actualizar:
- Title
- Description
- OpenGraph data

### Colores
Los colores usan la paleta stone de Tailwind. Para personalizarlos, edita `tailwind.config.ts`.

### Contenido
Todo el copy está incluido directamente en los componentes y puede editarse según necesidades.

## Deployment

### Vercel (recomendado)
```bash
npm install -g vercel
vercel
```

### Otros servicios
```bash
npm run build
npm start
```

## Notas Importantes

- El formulario simula el envío (console.log). Integra con tu backend o servicio de email.
- Los links de redes sociales son placeholders.
- El botón "Descargar brochure" necesita implementación real.

## Licencia

Propiedad de Las Mañanitas. Todos los derechos reservados.
