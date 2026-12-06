import assert from "node:assert/strict";
import { afterEach, describe, it, mock } from "node:test";
import { useToast } from "./useToast.ts";

afterEach(() => {
	mock.timers.reset();
});

describe("useToast", () => {
	it("shows a toast with sensible defaults", () => {
		const { show, getToasts } = useToast();
		show({ message: "hello" });
		const toast = getToasts().find((t) => t.message === "hello");
		assert.notStrictEqual(toast, undefined);
		assert.strictEqual(toast?.type, "info");
		assert.strictEqual(toast?.visible, true);
		assert.strictEqual(toast?.shake, false);
	});

	it("respects explicit type and shake options", () => {
		const { show, getToasts } = useToast();
		show({ message: "boom", type: "error", shake: true });
		const toast = getToasts().find((t) => t.message === "boom");
		assert.strictEqual(toast?.type, "error");
		assert.strictEqual(toast?.shake, true);
	});

	it("notifies subscribers when a toast is added", () => {
		const { show, subscribe, getToasts } = useToast();
		let snapshot = getToasts();
		const unsubscribe = subscribe(() => {
			snapshot = getToasts();
		});
		show({ message: "subscribed" });
		assert.strictEqual(
			snapshot.some((t) => t.message === "subscribed"),
			true,
		);
		unsubscribe();
	});

	it("dismisses a toast and removes it after the delay", () => {
		mock.timers.enable({ apis: ["setTimeout"] });
		const { show, remove, getToasts } = useToast();
		show({ message: "temp" });
		const id = getToasts().find((t) => t.message === "temp")?.id;
		assert.notStrictEqual(id, undefined);
		remove(id as number);
		assert.strictEqual(getToasts().find((t) => t.id === id)?.visible, false);
		mock.timers.tick(300);
		assert.strictEqual(getToasts().find((t) => t.id === id), undefined);
	});

	it("ignores removal of an unknown toast id", () => {
		const { remove, getToasts } = useToast();
		const before = getToasts().length;
		remove(999_999);
		// 未知 id 不会新增、隐藏或移除任何一条提示。
		assert.strictEqual(getToasts().length, before);
	});

	it("auto-dismisses a toast once its duration elapses", () => {
		mock.timers.enable({ apis: ["setTimeout"] });
		const { show, getToasts } = useToast();
		show({ message: "auto", duration: 1000 });
		const id = getToasts().find((t) => t.message === "auto")?.id;
		assert.notStrictEqual(id, undefined);

		// 到达 duration 后自动隐藏，再过 300ms 从列表中移除。
		mock.timers.tick(1000);
		assert.strictEqual(getToasts().find((t) => t.id === id)?.visible, false);
		mock.timers.tick(300);
		assert.strictEqual(getToasts().find((t) => t.id === id), undefined);
	});

	it("auto-dismisses with the default duration when none is given", () => {
		mock.timers.enable({ apis: ["setTimeout"] });
		const { show, getToasts } = useToast();
		show({ message: "default-duration" });
		const id = getToasts().find((t) => t.message === "default-duration")?.id;

		mock.timers.tick(3000);
		assert.strictEqual(getToasts().find((t) => t.id === id)?.visible, false);
		mock.timers.tick(300);
		assert.strictEqual(getToasts().find((t) => t.id === id), undefined);
	});
});
