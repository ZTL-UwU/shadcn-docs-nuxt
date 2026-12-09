import { agentDiscoveryOpenApi, getAgentSiteUrl } from '#agent-discovery';

/**
 * OpenAPI 3.1 document describing the agent-facing endpoints served by this
 * site: raw markdown routes, discovery metadata, and the MCP endpoint.
 */
export default defineEventHandler((event) => {
  const config = useRuntimeConfig(event);
  const discovery = agentDiscoveryOpenApi(event);
  const siteName = config.public.agentDiscovery?.siteName || 'Documentation';
  const version = (config.public.shadcnDocs as { version?: string } | undefined)?.version || '0.0.0';

  return {
    openapi: '3.1.0',
    info: {
      title: siteName,
      description: `Markdown representations of every ${siteName} page, the discovery documents agents read, and its MCP endpoint.`,
      version,
    },
    servers: [{ url: getAgentSiteUrl(event) }],
    tags: discovery.tags,
    paths: discovery.paths,
    components: discovery.components,
  };
});
