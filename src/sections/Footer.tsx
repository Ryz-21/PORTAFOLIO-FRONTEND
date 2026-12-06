import { useLang } from '../context/LangContext'

export default function Footer() {
	const { t } = useLang()

	return (
		<footer className="border-t-2 border-black dark:border-white py-8 px-6">
			<div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
				<span className="font-black text-xl tracking-tighter uppercase">
					Valdivia.
				</span>
				<p className="font-bold uppercase tracking-widest text-sm opacity-60">
					{t('footer.rights', { year: new Date().getFullYear() })}
				</p>
				<a
					href="#inicio"
					className="nav-item text-sm uppercase tracking-widest"
				>
					{t('footer.backToTop')}
				</a>
			</div>
		</footer>
	)
}
