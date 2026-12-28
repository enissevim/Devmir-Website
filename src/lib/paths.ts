/**
 * Normalize internal app paths to use trailing slashes (except root).
 */
export function normalizeInternalPath(path: string): string {
  if (path === '/' || path === '') return '/'
  if (path.startsWith('/#')) return path
  const hashIndex = path.search(/[?#]/)
  if (hashIndex > 0) {
    return `${normalizeInternalPath(path.slice(0, hashIndex))}${path.slice(hashIndex)}`
  }
  return path.endsWith('/') ? path : `${path}/`
}

export function pathsMatch(a: string, b: string): boolean {
  return normalizeInternalPath(a) === normalizeInternalPath(b)
}
