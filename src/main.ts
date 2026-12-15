import { info, setFailed, warning } from '@actions/core'
import { context, getOctokit } from '@actions/github'
import { inputs, outputs } from './action.ts'
import { buildBody, shouldSkip } from './utils/notes.ts'
import { getRelease, updateReleaseBody } from './utils/release.ts'

try {
  if (!inputs.append && !inputs.prepend) {
    warning('No content to add (both append and prepend are empty)')
  } else {
    const octokit = getOctokit(inputs.githubToken)
    const { owner, repo } = context.repo

    const release = await getRelease(octokit, owner, repo, inputs.releaseId, inputs.tagName)
    const currentBody = release.body

    info(`Current release body length: ${currentBody.length} characters`)

    if (inputs.skipIfContains && shouldSkip(currentBody, inputs.skipIfContains)) {
      info(`Skipping update: release notes already contain the specified pattern`)
      outputs.updatedBody.value = currentBody
    } else {
      if (inputs.prepend) {
        info('Prepending content to release notes')
      }

      if (inputs.append) {
        info('Appending content to release notes')
      }

      const newBody = buildBody({ prepend: inputs.prepend, current: currentBody, append: inputs.append })

      await updateReleaseBody(octokit, owner, repo, release.id, newBody)

      info(`Release notes updated successfully (new length: ${newBody.length} characters)`)
      outputs.updatedBody.value = newBody
    }

    outputs.publish()
  }
} catch (err) {
  setFailed(err instanceof Error ? err.message : String(err))
}
