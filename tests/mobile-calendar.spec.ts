import { expect, test } from "@playwright/test";
import { solarToLunar } from "../src/core/calc/lunar";
import { vietnamEvents } from "../src/core/calendar-events/vietnam-events";

const lunarLabel = (year: number, month: number, day: number) => {
	const lunar = solarToLunar(year, month, day);
	return `${lunar.day}/${lunar.month}/${lunar.year}`;
};

test.beforeEach(async ({ page }) => {
	await page.clock.setFixedTime(new Date("2026-02-18T09:00:00+07:00"));
	await page.goto("/");
});

test("today shortcut stays outside the day card and hides on the current month", async ({ page }) => {
	const shortcut = page.getByRole("button", { name: "Go to today", exact: true });
	await expect(shortcut).toHaveCount(0);
	await page.getByRole("button", { name: "Next month", exact: true }).click();
	await expect(shortcut).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
	await expect(
		page
			.getByRole("navigation", { name: "Month", exact: true })
			.getByRole("button", { name: "Go to today", exact: true }),
	).toBeVisible();
	await expect(page.getByRole("region", { name: "Today", exact: true }).getByRole("button")).toHaveCount(0);
	await shortcut.click();
	await expect(shortcut).toHaveCount(0);
	await expect(page.locator("article h5")).toHaveText("February");
	await page.getByRole("button", { name: "Previous month", exact: true }).click();
	await expect(shortcut).toBeVisible();
	await page.getByRole("button", { name: "Next month", exact: true }).click();
	await expect(shortcut).toHaveCount(0);
});

test("all other dates share the day dialog with matching background and restore focus offline", async ({
	page,
	context,
	request,
}) => {
	for (const event of vietnamEvents) {
		const response = await request.get(event.image.src);
		expect(response.status(), event.id).toBe(200);
	}
	const today = page.locator('[aria-current="date"]');
	await expect(today).toBeDisabled();
	const cardBackground = await page
		.getByRole("region", { name: "Today", exact: true })
		.evaluate((element) => getComputedStyle(element).backgroundImage);
	await expect(today).toHaveCSS("background-image", cardBackground);
	const solar = page.getByRole("button", { name: /Valentine's Day/ });
	await solar.tap();
	const dialog = page.getByRole("dialog");
	await expect(dialog).toHaveCount(1);
	await expect(dialog.locator("time")).toHaveText("14");
	await expect(dialog.getByText("02/2026", { exact: true })).toBeVisible();
	await expect(dialog).toContainText(lunarLabel(2026, 2, 14));
	await expect(dialog).not.toContainText("Solar");
	await expect(dialog).toContainText("Lunar");
	await expect(dialog).toContainText("Valentine's Day");
	const image = dialog.locator("img");
	await expect(image).toHaveAttribute("src", "/event/valentines-day.webp");
	await expect
		.poll(() => image.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0))
		.toBe(true);
	await context.setOffline(true);
	await page.keyboard.press("Escape");
	await expect(solar).toBeFocused();
	await page.getByRole("button", { name: "February 2, 2026", exact: true }).tap();
	await expect(dialog).toHaveCount(1);
	await expect(dialog).toContainText(lunarLabel(2026, 2, 2));
	await expect(dialog).not.toContainText("No events");
	await expect(dialog.locator("img")).toHaveCount(0);
	await page.keyboard.press("Escape");
	await page.getByRole("button", { name: "January 26, 2026", exact: true }).tap();
	await expect(dialog).toContainText(lunarLabel(2026, 1, 26));
});

test("settings contains language selection and shared day card translates", async ({ page }) => {
	await expect(page.getByRole("combobox")).toHaveCount(0);
	await page.getByRole("button", { name: "Settings", exact: true }).click();
	await page.getByRole("button", { name: "Tiếng Việt", exact: true }).click();
	await expect(page.getByRole("button", { name: "Tiếng Việt", exact: true })).toHaveAttribute(
		"aria-pressed",
		"true",
	);
	await expect(page.getByRole("dialog")).toContainText("Cài đặt");
	await page.getByRole("button", { name: "Close", exact: true }).click();
	await expect(page.getByRole("region", { name: "Thông tin hôm nay", exact: true })).toContainText("Âm lịch");
	await page.getByRole("button", { name: /Tết Nguyên/i }).tap();
	const dialog = page.getByRole("dialog");
	await expect(dialog).not.toContainText("Dương lịch");
	await expect(dialog).toContainText("1/1/2026");
	await expect(dialog.locator("img")).toHaveAttribute("src", "/event/tet.webp");
});

test("palette picker applies all three colors live and saves language across reload and tabs", async ({
	page,
	context,
}) => {
	await page.getByRole("button", { name: "Settings", exact: true }).click();
	const dialog = page.getByRole("dialog");
	await expect(dialog.locator('input[type="color"]')).toHaveCount(0);
	await dialog.getByRole("button", { name: "Primary", exact: true }).click();
	await expect(dialog.locator(".react-colorful")).toBeVisible();
	await dialog.locator(".react-colorful__saturation").click({ position: { x: 80, y: 50 } });
	await dialog.getByRole("textbox", { name: "primary HEX", exact: true }).fill("#7C3AED");
	await expect(dialog.getByRole("button", { name: "English", exact: true })).toHaveCSS(
		"background-color",
		"rgb(124, 58, 237)",
	);
	await dialog.getByRole("button", { name: "Secondary", exact: true }).click();
	await dialog.getByRole("textbox", { name: "secondary HEX", exact: true }).fill("#0D9488");
	await dialog.getByRole("button", { name: "Background", exact: true }).click();
	await dialog.getByRole("textbox", { name: "background HEX", exact: true }).fill("#101827");
	await expect(dialog).toHaveCSS("background-color", "rgb(16, 24, 39)");
	await dialog.getByRole("button", { name: "Tiếng Việt", exact: true }).click();
	await expect(dialog).toContainText("Bảng màu");
	const stored = await page.evaluate(() => JSON.parse(localStorage.getItem("ucalendar.settings")!));
	expect(stored).toEqual({
		version: 1,
		locale: "vi",
		colors: { primary: "#7C3AED", secondary: "#0D9488", background: "#101827" },
	});
	await dialog.getByRole("button", { name: "Close", exact: true }).click();
	await page.reload();
	await expect(page.getByRole("button", { name: "Cài đặt", exact: true })).toBeVisible();
	await expect(page.locator("body")).toHaveCSS("background-color", "rgb(16, 24, 39)");
	await expect(page.locator("article h5")).toHaveCSS("color", "rgb(124, 58, 237)");
	const card = page.getByRole("region", { name: "Thông tin hôm nay", exact: true });
	const gradient = await card.evaluate((element) => getComputedStyle(element).backgroundImage);
	await expect(page.locator('[aria-current="date"]')).toHaveCSS("background-image", gradient);
	await expect(card.locator("time")).toHaveCSS("color", "rgb(255, 255, 255)");
	const otherTab = await context.newPage();
	await otherTab.goto("/");
	await expect(otherTab.getByRole("button", { name: "Cài đặt", exact: true })).toBeVisible();
	await page.getByRole("button", { name: "Cài đặt", exact: true }).click();
	await dialog.getByRole("button", { name: "Background", exact: true }).click();
	await dialog.getByRole("textbox", { name: "background HEX", exact: true }).fill("#FFF4E6");
	await expect(otherTab.locator("body")).toHaveCSS("background-color", "rgb(255, 244, 230)");
	await dialog.getByRole("button", { name: "Mặc định", exact: true }).click();
	await expect(otherTab.locator("body")).toHaveCSS("background-color", "rgb(250, 250, 250)");
	await expect(otherTab.getByRole("button", { name: "Cài đặt", exact: true })).toBeVisible();
	await otherTab.close();
});

test("legacy locale and malformed settings recover without breaking the calendar", async ({ page }) => {
	await page.evaluate(() => {
		localStorage.removeItem("ucalendar.settings");
		localStorage.setItem("ucalendar.locale", "vi");
	});
	await page.reload();
	await expect(page.getByRole("button", { name: "Cài đặt", exact: true })).toBeVisible();
	await page.evaluate(() =>
		localStorage.setItem(
			"ucalendar.settings",
			JSON.stringify({
				version: 1,
				locale: "vi",
				colors: { primary: "invalid", secondary: "url(bad)", background: "#nothex" },
			}),
		),
	);
	await page.reload();
	await expect(page.locator("body")).toHaveCSS("background-color", "rgb(250, 250, 250)");
	await page.getByRole("button", { name: "Cài đặt", exact: true }).click();
	await page.getByRole("dialog").getByRole("button", { name: "Primary", exact: true }).click();
	await expect(page.getByRole("textbox", { name: "primary HEX", exact: true })).toHaveValue("#153157");
	await page.evaluate(() => localStorage.setItem("ucalendar.settings", "broken json"));
	await page.reload();
	await expect(page.locator("article h5")).toBeVisible();
});

test("event cards fit short phones without scrolling or clipping their text", async ({ page }) => {
	await page.setViewportSize({ width: 320, height: 568 });
	for (const date of ["2026-02-17", "2026-12-22"]) {
		await page.clock.setFixedTime(new Date(`${date}T09:00:00+07:00`));
		await page.reload();
		const card = page.getByRole("region", { name: "Today", exact: true });
		expect(await card.evaluate((element) => element.scrollHeight <= element.clientHeight + 1)).toBe(true);
		expect(
			await card.evaluate((element) => {
				const bounds = element.getBoundingClientRect();
				return Array.from(element.querySelectorAll("p, button")).every((child) => {
					const rect = child.getBoundingClientRect();
					return rect.top >= bounds.top && rect.bottom <= bounds.bottom + 1;
				});
			}),
		).toBe(true);
		await page.getByRole("button", { name: "Next month", exact: true }).click();
		await page
			.getByRole("region", { name: "Calendar", exact: true })
			.getByRole("button")
			.filter({ hasNot: page.locator('[aria-current="date"]') })
			.first()
			.click();
		const dialog = page.getByRole("dialog");
		expect(await dialog.evaluate((element) => element.scrollHeight <= element.clientHeight + 1)).toBe(true);
		await page.keyboard.press("Escape");
	}
});

test("phone layout keeps controls visible including six week months and year selection", async ({ page }) => {
	for (const size of [
		{ width: 320, height: 568 },
		{ width: 375, height: 667 },
		{ width: 390, height: 844 },
		{ width: 430, height: 932 },
		{ width: 844, height: 390 },
	]) {
		await page.setViewportSize(size);
		await expect(page.getByRole("region", { name: "Today", exact: true })).toBeVisible();
		const todayCard = page.getByRole("region", { name: "Today", exact: true });
		await expect(todayCard.locator("time")).toHaveText("18");
		await expect(todayCard.getByText("02/2026", { exact: true })).toBeVisible();
		expect(
			await todayCard.locator("time").evaluate((element) => {
				const weekday = element.nextElementSibling!;
				return weekday.getBoundingClientRect().top >= element.getBoundingClientRect().bottom;
			}),
		).toBe(true);
		expect(
			await todayCard.evaluate((element) => element.scrollHeight - element.clientHeight),
			`card overflow at ${size.height}`,
		).toBeLessThanOrEqual(1);
		expect(
			await page.evaluate(() => document.documentElement.scrollHeight - innerHeight),
			`page overflow at ${size.height}`,
		).toBeLessThanOrEqual(1);
		const settings = await page.getByRole("button", { name: "Settings", exact: true }).boundingBox();
		expect(settings!.x + settings!.width).toBeLessThanOrEqual(size.width);
		const calendar = page.getByRole("region", { name: "Calendar", exact: true });
		const initialBounds = (await calendar.boundingBox())!;
		const cell = (await calendar.getByRole("button").first().boundingBox())!;
		expect(cell.width).toBeCloseTo(cell.height, 1);
		const gaps = await calendar.getByRole("button").evaluateAll((buttons) => {
			const first = buttons[0].getBoundingClientRect();
			const second = buttons[1].getBoundingClientRect();
			const nextWeek = buttons[7].getBoundingClientRect();
			return { x: second.left - first.right, y: nextWeek.top - first.bottom };
		});
		expect(gaps.x).toBeCloseTo(4, 1);
		expect(gaps.y).toBeCloseTo(4, 1);
		for (let i = 0; i < 6; i++) {
			await page.getByRole("button", { name: "Next month", exact: true }).click();
			const bounds = (await calendar.boundingBox())!;
			expect(bounds.height).toBeCloseTo(initialBounds.height, 1);
			expect(bounds.y).toBeCloseTo(initialBounds.y, 1);
			expect(await todayCard.evaluate((element) => element.scrollHeight <= element.clientHeight + 1)).toBe(
				true,
			);
		}
		const next = await page.getByRole("button", { name: "Next month", exact: true }).boundingBox();
		expect(next!.y + next!.height).toBeLessThanOrEqual(size.height);
		expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
		for (let i = 0; i < 6; i++) await page.getByRole("button", { name: "Previous month", exact: true }).click();
	}
	await page.getByRole("button", { name: "Choose year", exact: true }).click();
	await page.getByRole("dialog").getByRole("button", { name: "2027", exact: true }).click();
	const calendar = page.getByRole("region", { name: "Calendar", exact: true });
	const fourWeekBounds = (await calendar.boundingBox())!;
	await page.getByRole("button", { name: "Choose year", exact: true }).click();
	await page.getByRole("dialog").getByRole("button", { name: "2028", exact: true }).click();
	expect((await calendar.boundingBox())!.height).toBeCloseTo(fourWeekBounds.height, 1);
	await expect(page.getByRole("dialog")).toBeHidden();
	await expect(page.locator("article h5")).toHaveText("February");
	await expect(page.getByRole("button", { name: "Choose year", exact: true })).toContainText("2028");
	await page.getByRole("button", { name: "Go to today", exact: true }).click();
	await expect(page.getByRole("button", { name: "Choose year", exact: true })).toContainText("2026");
});
