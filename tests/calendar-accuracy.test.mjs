import assert from "node:assert/strict";
import { createRequire } from "node:module";
import test from "node:test";
import { buildSync } from "esbuild";
import { Temporal } from "@js-temporal/polyfill";

const compiled = buildSync({
	stdin: {
		contents: 'export { generateMonthCalendar } from "./src/core/calc/generate"; export { solarToLunar } from "./src/core/calc/lunar"; export { vietnamEvents } from "./src/core/calendar-events/vietnam-events";',
		resolveDir: process.cwd(), loader: "ts",
	},
	bundle: true, platform: "node", format: "cjs", write: false,
}).outputFiles[0].text;
const loaded = { exports: {} };
new Function("require", "module", "exports", compiled)(createRequire(import.meta.url), loaded, loaded.exports);
const { generateMonthCalendar, solarToLunar, vietnamEvents } = loaded.exports;

// Retain the previous Temporal-based event resolution as an independent regression oracle.
function previousEvents(solar, lunar) {
	return vietnamEvents.filter(event => {
		if (event.validFrom && solar.toString() < event.validFrom) return false;
		const rule = event.date;
		if (rule.calendar === "solar") return rule.solar.month === solar.month && rule.solar.day === solar.day;
		if (rule.calendar === "lunar") return rule.lunar.month === lunar.month && rule.lunar.day === lunar.day && rule.lunar.isLeapMonth === lunar.isLeapMonth;
		const next = solar.add({ days: -rule.offsetDays });
		const nextLunar = solarToLunar(next.year, next.month, next.day);
		return nextLunar.month === 1 && nextLunar.day === 1 && !nextLunar.isLeapMonth;
	}).map(event => event.id);
}

test("optimized grids and events match previous Temporal arithmetic for every month from 1900 through 2199", () => {
	for (let year = 1900; year <= 2199; year++) {
		for (let month = 1; month <= 12; month++) {
			const first = Temporal.PlainDate.from({ year, month, day: 1 });
			const weeks = generateMonthCalendar(year, month);
			assert.equal(weeks.length, Math.ceil((first.dayOfWeek - 1 + first.daysInMonth) / 7));
			let expected = first.subtract({ days: first.dayOfWeek - 1 });
			for (const week of weeks) {
				assert.equal(week.length, 7);
				for (const day of week) {
					const label = expected.toString();
					assert.equal(day.dateString, label);
					assert.deepEqual(day.solar, { year: expected.year, month: expected.month, day: expected.day }, label);
					assert.equal(day.isCurrentMonth, expected.month === month, label);
					const lunar = solarToLunar(expected.year, expected.month, expected.day);
					assert.deepEqual(day.lunar, lunar, label);
					assert.deepEqual(day.events.map(event => event.id), previousEvents(expected, lunar), label);
					expected = expected.add({ days: 1 });
				}
			}
		}
	}
});

test("Gregorian century leap rules and invalid dates remain correct", () => {
	for (const year of [1900, 2100]) assert.throws(() => solarToLunar(year, 2, 29), RangeError);
	assert.doesNotThrow(() => solarToLunar(2000, 2, 29));
	for (const date of [[2026, 0, 1], [2026, 4, 31], [2026, 2, 0], [2026.5, 2, 1], [NaN, 2, 1]]) {
		assert.throws(() => solarToLunar(...date), RangeError);
	}
});
