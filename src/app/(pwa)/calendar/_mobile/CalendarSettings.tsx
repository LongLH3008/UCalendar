"use client";
import PaletteSettings from "@/components/settings/PaletteSettings";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import { useChangeLocale } from "@/i18n/LocaleProvider";
import { Settings } from "lucide-react";
import { useLocale } from "next-intl";
import type { ReactNode } from "react";

export default function CalendarSettings({ children }: { children?: ReactNode }) {
	const vi = useLocale() === "vi";
	const changeLocale = useChangeLocale();
	return (
		<Dialog>
			<DialogTrigger asChild>
				<button
					type='button'
					aria-label={vi ? "Cài đặt" : "Settings"}
					className='flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-linear-to-t to-zinc-100 from-zinc-200/50'
				>
					<Settings size={19} strokeWidth={1.5} />
				</button>
			</DialogTrigger>
			<DialogContent className='max-h-[85dvh] w-[calc(100%-2rem)] max-w-96 overflow-y-auto overscroll-contain border-border bg-background text-foreground'>
				<DialogHeader className='pr-8 text-left'>
					<DialogTitle>{vi ? "Cài đặt" : "Settings"}</DialogTitle>
					<DialogDescription>
						{vi
							? "Tùy chỉnh ngôn ngữ và bảng màu của bạn."
							: "Choose your language and color palette."}
					</DialogDescription>
				</DialogHeader>
				<div
					role='group'
					aria-label={vi ? "Ngôn ngữ" : "Language"}
					className='grid grid-cols-2 gap-3 pt-2'
				>
					{(
						[
							{ locale: "en", label: "English" },
							{ locale: "vi", label: "Tiếng Việt" },
						] as const
					).map(({ locale, label }) => (
						<button
							key={locale}
							type='button'
							aria-pressed={vi === (locale === "vi")}
							onClick={() => changeLocale(locale)}
							className={`min-h-14 cursor-pointer rounded-full border px-4 text-base font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${vi === (locale === "vi") ? "border-primary bg-primary text-primary/80-foreground" : "border-border bg-surface/60 text-foreground hover:bg-surface"}`}
						>
							{label}
						</button>
					))}
				</div>
				<PaletteSettings />
				{children}
			</DialogContent>
		</Dialog>
	);
}
