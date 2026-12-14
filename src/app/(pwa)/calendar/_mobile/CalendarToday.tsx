"use client";

import { useLocale } from "next-intl";
import { Moon } from "lucide-react";
import { solarToLunar } from "@/core/calc/lunar";
import { eventsForDate } from "@/core/calendar-events/resolve-events";
import { useCalendar } from "../_hooks/useCalendar";
import styles from "../calendar.module.css";

export default function CalendarToday({ dateString, dialog = false }: { dateString?: string; dialog?: boolean }) {
	const { todayDateString } = useCalendar();
	const locale = useLocale() === "vi" ? "vi" : "en";
	const vi = locale === "vi";
	const displayedDate = dateString ?? todayDateString;
	const [year, month, day] = displayedDate.split("-").map(Number);
	const lunar = solarToLunar(year, month, day);
	const events = eventsForDate(displayedDate);
	const date = new Date(`${displayedDate}T00:00:00Z`);
	return <section aria-label={dialog ? (vi ? "Thông tin ngày" : "Day details") : (vi ? "Thông tin hôm nay" : "Today")} className={`${styles.today} ${dialog ? styles.dayDetail : ""}`}>
		{events[0] && <>
			{/* eslint-disable-next-line @next/next/no-img-element */}
			<img src={events[0].image.src} alt='' className='absolute inset-0 size-full object-cover' />
			<div className='absolute inset-0 bg-linear-to-t from-[#102847]/95 via-[#102847]/75 to-[#102847]/40' />
		</>}
		<div className={`${styles.todayContent} ${events.length ? "text-white" : "text-[#153157]"}`}>
			<p className='text-xs font-medium uppercase tracking-[0.18em] opacity-80'>{dialog ? (vi ? "Thông tin ngày" : "Day details") : (vi ? "Hôm nay" : "Today")}</p>
			<div className={styles.todayHero}><time dateTime={displayedDate} className={styles.todayNumber}>{day.toString().padStart(2, "0")}</time><p className='text-lg font-semibold capitalize'>{new Intl.DateTimeFormat(locale, { weekday: "long", timeZone: "UTC" }).format(date)}</p><p className={styles.todayMonthYear}>{String(month).padStart(2, "0")}/{String(year).padStart(4, "0")}</p></div>
			<p className={styles.todayLunar}><Moon size={16} strokeWidth={1.5} /><span>{vi ? "Âm lịch" : "Lunar"} <strong className='font-semibold'>{lunar.day}/{lunar.month}/{lunar.year}</strong>{lunar.isLeapMonth ? (vi ? " · tháng nhuận" : " · leap month") : ""}</span></p>
			<div className={styles.todayEvents}>{events.length ? events.map(event => <p key={event.id} className='font-medium'>{event.name[locale]}</p>) : <p className='opacity-70'>{dialog ? (vi ? "Ngày này không có sự kiện." : "No events on this day.") : (vi ? "Hôm nay không có sự kiện." : "No events today.")}</p>}</div>
		</div>
	</section>;
}
