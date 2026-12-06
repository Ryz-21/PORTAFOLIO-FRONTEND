import { lazy, Suspense, useState } from 'react'
import { projects } from '../data/projects.data'
import { useLang } from '../context/LangContext'

const FileExplorer = lazy(() => import('../components/FileExplorer'))

export default function Proyectos() {
	const { t } = useLang()
	const [activeId, setActiveId] = useState<number>(projects[0]?.id ?? 0)
	const activeProject = projects.find((p) => p.id === activeId)

	if (projects.length === 0) return null

	return (
		<section id="proyectos" className="py-24 px-6 animate-reveal">
			<div className="max-w-7xl mx-auto">
				<h2 className="text-5xl font-black uppercase mb-4">
					{t('projects.title')}
				</h2>
				<p className="max-w-2xl text-xl font-medium opacity-70 mb-12">
					{t('projects.subtitle')}
				</p>

				{/* Tabs */}
				<div className="flex flex-wrap gap-4 mb-8">
					{projects.map((project, index) => (
						<button
							key={project.id}
							onClick={() => setActiveId(project.id)}
							className={`project-tab px-8 py-3 border-2 font-black uppercase tracking-tighter transition-all duration-300 ${
								activeId === project.id
									? 'project-tab-active'
									: 'border-black dark:border-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black'
							}`}
						>
							{String(index + 1).padStart(2, '0')} — {t(project.nameKey)}
						</button>
					))}
				</div>

				{activeProject && (
					<div className="border-2 border-black dark:border-white">
						<div className="flex items-center justify-between px-6 py-4 border-b-2 border-black dark:border-white">
							<h3 className="text-2xl font-black uppercase">
								{t(activeProject.nameKey)}
							</h3>
							{activeProject.url && (
								<a
									href={activeProject.url}
									target="_blank"
									rel="noopener noreferrer"
									className="text-sm font-bold uppercase tracking-widest opacity-60 hover:opacity-100 transition-opacity"
								>
									{t('projects.openTab')}
								</a>
							)}
						</div>
						<p className="px-6 py-4 text-lg font-medium opacity-70 border-b-2 border-black dark:border-white">
							{t(activeProject.descriptionKey)}
						</p>
						{activeProject.kind === 'code' ? (
							<Suspense
								fallback={
									<div className="h-48 animate-pulse bg-[#1e1e1e]" aria-hidden="true" />
								}
							>
								<FileExplorer repoUrl={activeProject.repo || undefined} />
							</Suspense>
						) : activeProject.url ? (
							<iframe
								src={activeProject.url}
								title={t(activeProject.nameKey)}
								className="w-full h-[70vh] bg-white"
								allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
							/>
						) : (
							<div className="w-full h-[50vh] flex flex-col items-center justify-center gap-4 bg-zinc-100 dark:bg-zinc-900">
								<span className="text-6xl font-black opacity-10">
									0{activeProject.id}
								</span>
								<p className="font-bold uppercase tracking-widest opacity-50">
									{t('projects.demoUnavailable')}
								</p>
							</div>
						)}
					</div>
				)}
			</div>
		</section>
	)
}
