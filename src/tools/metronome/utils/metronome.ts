/**
 * 节拍器工具的纯函数逻辑：BPM 约束与打拍定速计算。
 */

export const BPM_MIN = 30;
export const BPM_MAX = 300;

/** 将数值约束到节拍器支持的 BPM 范围（30-300），非法值回退到 90。 */
export function clampBpm(value: number): number {
	if (!Number.isFinite(value)) return 90;
	if (value < BPM_MIN) return BPM_MIN;
	if (value > BPM_MAX) return BPM_MAX;
	return Math.round(value);
}

/**
 * 根据一组打拍时间戳（毫秒）计算平均 BPM。
 * 取最近 6 次点击（至少 2 次）计算相邻间隔的平均值；
 * 间隔为 0 或不足 2 次时返回 null。
 */
export function computeTapTempo(times: number[]): number | null {
	if (times.length < 2) return null;
	const recent = times.slice(-6);
	const gaps: number[] = [];
	for (let i = 1; i < recent.length; i++) {
		const gap = recent[i] - recent[i - 1];
		if (gap > 0) gaps.push(gap);
	}
	if (gaps.length === 0) return null;
	const avgGap = gaps.reduce((sum, g) => sum + g, 0) / gaps.length;
	return clampBpm(60000 / avgGap);
}
