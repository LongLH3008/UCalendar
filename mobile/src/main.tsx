import { createRoot } from "react-dom/client";
import LocaleProvider from "@/i18n/LocaleProvider";
import { CalendarProvider } from "@/app/(pwa)/calendar/_hooks/useCalendar";
import Calendar from "@/app/(pwa)/calendar/_mobile/Calendar";
import MobileReminders from "./MobileReminders";
import "./mobile.css";

createRoot(document.getElementById("root")!).render(
	<LocaleProvider initialLocale="en">
		<CalendarProvider>
			<div className="mobile-shell">
				<Calendar settingsContent={<MobileReminders />} />
			</div>
		</CalendarProvider>
	</LocaleProvider>,
);
