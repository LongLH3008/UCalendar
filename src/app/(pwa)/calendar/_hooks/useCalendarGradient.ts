"use client";

import { useSyncExternalStore } from "react";
import styles from "./calendar-gradients.module.css";

export const calendarGradientClasses = [
	styles.cornerClouds,
	styles.diagonalPools,
	styles.centerBloom,
	styles.edgeGlow,
	styles.floatingIslands,
	styles.softValley,
] as const;

let selectedClass: string | undefined;
const subscribe = () => () => {};
const getServerSnapshot = () => calendarGradientClasses[0];
const getSnapshot = () => {
	selectedClass ??= calendarGradientClasses[Math.floor(Math.random() * calendarGradientClasses.length)];
	return selectedClass;
};

export default function useCalendarGradient() {
	return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
