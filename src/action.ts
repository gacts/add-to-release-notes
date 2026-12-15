import { getInput, setOutput } from '@actions/core'

/**
 * Mirrors the INPUTS of the action from `action.yml`.
 *
 * IMMUTABLE object.
 */
export const inputs: Readonly<{
  append: string
  prepend: string
  skipIfContains: string
  releaseId: string
  tagName: string
  githubToken: string
}> = Object.freeze({
  append: getInput('append'),
  prepend: getInput('prepend'),
  skipIfContains: getInput('skip-if-contains'),
  releaseId: getInput('release-id'),
  tagName: getInput('tag-name'),
  githubToken: getInput('github-token', { required: true }),
})

// ------------------------------------------------------------------------------------------------

type Output<T extends string | number> = {
  /** Output name as declared in `action.yml` (kebab-case). */
  readonly name: string
  value: T | null
}

/**
 * Mirrors the OUTPUTS of the action from `action.yml` (keep them in sync!).
 *
 * MUTABLE object - values are set during the action run.
 */
export const outputs = {
  updatedBody: { name: 'updated-body', value: null } as Output<string>,

  /** Writes every output whose value has been set to the GitHub Actions runner. */
  publish(): void {
    for (const out of Object.values(this)) {
      if (typeof out === 'function') {
        continue
      }

      if (out.value !== null && out.value !== undefined) {
        setOutput(out.name, out.value)
      }
    }
  },
}
