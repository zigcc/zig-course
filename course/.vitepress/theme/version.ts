import { defineComponent, h, ref } from "vue";
import type { Ref } from "vue";

import { useData } from "vitepress";
import { version } from "./config.js";

export default defineComponent({
  setup() {
    const { frontmatter } = useData();

    const currentVersion: Ref<string> = ref(version);

    return () =>
      (
        typeof frontmatter.value.showVersion == "undefined"
          ? true
          : frontmatter.value.showVersion
      )
        ? h(
            "div",
            { class: "version_tag" },
            `zig 版本：${currentVersion.value}`,
          )
        : h("div");
  },
});
