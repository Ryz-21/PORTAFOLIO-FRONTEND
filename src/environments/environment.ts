import type { AppEnvironment } from '../models/AppEnvironment'

export const environment: AppEnvironment = {
	production: false,
	siteUrl: 'http://localhost:5173',
	apiUrl: import.meta.env.VITE_BACKEND_URL ?? 'http://localhost:8787',
	showEmptyProjects: true,
}
