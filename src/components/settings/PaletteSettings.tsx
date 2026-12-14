"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import { Check, RotateCcw } from "lucide-react";
import { HexColorInput, HexColorPicker } from "react-colorful";
import useSettings from "@/core/settings/useSettings";
import { defaultColors, isHexColor, updateSettings, type Palette } from "@/core/settings/settings";
import { readableText } from "@/core/settings/theme";
import styles from "./palette.module.css";

export default function PaletteSettings() {
	const vi = useLocale() === "vi";
	const { colors } = useSettings(vi ? "vi" : "en");
	const [editing, setEditing] = useState<keyof Palette | null>(null);
	const parts = [
		{ key: "primary", label: "Primary", description: vi ? "Màu chính" : "Main color" },
		{ key: "secondary", label: "Secondary", description: vi ? "Màu phụ" : "Accent color" },
		{ key: "background", label: "Background", description: vi ? "Màu nền" : "Page background" },
	] as const;
	const changeColor = (color: string) => {
		const normalized = /^#[\da-f]{3}$/i.test(color) ? `#${color.slice(1).split("").map(value => value + value).join("")}` : color;
		if (editing && isHexColor(normalized)) updateSettings({ colors: { [editing]: normalized } });
	};
	return <section aria-label={vi ? "Bảng màu" : "Color palette"} className='space-y-4 border-t border-border pt-4'>
		<div className='flex items-center justify-between gap-2'>
			<h3 className='text-sm font-semibold'>{vi ? "Bảng màu" : "Color palette"}</h3>
			<button type='button' onClick={() => updateSettings({ colors: defaultColors })} className='flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full px-3 text-xs text-muted-foreground hover:bg-primary/5'><RotateCcw size={14} strokeWidth={1.5} />{vi ? "Mặc định" : "Reset colors"}</button>
		</div>
		<div className='grid grid-cols-3 gap-2'>
			{parts.map(({ key, label, description }) => <button type='button' key={key} aria-label={label} aria-pressed={editing === key} aria-expanded={editing === key} onClick={() => setEditing(editing === key ? null : key)} className='flex min-h-24 cursor-pointer flex-col items-center gap-2 rounded-2xl p-2 hover:bg-primary/5'>
				<span className='flex size-12 items-center justify-center rounded-full border border-border shadow-sm' style={{ backgroundColor: colors[key], color: readableText(colors[key]) }}>{editing === key && <Check size={20} strokeWidth={1.5} />}</span>
				<span className='text-xs font-medium'>{label}</span>
				<span className='sr-only'>{description}</span>
			</button>)}
		</div>
		{editing && <div className={`${styles.picker} space-y-3 rounded-2xl bg-surface p-3`}>
			<HexColorPicker color={colors[editing]} onChange={changeColor} aria-label={`${editing} color picker`} />
			<label className='flex items-center justify-between gap-3 text-sm'><span>{vi ? "Mã màu HEX" : "HEX color"}</span><HexColorInput key={editing} aria-label={`${editing} HEX`} color={colors[editing]} onChange={changeColor} prefixed spellCheck={false} className='min-h-11 w-32 rounded-xl border border-border bg-background px-3 font-mono text-sm uppercase text-foreground' /></label>
		</div>}
		<p className='text-xs leading-relaxed text-muted-foreground'>{vi ? "Tự lưu trên thiết bị này. Màu mới được áp dụng ngay." : "Saved on this device. Colors update immediately."}</p>
	</section>;
}
