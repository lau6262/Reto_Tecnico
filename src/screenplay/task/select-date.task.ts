import { Task } from '../core/task.interface';
import { Actor } from '../core/actor';
import { BrowseTheWeb } from '../abilities/browse-the-web.ability';
import { DatepickerScreen } from '../../screen/datepicker.screen';

/**
 * Tarea que selecciona una fecha específica en el datepicker
 */
export class SelectDate implements Task {
  private day: number;
  private month: number; // 0-11 (0 = Enero, 11 = Diciembre)
  private year: number;

  /**
   * Constructor de la tarea SelectDate
   * @param day Día del mes (1-31)
   * @param month Mes (0-11, donde 0 = Enero, 11 = Diciembre)
   * @param year Año (ej: 2024)
   */
  constructor(day: number, month: number, year: number) {
    this.day = day;
    this.month = month;
    this.year = year;
  }

  /**
   * Método estático para crear la tarea de forma más legible
   * @param month Mes (1-12, más intuitivo que 0-11)
   * @param day Día del mes (1-31)
   * @param year Año (ej: 2024)
   * @returns Instancia de SelectDate
   */
  static on(day: number, month: number, year: number): SelectDate {
  // Para que el usuario use 1 para Enero, restamos 1 para el estándar de JS (0-11)
  return new SelectDate(day, month - 1, year); 
}

  
  /**
   * Ejecuta la tarea de seleccionar la fecha
   * @param actor El actor que ejecuta la tarea
  */
 async performAs(actor: Actor): Promise<void> {
     const browseTheWeb = actor.using(BrowseTheWeb);
     const page = browseTheWeb.getPage();
     const screen = new DatepickerScreen(page);

    // 1. Hacer clic en el campo de entrada para abrir el calendario
    await screen.getDateInput().click();
    await page.waitForTimeout(500); // Pequeña pausa para que el calendario se abra

    // 2. Navegar al mes y año correctos si es necesario

    console.log(`Seleccionando fecha: ${this.day}/${this.month}/${this.year}`);

    await screen.navigateToMonth(this.day, this.month, this.year);

    // 3. Seleccionar el día específico
    const dayLocator = screen.getDay(this.day);
    await dayLocator.waitFor({ state: 'visible', timeout: 5000 });
    
    // Verificar que el día no esté deshabilitado
    const isDisabled = await dayLocator.evaluate((el) => {
      return el.classList.contains('ui-state-disabled');
    });

    if (isDisabled) {
      throw new Error(
        `El día ${this.day} del mes ${this.month + 1}/${this.year} no está disponible para selección`
      );
    }

    await dayLocator.click();

    // 4. Esperar a que el calendario se cierre
    await screen.getDatepickerCalendar().waitFor({ state: 'hidden', timeout: 3000 }).catch(() => {
      // Si no se oculta automáticamente, está bien
    });
  }
}