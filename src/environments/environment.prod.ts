
import type { AppEnvironment } from '../models/AppEnvironment'

const DEFAULT_SITE_URL = import.meta.env.SITE_URL
const DEFAULT_API_URL = import.meta.env.BACKEND_URL

export const environment: AppEnvironment = {
	production: true,
	siteUrl: import.meta.env.VITE_SITE_URL ?? DEFAULT_SITE_URL,
	apiUrl: import.meta.env.VITE_API_URL ?? DEFAULT_API_URL,
	showEmptyProjects: false,
}
