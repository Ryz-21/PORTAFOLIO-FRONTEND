import { createContext, useContext } from 'react'
import type { Lang, TranslationKey, TranslationVars } from '../i18n'

export interface LangContextValue {
	lang: Lang
	setLang: (lang: Lang) => void
	toggleLang: () => void
	t: (key: TranslationKey, vars?: TranslationVars) => string
}

export const LangContext = createContext<LangContextValue | undefined>(undefined)

export function useLang(): LangContextValue {
	const context = useContext(LangContext)
	if (!context) {
		throw new Error('useLang must be used within a LangProvider')
	}
	return context
}
