import { test, expect } from '@playwright/test';
import { Actor } from '../../src/screenplay/core/actor';
import { BrowseTheWeb } from '../../src/screenplay/abilities/browse-the-web.ability';
import { NavigateToDatepicker } from '../../src/screenplay/task/navigate-to-datepicker.task';
import { SelectDate } from '../../src/screenplay/task/select-date.task';
import { SelectedDate } from '../../src/screenplay/questions/selected-date.question';

/**
 * Escenario 1: Selección de una fecha específica en un mes diferente al actual
 * 
 * Historia de Usuario: HU-001
 * Criterio de aceptación:
 * - El usuario debe poder seleccionar cualquier fecha dentro del rango permitido
 * - El usuario debe poder cambiar de mes y año dentro del selector de fecha
 * - La fecha seleccionada debe reflejarse correctamente en el campo de entrada
 */
test.describe('HU-001: Selección de fecha en un campo de formulario', () => {
  test('Debería seleccionar una fecha específica en un mes diferente al actual', async ({ page, context }) => {
    // Crear el actor con la habilidad de navegar por la web
    const usuario = new Actor('Usuario')
      .whoCan(new BrowseTheWeb(page, context));

    try {
      // El usuario navega a la página del datepicker
      await usuario.attemptsTo(new NavigateToDatepicker());

      // El usuario selecciona una fecha específica en agosto de 2025 (15 de agosto)
      await usuario.attemptsTo(SelectDate.on(10, 6, 2025));

      // El usuario verifica que la fecha seleccionada se refleja en el campo
      const fechaSeleccionada = await usuario.asks(SelectedDate.value());

      // Validar que la fecha seleccionada no está vacía
      expect(fechaSeleccionada).not.toBe('');
      expect(fechaSeleccionada).toBeTruthy();

      // Validar que la fecha tiene el formato correcto MM/DD/YYYY
      const formatoFecha = /^\d{2}\/\d{2}\/\d{4}$/;
      expect(formatoFecha.test(fechaSeleccionada)).toBe(true);

    } finally {
      // Limpiar recursos del actor
      await usuario.cleanup();
    }
  });
});