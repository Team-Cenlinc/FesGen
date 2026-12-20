// @vitest-environment jsdom
import { afterEach, expect, it, vi } from "vitest";
import { createHeaderController } from "./controller";

afterEach(() => {
  vi.unstubAllGlobals();
  document.body.replaceChildren();
});

it("没有生成 opacity 过渡时，收束与展开也能完成交接", async () => {
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: !query.includes("reduce"),
    addEventListener() {},
  }));
  const header = document.createElement("header");
  header.innerHTML =
    '<details class="exit-menu"></details><span class="home-nav-compact-signal"></span><details class="compact-exit-menu"></details>';
  document.body.append(header);
  for (const child of header.children) child.getAnimations = () => [];
  const controller = createHeaderController(header);
  try {
    const root = document.documentElement;
    for (const y of [300, 0]) {
      vi.stubGlobal("scrollY", y);
      window.dispatchEvent(new Event("scroll"));
      await vi.waitFor(
        () => {
          expect(root.hasAttribute("data-header-compact")).toBe(y > 0);
          expect(root.dataset.headerContentPhase).toBeUndefined();
        },
        { timeout: 500 },
      );
    }
  } finally {
    controller.dispose();
  }
});

it("悬停预览被 Esc 收起时立即点击，应反向展开并固定菜单", async () => {
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: !query.includes("reduce"),
    addEventListener() {},
  }));
  const header = document.createElement("header");
  header.innerHTML =
    "<details data-header-menu><summary>服务台</summary><div data-header-menu-panel></div></details>";
  document.body.append(header);
  const menu = header.querySelector("details")!;
  const animation = { finished: Promise.resolve(), reverse: vi.fn(), cancel: vi.fn() };
  header.querySelector("div")!.animate = vi.fn(() => animation as unknown as Animation);
  const controller = createHeaderController(header);
  try {
    menu.dispatchEvent(new Event("pointerenter"));
    await animation.finished;
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    expect(menu.dataset.closing).toBe("true");
    menu.querySelector("summary")!.click();
    await animation.finished;
    expect(menu.dataset.closing).toBeUndefined();
    expect(menu.open).toBe(true);
    expect(animation.reverse).toHaveBeenCalledOnce();
  } finally {
    controller.dispose();
  }
});
