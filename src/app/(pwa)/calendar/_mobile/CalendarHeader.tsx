"use client";

import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import { CalendarDays, ChevronLeft, ChevronRight, SlidersHorizontal } from "lucide-react";
import { useFormatter, useLocale, useTranslations } from "next-intl";
import { useState, type ReactNode } from "react";
import { useCalendar } from "../_hooks/useCalendar";
import CalendarSettings from "./CalendarSettings";

export default function CalendarHeader({ settingsContent }: { settingsContent?: ReactNode }) {
	const { currentTime, changeYear } = useCalendar();
	const format = useFormatter();
	const vi = useLocale() === "vi";
	const t = useTranslations("Calendar");
	const [open, setOpen] = useState(false);
	const [startYear, setStartYear] = useState(2020);
	const month = new Date(Date.UTC(currentTime.year, currentTime.month - 1, 1));
	const daysInMonth = new Date(Date.UTC(currentTime.year, currentTime.month, 0)).getUTCDate();
	return (
		<header className='flex shrink-0 items-center justify-between gap-4 px-1 py-2 text-foreground'>
			<div className=''>
				<h5 className='text-3xl font-semibold leading-tight tracking-tight capitalize'>
					{format.dateTime(month, { month: "long", timeZone: "UTC" })}
				</h5>
				<p className='flex items-center gap-1.5 w-fit text-sm text-muted-foreground '>
					<CalendarDays size={18} strokeWidth={1.5} />
					{t("daysInMonth", { count: daysInMonth })}
				</p>
			</div>
			<div className='flex shrink-0 items-center gap-2'>
				<Dialog open={open} onOpenChange={setOpen}>
					<DialogTrigger asChild>
						<button
							type='button'
							onClick={() =>
								setStartYear(Math.floor((currentTime.year - 1900) / 20) * 20 + 1900)
							}
							aria-label={vi ? "Chọn năm" : "Choose year"}
							className='flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-linear-to-t to-zinc-100 from-zinc-200/50 px-4 text-xl font-medium tabular-nums hover:bg-surface focus-visible:outline-2'
						>
							<span>{currentTime.year}</span>
							<SlidersHorizontal size={16} strokeWidth={1.5} />
						</button>
					</DialogTrigger>
					<DialogContent className='w-[calc(100%-2rem)] max-w-96 border-border bg-background text-foreground'>
						<DialogHeader className='pr-8 text-left'>
							<DialogTitle>{vi ? "Chọn năm" : "Choose year"}</DialogTitle>
							<DialogDescription>
								{vi
									? "Chọn năm để xem lịch, giữ nguyên tháng đang mở."
									: "Choose a year, keeping the current month."}
							</DialogDescription>
						</DialogHeader>
						<div className='flex items-center justify-between'>
							<button
								type='button'
								aria-label={vi ? "Nhóm năm trước" : "Previous years"}
								disabled={startYear <= 1900}
								onClick={() => setStartYear(startYear - 20)}
								className='flex size-11 items-center justify-center rounded-full hover:bg-surface disabled:opacity-25'
							>
								<ChevronLeft size={20} strokeWidth={1.5} />
							</button>
							<span className='text-sm tabular-nums'>
								{startYear} – {startYear + 19}
							</span>
							<button
								type='button'
								aria-label={vi ? "Nhóm năm sau" : "Next years"}
								disabled={startYear >= 2180}
								onClick={() => setStartYear(startYear + 20)}
								className='flex size-11 items-center justify-center rounded-full hover:bg-surface disabled:opacity-25'
							>
								<ChevronRight size={20} strokeWidth={1.5} />
							</button>
						</div>
						<div className='grid max-h-[50dvh] grid-cols-4 gap-2 overflow-y-auto'>
							{Array.from({ length: 20 }, (_, i) => startYear + i).map((year) => (
								<button
									type='button'
									key={year}
									aria-pressed={year === currentTime.year}
									onClick={() => {
										changeYear(year);
										setOpen(false);
									}}
									className={`min-h-11 cursor-pointer rounded-full border text-sm tabular-nums transition-colors ${year === currentTime.year ? "border-primary bg-primary text-primary/80-foreground" : "border-border hover:bg-surface"}`}
								>
									{year}
								</button>
							))}
						</div>
					</DialogContent>
				</Dialog>
				<CalendarSettings>{settingsContent}</CalendarSettings>
			</div>
		</header>
	);
}
