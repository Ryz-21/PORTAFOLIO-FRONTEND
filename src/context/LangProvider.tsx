import {
	useCallback,
	useEffect,
	useMemo,
	useState,
	type PropsWithChildren,
} from 'react'
import { LangContext } from './LangContext'
import { translate, nextLang, type Lang, type TranslationKey, type TranslationVars } from '../i18n'

const STORAGE_KEY = 'lang'

function readInitialLang(): Lang {
	const saved = localStorage.getItem(STORAGE_KEY)
	if (saved === 'es' || saved === 'en' || saved === 'ru') return saved
	const browser = navigator.language.toLowerCase()
	if (browser.startsWith('ru')) return 'ru'
	if (browser.startsWith('en')) return 'en'
	return 'es'
}

export function LangProvider({ children }: PropsWithChildren) {
	const [lang, setLang] = useState<Lang>(readInitialLang)

	useEffect(() => {
		localStorage.setItem(STORAGE_KEY, lang)
		document.documentElement.lang = lang
		document.title = translate(lang, 'app.title')
	}, [lang])

	const t = useCallback(
		(key: TranslationKey, vars?: TranslationVars) => translate(lang, key, vars),
		[lang],
	)

	const toggleLang = useCallback(
		() => setLang((current) => nextLang(current)),
		[],
	)

	const value = useMemo(
		() => ({ lang, setLang, toggleLang, t }),
		[lang, toggleLang, t],
	)

	return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}
