import {
	FaReact,
	FaAngular,
	FaJava,
	FaFigma,
	FaGithub,
	FaLinkedin,
} from 'react-icons/fa'
import {
	SiSpringboot,
	SiMysql,
	SiOracle,
	SiJavascript,
	SiUml,
	SiTypescript,
	SiTailwindcss,
	SiDocker,
} from 'react-icons/si'
import { useLang } from '../context/LangContext'
import { profile } from '../data/profile'

const stack = [
	{ icon: <FaReact />, label: 'React' },
	{ icon: <SiTypescript />, label: 'TypeScript' },
	{ icon: <FaAngular />, label: 'Angular' },
	{ icon: <SiJavascript />, label: 'JavaScript' },
	{ icon: <FaJava />, label: 'Java' },
	{ icon: <SiSpringboot />, label: 'Spring Boot' },
	{ icon: <SiMysql />, label: 'MySQL' },
	{ icon: <SiOracle />, label: 'Oracle' },
	{ icon: <SiDocker />, label: 'Docker' },
	{ icon: <FaFigma />, label: 'Figma' },
	{ icon: <SiUml />, label: 'UML' },
	{ icon: <SiTailwindcss />, label: 'Tailwind' },
]

export default function About() {
	const { t } = useLang()

	return (
		<section id="sobre-mi" className="py-24 px-6 animate-reveal">
			<div className="max-w-7xl mx-auto">
				<h2 className="text-5xl font-black uppercase mb-12 italic">
					{t('about.title')}
				</h2>

				<div className="grid md:grid-cols-2 gap-12 items-start">
					<div className="space-y-6">
						<p className="text-xl font-medium opacity-80 leading-relaxed">
							{t('about.p1')}
						</p>
						<p className="text-xl font-medium opacity-80 leading-relaxed">
							{t('about.p2')}
						</p>
						<div className="flex gap-6 pt-4 text-4xl">
							{profile.linkedin && (
								<a
									href={profile.linkedin}
									target="_blank"
									rel="noopener noreferrer"
									className="hover:text-blue-500 dark:hover:text-yellow-300 transition-colors duration-300"
									aria-label="LinkedIn"
								>
									<FaLinkedin />
								</a>
							)}
							<a
								href={profile.github}
								target="_blank"
								rel="noopener noreferrer"
								className="hover:text-blue-500 dark:hover:text-yellow-300 transition-colors duration-300"
								aria-label="GitHub"
							>
								<FaGithub />
							</a>
						</div>
					</div>

					<div className="grid grid-cols-3 sm:grid-cols-4 gap-6">
						{stack.map((tech) => (
							<div
								key={tech.label}
								className="flex flex-col items-center gap-3 p-4 border-2 border-black dark:border-white rounded-xl hover:scale-105 transition-transform duration-300"
								title={tech.label}
							>
								<span className="text-4xl">{tech.icon}</span>
								<span className="text-xs font-bold uppercase tracking-widest opacity-60">
									{tech.label}
								</span>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	)
}
