import type { Config } from "@react-router/dev/config";
import { PRERENDER_ROUTES } from "./src/data/routes";

export default {
  appDirectory: "src/app",
  ssr: false,
  async prerender() {
    return PRERENDER_ROUTES;
  },
} satisfies Config;
