import type { AppEnvironment } from '../models/AppEnvironment'


const DEFAULT_API_URL = 'https://site--portafolio-backend--yyjmjvs7r7bs.code.run/api'

export const environment: AppEnvironment = {
	production: false,
	siteUrl: 'http://localhost:5173',
	apiUrl: import.meta.env.VITE_API_URL ?? DEFAULT_API_URL,
	showEmptyProjects: true,
}
