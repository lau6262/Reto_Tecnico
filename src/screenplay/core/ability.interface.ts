/**
 * Interfaz base para las habilidades (Abilities) que un Actor puede tener.
 * Las habilidades representan las capacidades del actor para interactuar con el sistema.
 */
export interface Ability {
  /**
   * Verifica si la habilidad está disponible y lista para usar
   * @returns true si la habilidad está disponible
   */
  can(): boolean;

  /**
   * Método opcional para limpiar recursos de la habilidad
   */
  cleanup?(): Promise<void>;
}