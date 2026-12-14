import { isLocale, localeCookie, localeStorageKey, type Locale } from "@/i18n/config";

export type Palette = { primary: string; secondary: string; background: string };
export type AppSettings = { version: 1; locale: Locale; colors: Palette };
export const settingsStorageKey = "ucalendar.settings";
export const defaultColors: Palette = { primary: "#153157", secondary: "#3B82F6", background: "#FAFAFA" };
export const isHexColor = (value: unknown): value is string => typeof value === "string" && /^#[\da-f]{6}$/i.test(value);
const changeEvent = "ucalendar:settings-change";
let memorySnapshot: string | undefined;

export function parseSettings(raw: string, fallbackLocale: Locale): AppSettings {
	const defaults: AppSettings = { version: 1, locale: fallbackLocale, colors: { ...defaultColors } };
	try {
		const value = JSON.parse(raw);
		if (!value || value.version !== 1) return defaults;
		return {
			version: 1,
			locale: isLocale(value.locale) ? value.locale : fallbackLocale,
			colors: Object.fromEntries(Object.entries(defaultColors).map(([key, fallback]) => [key, isHexColor(value.colors?.[key]) ? value.colors[key].toUpperCase() : fallback])) as Palette,
		};
	} catch { return defaults; }
}

function legacyLocale(): Locale | undefined {
	try {
		const stored = localStorage.getItem(localeStorageKey);
		if (isLocale(stored)) return stored;
	} catch { /* Cookies still work if storage is blocked. */ }
	const cookie = document.cookie.split("; ").find(value => value.startsWith(`${localeCookie}=`))?.slice(localeCookie.length + 1);
	return isLocale(cookie) ? cookie : undefined;
}

export function getSettingsSnapshot(): string {
	if (memorySnapshot !== undefined) return memorySnapshot;
	try {
		const stored = localStorage.getItem(settingsStorageKey);
		if (stored !== null) return stored;
	} catch { /* Use the locale cookie and in-memory preferences. */ }
	const locale = legacyLocale();
	return locale ? JSON.stringify({ version: 1, locale, colors: defaultColors }) : "";
}

export function subscribeSettings(notify: () => void) {
	const onStorage = (event: StorageEvent) => {
		if (event.key === settingsStorageKey || event.key === localeStorageKey || event.key === null) {
			memorySnapshot = undefined;
			notify();
		}
	};
	window.addEventListener(changeEvent, notify);
	window.addEventListener("storage", onStorage);
	return () => { window.removeEventListener(changeEvent, notify); window.removeEventListener("storage", onStorage); };
}

export function updateSettings(patch: { locale?: Locale; colors?: Partial<Palette> }) {
	const current = parseSettings(getSettingsSnapshot(), legacyLocale() ?? "en");
	const next = parseSettings(JSON.stringify({ ...current, ...patch, colors: { ...current.colors, ...patch.colors } }), current.locale);
	const raw = JSON.stringify(next);
	try { localStorage.setItem(settingsStorageKey, raw); memorySnapshot = undefined; }
	catch { memorySnapshot = raw; }
	// Preserve compatibility with the previous language setting.
	try { localStorage.setItem(localeStorageKey, next.locale); } catch { /* In-memory locale remains available. */ }
	window.dispatchEvent(new Event(changeEvent));
}
