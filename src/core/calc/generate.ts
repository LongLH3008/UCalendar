import { solarToLunar } from "./lunar";
import { assertSolarDate, daysInMonth, solarDateString, solarDateUTC } from "./solar";
import { eventsForSolarDate } from "../calendar-events/resolve-events";

export const DATE_OF_WEEK = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;

export function generateMonthCalendar(year: number, month: number) {
	assertSolarDate(year, month, 1);
	const firstDay = solarDateUTC(year, month, 1);
	const startOffset = (firstDay.getUTCDay() + 6) % 7;
	const weeksInMonth = Math.ceil((startOffset + daysInMonth(year, month)) / 7);
	const current = solarDateUTC(year, month, 1 - startOffset);
	const calendarWeeks = [];

	for (let week = 0; week < weeksInMonth; week++) {
		const weekDays = [];
		for (let day = 0; day < 7; day++) {
			const solar = { year: current.getUTCFullYear(), month: current.getUTCMonth() + 1, day: current.getUTCDate() };
			const lunar = solarToLunar(solar.year, solar.month, solar.day);
			weekDays.push({
				dateOfWeek: DATE_OF_WEEK[day],
				dateString: solarDateString(solar.year, solar.month, solar.day),
				events: eventsForSolarDate(solar.year, solar.month, solar.day, lunar),
				solar,
				lunar,
				month: solar.month,
				isCurrentMonth: solar.month === month,
			});
			current.setUTCDate(current.getUTCDate() + 1);
		}
		calendarWeeks.push(weekDays);
	}
	return calendarWeeks;
}
