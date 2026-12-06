import { useMemo, useState, type ReactNode } from 'react'
import { ChevronDown, ChevronRight, FileCode2, Folder, FolderOpen } from 'lucide-react'
import { Highlight, themes, type Language } from 'prism-react-renderer'
import { useLang } from '../context/LangContext'
import { fileTree, sourceFiles, type TreeNode } from '../lib/fileTree'

/**
 * Paleta fija de Visual Studio Code (Dark+).
 * Deliberadamente NO usa las clases `dark:` del sitio: el editor se ve
 * igual en tema claro, oscuro o color.
 */
const vscode = {
	editor: '#1e1e1e',
	sideBar: '#252526',
	titleBar: '#323233',
	border: '#3c3c3c',
	borderSoft: '#2d2d2d',
	hover: '#2a2d2e',
	active: '#04395e',
	text: '#cccccc',
	muted: '#8c8c8c',
	lineNumber: '#858585',
	folder: '#dcb67a',
	file: '#9d9d9d',
	accent: '#007acc',
	dotRed: '#ff5f56',
	dotYellow: '#ffbd2e',
	dotGreen: '#27c93f',
} as const

const DEFAULT_FILE = 'App.tsx'

const INITIAL_EXPANDED = [
	'src',
	'components',
	'context',
	'i18n',
	'i18n/locales',
	'sections',
]

const LANGUAGES: Record<string, Language> = {
	tsx: 'tsx',
	ts: 'tsx',
	css: 'css',
	json: 'json',
}

interface FileExplorerProps {
	repoUrl?: string
}

export default function FileExplorer({ repoUrl }: FileExplorerProps) {
	const { t } = useLang()
	const [expanded, setExpanded] = useState<Set<string>>(
		() => new Set(INITIAL_EXPANDED),
	)
	const [selected, setSelected] = useState<string>(DEFAULT_FILE)

	const content = (sourceFiles[selected] ?? '').replace(/\n$/, '')
	const lines = useMemo(() => content.split('\n'), [content])
	const extension = selected.split('.').pop() ?? 'tsx'
	const language = LANGUAGES[extension] ?? 'tsx'

	const toggle = (path: string) => {
		setExpanded((current) => {
			const next = new Set(current)
			if (next.has(path)) {
				next.delete(path)
			} else {
				next.add(path)
			}
			return next
		})
	}

	const renderNode = (node: TreeNode, depth: number): ReactNode => {
		const indent = 8 + depth * 14

		if (node.type === 'dir') {
			const isOpen = expanded.has(node.path)
			return (
				<div key={node.path}>
					<button
						type="button"
						onClick={() => toggle(node.path)}
						style={{ paddingLeft: indent, color: vscode.text }}
						className="flex w-full items-center gap-1.5 py-1 pr-2 text-left font-mono text-xs tracking-wide transition-colors"
						onMouseEnter={(event) => {
							event.currentTarget.style.backgroundColor = vscode.hover
						}}
						onMouseLeave={(event) => {
							event.currentTarget.style.backgroundColor = 'transparent'
						}}
					>
						{isOpen ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
						{isOpen ? (
							<FolderOpen size={13} color={vscode.folder} />
						) : (
							<Folder size={13} color={vscode.folder} />
						)}
						<span className="truncate">{node.name}</span>
					</button>
					{isOpen && node.children.map((child) => renderNode(child, depth + 1))}
				</div>
			)
		}

		const isSelected = selected === node.path
		return (
			<button
				key={node.path}
				type="button"
				onClick={() => setSelected(node.path)}
				style={{
					paddingLeft: indent + 16,
					color: isSelected ? '#ffffff' : vscode.text,
					backgroundColor: isSelected ? vscode.active : 'transparent',
				}}
				className="flex w-full items-center gap-1.5 py-1 pr-2 text-left font-mono text-xs transition-colors"
				onMouseEnter={(event) => {
					if (!isSelected) event.currentTarget.style.backgroundColor = vscode.hover
				}}
				onMouseLeave={(event) => {
					if (!isSelected) event.currentTarget.style.backgroundColor = 'transparent'
				}}
			>
				<FileCode2 size={13} color={vscode.file} className="shrink-0" />
				<span className="truncate">{node.name}</span>
			</button>
		)
	}

	return (
		<div
			style={{ backgroundColor: vscode.editor, color: vscode.text }}
			className="font-mono"
		>
			{/* Barra de título tipo VS Code */}
			<div
				style={{
					backgroundColor: vscode.titleBar,
					borderBottom: `1px solid ${vscode.border}`,
				}}
				className="flex items-center gap-2 px-3 py-2"
			>
				<span
					style={{ backgroundColor: vscode.dotRed }}
					className="h-2.5 w-2.5 rounded-full"
				/>
				<span
					style={{ backgroundColor: vscode.dotYellow }}
					className="h-2.5 w-2.5 rounded-full"
				/>
				<span
					style={{ backgroundColor: vscode.dotGreen }}
					className="h-2.5 w-2.5 rounded-full"
				/>
				<span
					style={{ color: vscode.muted }}
					className="ml-2 truncate text-[11px] tracking-wide"
				>
					portafolio — Visual Studio Code
				</span>
			</div>

			<p
				style={{
					color: vscode.muted,
					borderBottom: `1px solid ${vscode.borderSoft}`,
				}}
				className="px-3 py-1.5 text-[11px] uppercase tracking-widest"
			>
				{t('projects.explorerHint')}
			</p>

			<div className="grid md:grid-cols-[240px_1fr]">
				<nav
					aria-label="Explorador de archivos"
					style={{
						backgroundColor: vscode.sideBar,
						borderRight: `1px solid ${vscode.border}`,
					}}
					className="max-h-[60vh] overflow-auto py-2"
				>
					{fileTree.map((node) => renderNode(node, 0))}
				</nav>

				<div className="flex min-w-0 flex-col">
					<div
						style={{
							backgroundColor: vscode.titleBar,
							borderBottom: `1px solid ${vscode.borderSoft}`,
						}}
						className="flex items-center justify-between gap-4 px-3 py-1.5"
					>
						<span style={{ color: vscode.text }} className="truncate text-[11px]">
							src/{selected}
						</span>
						<span
							style={{ color: vscode.muted }}
							className="shrink-0 text-[11px] uppercase tracking-widest"
						>
							{lines.length} {t('projects.explorerLines')}
						</span>
					</div>

					<div className="max-h-[60vh] overflow-auto">
						<Highlight theme={themes.vsDark} code={content} language={language}>
							{({ style, tokens, getLineProps, getTokenProps }) => (
								<pre
									style={{ ...style, backgroundColor: 'transparent', margin: 0 }}
									className="min-w-max py-2 text-[12px] leading-[1.5]"
								>
									{tokens.map((line, index) => {
										const lineProps = getLineProps({ line })
										return (
											<div
												key={index}
												{...lineProps}
												style={{ ...lineProps.style, display: 'flex' }}
											>
												<span
													style={{ color: vscode.lineNumber, width: 40 }}
													className="shrink-0 select-none pr-4 text-right"
												>
													{index + 1}
												</span>
												<span style={{ whiteSpace: 'pre' }}>
													{line.map((token, key) => (
														<span key={key} {...getTokenProps({ token })} />
													))}
												</span>
											</div>
										)
									})}
								</pre>
							)}
						</Highlight>
					</div>
				</div>
			</div>

			{repoUrl && (
				<a
					href={repoUrl}
					target="_blank"
					rel="noopener noreferrer"
					style={{
						backgroundColor: vscode.accent,
						borderTop: `1px solid ${vscode.border}`,
					}}
					className="flex items-center justify-center gap-2 px-4 py-2.5 text-[11px] font-bold uppercase tracking-widest text-white transition-opacity hover:opacity-80"
				>
					{t('projects.viewOnGithub')}
				</a>
			)}
		</div>
	)
}
