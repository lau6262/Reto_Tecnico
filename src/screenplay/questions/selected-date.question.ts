import { Question } from '../core/question.interface';
import { Actor } from '../core/actor';
import { BrowseTheWeb } from '../abilities/browse-the-web.ability';
import { DatepickerScreen } from '../../screen/datepicker.screen';

/**
 * Question que obtiene la fecha seleccionada en el campo de entrada del datepicker
 */
export class SelectedDate implements Question<string> {
  /**
   * Obtiene el valor de la fecha seleccionada del campo de entrada
   * @param actor El actor que realiza la pregunta
   * @returns El valor de la fecha como string
   */
  async answeredBy(actor: Actor): Promise<string> {
    const browseTheWeb = actor.using(BrowseTheWeb);
    const page = browseTheWeb.getPage();
    const screen = new DatepickerScreen(page);

    const dateValue = await screen.getDateInput().inputValue();
    return dateValue;
  }

  /**
   * Método estático para crear la pregunta de forma más legible
   * @returns Instancia de SelectedDate
   */
  static value(): SelectedDate {
    return new SelectedDate();
  }
}