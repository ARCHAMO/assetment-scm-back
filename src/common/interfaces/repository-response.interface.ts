/**
 * Interfaz genérica para respuestas de repositorio
 * @template T - Tipo de datos que se devolverá en la respuesta
 */
export interface RepositoryResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  errorDetails?: string;
}