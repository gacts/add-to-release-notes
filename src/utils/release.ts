import { getOctokit } from '@actions/github'
import { info } from '@actions/core'

type Octokit = ReturnType<typeof getOctokit>

/**
 * Fetches a release by ID (priority) or by tag name.
 *
 * @throws {Error} when neither `releaseId` nor `tagName` is provided
 */
export const getRelease = async (
  octokit: Octokit,
  owner: string,
  repo: string,
  releaseId: string,
  tagName: string
): Promise<{ id: number; body: string }> => {
  // priority 1 - release-id
  if (releaseId) {
    info(`Fetching release by ID: ${releaseId}`)

    const { data } = await octokit.rest.repos.getRelease({
      owner,
      repo,
      release_id: parseInt(releaseId, 10),
    })

    return { id: data.id, body: data.body || '' }
  }

  // priority 2 - tag-name
  if (tagName) {
    info(`Fetching release by tag: ${tagName}`)

    const { data } = await octokit.rest.repos.getReleaseByTag({
      owner,
      repo,
      tag: tagName,
    })

    return { id: data.id, body: data.body || '' }
  }

  throw new Error('No release-id or tag-name provided, and could not detect from context')
}

/** Updates the body of the given release. */
export const updateReleaseBody = async (
  octokit: Octokit,
  owner: string,
  repo: string,
  releaseId: number,
  body: string
): Promise<void> => {
  await octokit.rest.repos.updateRelease({
    owner,
    repo,
    release_id: releaseId,
    body,
  })
}
