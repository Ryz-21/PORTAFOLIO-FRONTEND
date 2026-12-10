import type { AppEnvironment } from '../models/AppEnvironment'

export const environment: AppEnvironment = {
	production: true,
	siteUrl: import.meta.env.VITE_SITE_URL,
	apiUrl: import.meta.env.VITE_BACKEND_URL,
	showEmptyProjects: false,
}
