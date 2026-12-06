import { useLang } from '../context/LangContext'
import { profile } from '../data/profile'
import { useTheme } from '../context/ThemeContext'

export default function Hero() {
	const { t } = useLang()
	const { themeMode } = useTheme()

	return (
		<section
			id="inicio"
			className={`relative min-h-screen flex flex-col items-center justify-center px-6 text-center animate-reveal overflow-hidden ${themeMode === 'color' ? 'hero-color' : ''}`}
		>
			{themeMode === 'color' && <div className="hero-photo" aria-hidden="true" />}
			<div className="relative z-10 flex flex-col items-center">
			<h1 className="text-5xl sm:text-7xl md:text-9xl font-black tracking-tighter uppercase leading-none mb-8">
				{t('hero.title1')} <br />
				<span className="bg-black text-white dark:bg-white dark:text-black px-4">
					{t('hero.title2')}
				</span>
			</h1>
			<p className="max-w-2xl text-lg md:text-xl font-medium opacity-70 mb-12">
				{t('hero.subtitle')}
			</p>
			<div className="flex flex-col sm:flex-row gap-4">
				<a href="#proyectos">
					<button className="btn-alive text-lg px-12 py-4">
						{t('hero.ctaProjects')}
					</button>
				</a>
				<a
					href={profile.cv}
					download="Leo-Valdivia-Suasnabar-CV.pdf"
				>
					<button className="btn-alive text-lg px-12 py-4">
						{t('hero.ctaCv')}
					</button>
				</a>
			</div>
			</div>
		</section>
	)
}
