"use client";

import { useLocale } from "next-intl";
import { Moon, Sun } from "lucide-react";
import { solarToLunar } from "@/core/calc/lunar";
import { eventsForDate } from "@/core/calendar-events/resolve-events";
import { useCalendar } from "../_hooks/useCalendar";
import styles from "../calendar.module.css";

export default function CalendarToday() {
	const { todayDateString, openDate } = useCalendar();
	const locale = useLocale() === "vi" ? "vi" : "en";
	const vi = locale === "vi";
	const [year, month, day] = todayDateString.split("-").map(Number);
	const lunar = solarToLunar(year, month, day);
	const events = eventsForDate(todayDateString);
	const date = new Date(`${todayDateString}T00:00:00Z`);
	return <section aria-label={vi ? "Thông tin hôm nay" : "Today"} className={styles.today}>
		{events[0] && <>
			{/* eslint-disable-next-line @next/next/no-img-element */}
			<img src={events[0].image.src} alt='' className='absolute inset-0 size-full object-cover' />
			<div className='absolute inset-0 bg-linear-to-t from-[#102847]/95 via-[#102847]/75 to-[#102847]/40' />
		</>}
		<div className={`relative flex min-h-full flex-col justify-center gap-3 p-5 ${events.length ? "text-white" : "text-[#153157]"}`}>
			<div className='flex items-center justify-between gap-2'><p className='text-xs font-medium uppercase tracking-[0.18em] opacity-65'>{vi ? "Hôm nay" : "Today"}</p><button type='button' onClick={() => openDate(todayDateString)} className='min-h-8 cursor-pointer rounded-full border border-current/20 px-3 text-xs opacity-80'>{vi ? "Về hôm nay" : "Go to today"}</button></div>
			<div className='flex items-center gap-4'><span className={styles.todayNumber}>{day.toString().padStart(2, "0")}</span><div><p className='text-lg font-semibold capitalize'>{new Intl.DateTimeFormat(locale, { weekday: "long", timeZone: "UTC" }).format(date)}</p><p className='mt-1 flex items-center gap-1.5 text-xs opacity-70'><Sun size={14} strokeWidth={1.5} />{vi ? "Dương lịch" : "Solar"} · {day}/{month}/{year}</p></div></div>
			<p className='flex items-center gap-2 border-t border-current/15 pt-3 text-sm'><Moon size={16} strokeWidth={1.5} /><span>{vi ? "Âm lịch" : "Lunar"} <strong className='font-semibold'>{lunar.day}/{lunar.month}/{lunar.year}</strong>{lunar.isLeapMonth ? (vi ? " · tháng nhuận" : " · leap month") : ""}</span></p>
			<div className='text-sm leading-relaxed'>{events.length ? events.map(event => <p key={event.id} className='font-medium'>{event.name[locale]}</p>) : <p className='text-xs opacity-55'>{vi ? "Hôm nay không có sự kiện." : "No events today."}</p>}</div>
		</div>
	</section>;
}
