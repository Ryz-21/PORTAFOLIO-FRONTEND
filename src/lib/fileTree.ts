/**
 * Lee el código fuente real del proyecto en tiempo de compilación.
 * No hay fetch, no hay copia manual: si agregás un archivo a `src/`,
 * aparece solo en el explorador del portafolio.
 */
export interface TreeNode {
	name: string
	path: string
	type: 'dir' | 'file'
	children: TreeNode[]
}

const modules = import.meta.glob('/src/**/*.{ts,tsx,css,json}', {
	query: '?raw',
	import: 'default',
	eager: true,
}) as Record<string, string>

/** Mapa `ruta relativa` → `contenido`, p. ej. `components/Navbar.tsx`. */
export const sourceFiles: Record<string, string> = Object.fromEntries(
	Object.entries(modules).map(([path, content]) => [
		path.replace(/^\/src\//, ''),
		content,
	]),
)

function sortNodes(nodes: TreeNode[]): TreeNode[] {
	return nodes.sort((a, b) => {
		if (a.type !== b.type) return a.type === 'dir' ? -1 : 1
		return a.name.localeCompare(b.name)
	})
}

function buildTree(files: Record<string, string>): TreeNode[] {
	const root: TreeNode = { name: 'src', path: 'src', type: 'dir', children: [] }

	for (const path of Object.keys(files)) {
		const parts = path.split('/')
		let current = root

		for (let index = 0; index < parts.length - 1; index += 1) {
			const dirPath = parts.slice(0, index + 1).join('/')
			const existing = current.children.find(
				(node) => node.type === 'dir' && node.name === parts[index],
			)
			if (existing) {
				current = existing
			} else {
				const dir: TreeNode = {
					name: parts[index],
					path: dirPath,
					type: 'dir',
					children: [],
				}
				current.children.push(dir)
				current = dir
			}
		}

		current.children.push({
			name: parts[parts.length - 1],
			path,
			type: 'file',
			children: [],
		})
	}

	const sortRecursive = (node: TreeNode): TreeNode => {
		sortNodes(node.children)
		node.children.forEach(sortRecursive)
		return node
	}

	return [sortRecursive(root)]
}

export const fileTree: TreeNode[] = buildTree(sourceFiles)
