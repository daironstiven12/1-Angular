/**
 * shared/
 * 
 * Esta carpeta está destinada a elementos reutilizables:
 * 
 * - Pipes personalizados (ej. truncar texto, formato de moneda)
 * - Directivas personalizadas (ej. tooltip, lazy loading)
 * - Componentes compartidos muy genéricos
 * 
 * Ejemplo de pipe para truncar texto:
 * 
 *   @Pipe({ name: 'truncate' })
 *   export class TruncatePipe implements PipeTransform {
 *     transform(value: string, limit: number): string {
 *       return value.length > limit ? value.substring(0, limit) + '...' : value;
 *     }
 *   }
 * 
 * Esta carpeta queda lista para futuras necesidades.
 */
export {};
