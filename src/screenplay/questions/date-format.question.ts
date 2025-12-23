import { Question } from '../core/question.interface';
import { Actor } from '../core/actor';
import { BrowseTheWeb } from '../abilities/browse-the-web.ability';
import { DatepickerScreen } from '../../screen/datepicker.screen';

/**
 * Question que valida si la fecha tiene el formato esperado
 * El formato esperado del datepicker de jQuery UI es: MM/DD/YYYY (ej: "12/25/2024")
 */
export class DateFormat implements Question<boolean> {
  private expectedFormat: RegExp;

  constructor(expectedFormat?: RegExp) {
    // Formato por defecto: MM/DD/YYYY (mes/día/año con 2 dígitos para mes y día, 4 para año)
    this.expectedFormat = expectedFormat || /^\d{2}\/\d{2}\/\d{4}$/;
  }

  /**
   * Valida si la fecha seleccionada tiene el formato correcto
   * @param actor El actor que realiza la pregunta
   * @returns true si el formato es correcto, false en caso contrario
   */
  async answeredBy(actor: Actor): Promise<boolean> {
    const browseTheWeb = actor.using(BrowseTheWeb);
    const page = browseTheWeb.getPage();
    const screen = new DatepickerScreen(page);

    const dateValue = await screen.getDateInput().inputValue();
    
    if (!dateValue) {
      return false;
    }

    return this.expectedFormat.test(dateValue);
  }

  /**
   * Método estático para crear la pregunta con el formato por defecto
   * @returns Instancia de DateFormat con formato MM/DD/YYYY
   */
  static isValid(): DateFormat {
    return new DateFormat();
  }

  /**
   * Método estático para crear la pregunta con un formato personalizado
   * @param format Expresión regular con el formato esperado
   * @returns Instancia de DateFormat con el formato especificado
   */
  static matches(format: RegExp): DateFormat {
    return new DateFormat(format);
  }
}