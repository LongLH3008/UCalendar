"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { useCalendar } from "../_hooks/useCalendar";

export default function CalendarNavigation() {
	const { changeMonth } = useCalendar();
	const t = useTranslations("Calendar");
	const buttonClass = "flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full border border-[#153157]/15 px-3 text-sm font-medium text-[#153157] transition-colors hover:bg-white active:bg-[#153157]/10 focus-visible:outline-2";
	return <nav aria-label='Month' className='grid grid-cols-2 gap-3 px-2 pb-1 pt-2'>
		<button type='button' className={buttonClass} aria-label={t("previousLabel")} onClick={() => changeMonth("prev")}><ArrowLeft size={17} strokeWidth={1.5} />{t("previousLabel")}</button>
		<button type='button' className={buttonClass} aria-label={t("nextLabel")} onClick={() => changeMonth("next")} >{t("nextLabel")}<ArrowRight size={17} strokeWidth={1.5} /></button>
	</nav>;
}
