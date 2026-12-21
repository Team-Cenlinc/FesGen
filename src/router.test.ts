// @vitest-environment jsdom
import { expect, it } from "vitest";
import { createMemoryHistory, createRouter } from "vue-router";
import { router as appRouter } from "./router";

const router = createRouter({ history: createMemoryHistory(), routes: appRouter.options.routes });

it("直接访问 index.html 回到作品库并保留查询参数和锚点", async () => {
  await router.replace("/index.html?from=bookmark#saved");
  expect(router.currentRoute.value.name).toBe("library");
  expect(router.currentRoute.value.fullPath).toBe("/?from=bookmark#saved");
});

it("未知路径进入 404，正常深链接仍由各自的页面处理", () => {
  expect(router.resolve("/missing/nested").name).toBe("not-found");
  expect(router.resolve("/404.html").name).toBe("not-found");
  expect(router.resolve("/map-art").name).toBe("map-art");
  expect(router.resolve("/sign/example").name).toBe("sign");
});
