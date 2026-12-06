import type { TranslationKey } from '../i18n'

export type ProjectKind = 'demo' | 'code'

export interface Project {
	id: number
	kind?: ProjectKind
	url: string
	repo?: string
	nameKey: TranslationKey
	descriptionKey: TranslationKey
}
