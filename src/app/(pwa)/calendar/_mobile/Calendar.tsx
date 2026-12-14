"use client";

import { useCalendar } from "../_hooks/useCalendar";
import useCalendarSwipe from "../_hooks/useCalendarSwipe";
import styles from "../calendar.module.css";
import CalendarGrid from "./CalendarGrid";
import CalendarHeader from "./CalendarHeader";
import CalendarWeekdays from "./CalendarWeekdays";
import CalendarNavigation from "./CalendarNavigation";
import CalendarToday from "./CalendarToday";

export default function Calendar() {
	const { changeMonth, currentTime, motion } = useCalendar();
	const swipeHandlers = useCalendarSwipe(changeMonth);

	return (
		<article className={styles.calendar}>
			<div className={styles.calendarInner}>
				<CalendarHeader />
				<CalendarToday />
				<section className={styles.month} aria-label='Calendar'>
				<div
					{...swipeHandlers}
					className='w-full touch-none select-none overflow-hidden'
				>
					<CalendarWeekdays />
					<div
						key={`${currentTime.year}-${currentTime.month}`}
						className={motion ? styles.monthTransition : undefined}
						data-motion={motion ?? undefined}
					>
						<CalendarGrid />
					</div>
				</div>
				<CalendarNavigation />
				</section>
			</div>
		</article>
	);
}
