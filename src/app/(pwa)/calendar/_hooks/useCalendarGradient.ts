"use client";

import { useTheme } from "@/components/settings/ThemeProvider";

export default function useCalendarGradient() {
	return useTheme().gradient;
}
