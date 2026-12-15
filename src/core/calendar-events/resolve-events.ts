import { solarToLunar, type LunarDate } from "../calc/lunar";
import { assertSolarDate, solarDateString, solarDateUTC } from "../calc/solar";
import type { CalendarEventDefinition } from "./calendar-event.types";
import { vietnamEvents } from "./vietnam-events";

export function eventsForDate(dateString: string, definitions: readonly CalendarEventDefinition[] = vietnamEvents) {
	if (!/^\d{4}-\d{2}-\d{2}$/.test(dateString)) throw new RangeError("Invalid date string");
	const [year, month, day] = dateString.split("-").map(Number);
	assertSolarDate(year, month, day);
	return eventsForSolarDate(year, month, day, solarToLunar(year, month, day), definitions);
}

// The month grid already computes lunar dates; reuse them instead of converting twice.
export function eventsForSolarDate(year: number, month: number, day: number, lunar: LunarDate, definitions: readonly CalendarEventDefinition[] = vietnamEvents) {
	const dateString = solarDateString(year, month, day);
	return definitions.filter((event) => {
		if (event.validFrom && dateString < event.validFrom) return false;
		const rule = event.date;
		if (rule.calendar === "solar") return rule.solar.month === month && rule.solar.day === day;
		if (rule.calendar === "lunar") return rule.lunar.month === lunar.month && rule.lunar.day === lunar.day && rule.lunar.isLeapMonth === lunar.isLeapMonth;
		// Lunar New Year's Eve can only be the 29th or 30th of month 12.
		if (lunar.month !== 12 || lunar.day < 29 || lunar.isLeapMonth) return false;
		const next = solarDateUTC(year, month, day - rule.offsetDays);
		const nextLunar = solarToLunar(next.getUTCFullYear(), next.getUTCMonth() + 1, next.getUTCDate());
		return nextLunar.month === 1 && nextLunar.day === 1 && !nextLunar.isLeapMonth;
	});
}
