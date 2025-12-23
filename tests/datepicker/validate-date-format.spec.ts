import { test, expect } from '@playwright/test';
import { Actor } from '../../src/screenplay/core/actor';
import { BrowseTheWeb } from '../../src/screenplay/abilities/browse-the-web.ability';
import { NavigateToDatepicker } from '../../src/screenplay/task/navigate-to-datepicker.task';
import { SelectDate } from '../../src/screenplay/task/select-date.task';
import { SelectedDate } from '../../src/screenplay/questions/selected-date.question';
import { DateFormat } from '../../src/screenplay/questions/date-format.question';

/**
 * Escenario 2: Validación del formato de fecha seleccionada
 * 
 * Historia de Usuario: HU-001
 * Criterio de aceptación:
 * - La fecha seleccionada debe reflejarse correctamente en el campo de entrada en el formato esperado
 */
test.describe('HU-001: Selección de fecha en un campo de formulario', () => {
  test('Debería mostrar la fecha seleccionada en el formato correcto MM/DD/YYYY', async ({ page, context }) => {
    // Crear el actor con la habilidad de navegar por la web
    const usuario = new Actor('Usuario')
      .whoCan(new BrowseTheWeb(page, context));

    try {
      // El usuario navega a la página del datepicker
      await usuario.attemptsTo(new NavigateToDatepicker());

      // Seleccionar una fecha específica (por ejemplo, 25 de diciembre de 2024)
      await usuario.attemptsTo(SelectDate.on(25, 6, 2025));
      // Obtener la fecha seleccionada y validar el formato
     
      console.log('Navegó al datepicker y seleccionó la fecha');
      console.log('Verificando el formato de la fecha seleccionada...', SelectDate);

      // El usuario verifica que la fecha tiene el formato correcto
      const tieneFormatoCorrecto = await usuario.asks(DateFormat.isValid());

      console.log('tieneFormatoCorrecto', tieneFormatoCorrecto);

      // Validar que el formato es correcto
      expect(tieneFormatoCorrecto).toBe(true);

      // También podemos verificar el v7lor exacto de la fecha
      const fechaSeleccionada = await usuario.asks(SelectedDate.value());

      console.log('fechaSeleccionada', fechaSeleccionada);
      expect(fechaSeleccionada).toBe('06/25/2025');

      console.log(`Fecha seleccionada con formato correcto: ${fechaSeleccionada}`);
    } finally {
      // Limpiar recursos del actor
      await usuario.cleanup();
    }
  });
});