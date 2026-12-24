import { execSync } from 'node:child_process';
import process from 'node:process';
import gitUrlParse from 'git-url-parse';
import { readGitConfig } from 'pkg-types';

export interface GitInfo {
  name: string;
  owner: string;
  url: string;
}

const PROVIDER_HOSTS: Record<string, string> = {
  github: 'github.com',
  gitlab: 'gitlab.com',
  bitbucket: 'bitbucket.org',
};

/**
 * Parses a git remote or repository URL (HTTPS, SSH, with or without embedded
 * credentials) into a clean `https://` web URL that never leaks credentials.
 */
function parseGitRemoteUrl(remote: string): GitInfo | undefined {
  const trimmed = remote.trim();
  if (!trimmed) {
    return undefined;
  }

  try {
    const { name, owner, resource } = gitUrlParse(trimmed);
    // `file://` and local path remotes have no host (`resource`), so they have no web URL.
    if (!resource || !owner || !name) {
      return undefined;
    }
    return {
      name,
      owner,
      url: `https://${resource}/${owner}/${name}`,
    };
  } catch {
    return undefined;
  }
}

export function getGitBranch(rootDir?: string): string {
  const envName
    = process.env.CF_PAGES_BRANCH
      || process.env.CI_COMMIT_BRANCH
      || process.env.VERCEL_GIT_COMMIT_REF
      || process.env.BRANCH
      || process.env.GITHUB_REF_NAME;

  if (envName && envName !== 'HEAD') {
    return envName;
  }

  try {
    const branch = execSync('git rev-parse --abbrev-ref HEAD', {
      ...(rootDir ? { cwd: rootDir } : {}),
      stdio: ['ignore', 'pipe', 'ignore'],
    }).toString().trim();
    if (branch && branch !== 'HEAD') {
      return branch;
    }
  } catch {
    // Ignore when git is unavailable or directory is not a repository
  }

  return 'main';
}

export async function getLocalGitInfo(rootDir: string): Promise<GitInfo | undefined> {
  const remote = await getLocalGitRemote(rootDir);
  return remote ? parseGitRemoteUrl(remote) : undefined;
}

async function getLocalGitRemote(dir: string): Promise<string | undefined> {
  try {
    const parsed = await readGitConfig(dir);
    if (parsed?.remote?.origin?.url) {
      return parsed.remote.origin.url;
    }
  } catch {}

  // `readGitConfig` only understands a `.git` directory. Linked worktrees and
  // submodules have a `.git` file instead, so ask git itself.
  try {
    return execSync('git config --get remote.origin.url', { cwd: dir, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim() || undefined;
  } catch {
    return undefined;
  }
}

function splitProjectPath(projectPath: string | undefined): { owner: string; name: string } {
  const segments = (projectPath || '').split('/').filter(Boolean);
  if (segments.length < 2) {
    return { owner: '', name: segments[0] || '' };
  }
  const name = segments.pop() || '';
  return { owner: segments.join('/'), name };
}

function sanitizeServerOrigin(url: string | undefined): string {
  if (!url) {
    return '';
  }
  try {
    const parsed = new URL(url);
    return parsed.origin;
  } catch {
    return '';
  }
}

export function getGitEnv(): GitInfo {
  // Prefer full repository URLs when present, always parsing them so embedded
  // credentials (e.g. `https://token:secret@...`) or SSH syntax never leak.
  const rawUrl = process.env.CI_PROJECT_URL || process.env.REPOSITORY_URL || '';
  const parsedFromUrl = rawUrl ? parseGitRemoteUrl(rawUrl) : undefined;
  if (parsedFromUrl) {
    return parsedFromUrl;
  }

  const ciProject = splitProjectPath(process.env.CI_PROJECT_PATH);
  const ghRepo = splitProjectPath(process.env.GITHUB_REPOSITORY);

  const owner
    = process.env.VERCEL_GIT_REPO_OWNER
      || process.env.GITHUB_REPOSITORY_OWNER
      || ghRepo.owner
      || ciProject.owner
      || '';
  const name
    = process.env.VERCEL_GIT_REPO_SLUG
      || ghRepo.name
      || ciProject.name
      || '';

  const serverOrigin
    = sanitizeServerOrigin(process.env.GITHUB_SERVER_URL)
      || sanitizeServerOrigin(process.env.CI_SERVER_URL);

  const vercelProvider = process.env.VERCEL_GIT_PROVIDER?.toLowerCase() || '';
  const providerHost = PROVIDER_HOSTS[vercelProvider] || (vercelProvider ? `${vercelProvider}.com` : '');

  let url = '';
  if (owner && name) {
    if (serverOrigin) {
      url = `${serverOrigin}/${owner}/${name}`;
    } else if (providerHost) {
      url = `https://${providerHost}/${owner}/${name}`;
    }
  }

  return { name, owner, url };
}
