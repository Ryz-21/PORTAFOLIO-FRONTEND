import { environment as development } from './environment'
import { environment as production } from './environment.prod'
import type { AppEnvironment } from '../models/AppEnvironment'

/**
 * Punto único de acceso al entorno.
 * Vite define `import.meta.env.PROD` en build, así que el bundler deja
 * una sola rama y descarta la otra.
 *
 * Importá siempre desde acá: `import { environment } from '../environments'`
 */

export const environment: AppEnvironment = import.meta.env.PROD
	? production
	: development

export type { AppEnvironment }
