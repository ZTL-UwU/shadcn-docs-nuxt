<template>
  <footer
    data-slot="app-footer"
    class="w-full"
    :class="appConfig.footer?.border !== false && 'border-t'"
  >
    <div class="mx-auto flex w-full max-w-(--container-max-width) flex-col items-center gap-4 px-4 py-6 sm:px-6 md:flex-row md:justify-between lg:px-8">
      <div class="text-center text-sm text-balance text-muted-foreground md:text-left [&_a]:font-medium [&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-4">
        <AppInlineMarkdown
          v-if="credits"
          :value="credits"
          tag="p"
          unwrap="p"
        />
        <p v-else>
          © {{ year }} {{ site.name }}
        </p>
      </div>

      <nav
        v-if="links.length"
        :aria-label="t('footer.links')"
        class="flex flex-wrap items-center justify-center gap-1"
      >
        <UiButton
          v-for="(link, index) in links"
          :key="index"
          variant="ghost"
          :size="link.title ? 'sm' : 'icon-sm'"
          class="text-muted-foreground hover:text-foreground"
          :aria-label="link.title ? undefined : link.icon"
          as-child
        >
          <AppLink
            :to="link.to"
            :target="link.target"
          >
            <Icon
              v-if="link.icon"
              :name="link.icon"
            />
            <span v-if="link.title">{{ link.title }}</span>
          </AppLink>
        </UiButton>
      </nav>
    </div>
  </footer>
</template>

<script setup lang="ts">
const appConfig = useAppConfig();
const site = useSiteConfig();
const { t } = useShadcnDocsI18n();

const credits = computed(() => appConfig.footer?.credits || '');
const links = computed(() => appConfig.footer?.links ?? []);
// Fixed at build time on the server and reused on the client through the payload.
const year = useState('shadcn-docs:footer-year', () => new Date().getFullYear());
</script>
