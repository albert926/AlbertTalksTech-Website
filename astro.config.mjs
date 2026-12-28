import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://alberttalkstech.com",
  output: "static",
  trailingSlash: "ignore",
  build: {
    format: "directory"
  },
  image: {
    service: {
      entrypoint: "astro/assets/services/sharp"
    }
  },
  markdown: {
    shikiConfig: {
      themes: {
        light: "github-light",
        dark: "github-dark"
      },
      wrap: false
    }
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: "en",
        locales: {
          en: "en",
          "zh-hant": "zh-Hant",
          "zh-hans": "zh-Hans",
          ja: "ja",
          ko: "ko",
          es: "es",
          fr: "fr",
          de: "de"
        }
      }
    })
  ]
});
