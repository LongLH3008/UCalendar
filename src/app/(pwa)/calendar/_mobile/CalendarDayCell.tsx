"use client";
import { cn } from "@/core/lib/utils";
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
	const { todayDateString, selectedDateString } = useCalendar();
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
			disabled={isToday}
			style={isToday ? { backgroundImage: gradient } : undefined}
			onClick={(event) => onSelect(day.dateString, event.currentTarget)}
			aria-label={[dateLabel, ...day.events.map((event) => event.name[locale])].join(": ")}
			aria-current={isToday ? "date" : undefined}
			className={cn(
				styles.dayCell,
				"relative flex flex-col items-center justify-center rounded-lg border-0 p-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#153157]",
				!isToday && "cursor-pointer",
				day.dateString === selectedDateString && "outline-2 outline-offset-2 outline-[#153157]",
				isToday
					? "bg-[#153157] text-white"
					: day.isCurrentMonth
						? "bg-blue-300/5 text-[#64748B]"
						: "bg-[#FAFAFA] text-[#2A2A2A] opacity-50",
				day.isCurrentMonth
					? "border border-solid border-[#CBD5E1]"
					: "border border-dashed border-[#94A3B8]",
				!isToday && day.isCurrentMonth && isWeekend && "bg-blue-400/8",
			)}
		>
			{(hasEvents || special) && (
				<span className='absolute right-[-7px] -top-1.5 flex'>
					{day.events.some((event) => event.date.calendar === "solar") && (
						<span aria-hidden='true' className='text-base leading-none'>
							🎉
						</span>
					)}
					{day.events.some((event) => event.date.calendar !== "solar") && (
						<span aria-hidden='true' className='text-base leading-none'>
							🪷
						</span>
					)}
					{special && !hasEvents && (
						<span aria-hidden='true' className='text-base leading-none'>
							{day.lunar.day === 1 ? "🌑" : "🌕"}
						</span>
					)}
				</span>
			)}
			<span
				className={cn(
					"text-[clamp(1rem,calc(0.975rem+0.125vw),1.0625rem)] tabular-nums",
					isToday ? "font-bold" : "font-medium",
				)}
			>
				{day.solar.day}
			</span>
			<span className={cn("text-xs font-normal tabular-nums", special && !isToday && "text-red-500")}>
				{day.lunar.day}
				{special ? `/${day.lunar.month}` : ""}
			</span>
		</button>
	);
}
