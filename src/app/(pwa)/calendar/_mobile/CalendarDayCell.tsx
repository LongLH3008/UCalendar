"use client";
import { cn } from "@/core/lib/utils";
import { Moon, Paperclip } from "lucide-react";
import { useLocale } from "next-intl";
import { useCalendar } from "../_hooks/useCalendar";
import type { CalendarDay } from "../calendar.types";
import styles from "../calendar.module.css";

export default function CalendarDayCell({ day, onSelect }: { day: CalendarDay; onSelect: (dateString: string, trigger: HTMLButtonElement) => void }) {
	const { todayDateString, selectedDateString } = useCalendar();
	const locale = useLocale() === "vi" ? "vi" : "en";
	const isToday = day.dateString === todayDateString;
	const isWeekend = day.dateOfWeek === "Sat" || day.dateOfWeek === "Sun";
	const special = day.lunar.day === 1 || day.lunar.day === 15;
	const dateLabel = new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${day.dateString}T00:00:00Z`));
	return <button type='button' disabled={isToday} onClick={event => onSelect(day.dateString, event.currentTarget)} aria-label={[dateLabel, ...day.events.map(event => event.name[locale])].join(": ")} aria-current={isToday ? "date" : undefined}
		className={cn(styles.dayCell, "relative flex flex-col items-center justify-center rounded-lg border p-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#153157]", !isToday && "cursor-pointer", day.events.length > 0 && "ring-1 ring-[#153157]/50", day.dateString === selectedDateString && "outline-2 outline-offset-2 outline-[#153157]", isToday ? "border-[#153157] bg-[#153157] text-white" : day.isCurrentMonth ? "border-dashed border-[#CBD5E1] bg-zinc-100 text-[#64748B]" : "border-[#EFEFEF] bg-[#FEF9F3] text-[#2A2A2A] opacity-70")}>
		{day.events.length > 0 && <span className='absolute -right-1 -top-1 flex'>
			{day.events.some(event => event.date.calendar === "solar") && <Paperclip size={14} strokeWidth={1.5} aria-hidden='true' className='bg-[#FEF9F3] text-[#153157]/50' />}
			{day.events.some(event => event.date.calendar !== "solar") && <Moon size={14} strokeWidth={1.5} aria-hidden='true' className='bg-[#FEF9F3] text-[#153157]/50' />}
		</span>}
		<span className={cn("text-[clamp(1rem,calc(0.975rem+0.125vw),1.0625rem)] tabular-nums", isToday ? "font-bold" : "font-medium", !isToday && isWeekend && "text-red-500")}>{day.solar.day}</span>
		<span className={cn("text-xs font-normal tabular-nums", special && !isToday && "text-red-500")}>{day.lunar.day}{special ? `/${day.lunar.month}` : ""}</span>
	</button>;
}
