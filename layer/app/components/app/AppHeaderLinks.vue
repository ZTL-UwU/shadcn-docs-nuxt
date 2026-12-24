<template>
  <UiButton
    v-for="link in links"
    :key="link.to"
    variant="ghost"
    size="icon"
    :aria-label="link.label"
    :title="link.label"
    as-child
  >
    <AppLink
      :to="link.to"
      :target="link.target"
    >
      <AppIcon
        :name="link.icon"
        class="size-4"
      />
    </AppLink>
  </UiButton>
</template>

<script setup lang="ts">
import { upperFirst } from 'scule';
import { iconLabel } from '../../utils/iconLabel';

interface IconLink {
  icon: string;
  to: string;
  target?: string;
  label: string;
}

const appConfig = useAppConfig();

/**
 * `header.links`, then `socials` (`{ github: url }` → `simple-icons:github`),
 * then the repository from `github.url` unless a GitHub link already exists.
 */
const links = computed<IconLink[]>(() => {
  const result: IconLink[] = [];
  const seen = new Set<string>();
  const add = (link: IconLink) => {
    if (link.to && !seen.has(link.to)) {
      seen.add(link.to);
      result.push(link);
    }
  };

  for (const link of appConfig.header?.links ?? []) {
    add({
      icon: link.icon,
      to: link.to,
      target: link.target ?? '_blank',
      label: link.label || iconLabel(link.icon),
    });
  }

  for (const [name, url] of Object.entries(appConfig.socials ?? {})) {
    if (url) {
      add({ icon: `simple-icons:${name}`, to: url, target: '_blank', label: upperFirst(name) });
    }
  }

  const github = appConfig.github;
  if (github && github.url && !result.some(link => link.icon.endsWith(':github'))) {
    add({ icon: 'simple-icons:github', to: github.url, target: '_blank', label: 'GitHub' });
  }

  return result;
});
</script>
