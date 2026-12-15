"use client";

import { useTranslations } from "next-intl";
import Link from "next/link";

export default function Page() {
	const t = useTranslations("Home");
	return (
		<main className='flex min-h-screen flex-col items-center justify-center gap-4 px-4 font-sans text-foreground'>
			<h1 className='text-3xl font-bold'>{t("title")}</h1>
			<p className='text-center'>{t("description")}</p>
			<Link href='/calendar' className='rounded-lg bg-primary px-4 py-2 text-primary/80-foreground'>
				{t("openCalendar")}
			</Link>
		</main>
	);
}
