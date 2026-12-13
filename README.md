# Repaso AM I — 2° parcial

Página de práctica para Análisis Matemático I (2° parcial y final): modelos de examen con conceptos, pistas graduales,
resolución paso a paso y seguimiento del progreso (guardado en el navegador).

## Correr en tu compu
```bash
npm install
npm run dev
```

## Subir a Vercel
1. Subí esta carpeta a un repositorio de GitHub.
2. En vercel.com → **Add New → Project** → elegí el repo.
3. Vercel detecta Vite solo (también está `vercel.json`). Deploy.

Alternativa sin GitHub: `npm i -g vercel` y después `vercel` dentro de la carpeta.

## Agregar o editar ejercicios
Todo el contenido está en `src/content/`:
- `teoria.js`: las fichas de métodos.
- `profe.js`, `modelos-ab.js`, `modelos-cd.js`, `modelos-ef.js`: exámenes del 2° parcial.
- `final-profe.js`, `final-modelos.js`: exámenes del final (`instancia: 'final'`).
- `index.js`: la lista de exámenes que se muestran (para sumar uno nuevo, importarlo y agregarlo ahí).

Las fórmulas se escriben en LaTeX entre `$...$` (en línea) o `$$...$$` (centradas), y `**texto**` va en negrita.

## Un solo archivo HTML
`npm run build:single` genera `dist-single/index.html`, autocontenido.
