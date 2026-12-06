/**
 * metronome 工具多语言文本（独立包自洽）。
 */
export function getMetronomeTranslations(lang: string) {
	const normalized = lang.toLowerCase();
	const t = (zhCn: string, zhTw: string, en: string) =>
		normalized === "zh-tw" ? zhTw : normalized.startsWith("zh") ? zhCn : en;

	return {
		metronome: {
			title: t("节拍器", "節拍器", "Metronome"),
			subtitle: t(
				"音乐练习与节奏训练",
				"音樂練習與節奏訓練",
				"Music practice & rhythm training",
			),
			tempo: t("速度 (BPM)", "速度 (BPM)", "Tempo (BPM)"),
			beatsPerMeasure: t("每小节拍数", "每小節拍數", "Beats per measure"),
			subdivision: t("细分", "細分", "Subdivision"),
			quarter: t("四分音符", "四分音符", "Quarter note"),
			eighth: t("八分音符", "八分音符", "Eighth note"),
			sixteenth: t("十六分音符", "十六分音符", "Sixteenth note"),
			volume: t("音量", "音量", "Volume"),
			start: t("开始", "開始", "Start"),
			stop: t("停止", "停止", "Stop"),
			tapTempo: t("打拍定速", "打拍定速", "Tap tempo"),
			tapHint: t(
				"连击「打拍定速」4 次可自动测算速度",
				"連續點擊「打拍定速」4 次可自動測算速度",
				"Tap the button 4 times to set the tempo",
			),
			spaceHint: t(
				"空格键开始 / 停止",
				"空白鍵開始／停止",
				"Press Space to start / stop",
			),
			accentNote: t(
				"每小节第一拍为重音",
				"每小節第一拍為重音",
				"The first beat of each measure is accented",
			),
		},
	};
}
