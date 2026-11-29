# Corporación Astrubal — Abogados y Contadores

Sitio web de **Corporación Astrubal**, construido sobre la base del proyecto TuPlus Nivel 3 (React + Vite).

> **Contenido de demostración.** Los perfiles del equipo, los textos de cada área y las cifras
> son ficticios hasta recibir el contenido oficial del cliente. Los datos de contacto, sedes y
> redes sociales sí corresponden a la información pública de la firma.

## Datos de la firma

- **Nombre:** Corporación Astrubal — Negocios, Contadores y Abogados
- **Sedes:** Jr. Progreso N° 256, Int. 101 (Barranca) · Av. Del Río N° 103 (Pueblo Libre)
- **Teléfonos:** 016 542 206 · 994 102 571 · 996 645 793
- **Correo:** astrubal.amp@gmail.com
- **Áreas:** Civil, Penal, Familia, Laboral, Público, Consultoría y Contabilidad

## Ejecutar en local

```bash
npm install
npm run dev
```

## Compilar para producción

```bash
npm run build
npm run preview
```

## Estructura relevante

```text
src/
├── components/
│   ├── Banner/        Hero principal
│   ├── Navbar/        Cabecera y logo
│   ├── Home/          Portada
│   ├── Practicas/     Listado de áreas
│   ├── AreaDetalle/   Página de cada área
│   ├── Equipo/        Listado y fichas del equipo
│   ├── Cotizador/     Servicios y honorarios
│   ├── Contacto/      Formulario y datos
│   └── Footer/        Pie de página
├── data/
│   ├── practiceAreas.js   Áreas y todo su contenido
│   ├── lawyersExtra.js    Equipo (fichas)
│   └── lawyerProfiles.js  Resúmenes por profesional
└── i18n/              Español, inglés, francés y chino
```

## Pendiente de reemplazo

1. **Logo vectorial** (PNG transparente o SVG) y versión en blanco. El logo actual del header
   es una recreación en SVG (`public/assets/astrubal-mark.svg`).
2. **Fotos y datos del equipo real** (nombres, cargos, colegiatura, formación).
3. **Textos oficiales** de cada área y de "La Firma".
4. **Links definitivos** de Facebook, Instagram y TikTok.
5. **Dominio y correo corporativo** (hoy se usa el Gmail de la firma).
