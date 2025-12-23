# sqa-jqueryui-test

Automatización de la HU-001 (datepicker jQuery UI) usando Playwright + TypeScript + patrón Screenplay.

## Requisitos
- Node.js 18+
- npm

## Instalación
npm install
npm run install:browsers## Ejecutar pruebas
npm test            # todas
npm run test:headed # con navegador visible
npm run test:ui     # modo UI de Playwright## Estructura
- src/screenplay/core: Actor, interfaces (Ability, Task, Question)
- src/screenplay/abilities: BrowseTheWeb
- src/screen/datepicker.screen.ts: Page Object con locators y navegación de meses
- src/screenplay/tasks: NavigateToDatepicker, SelectDate
- src/screenplay/questions: SelectedDate, DateFormat
- tests/datepicker: escenarios .spec.ts

## Escenarios implementados
1) Selección de fecha en mes diferente al actual (HU-001)
2) Validación de formato MM/DD/YYYY (HU-001)

## Notas
- URL base: https://jqueryui.com
- El demo usa iframe (`iframe.demo-frame`); los locators usan frameLocator.
- Formato esperado por defecto: MM/DD/YYYY.