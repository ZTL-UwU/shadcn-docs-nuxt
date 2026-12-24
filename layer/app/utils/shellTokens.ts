export interface ShellToken {
  /** The word with its leading whitespace, as Shiki splits it. */
  text: string;
  /** Inline Shiki-style colors: `color` plus `--shiki-dark`. */
  style: string;
}

/*
 * The colors Shiki's `bash` grammar gives these scopes in the layer's default
 * `github-light-default` / `github-dark` themes, so generated commands match fenced
 * `bash` blocks without shipping Shiki to the client.
 */
const colors = {
  command: 'color:#953800;--shiki-dark:#B392F0',
  argument: 'color:#0A3069;--shiki-dark:#9ECBFF',
  flag: 'color:#0550AE;--shiki-dark:#79B8FF',
  operator: 'color:#CF222E;--shiki-dark:#F97583',
};

const operators = new Set(['&&', '||', '|', ';']);

/**
 * Splits a one-line shell command (`pnpm add -D foo`) into colored tokens:
 * the command name, its arguments, `-`/`--` flags and the `&&`, `||`, `|`, `;`
 * operators, after which the next word is a command again.
 */
export function tokenizeShellCommand(command: string): ShellToken[] {
  let expectCommand = true;
  return (command.match(/\s*\S+/g) ?? []).map((text) => {
    const word = text.trim();
    if (operators.has(word)) {
      expectCommand = true;
      return { text, style: colors.operator };
    }
    if (expectCommand) {
      expectCommand = false;
      return { text, style: colors.command };
    }
    return { text, style: word.startsWith('-') ? colors.flag : colors.argument };
  });
}
