"use client";

import { NextIntlClientProvider } from "next-intl";
import { createContext, useContext, useEffect } from "react";
import type { ReactNode } from "react";
import { isLocale, localeCookie, localeMaxAge } from "./config";
import useSettings from "@/core/settings/useSettings";
import { updateSettings } from "@/core/settings/settings";
import ThemeProvider from "@/components/settings/ThemeProvider";
import type { Locale } from "./config";
import en from "./messages/en.json";
import vi from "./messages/vi.json";

const messages = { en, vi };
const LocaleContext = createContext<((locale: Locale) => void) | null>(null);

function writeCookie(locale: Locale) {
	const secure = window.location.protocol === "https:" ? "; Secure" : "";
	document.cookie = `${localeCookie}=${locale}; Path=/; Max-Age=${localeMaxAge}; SameSite=Lax${secure}`;
}

function changeLocale(locale: Locale) {
	if (!isLocale(locale)) return;
	updateSettings({ locale });
	writeCookie(locale);
}

export function useChangeLocale() {
	const change = useContext(LocaleContext);
	if (!change) throw new Error("useChangeLocale must be used inside LocaleProvider.");
	return change;
}

export default function LocaleProvider({ children, initialLocale }: { children: ReactNode; initialLocale: Locale }) {
	const { locale } = useSettings(initialLocale);

	useEffect(() => {
		writeCookie(locale);
		document.documentElement.lang = locale;
		document.title = messages[locale].Metadata.title;
		document.querySelector('meta[name="description"]')?.setAttribute("content", messages[locale].Metadata.description);
	}, [locale]);

	return (
		<LocaleContext.Provider value={changeLocale}>
			<NextIntlClientProvider locale={locale} messages={messages[locale]} timeZone='Asia/Ho_Chi_Minh'>
				<ThemeProvider>{children}</ThemeProvider>
			</NextIntlClientProvider>
		</LocaleContext.Provider>
	);
}
