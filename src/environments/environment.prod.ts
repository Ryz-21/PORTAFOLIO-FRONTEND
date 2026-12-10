import type { AppEnvironment } from '../models/AppEnvironment'

export const environment: AppEnvironment = {
	production: true,
	siteUrl: import.meta.env.VITE_SITE_URL ?? 'https://leovaldiviasuasnabar.dev',
	apiUrl:
		import.meta.env.VITE_BACKEND_URL ??
		'https://portafolio-backend.darkltata.workers.dev',
	showEmptyProjects: false,
}
