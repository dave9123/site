// @ts-check
import { defineConfig } from "astro/config";

import cloudflare from "@astrojs/cloudflare";
import tailwindcss from "@tailwindcss/vite";
import svelte from "@astrojs/svelte";
import react from "@astrojs/react";
import { fileURLToPath } from "node:url";

import mdx from "@astrojs/mdx";
import fumadocs from "@fumadocs/astro";

// https://astro.build/config
export default defineConfig({
  output: "server",
  adapter: cloudflare({ imageService: "cloudflare-binding" }),
  session: false,
  // Emit prerendered pages as `events.html` so `/events` is served without a
  // redirect to `/events/`.
  build: { format: "file" },

  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: {
      exclude: ["astro:content", "@fumadocs/astro"],
    },
    ssr: {
      noExternal: ["@fumadocs/astro"],
    },
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
      },
    },
  },

  integrations: [
    fumadocs({
      components: "./src/components/mdx.tsx",
      collections: {
        docs: { dir: "src/content/docs" },
        blog: {
          dir: "src/content/blog",
          components: "./src/components/blog-mdx.tsx",
        },
      },
    }),
    svelte(),
    react(),
    mdx(),
  ],
});
