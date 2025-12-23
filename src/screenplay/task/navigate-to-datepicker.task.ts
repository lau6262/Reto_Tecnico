import { Task } from '../core/task.interface';
import { Actor } from '../core/actor';
import { BrowseTheWeb } from '../abilities/browse-the-web.ability';

/**
 * Tarea que navega a la página del datepicker de jQuery UI
 */
export class NavigateToDatepicker implements Task {
  /**
   * Ejecuta la tarea de navegar a la página del datepicker
   * @param actor El actor que ejecuta la tarea
   */
  async performAs(actor: Actor): Promise<void> {
    const browseTheWeb = actor.using(BrowseTheWeb);
    const page = browseTheWeb.getPage();

    await page.goto('/datepicker/');
    
    // Esperar a que el iframe esté disponible
    await page.waitForSelector('iframe.demo-frame', { timeout: 10000 });
    
    // Esperar a que el contenido del iframe esté cargado
    const frame = page.frameLocator('iframe.demo-frame');
    await frame.locator('#datepicker').waitFor({ state: 'visible', timeout: 10000 });
  }
}