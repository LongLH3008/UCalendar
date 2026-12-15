"use client";

import { solarToLunar } from "@/core/calc/lunar";
import { eventsForSolarDate } from "@/core/calendar-events/resolve-events";
import { DialogFooter } from "@/components/ui/dialog";
import { Moon } from "lucide-react";
import { useLocale } from "next-intl";
import { useCalendar } from "../_hooks/useCalendar";
import useCalendarGradient from "../_hooks/useCalendarGradient";
import styles from "../calendar.module.css";

export default function CalendarToday({ dateString, dialog = false }: { dateString?: string; dialog?: boolean }) {
	const { todayDateString } = useCalendar();
	const gradient = useCalendarGradient();
	const locale = useLocale() === "vi" ? "vi" : "en";
	const vi = locale === "vi";
	const displayedDate = dateString ?? todayDateString;
	const [year, month, day] = displayedDate.split("-").map(Number);
	const lunar = solarToLunar(year, month, day);
	const events = eventsForSolarDate(year, month, day, lunar);
	const date = new Date(`${displayedDate}T00:00:00Z`);
	const details = <>
				<p className={styles.todayLunar}>
					<Moon size={16} strokeWidth={1.5} />
					<span>
						{vi ? "Âm lịch" : "Lunar"}{" "}
						<strong className='font-semibold'>
							{lunar.day}/{lunar.month}/{lunar.year}
						</strong>
						{lunar.isLeapMonth ? (vi ? " · tháng nhuận" : " · leap month") : ""}
					</span>
				</p>
				{events.length > 0 && (
					<div className={styles.todayEvents}>
						{events.map((event) => (
							<p key={event.id} className='font-medium'>
								{event.name[locale]}
							</p>
						))}
					</div>
				)}
	</>;
	return (
		<section
			aria-label={dialog ? (vi ? "Thông tin ngày" : "Day details") : vi ? "Thông tin hôm nay" : "Today"}
			style={{ backgroundImage: "var(--calendar-gradient)" }}
			className={`${styles.today} ${gradient} ${dialog ? styles.dayDetail : ""}`}
		>
			{!events[0] && <div aria-hidden='true' className={styles.movingGradient} />}
			{events[0] && (
				<>
					{/* eslint-disable-next-line @next/next/no-img-element */}
					<img
						src={events[0].image.src}
						alt=''
						className='absolute inset-0 size-full object-cover'
					/>
					<div aria-hidden='true' className={dialog ? `${styles.eventOverlay} absolute inset-0` : `${styles.movingGradient} ${styles.movingEventOverlay}`} />
				</>
			)}
			<div className={`${styles.todayContent} text-gradient-foreground`}>
				{!dialog && <p className='text-xs font-medium uppercase tracking-[0.18em] opacity-80'>
					{vi ? "Hôm nay" : "Today"}
				</p>}
				<div className={styles.todayHero}>
					<p className='text-lg font-semibold capitalize'>
						{new Intl.DateTimeFormat(locale, { weekday: "long", timeZone: "UTC" }).format(date)}
					</p>
					<time dateTime={displayedDate} className={styles.todayNumber}>
						{day.toString().padStart(2, "0")}
					</time>
					<p className={styles.todayMonthYear}>
						{String(month).padStart(2, "0")}/{String(year).padStart(4, "0")}
					</p>
				</div>
				{dialog ? <DialogFooter className={styles.dayDetailFooter}>{details}</DialogFooter> : <div className={styles.todayFooter}>{details}</div>}
			</div>
		</section>
	);
}
