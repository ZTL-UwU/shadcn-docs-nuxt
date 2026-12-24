import { showToast } from '../utils/toast';

/**
 * Copies text and reports the outcome in a toast; `copied` stays `true` for two
 * seconds afterwards. Pass text that still has to load as a promise instead of
 * awaiting it first: Safari only allows the copy during the click itself.
 */
export function useCopy() {
  const { copy: write, copied } = useClipboard({ legacy: true, copiedDuring: 2000 });

  async function copy(text: string | Promise<string>, messages: { success?: string; error?: string } = {}) {
    try {
      await write(typeof text === 'string' ? text : () => text);
    } catch {
      if (messages.error) {
        await showToast('error', messages.error);
      }
      return;
    }
    if (messages.success) {
      await showToast('success', messages.success);
    }
  }

  return { copied, copy };
}
