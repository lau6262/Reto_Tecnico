import { Page, Locator, FrameLocator } from '@playwright/test';

/**
 * Screen (Page Object) que representa la página del datepicker de jQuery UI.
 * Contiene todos los locators (selectores) de los elementos de la página.
 */
export class DatepickerScreen {
    private page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    /**
     * Obtiene el iframe que contiene el demo del datepicker
     * La página de jQuery UI muestra el datepicker dentro de un iframe
     */
    getDemoFrame(): FrameLocator {
        return this.page.frameLocator('iframe.demo-frame');
    }

    /**
     * Obtiene el campo de entrada del datepicker
     */
    getDateInput(): Locator {
        return this.getDemoFrame().locator('#datepicker');
    }

    /**
     * Obtiene el contenedor del calendario (se muestra al hacer clic en el input)
     */
    getDatepickerCalendar(): Locator {
        return this.getDemoFrame().locator('.ui-datepicker');
    }

    /**
     * Obtiene el header del calendario que muestra el mes y año actual
     */
    getDatepickerHeader(): Locator {
        return this.getDatepickerCalendar().locator('.ui-datepicker-header');
    }

    /**
     * Obtiene el texto del mes y año actual (ej: "December 2024")
     */
    getCurrentMonthYear(): Locator {
        return this.getDatepickerHeader().locator('.ui-datepicker-title');
    }

    /**
     * Obtiene el botón para ir al mes anterior
     */
    getPrevMonthButton(): Locator {
        return this.getDatepickerHeader().locator('.ui-datepicker-prev');
    }

    /**
     * Obtiene el botón para ir al mes siguiente
     */
    getNextMonthButton(): Locator {
        return this.getDatepickerHeader().locator('.ui-datepicker-next');
    }

    /**
     * Obtiene la tabla del calendario con los días
     */
    getCalendarTable(): Locator {
        return this.getDatepickerCalendar().locator('.ui-datepicker-calendar');
    }

    /**
     * Obtiene un día específico del calendario por su número
     * @param day Número del día (1-31)
     * @returns Locator del día específico
     */
    getDay(day: number): Locator {
        return this.getCalendarTable().locator(`td a:has-text("${day}")`);
    }

    /**
     * Obtiene todos los días disponibles del calendario
     */
    getAllDays(): Locator {
        return this.getCalendarTable().locator('td a:not(.ui-state-disabled)');
    }

    /**
     * Obtiene los días deshabilitados (fuera del rango permitido)
     */
    getDisabledDays(): Locator {
        return this.getCalendarTable().locator('td a.ui-state-disabled');
    }

    /**
   * Navega a un mes específico haciendo clic en los botones prev/next
   * @param targetMonth Mes objetivo (0-11, donde 0 = Enero, 11 = Diciembre)
   * @param targetYear Año objetivo
   */
    async navigateToMonth(targetDay: number, targetMonth: number, targetYear: number): Promise<void> {
        
        console.log(`Navegando a ${targetDay} ${targetMonth}/${targetYear}...`);
        const maxAttempts = 50; // Aumentamos los intentos para años lejanos
        let attempts = 0;

        // Primero, asegurarse de que el datepicker esté abierto
        try {
            const calendarCount = await this.getDatepickerCalendar().count();
            const isCalendarVisible = calendarCount > 0 && await this.getDatepickerCalendar().isVisible().catch(() => false);
            
            if (!isCalendarVisible) {
                await this.getDateInput().click();
                // Esperar a que el calendario aparezca
                await this.getDatepickerCalendar().waitFor({ state: 'visible', timeout: 5000 });
            }
        } catch (error) {
            await this.getDateInput().click();
            await this.getDatepickerCalendar().waitFor({ state: 'visible', timeout: 5000 });
        }

        while (attempts < maxAttempts) {
            // Asegurarse de que el calendario esté visible en cada iteración
            try {
                await this.getDatepickerCalendar().waitFor({ state: 'visible', timeout: 2000 });
            } catch (error) {
                await this.getDateInput().click();
                await this.getDatepickerCalendar().waitFor({ state: 'visible', timeout: 5000 });
            }

            const currentText = await this.getCurrentMonthYear().textContent();
            
            if (!currentText) {
                attempts++;
                await this.page.waitForTimeout(200);
                continue;
            }

            // Parsear el mes y año actual (formato: "December 2024")
            const trimmedText = currentText.trim();
            
            // Intentar múltiples métodos de parsing
            let currentMonthName: string | null = null;
            let currentYearStr: string | null = null;
            
            // Método 1: Regex para extraer mes y año
            const match = trimmedText.match(/^([A-Za-z]+)\s+(\d{4})$/);
            if (match && match.length >= 3) {
                currentMonthName = match[1];
                currentYearStr = match[2];
            } else {
                // Método 2: Split por cualquier espacio en blanco
                const parts = trimmedText.split(/\s+/);
                if (parts.length >= 2) {
                    currentMonthName = parts[0];
                    currentYearStr = parts[parts.length - 1];
                } else {
                    // Método 3: Split simple por espacio
                    const partsSimple = trimmedText.split(' ');
                    if (partsSimple.length >= 2) {
                        currentMonthName = partsSimple[0];
                        currentYearStr = partsSimple[partsSimple.length - 1];
                    }
                }
            }
            
            if (!currentMonthName || !currentYearStr) {
                attempts++;
                await this.page.waitForTimeout(200);
                continue;
            }
            
            const currentYear = parseInt(currentYearStr, 10);
            const currentMonth = this.getMonthNumber(currentMonthName);

            // Verificar si el parseo fue exitoso
            if (isNaN(currentYear) || isNaN(currentMonth)) {
                attempts++;
                await this.page.waitForTimeout(200);
                continue;
            }

            // Comparar con el objetivo
            if (currentMonth === targetMonth && currentYear === targetYear) {
                return; // Ya estamos en el mes correcto
            }

            // Determinar si necesitamos avanzar o retroceder
            const yearDiff = targetYear - currentYear;
            const monthDiff = targetMonth - currentMonth;

            // Calcular la diferencia total de meses
            const totalMonthDiff = yearDiff * 12 + monthDiff;

            if (totalMonthDiff < 0) {
                // Necesitamos retroceder
                const isDisabled = await this.getPrevMonthButton().evaluate(el => el.classList.contains('ui-state-disabled'));
                if (isDisabled) {
                    throw new Error(`No se puede navegar a un mes pasado. El botón de mes anterior está deshabilitado. Estado actual: ${currentMonthName} ${currentYear}`);
                }
                await this.getPrevMonthButton().click({ force: true });
            } else if (totalMonthDiff > 0) {
                // Necesitamos avanzar
                const isDisabled = await this.getNextMonthButton().evaluate(el => el.classList.contains('ui-state-disabled'));
                if (isDisabled) {
                    throw new Error(`No se puede navegar a un mes futuro. El botón de mes siguiente está deshabilitado. Estado actual: ${currentMonthName} ${currentYear}`);
                }
                await this.getNextMonthButton().click({ force: true });
            }

            attempts++;
            // Esperar a que el calendario se actualice después del click
            await this.page.waitForTimeout(500);
        }

        // Obtener el mes/año actual para el mensaje de error
        const finalText = await this.getCurrentMonthYear().textContent();
        throw new Error(
            `No se pudo navegar al mes ${targetMonth + 1}/${targetYear} después de ${maxAttempts} intentos. ` +
            `Estado actual: ${finalText || 'desconocido'}`
        );
    }
    /**
    * Convierte el nombre del mes a número (0-11)
    * @param monthName Nombre del mes en inglés
    * @returns Número del mes (0-11)
    */
    private getMonthNumber(monthName: string): number {
        const normalizedName = monthName.trim();
        const months: { [key: string]: number } = {
            January: 0,
            February: 1,
            March: 2,
            April: 3,
            May: 4,
            June: 5,
            July: 6,
            August: 7,
            September: 8,
            October: 9,
            November: 10,
            December: 11,
        };

        const monthNum = months[normalizedName];
        if (monthNum === undefined) {
            throw new Error(`Nombre de mes no reconocido: "${normalizedName}"`);
        }

        return monthNum;
    }
}