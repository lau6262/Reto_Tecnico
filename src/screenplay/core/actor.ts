import { Ability } from './ability.interface';
import { Task } from './task.interface';
import { Question } from './question.interface';

/**
 * Clase Actor que representa un usuario en el patrón Screenplay.
 * El Actor tiene habilidades (Abilities) y puede realizar tareas (Tasks) y responder preguntas (Questions).
 */
export class Actor {
  private abilities: Map<string, Ability> = new Map();
  private name: string;

  /**
   * Constructor del Actor
   * @param name Nombre descriptivo del actor
   */
  constructor(name: string) {
    this.name = name;
  }

  /**
   * Obtiene el nombre del actor
   * @returns El nombre del actor
   */
  getName(): string {
    return this.name;
  }

  /**
   * Obtiene una habilidad específica del actor por su tipo
   * @param abilityType Constructor de la clase de habilidad
   * @returns La habilidad solicitada del tipo especificado
   * @throws Error si la habilidad no existe
   */
  using<T extends Ability>(abilityType: new (...args: any[]) => T): T {
    const key = abilityType.name;
    const ability = this.abilities.get(key);

    if (!ability) {
      throw new Error(
        `El actor "${this.name}" no tiene la habilidad "${key}". ` +
        `Asegúrate de llamar a 'whoCan()' primero para agregar esta habilidad.`
      );
    }

    return ability as T;
  }

  /**
   * Agrega una o más habilidades al actor
   * @param abilities Habilidades a agregar
   * @returns El actor mismo para permitir encadenamiento de métodos
   */
  whoCan(...abilities: Ability[]): Actor {
    abilities.forEach((ability) => {
      const key = ability.constructor.name;
      this.abilities.set(key, ability);
    });
    return this;
  }

  /**
   * Ejecuta una o más tareas
   * @param tasks Tareas a ejecutar en secuencia
   * @returns Promise que se resuelve cuando todas las tareas se completan
   */
  async attemptsTo(...tasks: Task[]): Promise<void> {
    for (const task of tasks) {
      await task.performAs(this);
    }
  }

  /**
   * Realiza una pregunta sobre el estado de la aplicación
   * @param question Pregunta a realizar
   * @returns El valor de respuesta de la pregunta
   */
  async asks<T>(question: Question<T>): Promise<T> {
    return await question.answeredBy(this);
  }

  /**
   * Limpia todas las habilidades del actor
   */
  /**
   * Limpia todas las habilidades del actor
   */
    /**
   * Limpia todas las habilidades del actor
   */
  async cleanup(): Promise<void> {
    const abilitiesArray = Array.from(this.abilities.values());
    for (const ability of abilitiesArray) {
      if (ability.cleanup && typeof ability.cleanup === 'function') {
        await ability.cleanup();
      }
    }
    this.abilities.clear();
  }
}