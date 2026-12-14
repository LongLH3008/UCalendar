import type { Palette } from "./settings";

const rgb = (hex: string) => [1, 3, 5].map(offset => parseInt(hex.slice(offset, offset + 2), 16));
const hex = (channels: number[]) => `#${channels.map(value => Math.round(value).toString(16).padStart(2, "0")).join("")}`;
export const mix = (a: string, b: string, amount: number) => hex(rgb(a).map((value, index) => value * (1 - amount) + rgb(b)[index] * amount));
const luminance = (color: string) => rgb(color).map(value => {
	const channel = value / 255;
	return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
}).reduce((sum, value, index) => sum + value * [0.2126, 0.7152, 0.0722][index], 0);
const contrast = (a: string, b: string) => (Math.max(luminance(a), luminance(b)) + 0.05) / (Math.min(luminance(a), luminance(b)) + 0.05);
export const readableText = (background: string) => contrast(background, "#FFFFFF") > contrast(background, "#111827") ? "#FFFFFF" : "#111827";
function darkStop(color: string) {
	let result = color;
	for (let i = 0; i < 20 && contrast(result, "#FFFFFF") < 4.5; i++) result = mix(result, "#000000", 0.1);
	return result;
}

export function createTheme(colors: Palette) {
	const { primary, secondary, background } = colors;
	const foreground = primary;
	const secondaryText = contrast(secondary, background) >= 4.5 ? secondary : mix(foreground, background, 0.12);
	const stops = [primary, mix(primary, secondary, 0.35), mix(primary, secondary, 0.7), secondary].map(darkStop);
	const gradient = `linear-gradient(135deg, ${stops[0]}, ${stops[1]} 35%, ${stops[2]} 70%, ${stops[3]})`;
	return {
		gradient,
		variables: {
			"--primary": primary, "--primary-foreground": readableText(primary),
			"--secondary": secondary, "--secondary-foreground": readableText(secondary),
			"--background": background, "--foreground": foreground,
			"--muted-foreground": mix(foreground, background, 0.25), "--secondary-text": secondaryText,
			"--surface": mix(background, primary, 0.04), "--border": mix(background, foreground, 0.22),
			"--primary-gradient": gradient, "--gradient-foreground": "#FFFFFF",
			"--gradient-base": stops[0], "--gradient-end": stops[3],
		},
	};
}
