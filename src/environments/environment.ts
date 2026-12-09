import type { AppEnvironment } from '../models/AppEnvironment'

const DEFAULT_API_URL = import.meta.env.BACKEND_URL

export const environment: AppEnvironment = {
	production: false,
	siteUrl: 'http://localhost:5173',
	apiUrl: import.meta.env.VITE_API_URL ?? DEFAULT_API_URL,
	showEmptyProjects: true,
}
