"use client";

import { useMemo, useSyncExternalStore } from "react";
import type { Locale } from "@/i18n/config";
import { getSettingsSnapshot, parseSettings, subscribeSettings } from "./settings";

const getServerSnapshot = () => "";

export default function useSettings(initialLocale: Locale = "en") {
	const snapshot = useSyncExternalStore(subscribeSettings, getSettingsSnapshot, getServerSnapshot);
	return useMemo(() => parseSettings(snapshot, initialLocale), [snapshot, initialLocale]);
}
