/**
 * 单位换算工具的三语文案。
 */
import { pick, text } from "../../i18n.ts";

export const unitText = {
	reset: text("重置", "重設", "Reset"),
	category: text("分类", "分類", "Category"),
	from: text("从", "從", "From"),
	to: text("到", "到", "To"),
	inputValue: text("输入数值", "輸入數值", "Input value"),
	enterNumber: text("请输入数字", "請輸入數字", "Enter a number"),
	result: text("转换结果", "轉換結果", "Result"),
	invalidNumber: text("请输入数字", "請輸入數字", "Invalid number"),

	// 单位分类
	length: text("长度", "長度", "Length"),
	mass: text("质量", "質量", "Mass"),
	temperature: text("温度", "溫度", "Temperature"),

	// 长度单位
	mile: text("英里 (mi)", "英里 (mi)", "mile (mi)"),
	foot: text("英尺 (ft)", "英尺 (ft)", "foot (ft)"),
	inch: text("英寸 (in)", "英吋 (in)", "inch (in)"),

	// 质量单位
	pound: text("磅 (lb)", "磅 (lb)", "pound (lb)"),
	ounce: text("盎司 (oz)", "盎司 (oz)", "ounce (oz)"),

	// 温度单位
	celsius: text("摄氏度 (°C)", "攝氏度 (°C)", "Celsius (°C)"),
	fahrenheit: text("华氏度 (°F)", "華氏度 (°F)", "Fahrenheit (°F)"),
	kelvin: text("开尔文 (K)", "克耳文 (K)", "Kelvin (K)"),
};

export type UnitText = ReturnType<typeof getUnitText>;

export function getUnitText(lang: string) {
	return pick(unitText, lang);
}
