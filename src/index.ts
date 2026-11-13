import pc from 'picocolors'
import semver from 'semver'
import { z } from 'zod'

const Release = z.object({
  name: z.string().min(1),
  version: z.string().refine(v => semver.valid(v) !== null, 'invalid semver'),
})

export type Release = z.infer<typeof Release>

/** Valide une release et renvoie les messages d'erreur (vide si elle est valide). */
export function validate(input: unknown): string[] {
  const result = Release.safeParse(input)
  return result.success ? [] : result.error.errors.map(e => e.message)
}

/** Version suivante d'une release, selon le type de bump. */
export function next(release: Release, bump: 'major' | 'minor' | 'patch'): string {
  return semver.inc(release.version, bump) ?? release.version
}

export function describe(release: Release): string {
  return `${pc.bold(release.name)} ${pc.green(release.version)}`
}
