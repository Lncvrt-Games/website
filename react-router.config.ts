import type { Config } from "@react-router/dev/config";

export default {
  ssr: false,
  async prerender({ getStaticPaths }) {
    return getStaticPaths().filter((path) => path !== "*");
  },
} satisfies Config;
