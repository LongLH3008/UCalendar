"use client";

import { createContext, useContext, useEffect, useMemo, type ReactNode } from "react";
import { useLocale } from "next-intl";
import useSettings from "@/core/settings/useSettings";
import { createTheme, readableText } from "@/core/settings/theme";
import { defaultColors } from "@/core/settings/settings";

const ThemeContext = createContext(createTheme(defaultColors));
export const useTheme = () => useContext(ThemeContext);

export default function ThemeProvider({ children }: { children: ReactNode }) {
	const locale = useLocale() === "vi" ? "vi" : "en";
	const { colors } = useSettings(locale);
	const theme = useMemo(() => createTheme(colors), [colors]);
	useEffect(() => {
		for (const [key, value] of Object.entries(theme.variables)) document.documentElement.style.setProperty(key, value);
		document.documentElement.style.colorScheme = readableText(colors.background) === "#FFFFFF" ? "dark" : "light";
		let meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
		if (!meta) { meta = document.createElement("meta"); meta.name = "theme-color"; document.head.append(meta); }
		meta.content = colors.background;
	}, [theme, colors.background]);
	return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}
