// @vitest-environment jsdom
import { mount } from "@vue/test-utils";
import { expect, it, vi } from "vitest";
import { createSign } from "@/library/document";
import type { RenderTree } from "@/signs/render";
import ExportPanel from "./ExportPanel.vue";

it("导出使用模态对话框，快捷键不会冒泡到编辑器", async () => {
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      disconnect() {}
    },
  );
  const showModal = vi.fn();
  Object.assign(HTMLDialogElement.prototype, { showModal, close: vi.fn() });
  const shortcut = vi.fn();
  document.addEventListener("keydown", shortcut);
  const panel = mount(ExportPanel, {
    attachTo: document.body,
    props: {
      doc: createSign("kitajuku-dentetsu"),
      tree: { width: 400, height: 100 } as RenderTree,
    },
  });
  try {
    await panel
      .get(".export__close")
      .trigger("keydown", { key: "Z", shiftKey: true, metaKey: true });
    expect(shortcut).not.toHaveBeenCalled();
    expect(showModal).toHaveBeenCalledOnce();
    await panel.get(".export__close").trigger("keydown", { key: "Tab", shiftKey: true });
    expect(document.activeElement).toBe(panel.get(".export__download").element);
    await panel.get(".export__download").trigger("keydown", { key: "Tab" });
    expect(document.activeElement).toBe(panel.get(".export__close").element);
    await panel.get("dialog").trigger("cancel");
    expect(panel.emitted("close")).toHaveLength(1);
  } finally {
    panel.unmount();
    document.removeEventListener("keydown", shortcut);
    vi.unstubAllGlobals();
  }
});
