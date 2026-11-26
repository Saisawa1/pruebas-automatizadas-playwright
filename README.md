# Pruebas automatizadas E2E con Playwright

[![Playwright Tests](https://github.com/Saisawa1/pruebas-automatizadas-playwright/actions/workflows/playwright.yml/badge.svg)](https://github.com/Saisawa1/pruebas-automatizadas-playwright/actions/workflows/playwright.yml)

Pruebas **end-to-end** automatizadas con **Playwright + TypeScript**, organizadas con el patrón
**Page Object Model** y ejecutadas automáticamente en **GitHub Actions** en cada *push*.

Se prueban dos sitios públicos de demostración pensados para practicar automatización:
[DemoBlaze](https://www.demoblaze.com/) y [Advantage Online Shopping](https://www.advantageonlineshopping.com/).

**Stack:** Playwright · TypeScript · Node.js · GitHub Actions · Chromium

## Casos de prueba

| # | Sitio | Caso | Qué se verifica |
|---|-------|------|-----------------|
| 1 | DemoBlaze | Filtrar por categoría *Monitors* | Aparecen monitores y no aparecen teléfonos |
| 2 | DemoBlaze | Agregar producto al carrito | Alerta "Product added", producto en el carrito y total correcto |
| 3 | DemoBlaze | Compra completa | Formulario de pedido y mensaje "Thank you for your purchase!" con los datos ingresados |
| 4 | Advantage | Registro: aceptar términos | El botón REGISTER solo se habilita al aceptar los términos |
| 5 | Advantage | Registro: contraseñas distintas | El formulario no se puede enviar |

Las pruebas usan **datos ficticios** y la de registro **no envía** el formulario, así que no crea cuentas.

## Estructura

```
pages/                  Page Objects (DemoBlazePage, RegistroPage)
tests/                  casos de prueba (*.spec.ts)
playwright.config.ts    navegadores, reintentos, capturas y video si una prueba falla
.github/workflows/      ejecución automática en GitHub Actions
```

## Cómo ejecutarlas

```bash
npm install
npx playwright install
npm test                # todas las pruebas, sin ventana
npm run test:headed     # viendo el navegador
npm run report          # abre el reporte HTML
```

## Buenas prácticas aplicadas

- **Page Object Model:** los selectores viven en `pages/`, las pruebas solo describen el flujo.
- **Esperas por condición** (`expect(...).toBeVisible()`) en lugar de pausas fijas.
- **Aserciones en cada paso** del flujo, no solo al final.
- **Evidencia automática:** captura de pantalla y video cuando una prueba falla.
- **Integración continua** con GitHub Actions.

## Autor

**Julian Cano Bustamante** — estudiante de Técnica Profesional en Programación de Sistemas de Información,
Politécnico Colombiano Jaime Isaza Cadavid (Medellín).
