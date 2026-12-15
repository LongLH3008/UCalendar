"use client";

import { ArrowLeft, ArrowRight, CalendarCheck } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useCalendar } from "../_hooks/useCalendar";

export default function CalendarNavigation() {
	const { changeMonth, currentTime, todayDateString, openDate } = useCalendar();
	const [todayYear, todayMonth] = todayDateString.split("-").map(Number);
	const showToday = currentTime.year !== todayYear || currentTime.month !== todayMonth;
	const vi = useLocale() === "vi";
	const t = useTranslations("Calendar");
	const buttonClass =
		"flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-linear-to-t to-zinc-100 from-zinc-200/50 px-3 text-sm font-medium text-foreground transition-colors hover:bg-surface active:bg-primary/10 focus-visible:outline-2";
	return (
		<nav
			aria-label='Month'
			className={`grid gap-3 px-2 pb-1 pt-2 ${showToday ? "grid-cols-[44px_minmax(0,1fr)_44px]" : "grid-cols-2"}`}
		>
			<button
				type='button'
				className={buttonClass}
				aria-label={t("previousLabel")}
				title={t("previousLabel")}
				onClick={() => changeMonth("prev")}
			>
				<ArrowLeft size={17} strokeWidth={1.5} />
				<span className={showToday ? "sr-only" : undefined}>{t("previousLabel")}</span>
			</button>
			{showToday && (
				<button
					type='button'
					onClick={() => openDate(todayDateString)}
					className={`${buttonClass} bg-transparent hover:bg-transparent active:bg-transparent`}
				>
					<CalendarCheck size={17} strokeWidth={1.5} />
					{vi ? "Về hôm nay" : "Go to today"}
				</button>
			)}
			<button
				type='button'
				className={buttonClass}
				aria-label={t("nextLabel")}
				title={t("nextLabel")}
				onClick={() => changeMonth("next")}
			>
				<span className={showToday ? "sr-only" : undefined}>{t("nextLabel")}</span>
				<ArrowRight size={17} strokeWidth={1.5} />
			</button>
		</nav>
	);
}
