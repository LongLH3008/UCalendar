// Civil-date arithmetic uses UTC so device time zones and DST cannot shift days.
export function daysInMonth(year: number, month: number) {
	if (month === 2) return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0) ? 29 : 28;
	return [4, 6, 9, 11].includes(month) ? 30 : 31;
}

export function assertSolarDate(year: number, month: number, day: number) {
	if (!Number.isInteger(year) || !Number.isInteger(month) || !Number.isInteger(day)
		|| month < 1 || month > 12 || day < 1 || day > daysInMonth(year, month)) {
		throw new RangeError("Invalid solar date");
	}
}

export function solarDateUTC(year: number, month: number, day: number) {
	const date = new Date(0);
	// setUTCFullYear also handles years 0–99 without Date.UTC's 1900 offset.
	date.setUTCFullYear(year, month - 1, day);
	return date;
}

export function solarDateString(year: number, month: number, day: number) {
	return `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}
