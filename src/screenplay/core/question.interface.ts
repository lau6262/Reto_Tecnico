/**
 * Interfaz base para las preguntas (Questions) que se pueden hacer sobre el estado de la aplicación.
 * Las preguntas se usan para verificar y obtener información del sistema.
 * 
 * @template T Tipo del valor de respuesta esperado
 */
export interface Question<T> {
  /**
   * Obtiene la respuesta a la pregunta utilizando las habilidades del actor
   * @param actor El actor que realiza la pregunta
   * @returns El valor de respuesta de tipo T
   */
  answeredBy(actor: any): Promise<T>;
}