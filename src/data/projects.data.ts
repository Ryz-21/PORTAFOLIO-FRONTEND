import type { Project } from '../models/Project'
import { environment } from '../environments'

// Completa `url` con la dirección donde está desplegado cada proyecto.
// Los textos viven en src/i18n/locales/{es,en,ru}.json.
const allProjects: Project[] = [
	{
		id: 1,
		kind: 'demo',
		nameKey: 'projects.michivet.name',
		descriptionKey: 'projects.michivet.description',
		url: 'https://michivet.leovaldiviasuasnabar.dev/',
	},
	{
		id: 2,
		kind: 'demo',
		nameKey: 'projects.saas.name',
		descriptionKey: 'projects.saas.description',
		url: 'https://tenart.leovaldiviasuasnabar.dev/',
	},
	{
		id: 3,
		kind: 'demo',
		nameKey: 'projects.erase.name',
		descriptionKey: 'projects.erase.description',
		url: 'https://erase.leovaldiviasuasnabar.dev/',
	},
	{
		id: 4,
		kind: 'code',
		nameKey: 'projects.portfolio.name',
		descriptionKey: 'projects.portfolio.description',
		url: '',
		repo: '',
	},
]

/**
 * Un proyecto está "listo" cuando tiene algo que mostrarle al visitante.
 * El explorador de código (`kind: 'code'`) siempre está listo: lee `src/`.
 */
function isReady(project: Project): boolean {
	if (project.kind === 'code') return true
	return project.url.trim().length > 0
}

/**
 * El entorno decide qué se muestra:
 * dev  → todos, incluso los vacíos, para poder maquetar.
 * prod → solo los que tienen contenido real.
 */
export const projects: Project[] = environment.showEmptyProjects
	? allProjects
	: allProjects.filter(isReady)
