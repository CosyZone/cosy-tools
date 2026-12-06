/**
 * 节拍器工具 的目录定义（独立包自洽，插件壳汇总为工具目录）。
 */
import { text, type ToolDefinition } from "@coffic/cosy-toolkit/catalog";
import Component from "./MetronomeTool.astro";

export const metronomeDefinition: ToolDefinition = {
	component: Component,
	id: "metronome",
	title: text("节拍器", "節拍器", "Metronome"),
	description: text(
		"在线节拍器，可调速度（BPM）、拍号与细分，支持打拍定速，适合音乐练习与节奏训练。",
		"線上節拍器，可調整速度（BPM）、拍號與細分，支援打拍定速，適合音樂練習與節奏訓練。",
		"Online metronome with tempo (BPM), time signature and subdivision control, tap-tempo support for music practice and rhythm training."
	),
	illustrationAlt: text("节拍器工具插图", "節拍器工具插圖", "Metronome tool illustration"),
	order: 110,
	showInFooter: true,
};

export default metronomeDefinition;
