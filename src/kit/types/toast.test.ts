import assert from "node:assert/strict";
import { describe, it } from "node:test";
import type { ToastOptions, ToastState } from "./toast.ts";

describe("toast types", () => {
  it("accepts the documented shapes", () => {
    const options: ToastOptions = {
      message: "done",
      type: "success",
      duration: 1000,
      shake: true,
    };
    const state: ToastState = {
      id: 1,
      message: "done",
      type: "success",
      visible: true,
      shake: false,
    };
    assert.strictEqual(options.message, "done");
    assert.strictEqual(state.visible, true);
    assert.strictEqual(state.type, "success");
  });
});
