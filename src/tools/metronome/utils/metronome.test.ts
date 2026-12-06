import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { BPM_MAX, BPM_MIN, clampBpm, computeTapTempo } from "./metronome.ts";

describe("clampBpm", () => {
	it("clamps values below the supported range", () => {
		assert.strictEqual(clampBpm(10), BPM_MIN);
		assert.strictEqual(clampBpm(-5), BPM_MIN);
	});

	it("clamps values above the supported range", () => {
		assert.strictEqual(clampBpm(500), BPM_MAX);
		assert.strictEqual(clampBpm(301), BPM_MAX);
	});

	it("keeps in-range values and rounds them", () => {
		assert.strictEqual(clampBpm(90), 90);
		assert.strictEqual(clampBpm(90.4), 90);
		assert.strictEqual(clampBpm(90.6), 91);
	});

	it("falls back to 90 for non-finite values", () => {
		assert.strictEqual(clampBpm(Number.NaN), 90);
		assert.strictEqual(clampBpm(Number.POSITIVE_INFINITY), 90);
	});
});

describe("computeTapTempo", () => {
	it("returns null with fewer than two taps", () => {
		assert.strictEqual(computeTapTempo([]), null);
		assert.strictEqual(computeTapTempo([1000]), null);
	});

	it("computes average tempo from even gaps", () => {
		// 500ms 间隔 = 120 BPM
		assert.strictEqual(computeTapTempo([0, 500, 1000, 1500, 2000]), 120);
	});

	it("computes average tempo from uneven gaps", () => {
		// 间隔 600/500/400/500 -> 平均 500ms -> 120 BPM
		assert.strictEqual(computeTapTempo([0, 600, 1100, 1500, 2000]), 120);
	});

	it("uses only the last six taps", () => {
		// 7 次点击取最近 6 次：间隔 [1000,1000,500,500,500] -> 平均 700ms -> 86 BPM
		const times = [0, 1000, 2000, 3000, 3500, 4000, 4500];
		assert.strictEqual(computeTapTempo(times), 86);
	});

	it("returns null when all gaps are zero", () => {
		assert.strictEqual(computeTapTempo([1000, 1000, 1000]), null);
	});

	it("clamps pathological tempos into the supported range", () => {
		assert.strictEqual(computeTapTempo([0, 10]), BPM_MAX);
		assert.strictEqual(computeTapTempo([0, 5000]), BPM_MIN);
	});
});
