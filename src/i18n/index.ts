import es from './locales/es.json'
import en from './locales/en.json'
import ru from './locales/ru.json'

export type Lang = 'es' | 'en' | 'ru'

/** Toda clave válida es una clave de `es.json`; si falta en otro idioma, TypeScript falla. */
export type TranslationKey = keyof typeof es

export type TranslationVars = Record<string, string | number>

/** Orden en el que rota el botón de idioma. */
export const LANGS: Lang[] = ['es', 'en', 'ru']

/** Nombre nativo de cada idioma, para `aria-label` y menús. */
export const LANGUAGE_LABELS: Record<Lang, string> = {
	es: 'Español',
	en: 'English',
	ru: 'Русский',
}

export const dictionaries: Record<Lang, Record<TranslationKey, string>> = {
	es,
	en,
	ru,
}

/** Siguiente idioma del ciclo (es → en → ru → es). */
export function nextLang(lang: Lang): Lang {
	const index = LANGS.indexOf(lang)
	return LANGS[(index + 1) % LANGS.length]
}

/** Traduce una clave y reemplaza los marcadores `{nombre}` con `vars`. */
export function translate(
	lang: Lang,
	key: TranslationKey,
	vars?: TranslationVars,
): string {
	const template = dictionaries[lang][key] ?? dictionaries.es[key] ?? key
	if (!vars) return template
	return template.replace(/\{(\w+)\}/g, (_match, name: string) =>
		String(vars[name] ?? `{${name}}`),
	)
}
