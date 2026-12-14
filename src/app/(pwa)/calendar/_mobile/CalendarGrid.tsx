"use client";

import { useCalendar } from "../_hooks/useCalendar";
import CalendarDayCell from "./CalendarDayCell";
import styles from "../calendar.module.css";

export default function CalendarGrid({ onSelect }: { onSelect: (dateString: string, trigger: HTMLButtonElement) => void }) {
	const { calendarWeeks: weeks } = useCalendar();
	return (
		<div className={styles.monthGrid}>
			{weeks.map((week) => (
				<div key={week[0].dateString} className='grid grid-cols-7 gap-1'>
					{week.map((day) => (
						<CalendarDayCell key={day.dateString} day={day} onSelect={onSelect} />
					))}
				</div>
			))}
		</div>
	);
}
