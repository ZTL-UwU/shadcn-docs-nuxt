declare module '#app' {
  interface PageMeta {
    /**
     * Whether the page should render the top header.
     * @default true
     */
    header?: boolean;
    /**
     * Whether the page should render the footer.
     * @default true
     */
    footer?: boolean;
    /**
     * Whether the page should render the left sidebar aside.
     * @default true
     */
    aside?: boolean;
    /**
     * Whether the page should render the right table of contents.
     * @default true
     */
    toc?: boolean;
  }
}

export {};
