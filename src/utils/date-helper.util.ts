/**
 * Utilidades para manejo de fechas en los escenarios de datepicker.
 */
export class DateHelper {
  /**
   * Convierte mes 1-12 a 0-11.
   */
  static toZeroBasedMonth(monthOneBased: number): number {
    return monthOneBased - 1;
  }

  /**
   * Convierte mes 0-11 a 1-12.
   */
  static toOneBasedMonth(monthZeroBased: number): number {
    return monthZeroBased + 1;
  }

  /**
   * Devuelve un objeto fecha objetivo desplazado n meses desde hoy.
   * @param offsetMonths cantidad de meses a desplazar (puede ser negativo)
   */
  static monthOffsetFromToday(offsetMonths: number): { day: number; monthOneBased: number; year: number } {
    const today = new Date();
    const target = new Date(today.getFullYear(), today.getMonth() + offsetMonths, today.getDate());
    return {
      day: target.getDate(),
      monthOneBased: target.getMonth() + 1,
      year: target.getFullYear(),
    };
  }

  /**
   * Formatea una fecha (mes 1-12) a MM/DD/YYYY con padding de 2 dígitos para mes/día.
   */
  static formatMMDDYYYY(day: number, monthOneBased: number, year: number): string {
    const mm = String(monthOneBased).padStart(2, '0');
    const dd = String(day).padStart(2, '0');
    return `${mm}/${dd}/${year}`;
  }
}