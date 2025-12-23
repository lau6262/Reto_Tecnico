/**
 * Interfaz base para las tareas (Tasks) que un Actor puede realizar.
 * Las tareas representan acciones de alto nivel que el actor ejecuta.
 */
export interface Task {
  /**
   * Ejecuta la tarea utilizando las habilidades del actor
   * @param actor El actor que ejecuta la tarea
   */
  performAs(actor: any): Promise<void>;
}