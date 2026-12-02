import { $ as useApp, A as PRIORITY_COLOR, D as EmptyState, E as Card, F as Sheet, G as defineStrings, H as require_jsx_runtime, I as Tag, J as useNow, K as useLocale, L as TextArea, N as SectionHeader, O as Field, Q as useTaskDrop, R as TextField, St as __toESM, T as Button, U as cx, V as Icon, W as core, X as setActivity, Y as useDraft, Z as useRecentActivities, _t as PROFILES, at as combine, ct as formatClock, d as appInitials, et as useEntries, f as useAppLabel, ft as parseKey, ht as timeOfDay, i as entriesInDay, j as Page, k as IconButton, l as totalSeconds, lt as formatDuration, n as appBreakdown, o as overlap, ot as dateKey, q as useT, st as dayRange, tt as useIsBoss, u as appColor, vt as SPECIAL_APPS, w as A, xt as require_react, yt as normalizeTarget, z as Avatar } from "./index-D9MH1l-E.js";
import { n as ActivityList, t as DayStrip } from "./DayStrip-BcugGOlD.js";
// src/renderer/src/features/timer/AppBadge.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
/** Readable ink for a solid badge of the given colour (light greys / yellow need dark text). */
function inkFor(color) {
	if (color.startsWith("var(--label")) return "var(--window)";
	const m = /^#([0-9a-f]{6})$/i.exec(color);
	if (!m) return "#fff";
	const n = parseInt(m[1], 16);
	return (.299 * (n >> 16 & 255) + .587 * (n >> 8 & 255) + .114 * (n & 255)) / 255 > .68 ? "rgba(0,0,0,0.62)" : "#fff";
}
/** Rounded-square app "icon": the real app icon captured by the tracker, or a stable colour + initials fallback. `label` is the display name. */
function AppBadge({ app, label, size = 24 }) {
	const color = appColor(app);
	const icon = useApp((s) => s.data?.appIcons?.[app]);
	if (icon) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src: icon,
		alt: "",
		"aria-hidden": true,
		draggable: false,
		className: "shrink-0 select-none",
		style: {
			width: size,
			height: size,
			objectFit: "contain"
		}
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		"aria-hidden": true,
		className: "inline-flex shrink-0 items-center justify-center font-semibold select-none",
		style: {
			width: size,
			height: size,
			borderRadius: Math.round(size * .29),
			background: color,
			color: inkFor(color),
			fontSize: Math.max(9, Math.round(size * .4)),
			letterSpacing: "-0.02em",
			boxShadow: "inset 0 0.5px 0 rgba(255,255,255,0.28), 0 0.5px 1.5px rgba(0,0,0,0.14)"
		},
		children: appInitials(label)
	});
}
// src/renderer/src/features/timer/strings.ts
var S = defineStrings({
	title: "Dziś",
	addManual: "Dodaj czas ręcznie",
	backToToday: "Wróć do dziś",
	since: "od {t}",
	idleSince: "bez aktywności od {t}",
	pausedIdle: "Wstrzymano automatycznie — wykryto bezczynność.",
	pausedSleep: "Wstrzymano, bo komputer został uśpiony lub zablokowany.",
	earnedToday: "Zarobione dziś",
	earnedDay: "Zarobione tego dnia",
	dueToday: "Do zapłaty za dziś",
	dueDay: "Do zapłaty za ten dzień",
	rate: "{rate}/h",
	inSegment: "od {d}",
	spaceHint: "Spacja",
	spaceHintLabel: "start / pauza",
	dayTotal: "Łączny czas tego dnia",
	todayTotal: "Łączny czas dziś",
	futureDay: "Ten dzień jeszcze nie nadszedł",
	timerRunsNow: "Timer działa teraz",
	timerPausedNow: "Timer jest wstrzymany",
	bossWorkingIn: "{who} — pracuje w {app}",
	bossWorking: "{who} — pracuje",
	bossPaused: "{who} — pauza",
	bossIdle: "{who} — nieaktywny",
	bossStopped: "{who} — nie śledzi czasu",
	thisDevice: "to urządzenie",
	otherDevice: "inne urządzenie",
	updatedAgo: "aktualizacja {t} temu",
	controlTimer: "Steruj timerem",
	hideControls: "Ukryj sterowanie",
	controlHint: "Timer uruchomiony stąd liczy czas na tym urządzeniu.",
	apps: "Aplikacje",
	appsEmpty: "Brak zarejestrowanego czasu",
	appsEmptyToday: "Naciśnij Start, a czas w każdej aplikacji pojawi się tutaj.",
	appsEmptyBoss: "Kapilot nie zarejestrował jeszcze czasu tego dnia.",
	appsEmptyPast: "Tego dnia nic nie zostało zapisane.",
	showAll: "Pokaż wszystkie ({n})",
	showLess: "Pokaż mniej",
	showMore: "Pokaż starsze ({n})",
	activeNow: "Aktywna teraz",
	log: "Przebieg dnia",
	logCount: "Wpisy: {n}",
	splitAuto: "Auto {d}",
	splitManual: "Ręcznie {d}",
	srcAuto: "Auto",
	srcManual: "Ręczny",
	srcIdle: "Bezczynność doliczona",
	edited: "Edytowany",
	live: "Trwa",
	liveLocked: "Trwający wpis można edytować po jego zakończeniu",
	confirmDelete: "Usunąć wpis?",
	manualTitle: "Dodaj czas ręcznie",
	manualLead: "Wpis zostanie oznaczony jako „Ręczny” i podpisany Twoim profilem.",
	editTitle: "Edytuj wpis",
	editLeadAuto: "Po zapisaniu wpis automatyczny dostanie oznaczenie „Edytowany”.",
	fDate: "Data",
	fStart: "Początek",
	fEnd: "Koniec",
	fDuration: "Czas trwania",
	fApp: "Aplikacja lub czynność",
	fAppPlaceholder: "np. Rozmowa z klientem",
	fNote: "Notatka",
	fNotePlaceholder: "Co zostało zrobione? (opcjonalnie)",
	minutes: "{n} min",
	errOrder: "Koniec musi być późniejszy niż początek.",
	errFuture: "Nie można dodać czasu z przyszłości.",
	errTime: "Podaj poprawną datę i godziny.",
	warnOverlap: "Ten przedział pokrywa się z zapisanym już czasem ({d}) — zostanie policzony podwójnie.",
	total: "Razem {d}",
	capUnavailableTitle: "Wykrywanie aplikacji nie jest dostępne na tym komputerze",
	capUnavailableBody: "Timer działa normalnie, ale czas jest zapisywany jako „Nieznana aplikacja”. Każdy wpis możesz później nazwać ręcznie.",
	capDemo: "Tryb demo: aplikacje są symulowane.",
	capFallback: "Tryb awaryjny ({mode}): wykrywanie aplikacji działa, ale może reagować z opóźnieniem.",
	capMac: "Odczytywana jest tylko nazwa aplikacji — macOS nie wymaga żadnej zgody, dopóki nie włączysz zapisywania tytułów okien.",
	capSettings: "Ustawienia",
	dismiss: "Ukryj"
}, {
	title: "Today",
	addManual: "Add time manually",
	backToToday: "Back to today",
	since: "since {t}",
	idleSince: "no activity since {t}",
	pausedIdle: "Paused automatically — inactivity detected.",
	pausedSleep: "Paused because the computer went to sleep or was locked.",
	earnedToday: "Earned today",
	earnedDay: "Earned that day",
	dueToday: "Due for today",
	dueDay: "Due for that day",
	rate: "{rate}/h",
	inSegment: "for {d}",
	spaceHint: "Space",
	spaceHintLabel: "start / pause",
	dayTotal: "Total time that day",
	todayTotal: "Total time today",
	futureDay: "This day has not come yet",
	timerRunsNow: "The timer is running now",
	timerPausedNow: "The timer is paused",
	bossWorkingIn: "{who} — working in {app}",
	bossWorking: "{who} — working",
	bossPaused: "{who} — paused",
	bossIdle: "{who} — idle",
	bossStopped: "{who} — not tracking",
	thisDevice: "this device",
	otherDevice: "another device",
	updatedAgo: "updated {t} ago",
	controlTimer: "Control the timer",
	hideControls: "Hide controls",
	controlHint: "A timer started here counts time on this device.",
	apps: "Apps",
	appsEmpty: "No time recorded",
	appsEmptyToday: "Press Start and the time spent in each app will show up here.",
	appsEmptyBoss: "Kapilot has not recorded any time on this day yet.",
	appsEmptyPast: "Nothing was recorded on this day.",
	showAll: "Show all ({n})",
	showLess: "Show less",
	showMore: "Show earlier ({n})",
	activeNow: "Active now",
	log: "Day log",
	logCount: "Entries: {n}",
	splitAuto: "Auto {d}",
	splitManual: "Manual {d}",
	srcAuto: "Auto",
	srcManual: "Manual",
	srcIdle: "Idle time counted",
	edited: "Edited",
	live: "Live",
	liveLocked: "A running entry can be edited once it has ended",
	confirmDelete: "Delete entry?",
	manualTitle: "Add time manually",
	manualLead: "The entry will be labelled “Manual” and signed with your profile.",
	editTitle: "Edit entry",
	editLeadAuto: "Once saved, this automatic entry will be labelled “Edited”.",
	fDate: "Date",
	fStart: "Start",
	fEnd: "End",
	fDuration: "Duration",
	fApp: "App or activity",
	fAppPlaceholder: "e.g. Client call",
	fNote: "Note",
	fNotePlaceholder: "What was done? (optional)",
	minutes: "{n} min",
	errOrder: "The end must be later than the start.",
	errFuture: "Time in the future cannot be added.",
	errTime: "Enter a valid date and times.",
	warnOverlap: "This range overlaps time that is already recorded ({d}) — it will be counted twice.",
	total: "Total {d}",
	capUnavailableTitle: "App detection is not available on this computer",
	capUnavailableBody: "The timer works normally, but time is saved as “Unknown app”. You can name each entry by hand later.",
	capDemo: "Demo mode: apps are simulated.",
	capFallback: "Fallback mode ({mode}): app detection works but may react with a delay.",
	capMac: "Only the app name is read — macOS needs no permission unless you turn on saving window titles.",
	capSettings: "Settings",
	dismiss: "Hide"
});
// src/renderer/src/features/timer/AppBreakdown.tsx
var COLLAPSED = 6;
function AppBreakdown({ day, today, entries, seconds }) {
	const t = useT(S);
	const label = useAppLabel();
	const boss = useIsBoss();
	const live = useApp((s) => s.live);
	const [all, setAll] = (0, import_react.useState)(false);
	const stats = (0, import_react.useMemo)(() => appBreakdown(entries, ...dayRange(day)), [entries, day]);
	const activeApp = day === today && live?.timer.status === "running" && !live.idle ? live.current?.app : void 0;
	const max = stats[0]?.seconds ?? 1;
	const shown = all ? stats : stats.slice(0, COLLAPSED);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, {
		title: t("apps"),
		accessory: seconds > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "tabular text-[12px] text-label-2",
			children: t("total", { d: formatDuration(seconds) })
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "overflow-hidden",
		children: [stats.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
			icon: "chart",
			title: t("appsEmpty"),
			body: day !== today ? t("appsEmptyPast") : boss ? t("appsEmptyBoss") : t("appsEmptyToday")
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "py-1.5",
			children: shown.map((s) => {
				const active = s.app === activeApp;
				const share = seconds > 0 ? s.seconds / seconds : 0;
				const name = label(s.app);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					"data-testid": "app-row",
					"data-active": active || void 0,
					className: cx("mx-1.5 flex items-center gap-3 rounded-[10px] px-2.5 py-2 transition-colors duration-500", active && "bg-fill-2"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppBadge, {
						app: s.app,
						label: name,
						size: 30
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-baseline gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex min-w-0 items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "truncate text-[13px] font-medium",
										children: name
									}), active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										title: t("activeNow"),
										className: "animate-live h-1.5 w-1.5 shrink-0 self-center rounded-full bg-green"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "flex-1" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "tabular shrink-0 text-[13px] font-medium",
									children: formatDuration(s.seconds)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "tabular w-9 shrink-0 text-right text-[11.5px] text-label-2",
									children: [Math.round(share * 100), "%"]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1.5 h-[5px] overflow-hidden rounded-full bg-fill-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-full rounded-full transition-[width] duration-700 ease-spring",
								style: {
									width: `${Math.max(1.5, s.seconds / max * 100)}%`,
									background: appColor(s.app)
								}
							})
						})]
					})]
				}, s.app);
			})
		}), stats.length > COLLAPSED && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			onClick: () => setAll(!all),
			className: "h-9 w-full border-t hairline text-[12px] font-medium text-accent transition-colors hover:bg-fill-2",
			children: all ? t("showLess") : t("showAll", { n: stats.length })
		})]
	})] });
}
// src/renderer/src/features/timer/CapabilityBanner.tsx
var FALLBACK_NAME = {
	applescript: "AppleScript",
	powershell: "PowerShell",
	xprop: "xprop"
};
/** Explains how (and whether) the foreground app is detected on this machine. Dismissible per mode. */
function CapabilityBanner() {
	const t = useT(S);
	const caps = useApp((s) => s.caps);
	const captureTitles = useApp((s) => s.data?.settings.captureTitles);
	const setRoute = useApp((s) => s.setRoute);
	const [dismissed, setDismissed] = useDraft("timer.capsBanner", "");
	if (!caps || dismissed === caps.mode) return null;
	const { mode } = caps;
	const mac = caps.platform === "darwin" && !captureTitles;
	const dismiss = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
		icon: "x",
		label: t("dismiss"),
		size: 24,
		className: "-mr-1 shrink-0",
		onClick: () => setDismissed(mode)
	});
	if (mode === "unavailable") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "status",
		"data-testid": "caps-banner",
		className: "animate-in mb-4 flex items-start gap-3 rounded-[14px] bg-[color-mix(in_srgb,var(--orange)_11%,var(--surface))] px-4 py-3 shadow-[0_0_0_0.5px_color-mix(in_srgb,var(--orange)_35%,transparent)]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
				name: "alert",
				size: 18,
				className: "mt-0.5 shrink-0",
				style: { color: "var(--orange)" }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 flex-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-[13px] font-semibold",
						children: t("capUnavailableTitle")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-0.5 text-[12px] leading-snug text-label-2",
						children: [t("capUnavailableBody"), mac ? ` ${t("capMac")}` : ""]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "sm",
						icon: "gear",
						className: "mt-2.5",
						onClick: () => setRoute("settings"),
						children: t("capSettings")
					})
				]
			}),
			dismiss
		]
	});
	const text = mode === "simulated" || mode === "browser" ? t("capDemo") : mode === "native" ? null : t("capFallback", { mode: FALLBACK_NAME[mode] });
	if (!text && !mac) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "status",
		"data-testid": "caps-banner",
		className: "animate-in mb-4 flex min-h-9 items-center gap-2.5 rounded-[11px] bg-fill-2 py-1.5 pr-2.5 pl-3 text-[12px] text-label-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
				name: mode === "native" ? "lock" : mode === "simulated" || mode === "browser" ? "sparkles" : "bolt",
				size: 14,
				className: "shrink-0 text-label-3"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "min-w-0 flex-1 leading-snug",
				children: [text, mac && t("capMac")].filter(Boolean).join(" ")
			}),
			mode !== "native" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				onClick: () => setRoute("settings"),
				className: "shrink-0 rounded-[6px] px-1.5 py-0.5 text-[12px] font-medium text-accent hover:bg-fill-2",
				children: t("capSettings")
			}),
			dismiss
		]
	});
}
// src/renderer/src/features/timer/format.ts
function formatMoney(amount, currency, locale, digits = 2) {
	try {
		return new Intl.NumberFormat(locale, {
			style: "currency",
			currency,
			minimumFractionDigits: digits,
			maximumFractionDigits: digits
		}).format(amount);
	} catch {
		return `${amount.toFixed(digits)} ${currency}`;
	}
}
/** 134 → "2:14", 3725 → "1:02:05" */
function shortClock(sec) {
	const c = formatClock(sec);
	return c.startsWith("0:") ? c.slice(2).replace(/^0(\d)/, "$1") : c;
}
/** "HH:MM" → minutes since midnight, or null when malformed. */
function parseHm(v) {
	const m = /^(\d{1,2}):(\d{2})$/.exec(v);
	if (!m) return null;
	const h = Number(m[1]);
	const min = Number(m[2]);
	return h > 23 || min > 59 ? null : h * 60 + min;
}
function toHm(minutes) {
	const m = Math.min(1439, Math.max(0, Math.round(minutes)));
	return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
}
// src/renderer/src/features/timer/EntrySheets.tsx
var MANUAL_KEY = "timer.manual";
var EDIT_KEY = "timer.edit";
var QUICK = [
	15,
	30,
	45,
	60
];
var SPECIAL = new Set(Object.values(SPECIAL_APPS));
/** Sensible defaults: the last hour for today, a morning hour for another day. */
function newManualDraft(day, now = Date.now()) {
	const today = dateKey(now);
	const date = day > today ? today : day;
	if (date !== today) return {
		date,
		start: "09:00",
		end: "10:00",
		app: "",
		note: ""
	};
	const d = new Date(now);
	const endMin = d.getHours() * 60 + d.getMinutes();
	return {
		date,
		start: toHm(Math.max(0, endMin - 60)),
		end: toHm(endMin),
		app: "",
		note: ""
	};
}
function checkRange(date, start, end, now) {
	const a = parseHm(start);
	const b = parseHm(end);
	if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || a === null || b === null) return {
		from: 0,
		to: 0,
		error: "errTime"
	};
	const from = combine(date, start);
	const to = combine(date, end);
	if (!(to > from)) return {
		from,
		to,
		error: "errOrder"
	};
	if (to > now + 6e4) return {
		from,
		to,
		error: "errFuture"
	};
	return {
		from,
		to,
		error: null
	};
}
function useKnownApps(entries) {
	return (0, import_react.useMemo)(() => {
		const count = /* @__PURE__ */ new Map();
		for (const e of entries) if (!SPECIAL.has(e.app)) count.set(e.app, (count.get(e.app) ?? 0) + (e.end - e.start));
		return [...count.entries()].sort((a, b) => b[1] - a[1]).slice(0, 40).map(([a]) => a);
	}, [entries]);
}
function onEnter(submit) {
	return (e) => {
		if (e.key === "Enter" && !e.shiftKey && e.target.tagName === "INPUT") {
			e.preventDefault();
			submit();
		}
	};
}
function Message({ tone, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: tone === "error" ? "alert" : "status",
		className: "animate-in flex items-start gap-1.5 text-[12px] leading-snug",
		style: { color: tone === "error" ? "var(--red)" : "var(--orange)" },
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
			name: "alert",
			size: 14,
			className: "mt-px shrink-0"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children })]
	});
}
function TimeRange({ start, end, onStart, onEnd, maxDate, date, onDate }) {
	const t = useT(S);
	const a = parseHm(start);
	const b = parseHm(end);
	const dur = a !== null && b !== null ? b - a : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cx("grid gap-3", onDate ? "grid-cols-[1.35fr_1fr_1fr]" : "grid-cols-2"),
		children: [
			onDate && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: t("fDate"),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
					type: "date",
					required: true,
					max: maxDate,
					value: date,
					onChange: (e) => onDate(e.target.value),
					className: "tabular"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: t("fStart"),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
					type: "time",
					required: true,
					value: start,
					onChange: (e) => onStart(e.target.value),
					className: "tabular",
					"data-testid": "f-start"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: t("fEnd"),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
					type: "time",
					required: true,
					value: end,
					onChange: (e) => onEnd(e.target.value),
					className: "tabular",
					"data-testid": "f-end"
				})
			})
		]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-1.5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mr-1 text-[11px] font-medium tracking-wide text-label-2 uppercase",
				children: t("fDuration")
			}),
			QUICK.map((n) => {
				const on = dur === n;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-pressed": on,
					disabled: a === null,
					onClick: () => a !== null && onEnd(toHm(a + n)),
					className: cx("tabular h-7 rounded-full px-2.5 text-[12px] font-medium transition-[background,color,transform] duration-200 ease-spring active:scale-95", on ? "bg-accent text-white" : "bg-fill-2 text-label hover:bg-fill"),
					children: t("minutes", { n })
				}, n);
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "flex-1" }),
			dur !== null && dur > 0 && !QUICK.includes(dur) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "tabular text-[12px] text-label-2",
				children: formatDuration(dur * 60)
			})
		]
	})] });
}
function ManualEntrySheet() {
	const t = useT(S);
	const c = useT(core);
	const a = useT(A);
	const [draft, setDraft, clear] = useDraft(MANUAL_KEY, null);
	const entries = useEntries();
	const apps = useKnownApps(entries);
	const dispatch = useApp((s) => s.dispatch);
	const setSelectedDay = useApp((s) => s.setSelectedDay);
	if (!draft) return null;
	const now = Date.now();
	const { from, to, error } = checkRange(draft.date, draft.start, draft.end, now);
	const dup = error ? 0 : entries.reduce((s, e) => s + overlap(e, from, to), 0);
	const patch = (p) => setDraft((d) => d ? {
		...d,
		...p
	} : d);
	const submit = () => {
		if (error) return;
		dispatch({
			type: "entry/addManual",
			app: draft.app.trim() || SPECIAL_APPS.manual,
			start: from,
			end: to,
			note: draft.note.trim() || void 0,
			activity: draft.activity?.trim() || void 0
		});
		setSelectedDay(draft.date);
		clear();
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
		open: true,
		onClose: clear,
		width: 440,
		title: t("manualTitle"),
		footer: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			onClick: clear,
			children: c("cancel")
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			variant: "primary",
			disabled: !!error,
			onClick: submit,
			"data-testid": "manual-save",
			children: c("add")
		})] }),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-3.5",
			onKeyDown: onEnter(submit),
			"data-testid": "manual-form",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "-mt-1 text-[12px] leading-snug text-label-2",
					children: t("manualLead")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TimeRange, {
					date: draft.date,
					maxDate: dateKey(now),
					onDate: (date) => patch({ date }),
					start: draft.start,
					end: draft.end,
					onStart: (start) => patch({ start }),
					onEnd: (end) => patch({ end })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Field, {
					label: t("fApp"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
						list: "timer-known-apps",
						placeholder: t("fAppPlaceholder"),
						value: draft.app,
						onChange: (e) => patch({ app: e.target.value }),
						"data-testid": "f-app"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("datalist", {
						id: "timer-known-apps",
						children: apps.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: a }, a))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: a("activity"),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
						placeholder: a("activityPlaceholder"),
						value: draft.activity ?? "",
						maxLength: 140,
						onChange: (e) => patch({ activity: e.target.value })
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: t("fNote"),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextArea, {
						rows: 2,
						placeholder: t("fNotePlaceholder"),
						value: draft.note,
						onChange: (e) => patch({ note: e.target.value })
					})
				}),
				error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Message, {
					tone: "error",
					children: t(error)
				}),
				!error && dup >= 60 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Message, {
					tone: "warn",
					children: t("warnOverlap", { d: formatDuration(dup) })
				})
			]
		})
	});
}
function editDraftFor(e, label) {
	return {
		id: e.id,
		app: label(e.app),
		start: timeOfDay(e.start),
		end: timeOfDay(e.end),
		note: e.note ?? "",
		activity: e.activity ?? ""
	};
}
function EditEntrySheet() {
	const t = useT(S);
	const c = useT(core);
	const a = useT(A);
	const label = useAppLabel();
	const [draft, setDraft, clear] = useDraft(EDIT_KEY, null);
	const entry = useApp((s) => draft ? s.data?.entries[draft.id] : void 0);
	const liveId = useApp((s) => s.live?.current?.id);
	const entries = useEntries();
	const apps = useKnownApps(entries);
	const dispatch = useApp((s) => s.dispatch);
	if (!draft || !entry || entry.deleted || entry.id === liveId) return null;
	const day = dateKey(entry.start);
	const startSame = draft.start === timeOfDay(entry.start);
	const endSame = draft.end === timeOfDay(entry.end);
	const range = checkRange(day, draft.start, draft.end, Date.now());
	const from = startSame ? entry.start : range.from;
	const to = endSame ? entry.end : range.to;
	const error = startSame && endSame ? null : range.error === "errTime" ? "errTime" : !(to > from) ? "errOrder" : !endSame ? range.error : null;
	const dup = error || startSame && endSame ? 0 : entries.reduce((s, e) => s + (e.id === entry.id ? 0 : overlap(e, from, to)), 0);
	const patch = (p) => setDraft((d) => d ? {
		...d,
		...p
	} : d);
	const submit = () => {
		if (error) return;
		const app = draft.app.trim();
		const note = draft.note.trim();
		const p = {};
		const activity = (draft.activity ?? entry.activity ?? "").trim();
		if (activity !== (entry.activity ?? "")) p.activity = activity;
		if (app && app !== label(entry.app)) p.app = app;
		if (!startSame) p.start = from;
		if (!endSame) p.end = to;
		if (note !== (entry.note ?? "")) p.note = note || void 0;
		if (Object.keys(p).length) dispatch({
			type: "entry/update",
			id: entry.id,
			patch: p
		});
		clear();
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
		open: true,
		onClose: clear,
		width: 420,
		title: t("editTitle"),
		footer: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			onClick: clear,
			children: c("cancel")
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			variant: "primary",
			disabled: !!error,
			onClick: submit,
			"data-testid": "edit-save",
			children: c("save")
		})] }),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-3.5",
			onKeyDown: onEnter(submit),
			"data-testid": "edit-form",
			children: [
				entry.source === "auto" && !entry.edited && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "-mt-1 text-[12px] leading-snug text-label-2",
					children: t("editLeadAuto")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Field, {
					label: t("fApp"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
						list: "timer-known-apps-edit",
						value: draft.app,
						onChange: (e) => patch({ app: e.target.value }),
						"data-testid": "f-app"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("datalist", {
						id: "timer-known-apps-edit",
						children: apps.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: a }, a))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TimeRange, {
					start: draft.start,
					end: draft.end,
					onStart: (start) => patch({ start }),
					onEnd: (end) => patch({ end })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: a("activity"),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
						placeholder: a("activityPlaceholder"),
						value: draft.activity ?? "",
						maxLength: 140,
						onChange: (e) => patch({ activity: e.target.value })
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: t("fNote"),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextArea, {
						rows: 2,
						placeholder: t("fNotePlaceholder"),
						value: draft.note,
						onChange: (e) => patch({ note: e.target.value })
					})
				}),
				error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Message, {
					tone: "error",
					children: t(error)
				}),
				!error && dup >= 60 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Message, {
					tone: "warn",
					children: t("warnOverlap", { d: formatDuration(dup) })
				})
			]
		})
	});
}
// src/renderer/src/features/timer/ActivityField.tsx
var ACTIVITY_DRAFT = "timer.activity";
function ActivityField({ dropOver }) {
	const t = useT(A);
	const current = useApp((s) => s.data?.local.activity);
	const task = useApp((s) => current?.taskId ? s.data?.tasks[current.taskId] : void 0);
	const running = useApp((s) => s.live?.timer.status === "running");
	const [draft, setDraft, clearDraft] = useDraft(ACTIVITY_DRAFT, null);
	const [focused, setFocused] = (0, import_react.useState)(false);
	const [flash, setFlash] = (0, import_react.useState)(null);
	const input = (0, import_react.useRef)(null);
	const recent = useRecentActivities(5).filter((l) => l.toLocaleLowerCase() !== current?.label.toLocaleLowerCase());
	const value = draft ?? current?.label ?? "";
	const linked = !!current?.taskId && draft === null;
	const apply = (label, taskId) => {
		const l = label?.trim() ?? "";
		const same = l === (current?.label ?? "");
		clearDraft();
		if (same && (taskId ?? current?.taskId) === current?.taskId) return;
		setActivity(l ? {
			label: l,
			...taskId ? { taskId } : same && current?.taskId ? { taskId: current.taskId } : {}
		} : null);
		if (l) {
			setFlash(running ? t("saved") : t("savedStopped"));
			setTimeout(() => setFlash(null), 2600);
		}
	};
	const commit = () => {
		if (draft !== null) apply(draft);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-3 max-w-[520px]",
		"data-testid": "activity-field",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: cx("spring flex h-10 items-center gap-2 rounded-[11px] bg-fill-2 pr-1.5 pl-3 transition-[box-shadow,background]", focused && "bg-surface shadow-[inset_0_0_0_0.5px_var(--separator),0_0_0_3.5px_color-mix(in_srgb,var(--accent)_30%,transparent)]", dropOver && "bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] shadow-[inset_0_0_0_1.5px_var(--accent)]"),
			children: [
				linked && task ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "h-2.5 w-2.5 shrink-0 rounded-full",
					style: {
						background: PRIORITY_COLOR[task.priority],
						boxShadow: `0 0 0 3px color-mix(in srgb, ${PRIORITY_COLOR[task.priority]} 18%, transparent)`
					}
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
					name: "pencil",
					size: 15,
					className: cx("shrink-0", value ? "text-accent" : "text-label-3")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					ref: input,
					value: dropOver ? "" : value,
					"aria-label": t("fieldLabel"),
					"data-testid": "activity-input",
					placeholder: dropOver ? t("dropHere") : `${t("fieldLabel")} — ${t("placeholder")}`,
					maxLength: 140,
					autoComplete: "off",
					spellCheck: false,
					onChange: (e) => setDraft(e.target.value),
					onFocus: () => setFocused(true),
					onBlur: () => {
						setFocused(false);
						commit();
					},
					onKeyDown: (e) => {
						if (e.key === "Enter") {
							e.preventDefault();
							commit();
							input.current?.blur();
						} else if (e.key === "Escape") {
							clearDraft();
							input.current?.blur();
						}
					},
					className: "min-w-0 flex-1 bg-transparent text-[14px] font-medium text-label !outline-none placeholder:font-normal placeholder:text-label-3"
				}),
				linked && task && task.targetCount > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "tabular shrink-0 text-[11.5px] text-label-2",
					children: [
						task.completedCount,
						"/",
						normalizeTarget(task.targetCount)
					]
				}),
				linked && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "hidden shrink-0 rounded-[5px] bg-fill px-1.5 py-0.5 text-[10.5px] font-medium text-label-2 @md:inline",
					children: t("fromTask")
				}),
				(value || linked) && !dropOver && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": t("clear"),
					title: t("clear"),
					"data-testid": "activity-clear",
					onMouseDown: (e) => e.preventDefault(),
					onClick: () => apply(null),
					className: "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] text-label-3 transition-colors hover:bg-fill hover:text-label",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
						name: "x",
						size: 13
					})
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-1.5 flex min-h-[22px] flex-wrap items-center gap-1.5 text-[11.5px]",
			children: flash ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "animate-in flex items-center gap-1 text-label-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
					name: "check",
					size: 12,
					className: "text-green"
				}), flash]
			}) : recent.length > 0 && (focused || !value) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "text-label-3",
				children: [t("recent"), ":"]
			}), recent.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onMouseDown: (e) => e.preventDefault(),
				onClick: () => {
					apply(l);
					input.current?.blur();
				},
				className: "max-w-[200px] truncate rounded-full bg-fill-2 px-2 py-0.5 text-label-2 transition-colors hover:bg-fill hover:text-label",
				children: l
			}, l))] }) : !value ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-label-3",
				children: t("dragHint")
			}) : null
		})]
	});
}
// src/renderer/src/features/timer/HeroTimer.tsx
var TONE_COLOR = {
	running: "var(--green)",
	paused: "var(--orange)",
	idle: "var(--orange)",
	stopped: "var(--label-3)"
};
var BOSS_CONTROLS_KEY = "timer.bossControls";
var send = (cmd) => void useApp.getState().timer(cmd);
function HeroTimer({ day, today, seconds, entries }) {
	const t = useT(S);
	const c = useT(core);
	const locale = useLocale();
	const label = useAppLabel();
	const boss = useIsBoss();
	const live = useApp((s) => s.live);
	const presence = useApp((s) => s.data?.presence);
	const settings = useApp((s) => s.data.settings);
	const setSelectedDay = useApp((s) => s.setSelectedDay);
	const [bossControls, setBossControls] = useDraft(BOSS_CONTROLS_KEY, false);
	const now = useNow(1e3);
	const a = useT(A);
	const localActivity = useApp((s) => s.data?.local.activity?.label);
	const canSetActivity = day === today && !boss;
	const drop = useTaskDrop();
	const isToday = day === today;
	const timer = live?.timer;
	const status = timer?.status ?? "stopped";
	const idle = !!live?.idle && status === "running";
	const tone = idle ? "idle" : status;
	const remote = (0, import_react.useMemo)(() => Object.values(presence ?? {}).filter((p) => now - p.at < 12e4 && p.timer.status === "running").sort((a, b) => b.at - a.at)[0], [presence, now]);
	const useRemote = boss && status === "stopped" && !!remote;
	const shownTone = useRemote ? "running" : tone;
	const current = live?.current ?? null;
	const currentApp = useRemote ? remote.currentApp : status === "running" && !idle ? current?.app : void 0;
	const segmentSec = !useRemote && current ? (current.end - current.start) / 1e3 : 0;
	const earned = seconds / 3600 * settings.hourlyRate;
	const showControls = isToday && (!boss || bossControls);
	const statusText = {
		running: c("statusRunning"),
		paused: c("statusPaused"),
		idle: c("statusIdle"),
		stopped: c("statusStopped")
	}[tone];
	const pausedNote = status === "paused" && timer?.pausedReason === "idle" ? t("pausedIdle") : status === "paused" && timer?.pausedReason === "sleep" ? t("pausedSleep") : null;
	const clock = formatClock(seconds);
	const cut = clock.lastIndexOf(":");
	let header;
	if (!isToday) header = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-5 items-center gap-2 text-[12px] font-medium text-label-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
			name: "clock",
			size: 14,
			className: "text-label-3"
		}), day > today ? t("futureDay") : t("dayTotal")]
	});
	else if (boss) {
		const who = (useRemote ? remote.timer.by : status === "running" ? timer?.by : void 0) ?? "kapilot";
		const name = PROFILES[who].name;
		const headline = shownTone === "running" ? currentApp ? t("bossWorkingIn", {
			who: name,
			app: label(currentApp)
		}) : t("bossWorking", { who: name }) : shownTone === "paused" ? t("bossPaused", { who: name }) : shownTone === "idle" ? t("bossIdle", { who: name }) : t("bossStopped", { who: name });
		const since = useRemote ? remote.timer.since : timer?.since;
		const sub = [
			shownTone !== "stopped" && (useRemote ? t("otherDevice") : t("thisDevice")),
			shownTone === "idle" && live?.idleSince ? t("idleSince", { t: timeOfDay(live.idleSince) }) : shownTone !== "stopped" && since ? t("since", { t: timeOfDay(since) }) : null,
			useRemote && t("updatedAgo", { t: formatDuration(Math.max(0, (now - remote.at) / 1e3)) })
		].filter(Boolean).join(" · ");
		const activityNow = shownTone === "stopped" ? void 0 : useRemote ? remote.activity : localActivity;
		header = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "relative shrink-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
					who,
					size: 36
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "absolute -right-0.5 -bottom-0.5 flex h-[13px] w-[13px] items-center justify-center rounded-full bg-surface",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: cx("h-[9px] w-[9px] rounded-full", shownTone === "running" && "animate-live"),
						style: { background: TONE_COLOR[shownTone] }
					})
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"data-testid": "boss-headline",
						className: "truncate font-display text-[16px] leading-tight font-semibold tracking-tight",
						children: headline
					}),
					activityNow && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-testid": "boss-activity",
						className: "mt-0.5 flex items-center gap-1 truncate text-[12.5px] font-medium text-label",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
							name: "pencil",
							size: 12,
							className: "shrink-0 text-accent"
						}), a("workingOn", { a: activityNow })]
					}),
					sub && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "tabular mt-0.5 truncate text-[11.5px] text-label-2",
						children: sub
					})
				]
			})]
		});
	} else header = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-5 items-center gap-2",
		"data-testid": "timer-status",
		"data-status": tone,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: cx("h-2 w-2 rounded-full", tone === "running" && "animate-live"),
				style: {
					background: TONE_COLOR[tone],
					boxShadow: tone === "stopped" ? void 0 : `0 0 0 3px color-mix(in srgb, ${TONE_COLOR[tone]} 20%, transparent)`
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-[13px] font-semibold",
				style: { color: tone === "stopped" ? "var(--label-2)" : TONE_COLOR[tone] },
				children: statusText
			}),
			tone === "idle" && live?.idleSince ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "tabular text-[12px] text-label-3",
				children: t("idleSince", { t: timeOfDay(live.idleSince) })
			}) : tone !== "stopped" && timer?.since && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "tabular text-[12px] text-label-3",
				children: t("since", { t: timeOfDay(timer.since) })
			})
		]
	});
	const controls = showControls && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-2 @2xl:items-end",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex gap-2",
			children: [
				status === "stopped" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BigButton, {
					tone: "primary",
					icon: "play",
					onClick: () => send("start"),
					testid: "timer-start",
					children: c("start")
				}),
				status === "running" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BigButton, {
					tone: "neutral",
					icon: "pause",
					onClick: () => send("pause"),
					testid: "timer-pause",
					children: c("pause")
				}),
				status === "paused" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BigButton, {
					tone: "primary",
					icon: "play",
					onClick: () => send("resume"),
					testid: "timer-resume",
					children: c("resume")
				}),
				status !== "stopped" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BigButton, {
					tone: "danger",
					icon: "stop",
					onClick: () => send("stop"),
					testid: "timer-stop",
					children: c("stop")
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-1.5 px-0.5 text-[11px] text-label-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("kbd", {
				className: "rounded-[5px] bg-fill-2 px-1.5 py-px font-sans text-[10.5px] font-medium text-label-2 shadow-[inset_0_0_0_0.5px_var(--separator)]",
				children: t("spaceHint")
			}), t("spaceHintLabel")]
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "relative overflow-hidden",
		...canSetActivity ? drop.handlers : {},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"aria-hidden": true,
			className: "pointer-events-none absolute inset-0 transition-opacity duration-700",
			style: {
				opacity: isToday && shownTone !== "stopped" ? 1 : 0,
				background: `radial-gradient(520px 220px at 0% 0%, color-mix(in srgb, ${TONE_COLOR[shownTone]} 9%, transparent), transparent 70%)`
			}
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative px-5 pt-5 pb-5 @2xl:px-7 @2xl:pt-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-5 @2xl:flex-row @2xl:items-end @2xl:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [
						header,
						canSetActivity && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActivityField, { dropOver: drop.over }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-testid": "timer-clock",
							"aria-label": isToday ? t("todayTotal") : t("dayTotal"),
							className: "tabular mt-2 font-display text-[52px] leading-none font-semibold tracking-[-0.04em] @md:text-[64px]",
							children: [clock.slice(0, cut), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-label-3",
								children: clock.slice(cut)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex min-h-8 flex-wrap items-center gap-x-4 gap-y-2",
							children: [isToday && currentApp && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								"data-testid": "current-app",
								className: "animate-in inline-flex h-8 max-w-full items-center gap-2 rounded-full bg-fill-2 pr-3 pl-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppBadge, {
										app: currentApp,
										label: label(currentApp),
										size: 24
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "truncate text-[13px] font-medium",
										children: label(currentApp)
									}),
									segmentSec >= 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "tabular shrink-0 text-[12px] text-label-2",
										children: shortClock(segmentSec)
									})
								]
							}, currentApp), settings.hourlyRate > 0 && day <= today && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "tabular text-[12px] text-label-2",
								children: [
									boss ? isToday ? t("dueToday") : t("dueDay") : isToday ? t("earnedToday") : t("earnedDay"),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-label",
										children: formatMoney(earned, settings.currency, locale)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-label-3",
										children: [" · ", t("rate", { rate: formatMoney(settings.hourlyRate, settings.currency, locale, 0) })]
									})
								]
							})]
						}),
						isToday && pausedNote && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "animate-in mt-3 flex items-center gap-1.5 text-[12px] text-label-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								name: timer?.pausedReason === "sleep" ? "moon" : "clock",
								size: 14,
								style: { color: "var(--orange)" }
							}), pausedNote]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex shrink-0 flex-col gap-2 @2xl:items-end",
					children: [
						!isToday && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "tinted",
							size: "lg",
							icon: "chevronRight",
							className: "self-start @2xl:self-end",
							onClick: () => setSelectedDay(today),
							children: t("backToToday")
						}), status !== "stopped" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5 px-0.5 text-[11px] text-label-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: cx("h-1.5 w-1.5 rounded-full", tone === "running" && "animate-live"),
								style: { background: TONE_COLOR[tone] }
							}), status === "running" ? t("timerRunsNow") : t("timerPausedNow")]
						})] }),
						controls,
						isToday && boss && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setBossControls(!bossControls),
							"aria-expanded": bossControls,
							className: "inline-flex h-6 items-center gap-1 self-start rounded-[6px] px-1.5 text-[11.5px] font-medium text-label-2 transition-colors hover:bg-fill-2 hover:text-label @2xl:self-end",
							children: [bossControls ? t("hideControls") : t("controlTimer"), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								name: "chevronDown",
								size: 12,
								className: cx("spring transition-transform", bossControls && "rotate-180")
							})]
						})
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Timeline, {
				entries,
				day
			})]
		})]
	});
}
function BigButton({ tone, icon, children, onClick, testid }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		onClick,
		"data-testid": testid,
		className: cx("animate-in inline-flex h-12 min-w-[124px] flex-1 items-center justify-center gap-2 rounded-[14px] px-5 text-[15px] font-semibold whitespace-nowrap select-none transition-[transform,filter,background] duration-200 ease-spring active:scale-[0.96] @2xl:flex-none", tone === "primary" && "bg-accent text-white shadow-[0_1px_2px_rgba(0,0,0,0.14),0_6px_16px_color-mix(in_srgb,var(--accent)_28%,transparent),inset_0_0.5px_0_rgba(255,255,255,0.3)] hover:brightness-110", tone === "neutral" && "bg-fill text-label hover:brightness-95 dark:hover:brightness-125", tone === "danger" && "bg-[color-mix(in_srgb,var(--red)_13%,transparent)] text-red hover:bg-[color-mix(in_srgb,var(--red)_20%,transparent)]"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
			name: icon,
			size: 17,
			strokeWidth: tone === "neutral" ? 2.4 : 1.9,
			fill: icon === "pause" ? "none" : "currentColor"
		}), children]
	});
}
/** Thin strip of the day: every recorded segment in its app colour, on an hour axis. */
function Timeline({ entries, day }) {
	const label = useAppLabel();
	const model = (0, import_react.useMemo)(() => {
		if (!entries.length) return null;
		const [from, to] = dayRange(day);
		const H = 36e5;
		const first = Math.max(from, Math.min(...entries.map((e) => e.start)));
		const last = Math.min(to, Math.max(...entries.map((e) => e.end)));
		const a = from + Math.floor((first - from) / H) * H;
		const b = Math.min(to, Math.max(a + H, from + Math.ceil((last - from) / H) * H));
		const hours = Math.round((b - a) / H);
		const step = Math.max(1, Math.ceil(hours / 8));
		const ticks = [];
		for (let h = 0; h <= hours; h += step) ticks.push(a + h * H);
		return {
			a,
			span: b - a,
			ticks
		};
	}, [entries, day]);
	if (!model) return null;
	const { a, span, ticks } = model;
	const pct = (ts) => (ts - a) / span * 100;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-5",
		"aria-hidden": true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "relative h-[10px] overflow-hidden rounded-full bg-fill-2",
			children: entries.map((e) => {
				const l = Math.max(0, pct(e.start));
				const r = Math.min(100, pct(e.end));
				if (r <= l) return null;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					title: `${label(e.app)} · ${timeOfDay(e.start)}–${timeOfDay(e.end)}`,
					className: "absolute top-0 bottom-0 min-w-px",
					style: {
						left: `${l}%`,
						width: `${r - l}%`,
						background: appColor(e.app),
						opacity: e.source === "auto" ? 1 : .55
					}
				}, e.id);
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "tabular relative mt-1.5 h-3 text-[10px] text-label-3",
			children: ticks.map((ts, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "absolute top-0",
				style: {
					left: `${pct(ts)}%`,
					transform: i === 0 ? void 0 : pct(ts) > 99 ? "translateX(-100%)" : "translateX(-50%)"
				},
				children: timeOfDay(ts).replace(/^0/, "")
			}, ts))
		})]
	});
}
// src/renderer/src/features/timer/SessionLog.tsx
var PAGE = 12;
/** Every row is one real, billable entry — with its source spelled out. */
function SessionLog({ day, entries }) {
	const t = useT(S);
	const c = useT(core);
	const label = useAppLabel();
	const liveId = useApp((s) => s.live?.current?.id);
	const dispatch = useApp((s) => s.dispatch);
	const [, setEdit] = useDraft(EDIT_KEY, null);
	const [limit, setLimit] = (0, import_react.useState)(PAGE);
	const [confirm, setConfirm] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => setLimit(PAGE), [day]);
	(0, import_react.useEffect)(() => {
		if (!confirm) return;
		const id = setTimeout(() => setConfirm(null), 5e3);
		return () => clearTimeout(id);
	}, [confirm]);
	const [from, to] = dayRange(day);
	const rows = (0, import_react.useMemo)(() => [...entries].sort((a, b) => b.start - a.start), [entries]);
	const split = (0, import_react.useMemo)(() => {
		let auto = 0;
		let manual = 0;
		for (const e of entries) {
			const s = overlap(e, from, to);
			if (e.source === "auto") auto += s;
			else manual += s;
		}
		return {
			auto,
			manual
		};
	}, [
		entries,
		from,
		to
	]);
	if (!rows.length) return null;
	const shown = rows.slice(0, limit);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, {
		title: t("log"),
		accessory: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "tabular flex items-center gap-2 text-[12px] text-label-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("splitAuto", { d: formatDuration(split.auto) }) }),
				split.manual > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-label-3",
					children: "·"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					style: { color: "var(--orange)" },
					children: t("splitManual", { d: formatDuration(split.manual) })
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-label-3",
					children: "·"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("logCount", { n: rows.length }) })
			]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "overflow-hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: shown.map((e) => {
			const isLive = e.id === liveId;
			const name = label(e.app);
			const signed = e.source !== "auto" || e.edited;
			const asking = confirm === e.id;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				"data-testid": "log-row",
				"data-source": e.source,
				"data-live": isLive || void 0,
				className: cx("group relative flex min-h-[46px] items-center gap-3 border-b hairline py-2 pr-3 pl-4 transition-colors last:border-b-0", isLive ? "bg-fill-2" : "hover:bg-fill-2"),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "tabular w-[86px] shrink-0 text-[12px] text-label-2",
						children: [
							timeOfDay(e.start),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-label-3",
								children: "–"
							}),
							isLive ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								style: { color: "var(--green)" },
								children: t("live").toLowerCase()
							}) : timeOfDay(e.end)
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppBadge, {
						app: e.app,
						label: name,
						size: 24
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-x-2 gap-y-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex max-w-full min-w-0 items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "truncate text-[13px] font-medium",
											children: name
										}), isLive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "animate-live h-1.5 w-1.5 shrink-0 rounded-full bg-green" })]
									}),
									e.source === "auto" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, {
										color: "var(--label-2)",
										children: t("srcAuto")
									}),
									e.source === "manual" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, {
										color: "var(--orange)",
										children: t("srcManual")
									}),
									e.source === "idle-kept" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, {
										color: "var(--purple)",
										children: t("srcIdle")
									}),
									e.edited && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tag, {
										color: "var(--accent)",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
											name: "pencil",
											size: 10,
											strokeWidth: 2.2
										}), t("edited")]
									})
								]
							}),
							e.activity && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-testid": "log-activity",
								className: "mt-0.5 flex min-w-0 items-center gap-1 text-[12px] font-medium text-label",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
									name: e.taskId ? "check" : "pencil",
									size: 11,
									className: "shrink-0 text-accent"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "truncate",
									children: e.activity
								})]
							}),
							(e.note || e.title) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-0.5 truncate text-[11.5px] text-label-2",
								children: e.note || e.title
							})
						]
					}),
					asking ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "animate-in flex shrink-0 items-center gap-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mr-0.5 hidden text-[12px] text-label-2 @md:inline",
								children: t("confirmDelete")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								onClick: () => setConfirm(null),
								children: c("cancel")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "destructive",
								"data-autofocus": true,
								"data-testid": "confirm-delete",
								onClick: () => {
									setConfirm(null);
									dispatch({
										type: "entry/delete",
										id: e.id
									});
								},
								children: c("delete")
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						signed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "shrink-0",
							title: c(e.source !== "auto" && e.updatedAt === e.createdAt ? "createdBy" : "updatedBy", { who: PROFILES[e.updatedBy].name }),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
								who: e.updatedBy,
								size: 18
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "tabular w-[68px] shrink-0 text-right text-[13px] font-medium",
							children: formatDuration(overlap(e, from, to))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: cx("flex w-[54px] shrink-0 justify-end transition-opacity duration-150", isLive ? "opacity-100" : "opacity-0 group-focus-within:opacity-100 group-hover:opacity-100"),
							children: isLive ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								title: t("liveLocked"),
								className: "flex h-[26px] w-[26px] items-center justify-center text-label-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
									name: "lock",
									size: 13
								})
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
								icon: "pencil",
								label: c("edit"),
								size: 26,
								"data-testid": "row-edit",
								onClick: () => setEdit(editDraftFor(e, label))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
								icon: "trash",
								label: c("delete"),
								size: 26,
								"data-testid": "row-delete",
								className: "hover:!text-red",
								onClick: () => setConfirm(e.id)
							})] })
						})
					] })
				]
			}, e.id);
		}) }), rows.length > limit && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			onClick: () => setLimit((n) => n + 36),
			className: "h-9 w-full border-t hairline text-[12px] font-medium text-accent transition-colors hover:bg-fill-2",
			children: t("showMore", { n: rows.length - limit })
		})]
	})] });
}
// src/renderer/src/features/timer/TodayView.tsx
/** Space = start / pause / resume, unless the user is typing or a sheet is open. */
function useSpaceToggle(enabled) {
	(0, import_react.useEffect)(() => {
		if (!enabled) return;
		const onKey = (e) => {
			if (e.code !== "Space" || e.repeat || e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented) return;
			if (e.target?.closest?.("input, textarea, select, button, a, summary, [contenteditable], [role=\"dialog\"], [role=\"tab\"], [role=\"switch\"]")) return;
			if (document.querySelector("[role=\"dialog\"]")) return;
			e.preventDefault();
			const { live, timer } = useApp.getState();
			const status = live?.timer.status ?? "stopped";
			timer(status === "running" ? "pause" : status === "paused" ? "resume" : "start");
		};
		addEventListener("keydown", onKey);
		return () => removeEventListener("keydown", onKey);
	}, [enabled]);
}
function TodayView() {
	const t = useT(S);
	const locale = useLocale();
	const boss = useIsBoss();
	const day = useApp((s) => s.selectedDay);
	const setSelectedDay = useApp((s) => s.setSelectedDay);
	const entries = useEntries();
	const today = dateKey(useNow(2e4));
	const isToday = day === today;
	const [, setManual] = useDraft(MANUAL_KEY, null);
	const [bossControls] = useDraft(BOSS_CONTROLS_KEY, false);
	useSpaceToggle(isToday && (!boss || bossControls));
	const dayEntries = (0, import_react.useMemo)(() => entriesInDay(entries, day), [entries, day]);
	const seconds = (0, import_react.useMemo)(() => totalSeconds(dayEntries, ...dayRange(day)), [dayEntries, day]);
	const longDate = parseKey(day).toLocaleDateString(locale, {
		weekday: "long",
		day: "numeric",
		month: "long"
	});
	const title = isToday ? t("title") : longDate.charAt(0).toUpperCase() + longDate.slice(1);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Page, {
		title,
		subtitle: isToday ? longDate : void 0,
		toolbar: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			icon: "plus",
			"data-testid": "add-manual",
			onClick: () => setManual(newManualDraft(day)),
			children: t("addManual")
		}),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "@container mx-auto max-w-[860px]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CapabilityBanner, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeroTimer, {
						day,
						today,
						seconds,
						entries: dayEntries
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 mb-5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DayStrip, {
							value: day,
							onChange: setSelectedDay
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-6 pb-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActivityList, {
								entries: dayEntries,
								from: dayRange(day)[0],
								to: dayRange(day)[1]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppBreakdown, {
								day,
								today,
								entries: dayEntries,
								seconds
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SessionLog, {
								day,
								entries: dayEntries
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ManualEntrySheet, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditEntrySheet, {})
		]
	});
}
export { TodayView as default };
