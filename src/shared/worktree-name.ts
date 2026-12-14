// Naming a worktree after its issue: the name the sidebar shows for a worktree comes from git config, which
// only the service can write. The frame asks it to, after a session made a worktree, or on a menu click.
import { api } from '@openchamber-ext/shared-ui';
import { host } from './host.ts';

export type NamedWorktree = {
  ok: boolean;
  error?: string;
  directory?: string;
  changed?: boolean;
  title?: string;
  /** Why nothing changed: the same title is there, a person's title is there, or the worktree is gone. */
  reason?: 'same' | 'manual' | 'detached' | 'missing' | 'empty' | 'failed';
};

/** Names the issue's worktree after it. `directory` names the worktree when the caller has it; otherwise the service finds the one on the issue's branch. `force` writes over a name that is already there. Never throws. */
export const nameWorktree = async (input: { identifier: string; title: string; directory?: string | null; sessionId?: string | null; force?: boolean }): Promise<NamedWorktree> => {
  const reply = await api(host, 'POST', '/worktree-title', {
    body: {
      identifier: input.identifier,
      title: input.title,
      ...(input.directory ? { directory: input.directory } : {}),
      ...(input.sessionId ? { sessionId: input.sessionId } : {}),
      ...(input.force ? { force: true } : {}),
    },
    name: 'Linear+',
  });
  return reply as NamedWorktree;
};
