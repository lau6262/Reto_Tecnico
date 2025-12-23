import { Page, BrowserContext } from '@playwright/test';
import { Ability } from '../core/ability.interface';

/**
 * Habilidad que permite al Actor navegar por la web.
 * Esta habilidad proporciona acceso a la página y contexto del navegador de Playwright.
 */
export class BrowseTheWeb implements Ability {
  private page: Page;
  private context: BrowserContext;

  /**
   * Constructor de la habilidad BrowseTheWeb
   * @param page Instancia de Page de Playwright
   * @param context Instancia de BrowserContext de Playwright
   */
  constructor(page: Page, context: BrowserContext) {
    this.page = page;
    this.context = context;
  }

  /**
   * Verifica si la habilidad está disponible
   * @returns true si la página y contexto están disponibles
   */
  can(): boolean {
    return this.page !== null && this.context !== null;
  }

  /**
   * Obtiene la página actual de Playwright
   * @returns La instancia de Page
   */
  getPage(): Page {
    return this.page;
  }

  /**
   * Obtiene el contexto del navegador de Playwright
   * @returns La instancia de BrowserContext
   */
  getContext(): BrowserContext {
    return this.context;
  }

  /**
   * Limpia recursos de la habilidad (si es necesario)
   */
  async cleanup(): Promise<void> {
    // El cierre del navegador se maneja automáticamente por Playwright
  }
}