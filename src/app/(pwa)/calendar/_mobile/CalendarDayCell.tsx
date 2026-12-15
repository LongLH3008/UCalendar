"use client";
import { cn } from "@/core/lib/utils";
import { MoonStar, Star } from "lucide-react";
import { useLocale } from "next-intl";
import { useCalendar } from "../_hooks/useCalendar";
import useCalendarGradient from "../_hooks/useCalendarGradient";
import styles from "../calendar.module.css";
import type { CalendarDay } from "../calendar.types";

export default function CalendarDayCell({
	day,
	onSelect,
}: {
	day: CalendarDay;
	onSelect: (dateString: string, trigger: HTMLButtonElement) => void;
}) {
	const { todayDateString } = useCalendar();
	const gradient = useCalendarGradient();
	const locale = useLocale() === "vi" ? "vi" : "en";
	const isToday = day.dateString === todayDateString;
	const isWeekend = day.dateOfWeek === "Sat" || day.dateOfWeek === "Sun";
	const special = day.lunar.day === 1 || day.lunar.day === 15;
	const hasEvents = day.events.length > 0;
	const dateLabel = new Intl.DateTimeFormat(locale, {
		day: "numeric",
		month: "long",
		year: "numeric",
		timeZone: "UTC",
	}).format(new Date(`${day.dateString}T00:00:00Z`));
	return (
		<button
			type='button'
			disabled={!hasEvents}
			style={isToday ? { backgroundImage: "var(--calendar-gradient)" } : undefined}
			onClick={(event) => onSelect(day.dateString, event.currentTarget)}
			aria-label={[dateLabel, ...day.events.map((event) => event.name[locale])].join(": ")}
			aria-current={isToday ? "date" : undefined}
			className={cn(
				styles.dayCell,
				isToday && gradient,
				"relative flex flex-col items-center justify-center rounded-lg p-1",
				hasEvents && "cursor-pointer",
				isToday
					? "border-none text-gradient-foreground"
					: day.isCurrentMonth
						? "text-muted-foreground bg-zinc-100 border-primary/10"
						: "bg-background text-muted-foreground opacity-50 border border-primary/10",
				day.isCurrentMonth ? "border-solid" : "border-dashed",
				!isToday && day.isCurrentMonth && isWeekend && "bg-secondary/10",
			)}
		>
			{hasEvents && (
				<span className='absolute right-[-7px] -top-1.5 flex'>
					{day.events.some((event) => event.date.calendar === "solar") && (
						<span aria-hidden='true' className='text-secondary leading-none'>
							<Star strokeWidth={1.5} size={18} />
						</span>
					)}
					{day.events.some((event) => event.date.calendar !== "solar") && (
						<span aria-hidden='true' className='text-secondary'>
							<MoonStar strokeWidth={1.5} size={18} />
						</span>
					)}
				</span>
			)}
			<span
				className={cn(
					"relative text-[clamp(1rem,calc(0.975rem+0.125vw),1.0625rem)] tabular-nums",
					isToday ? "font-bold" : "font-medium",
				)}
			>
				{day.solar.day}
			</span>
			<span
				className={cn(
					"relative text-sm font-normal tabular-nums",
					special && !isToday && "text-secondary-text",
				)}
			>
				{day.lunar.day}
				{special ? `/${day.lunar.month}` : ""}
			</span>
		</button>
	);
}
