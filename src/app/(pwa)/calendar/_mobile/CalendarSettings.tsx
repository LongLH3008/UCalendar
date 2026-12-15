"use client";

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Settings } from "lucide-react";
import dynamic from "next/dynamic";
import { useLocale } from "next-intl";
import { useState, type ReactNode } from "react";

const CalendarSettingsContent = dynamic(() => import("./CalendarSettingsContent"), {
	loading: () => <SettingsLoading />,
});

function SettingsLoading() {
	const vi = useLocale() === "vi";
	return <DialogHeader>
		<DialogTitle>{vi ? "C?i ??t" : "Settings"}</DialogTitle>
		<DialogDescription role='status'>{vi ? "?ang t?i?" : "Loading?"}</DialogDescription>
	</DialogHeader>;
}

export default function CalendarSettings({ children }: { children?: ReactNode }) {
	const vi = useLocale() === "vi";
	const [open, setOpen] = useState(false);
	return (
		<Dialog open={open} onOpenChange={setOpen}>
			<DialogTrigger asChild>
				<button type='button' aria-label={vi ? "C?i ??t" : "Settings"} className='flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-linear-to-t to-zinc-100 from-zinc-200/50'>
					<Settings size={19} strokeWidth={1.5} />
				</button>
			</DialogTrigger>
			<DialogContent className='max-h-[85dvh] w-[calc(100%-2rem)] max-w-96 overflow-y-auto overscroll-contain border-border bg-background text-foreground'>
				{open && <CalendarSettingsContent>{children}</CalendarSettingsContent>}
			</DialogContent>
		</Dialog>
	);
}
