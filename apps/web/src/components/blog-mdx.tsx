import { DocsBody } from "fumadocs-ui/layouts/docs/page";
import { ContentProvider, type ProviderProps } from "@/components/provider";
import { getMDXComponents } from "@/components/mdx";

export default getMDXComponents({
  wrapper: ({ children, ...props }: ProviderProps) => (
    <ContentProvider {...props}>
      <DocsBody className="max-w-none">{children}</DocsBody>
    </ContentProvider>
  ),
});
