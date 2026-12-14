"use client";
import type { ReactNode } from "react";
import { Settings } from "lucide-react";
import { useLocale } from "next-intl";
import { useChangeLocale } from "@/i18n/LocaleProvider";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export default function CalendarSettings({ children }: { children?: ReactNode }) {
	const vi = useLocale() === "vi";
	const changeLocale = useChangeLocale();
	return <Dialog>
		<DialogTrigger asChild><button type='button' aria-label={vi ? "Cài đặt" : "Settings"} className='flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#153157]/15 hover:bg-white focus-visible:outline-2'><Settings size={19} strokeWidth={1.5} /></button></DialogTrigger>
		<DialogContent className='w-[calc(100%-2rem)] max-w-96 border-stone-200 bg-[#fef9f3] text-[#153157]'>
			<DialogHeader className='pr-8 text-left'><DialogTitle>{vi ? "Cài đặt" : "Settings"}</DialogTitle><DialogDescription>{vi ? "Tùy chỉnh ngôn ngữ hiển thị." : "Choose your display language."}</DialogDescription></DialogHeader>
			<div role='group' aria-label={vi ? "Ngôn ngữ" : "Language"} className='grid grid-cols-2 gap-3 pt-2'>
				{([{ locale: "en", label: "English" }, { locale: "vi", label: "Tiếng Việt" }] as const).map(({ locale, label }) => <button key={locale} type='button' aria-pressed={vi === (locale === "vi")} onClick={() => changeLocale(locale)} className={`min-h-14 cursor-pointer rounded-full border px-4 text-base font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#153157] ${vi === (locale === "vi") ? "border-[#153157] bg-[#153157] text-white" : "border-[#153157]/15 bg-white/60 text-[#153157] hover:bg-white"}`}>{label}</button>)}
			</div>
			{children}
		</DialogContent>
	</Dialog>;
}
