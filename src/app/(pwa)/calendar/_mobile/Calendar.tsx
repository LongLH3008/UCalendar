"use client";

import { useRef, useState, type ReactNode } from "react";
import { useLocale } from "next-intl";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

import { useCalendar } from "../_hooks/useCalendar";
import useCalendarSwipe from "../_hooks/useCalendarSwipe";
import styles from "../calendar.module.css";
import CalendarGrid from "./CalendarGrid";
import CalendarHeader from "./CalendarHeader";
import CalendarWeekdays from "./CalendarWeekdays";
import CalendarNavigation from "./CalendarNavigation";
import CalendarToday from "./CalendarToday";
import { eventsForDate } from "@/core/calendar-events/resolve-events";

export default function Calendar({ settingsContent }: { settingsContent?: ReactNode }) {
	const { changeMonth, currentTime, motion } = useCalendar();
	const swipeHandlers = useCalendarSwipe(changeMonth);
	const [detailDate, setDetailDate] = useState<string | null>(null);
	const trigger = useRef<HTMLButtonElement | null>(null);
	const vi = useLocale() === "vi";
	const selectDay = (dateString: string, button: HTMLButtonElement) => {
		if (eventsForDate(dateString).length === 0) return;
		trigger.current = button;
		setDetailDate(dateString);
	};

	return (
		<article className={styles.calendar}>
			<div className={styles.calendarInner}>
				<CalendarHeader settingsContent={settingsContent} />
				<CalendarToday />
				<section className={styles.month} aria-label='Calendar'>
				<div
					{...swipeHandlers}
					className={`${styles.monthBody} touch-none select-none overflow-hidden`}
				>
					<CalendarWeekdays />
					<div
						key={`${currentTime.year}-${currentTime.month}`}
						className={motion ? styles.monthTransition : undefined}
						data-motion={motion ?? undefined}
					>
						<CalendarGrid onSelect={selectDay} />
					</div>
				</div>
				<CalendarNavigation />
				</section>
			</div>
			<Dialog open={detailDate !== null} onOpenChange={open => { if (!open) setDetailDate(null); }}>
				<DialogContent className='max-h-[85dvh] w-[calc(100%-1rem)] max-w-105 gap-0 overflow-y-auto border-0 bg-background p-0 [&>button]:z-10 [&>button]:bg-surface/90 [&>button]:text-foreground' onCloseAutoFocus={event => { event.preventDefault(); trigger.current?.focus(); }}>
					<DialogHeader className='sr-only'><DialogTitle>{vi ? "Thông tin ngày" : "Day details"}</DialogTitle><DialogDescription>{detailDate}</DialogDescription></DialogHeader>
					{detailDate && <CalendarToday dateString={detailDate} dialog />}
				</DialogContent>
			</Dialog>
		</article>
	);
}
