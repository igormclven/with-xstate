# XState + Next.js

Demo local de [XState 5](https://stately.ai/docs/xstate/v5) integrada con Next.js 16 App Router, React 19 y TypeScript 7.

La página conserva el comportamiento del ejemplo original:

- Contador inicial en `999`, con incremento, decremento y reset.
- Toggle entre `Off` y `On`.
- Dos actores independientes gestionados con `useMachine`.

## Requisitos

- Node.js `26.14.0`
- npm `12.2.3`

Las versiones están fijadas en `.nvmrc`, `.node-version` y `package.json`.

## Instalación

```bash
nvm install
nvm use
npm install
```

Si usas otra versión de Node compatible, puedes ejecutar npm 12 con:

```bash
npx npm@12.2.3 install
```

## Desarrollo local

```bash
npm run dev
```

Abre <http://localhost:3000>.

## Comandos disponibles

| Comando                | Descripción                                                               |
| ---------------------- | ------------------------------------------------------------------------- |
| `npm run dev`          | Servidor de desarrollo de Next.js.                                        |
| `npm run build`        | Build de producción.                                                      |
| `npm start`            | Sirve el build de producción.                                             |
| `npm run typecheck`    | Genera tipos de rutas y ejecuta TypeScript sin emitir archivos.           |
| `npm run lint`         | Ejecuta Oxlint con reglas de TypeScript, React, Next.js y accesibilidad.  |
| `npm run format`       | Formatea el proyecto con Oxfmt.                                           |
| `npm run format:check` | Comprueba el formato sin modificar archivos.                              |
| `npm test`             | Ejecuta las pruebas unitarias con Vitest.                                 |
| `npm run test:watch`   | Ejecuta Vitest en modo observador.                                        |
| `npm run test:e2e`     | Ejecuta Playwright y levanta el servidor de desarrollo en el puerto 3100. |
| `npm run check`        | Ejecuta formato, lint, tipos, pruebas unitarias y build.                  |

Para instalar el navegador de Playwright:

```bash
npx playwright install chromium
```

## Estructura

```text
src/
  app/
    layout.tsx          # Layout raíz y metadatos
    page.tsx            # Ruta principal
    globals.css         # Estilos base
    page.module.css     # Estilos de la demo
  components/
    counter.tsx         # Contador presentacional
    toggle.tsx          # Toggle presentacional
    xstate-demo.tsx     # Integración cliente con useMachine
  machines/
    counter-machine.ts  # Máquina tipada del contador
    toggle-machine.ts   # Máquina tipada del toggle
tests/                  # Pruebas de máquinas y componentes
e2e/                    # Pruebas de navegador
```

## Migración realizada

- Pages Router → App Router.
- JavaScript → TypeScript estricto.
- React 17 → React 19.
- XState 4 → XState 5 con `setup`, `assign` y eventos tipados.
- Next.js `latest` → versión fijada `16.5.3`.
- ESLint → Oxlint, compatible con el toolchain actual de TypeScript 7.
- Se añadieron pruebas unitarias, pruebas E2E, formato automático y documentación reproducible.

## Límites

Esta es una demo de una sola página. No utiliza variables de entorno, backend, persistencia, pagos ni servicios externos.
