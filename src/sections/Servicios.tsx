import type { ReactNode } from 'react'
import { FaAngular, FaFigma, FaGithub, FaJava, FaReact } from 'react-icons/fa'
import {
	SiBootstrap,
	SiBruno,
	SiClaude,
	SiDocker,
	SiExpress,
	SiGit,
	SiHibernate,
	SiJira,
	SiMysql,
	SiNodedotjs,
	SiNotion,
	SiOracle,
	SiPostman,
	SiSlack,
	SiSpringboot,
	SiTailwindcss,
	SiUml,
	SiVuedotjs,
} from 'react-icons/si'
import { useLang } from '../context/LangContext'
import type { TranslationKey } from '../i18n'

type Service = {
	titleKey: TranslationKey
	descriptionKey: TranslationKey
	icons: ReactNode[]
}

const services: Service[] = [
	{
		titleKey: 'services.dev.title',
		descriptionKey: 'services.dev.description',
		icons: [
			<SiSpringboot title="Spring Boot" />,
			<SiNodedotjs title="Node.js" />,
			<SiExpress title="Express" />,
			<FaJava title="Java" />,
			<SiHibernate title="Hibernate" />,
			<SiMysql title="MySQL" />,
			<SiOracle title="Oracle" />,
		],
	},
	{
		titleKey: 'services.design.title',
		descriptionKey: 'services.design.description',
		icons: [
			<FaAngular title="Angular" />,
			<FaReact title="React" />,
			<SiVuedotjs title="Vue" />,
			<SiTailwindcss title="TailwindCSS" />,
			<SiBootstrap title="Bootstrap" />,
		],
	},
	{
		titleKey: 'services.methodology.title',
		descriptionKey: 'services.methodology.description',
		icons: [
			<SiUml title="UML" />,
			<SiJira title="Jira" />,
			<SiSlack title="Slack" />,
			<SiNotion title="Notion" />,
		],
	},
	{
		titleKey: 'services.tools.title',
		descriptionKey: 'services.tools.description',
		icons: [
			<SiGit title="Git" />,
			<FaGithub title="GitHub" />,
			<SiDocker title="Docker" />,
			<SiPostman title="Postman" />,
			<SiBruno title="Bruno" />,
			<FaFigma title="Figma" />,
			<SiClaude title="Claude" />,
		],
	},
]

export default function Servicios() {
	const { t } = useLang()

	return (
		<section id="servicios" className="py-24 px-6 animate-reveal">
			<div className="max-w-7xl mx-auto">
				<h2 className="text-5xl font-black uppercase mb-12 italic text-center">
					{t('services.title')}
				</h2>

				<div className="grid md:grid-cols-2 gap-12">
					{services.map((service) => (
						<div
							key={service.titleKey}
							className="p-8 border-4 border-black dark:border-white rounded-xl hover:scale-105 transition-transform duration-300"
						>
							<h3 className="text-3xl font-black uppercase mb-4">
								{t(service.titleKey)}
							</h3>
							<p className="mb-6">{t(service.descriptionKey)}</p>
							<div className="flex flex-wrap justify-center gap-4 text-4xl">
								{service.icons.map((icon, idx) => (
									<span
										key={idx}
										className="hover:text-blue-500 dark:hover:text-yellow-300 transition-colors duration-300"
									>
										{icon}
									</span>
								))}
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	)
}
