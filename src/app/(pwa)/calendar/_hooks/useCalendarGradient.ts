"use client";

import { useSyncExternalStore } from "react";
import { calendarGradients } from "../_mobile/calendar-gradients";

// Shared by every calendar surface; stable until the next page load.
const sessionGradient = calendarGradients[Math.floor(Math.random() * calendarGradients.length)];
const subscribe = () => () => {};
const getGradient = () => sessionGradient;
const getServerGradient = () => calendarGradients[0];

export default function useCalendarGradient() {
	return useSyncExternalStore(subscribe, getGradient, getServerGradient);
}
