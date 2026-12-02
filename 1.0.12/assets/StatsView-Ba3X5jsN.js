import { $ as useApp, D as EmptyState, E as Card, G as defineStrings, H as require_jsx_runtime, I as Tag, J as useNow, K as useLocale, P as Segmented, St as __toESM, T as Button, U as cx, V as Icon, W as core, a as longestStreak, bt as require_react_dom, c as toCsv, dt as monthGrid, et as useEntries, f as useAppLabel, ft as parseKey, gt as weekDays, ht as timeOfDay, i as entriesInDay, it as addDays, j as Page, k as IconButton, l as totalSeconds, lt as formatDuration, mt as startOfWeek, n as appBreakdown, nt as useTasks, o as overlap, ot as dateKey, pt as sameMonth, q as useT, r as dayStats, rt as api, s as progressOnDay, st as dayRange, tt as useIsBoss, u as appColor, ut as monthDays, xt as require_react } from "./index-D9MH1l-E.js";
import { n as ActivityList, t as DayStrip } from "./DayStrip-BcugGOlD.js";
// src/renderer/src/features/stats/strings.ts
var S = defineStrings({
	titleMine: "Mój czas pracy",
	titleBoss: "Czas pracy Kapilota",
	prev: "Poprzedni okres",
	next: "Następny okres",
	weekNo: "Tydzień {n}",
	weekShort: "Tydz. {n}",
	billable: "Czas płatny",
	hoursDecimal: "{h} h do rozliczenia",
	split: "Automatycznie / ręcznie",
	auto: "Automatycznie",
	manual: "Ręcznie",
	manualShare: "{d} ręcznie · {p}%",
	noManual: "Bez wpisów ręcznych",
	earnings: "Zarobek",
	earningsBoss: "Do zapłaty",
	rateLine: "{h} h × {rate}",
	span: "Początek – koniec",
	spanBreaks: "przerwy: {d}",
	spanNoBreaks: "bez przerw",
	timeline: "Oś czasu dnia",
	manualLegend: "Wpis ręczny",
	autoLegend: "Śledzenie automatyczne",
	srcAuto: "Automatycznie",
	srcManual: "Wpis ręczny",
	srcIdle: "Doliczona nieaktywność",
	edited: "Poprawiony ręcznie",
	apps: "Aplikacje",
	appsCount: "Aplikacje · {n}",
	progress: "Zadania i czas pracy",
	taskTime: "{d} pracy",
	taskTimeTotal: "łącznie {d}",
	progressEmpty: "Tego dnia nie odnotowano postępu ani pracy nad zadaniami. Przeciągnij zadanie na timer, żeby liczyć jego czas.",
	done: "Ukończone",
	emptyDayTitle: "Brak zapisanego czasu",
	emptyDayMine: "Tego dnia timer nie był uruchomiony i nie ma wpisów ręcznych.",
	emptyDayBoss: "Tego dnia Kapilot nie rejestrował czasu pracy.",
	emptyPeriodTitle: "Brak danych w tym okresie",
	emptyPeriodBody: "Wybierz inny okres albo wróć do bieżącego.",
	weekTotal: "Suma tygodnia",
	avgPerDay: "Średnio na dzień pracy",
	workedDays: "dni pracy: {n}",
	bestDay: "Najlepszy dzień",
	vsPrev: "Do poprz. tygodnia",
	prevWas: "poprzednio {d}",
	prevNone: "brak danych z poprz. tygodnia",
	hoursPerDay: "Godziny dziennie",
	hoursPerDayHint: "Kliknij słupek, aby zobaczyć szczegóły dnia",
	openDay: "Otwórz dzień: {d}",
	total: "Razem",
	other: "Pozostałe",
	appsWeek: "Aplikacje w tygodniu",
	colApp: "Aplikacja",
	colDays: "Rozkład dni",
	colTotal: "Czas",
	colShare: "Udział",
	hoursUnit: "h",
	monthTotal: "Suma godzin",
	daysWorked: "Dni pracy",
	daysOf: "z {n} dni miesiąca",
	streak: "Najdłuższa seria",
	streakSub: "dni pracy z rzędu",
	days: "dni",
	dayOne: "dzień",
	settlement: "Rozliczenie",
	settlementInProgress: "Miesiąc w toku — stan na teraz",
	exportCsv: "Eksportuj CSV",
	exported: "Zapisano",
	sHours: "Godziny",
	sRate: "Stawka",
	sAmount: "Kwota",
	sPeriod: "Okres",
	sAutoHours: "Godziny automatyczne",
	sManualHours: "Godziny ręczne",
	sWeeks: "Tygodnie",
	sTotal: "Razem do zapłaty",
	sTotalMine: "Razem do wypłaty",
	perHour: "/ h",
	topApps: "Najczęściej używane aplikacje",
	consistency: "Regularność pracy",
	less: "mniej",
	more: "więcej",
	noWork: "Brak pracy"
}, {
	titleMine: "My work time",
	titleBoss: "Kapilot’s work time",
	prev: "Previous period",
	next: "Next period",
	weekNo: "Week {n}",
	weekShort: "Wk {n}",
	billable: "Billable time",
	hoursDecimal: "{h} h billable",
	split: "Automatic / manual",
	auto: "Automatic",
	manual: "Manual",
	manualShare: "{d} manual · {p}%",
	noManual: "No manual entries",
	earnings: "Earnings",
	earningsBoss: "To pay",
	rateLine: "{h} h × {rate}",
	span: "Start – end",
	spanBreaks: "breaks: {d}",
	spanNoBreaks: "no breaks",
	timeline: "Day timeline",
	manualLegend: "Manual entry",
	autoLegend: "Automatic tracking",
	srcAuto: "Automatic",
	srcManual: "Manual entry",
	srcIdle: "Idle time kept",
	edited: "Adjusted by hand",
	apps: "Applications",
	appsCount: "Applications · {n}",
	progress: "Tasks and time",
	taskTime: "{d} of work",
	taskTimeTotal: "{d} in total",
	progressEmpty: "No task progress was recorded on this day.",
	done: "Completed",
	emptyDayTitle: "No time recorded",
	emptyDayMine: "The timer was not running and there are no manual entries for this day.",
	emptyDayBoss: "Kapilot did not record any work time on this day.",
	emptyPeriodTitle: "No data in this period",
	emptyPeriodBody: "Pick another period or jump back to the current one.",
	weekTotal: "Week total",
	avgPerDay: "Average per worked day",
	workedDays: "days worked: {n}",
	bestDay: "Best day",
	vsPrev: "vs previous week",
	prevWas: "previously {d}",
	prevNone: "no data for previous week",
	hoursPerDay: "Hours per day",
	hoursPerDayHint: "Click a bar to open that day",
	openDay: "Open day: {d}",
	total: "Total",
	other: "Other",
	appsWeek: "Applications this week",
	colApp: "Application",
	colDays: "By day",
	colTotal: "Time",
	colShare: "Share",
	hoursUnit: "h",
	monthTotal: "Total hours",
	daysWorked: "Days worked",
	daysOf: "of {n} days in month",
	streak: "Longest streak",
	streakSub: "consecutive working days",
	days: "days",
	dayOne: "day",
	settlement: "Settlement",
	settlementInProgress: "Month in progress — as of now",
	exportCsv: "Export CSV",
	exported: "Saved",
	sHours: "Hours",
	sRate: "Rate",
	sAmount: "Amount",
	sPeriod: "Period",
	sAutoHours: "Automatic hours",
	sManualHours: "Manual hours",
	sWeeks: "Weeks",
	sTotal: "Total to pay",
	sTotalMine: "Total payout",
	perHour: "/ h",
	topApps: "Top applications",
	consistency: "Daily consistency",
	less: "less",
	more: "more",
	noWork: "No work"
});
// src/renderer/src/features/stats/lib.ts
var OTHER = "__other__";
var OTHER_COLOR = "var(--label-3)";
var colorOf = (app) => app === "__other__" ? OTHER_COLOR : appColor(app);
/** Keep the `n` biggest apps, fold the tail into one "Pozostałe" bucket. */
function groupTop(apps, n = 6) {
	if (apps.length <= n + 1) return apps;
	const top = apps.slice(0, n);
	const rest = apps.slice(n).reduce((acc, a) => ({
		app: OTHER,
		seconds: acc.seconds + a.seconds,
		auto: acc.auto + a.auto,
		manual: acc.manual + a.manual
	}), {
		app: OTHER,
		seconds: 0,
		auto: 0,
		manual: 0
	});
	return [...top, rest];
}
/** 24130 → "6:42" — truncates to whole minutes exactly like `formatDuration`, so labels agree everywhere. */
function hm(sec) {
	const m = Math.floor(Math.max(0, Math.round(sec)) / 60);
	return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;
}
/** Billable hours rounded to 1/100 h — the unit everything money-related is computed from. */
var hours2 = (sec) => Math.round(sec / 36) / 100;
/** pl-PL only groups from 5 digits up by default; invoices read better as "7 608,00". */
var GROUP = { useGrouping: "always" };
function fmtNum(n, locale, digits = 2) {
	return n.toLocaleString(locale, {
		minimumFractionDigits: digits,
		maximumFractionDigits: digits,
		...GROUP
	});
}
function fmtMoney(amount, currency, locale) {
	try {
		return new Intl.NumberFormat(locale, {
			style: "currency",
			currency,
			minimumFractionDigits: 2,
			maximumFractionDigits: 2,
			...GROUP
		}).format(amount);
	} catch {
		return `${fmtNum(amount, locale)} ${currency}`;
	}
}
var pct = (part, whole) => whole > 0 ? Math.round(part / whole * 100) : 0;
/**
* Split `totalHundredths` across `parts` proportionally so the rounded pieces add up
* exactly to the total (largest-remainder) — weekly subtotals must sum to the invoice.
*/
function allocate(parts, totalHundredths) {
	const sum = parts.reduce((a, b) => a + b, 0);
	if (sum <= 0) return parts.map(() => 0);
	const raw = parts.map((p) => p / sum * totalHundredths);
	const out = raw.map(Math.floor);
	let left = totalHundredths - out.reduce((a, b) => a + b, 0);
	const order = raw.map((r, i) => [r - Math.floor(r), i]).sort((a, b) => b[0] - a[0]);
	for (const [, i] of order) {
		if (left-- <= 0) break;
		out[i]++;
	}
	return out;
}
function isoWeek(key) {
	const d = parseKey(key);
	const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
	const dow = t.getUTCDay() || 7;
	t.setUTCDate(t.getUTCDate() + 4 - dow);
	const yearStart = Date.UTC(t.getUTCFullYear(), 0, 1);
	return Math.ceil(((t.getTime() - yearStart) / 864e5 + 1) / 7);
}
/** "23–29 lis" / "30 lis – 6 gru" */
function rangeLabel(from, to, locale, withYear = false) {
	const a = parseKey(from);
	const b = parseKey(to);
	const md = (d) => d.toLocaleDateString(locale, {
		day: "numeric",
		month: "short"
	}).replace(".", "");
	const year = withYear ? ` ${b.getFullYear()}` : "";
	if (from === to) return md(a) + year;
	if (a.getMonth() === b.getMonth()) return `${a.getDate()}–${md(b)}${year}`;
	return `${md(a)} – ${md(b)}${year}`;
}
var cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
/** Round an axis maximum up to a clean number of hours and pick a tick step. */
function hourAxis(maxSeconds) {
	const h = Math.max(1, maxSeconds / 3600);
	const step = h <= 4 ? 1 : h <= 10 ? 2 : h <= 16 ? 4 : 6;
	return {
		max: Math.ceil(h / step) * step,
		step
	};
}
// src/renderer/src/features/stats/parts.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
/** Duration as a figure: big digits, small units — "6 h 42 min". */
function Dur({ sec }) {
	const s = Math.max(0, Math.round(sec));
	const h = Math.floor(s / 3600);
	const m = Math.floor(s % 3600 / 60);
	const U = ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "ml-[2px] text-[0.55em] font-medium tracking-normal text-label-2",
		children
	});
	if (h === 0 && m === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [s, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(U, { children: "s" })] });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		h > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [h, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(U, { children: "h" })] }),
		h > 0 && " ",
		(m > 0 || h === 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [h > 0 ? String(m).padStart(2, "0") : m, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(U, { children: "min" })] })
	] });
}
/** Unit suffix for a big figure ("12 dni", "148,25 h"). */
var Unit = ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
	className: "ml-1 text-[0.55em] font-medium tracking-normal text-label-2",
	children
});
function Tile({ label, value, sub, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: cx("min-w-0 px-4 py-3.5", className),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "truncate text-[11px] font-medium tracking-wide text-label-2 uppercase",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "tabular mt-1 truncate font-display text-[26px] leading-tight font-semibold tracking-tight",
				children: value
			}),
			sub && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-0.5 truncate text-[12px] text-label-2",
				children: sub
			})
		]
	});
}
var Tiles = ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: "grid grid-cols-2 gap-3 @2xl:grid-cols-4",
	children
});
function AppChip({ app, size = 10 }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		"aria-hidden": true,
		className: "inline-block shrink-0 rounded-[3px]",
		style: {
			width: size,
			height: size,
			background: colorOf(app)
		}
	});
}
/** 45° hatch used wherever time was entered by hand instead of tracked. */
var HATCH = "repeating-linear-gradient(135deg, transparent 0 3px, color-mix(in srgb, var(--surface) 62%, transparent) 3px 5px)";
/** Two-part meter: tracked automatically vs typed in by hand (hatched). */
function SplitMeter({ auto, manual, className }) {
	if (auto + manual <= 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: cx("h-1.5 rounded-full bg-fill", className) });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cx("flex h-1.5 gap-[2px]", className),
		"aria-hidden": true,
		children: [auto > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "rounded-full bg-accent transition-[flex-grow] duration-700 ease-spring",
			style: {
				flexGrow: auto,
				minWidth: 3
			}
		}), manual > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "rounded-full transition-[flex-grow] duration-700 ease-spring",
			style: {
				flexGrow: manual,
				minWidth: 6,
				background: `repeating-linear-gradient(135deg, transparent 0 3px, color-mix(in srgb, var(--surface) 62%, transparent) 3px 5px), var(--orange)`
			}
		})]
	});
}
function CardTitle({ title, accessory, hint }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-3 flex min-h-7 items-center gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0 flex-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "truncate text-[13px] font-semibold text-label",
				children: title
			}), hint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "truncate text-[11px] text-label-3",
				children: hint
			})]
		}), accessory]
	});
}
/** Width of an element, tracked with ResizeObserver (SVG charts lay out in real pixels). */
function useWidth(initial = 640) {
	const ref = (0, import_react.useRef)(null);
	const [w, setW] = (0, import_react.useState)(initial);
	(0, import_react.useEffect)(() => {
		const el = ref.current;
		if (!el) return;
		setW(el.clientWidth);
		const ro = new ResizeObserver(() => setW(el.clientWidth));
		ro.observe(el);
		return () => ro.disconnect();
	}, []);
	return [ref, w];
}
// src/renderer/src/features/stats/charts/Tip.tsx
var import_react_dom = require_react_dom();
function useTip() {
	const [tip, setTip] = (0, import_react.useState)(null);
	const hide = (0, import_react.useCallback)(() => setTip(null), []);
	const bind = (0, import_react.useCallback)((content) => ({
		onPointerEnter: (e) => setTip({
			x: e.clientX,
			y: e.clientY,
			content
		}),
		onPointerMove: (e) => setTip({
			x: e.clientX,
			y: e.clientY,
			content
		}),
		onPointerLeave: hide,
		onFocus: (e) => {
			const r = e.currentTarget.getBoundingClientRect();
			setTip({
				x: r.left + r.width / 2,
				y: r.top,
				content
			});
		},
		onBlur: hide
	}), [hide]);
	const W = 240;
	return {
		bind,
		node: tip ? (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			role: "tooltip",
			className: "pointer-events-none fixed z-[60] rounded-[10px] bg-surface px-3 py-2 text-[12px] text-label shadow-[0_0_0_0.5px_var(--separator),0_8px_28px_rgba(0,0,0,0.18)]",
			style: {
				maxWidth: W,
				left: Math.min(Math.max(tip.x, 128), innerWidth - W / 2 - 8),
				top: tip.y < 130 ? tip.y + 18 : tip.y - 12,
				transform: tip.y < 130 ? "translate(-50%, 0)" : "translate(-50%, -100%)"
			},
			children: tip.content
		}), document.body) : null,
		hide
	};
}
/** Tooltip row: colour key · label · strong value. */
function TipRow({ color, label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-2 py-[1px]",
		children: [
			color && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "h-[3px] w-2.5 shrink-0 rounded-full",
				style: { background: color }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "min-w-0 flex-1 truncate text-label-2",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "tabular font-semibold",
				children: value
			})
		]
	});
}
// src/renderer/src/features/stats/charts/Timeline.tsx
var HOUR = 36e5;
function Timeline({ entries, day, activeApp, onHoverApp }) {
	const t = useT(S);
	const label = useAppLabel();
	const { bind, node } = useTip();
	const [from, to] = dayRange(day);
	const { blocks, axisFrom, axisTo, ticks } = (0, import_react.useMemo)(() => {
		const blocks = entries.map((e) => ({
			e,
			start: Math.max(e.start, from),
			end: Math.min(e.end, to)
		})).filter((b) => b.end > b.start);
		const first = Math.min(...blocks.map((b) => b.start));
		const last = Math.max(...blocks.map((b) => b.end));
		const axisFrom = from + Math.floor((first - from) / HOUR) * HOUR;
		const axisTo = Math.max(axisFrom + HOUR, from + Math.ceil((last - from) / HOUR) * HOUR);
		const hours = Math.round((axisTo - axisFrom) / HOUR);
		return {
			blocks,
			axisFrom,
			axisTo,
			ticks: Array.from({ length: hours + 1 }, (_, i) => axisFrom + i * HOUR)
		};
	}, [
		entries,
		from,
		to
	]);
	if (!blocks.length) return null;
	const span = axisTo - axisFrom;
	const x = (ts) => (ts - axisFrom) / span * 100;
	const hours = ticks.length - 1;
	const sourceLabel = (e) => e.source === "auto" ? t("srcAuto") : e.source === "manual" ? t("srcManual") : t("srcIdle");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative h-9",
			onPointerLeave: () => onHoverApp(null),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 rounded-[7px] bg-fill-2" }),
				ticks.slice(1, -1).map((ts) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute top-0 bottom-0 w-px bg-[var(--separator)]",
					style: { left: `${x(ts)}%` }
				}, ts)),
				blocks.map(({ e, start, end }) => {
					const manual = e.source !== "auto";
					const dim = activeApp !== null && activeApp !== e.app;
					const color = colorOf(e.app);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						tabIndex: 0,
						role: "img",
						"aria-label": `${label(e.app)}, ${timeOfDay(start)}–${timeOfDay(end)}, ${formatDuration(overlap(e, from, to))}`,
						className: cx("absolute top-[3px] bottom-[3px] rounded-[4px] transition-[opacity,transform] duration-200 hover:z-10 hover:scale-y-[1.12] focus-visible:z-10", dim && "opacity-25"),
						style: {
							left: `${x(start)}%`,
							width: `max(2px, calc(${x(end) - x(start)}% - 1.5px))`,
							background: manual ? `${HATCH}, ${color}` : color,
							boxShadow: manual ? `inset 0 0 0 1.5px ${color}` : void 0
						},
						onMouseEnter: () => onHoverApp(e.app),
						...bind(/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-[150px]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 font-semibold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "h-2 w-2 shrink-0 rounded-[2px]",
										style: { background: color }
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "truncate",
										children: label(e.app)
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "tabular mt-1 flex items-baseline justify-between gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-label-2",
										children: [
											timeOfDay(start),
											"–",
											timeOfDay(end)
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold",
										children: formatDuration(overlap(e, from, to))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-0.5 text-[11px] text-label-2",
									children: [sourceLabel(e), e.edited ? ` · ${t("edited")}` : ""]
								}),
								(e.note || e.title) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-0.5 truncate text-[11px] text-label-3",
									children: e.note || e.title
								})
							]
						}))
					}, e.id);
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "tabular relative mt-1.5 h-4 text-[10.5px] text-label-3",
			children: ticks.map((ts, i) => {
				const step = hours > 12 ? 2 : 1;
				if (i % step !== 0) return null;
				const narrowHide = hours > 6 && i / step % 2 === 1;
				const edge = i === 0 ? "translate-x-0" : i === hours ? "-translate-x-full" : "-translate-x-1/2";
				const h = new Date(ts).getHours();
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: cx("absolute top-0", edge, narrowHide && "hidden @lg:inline"),
					style: { left: `${x(ts)}%` },
					children: i === hours && h === 0 ? "24:00" : `${String(h).padStart(2, "0")}:00`
				}, ts);
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-label-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "inline-flex items-center gap-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2.5 w-4 rounded-[3px] bg-[var(--label-3)]" }), t("autoLegend")]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "inline-flex items-center gap-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "h-2.5 w-4 rounded-[3px]",
					style: {
						background: `${HATCH}, var(--label-3)`,
						boxShadow: "inset 0 0 0 1.5px var(--label-3)"
					}
				}), t("manualLegend")]
			})]
		}),
		node
	] });
}
// src/renderer/src/features/stats/DailyView.tsx
function DailyView() {
	const t = useT(S);
	const locale = useLocale();
	const label = useAppLabel();
	const boss = useIsBoss();
	const day = useApp((s) => s.selectedDay);
	const setDay = useApp((s) => s.setSelectedDay);
	const settings = useApp((s) => s.data.settings);
	const entries = useEntries();
	const tasks = useTasks();
	const [hoverApp, setHoverApp] = (0, import_react.useState)(null);
	const stat = (0, import_react.useMemo)(() => dayStats(entries, [day])[0], [entries, day]);
	const dayEntries = (0, import_react.useMemo)(() => entriesInDay(entries, day), [entries, day]);
	const progress = (0, import_react.useMemo)(() => {
		const [from, to] = dayRange(day);
		const dayTime = /* @__PURE__ */ new Map();
		const allTime = /* @__PURE__ */ new Map();
		for (const e of entries) {
			if (!e.taskId) continue;
			allTime.set(e.taskId, (allTime.get(e.taskId) ?? 0) + Math.max(0, e.end - e.start) / 1e3);
			const s = overlap(e, from, to);
			if (s > 0) dayTime.set(e.taskId, (dayTime.get(e.taskId) ?? 0) + s);
		}
		const rows = progressOnDay(tasks, day).map((p) => ({
			...p,
			seconds: dayTime.get(p.task.id) ?? 0,
			total: allTime.get(p.task.id) ?? 0
		}));
		const seen = new Set(rows.map((r) => r.task.id));
		for (const task of tasks) {
			if (seen.has(task.id) || !(dayTime.get(task.id) ?? 0)) continue;
			rows.push({
				task,
				delta: 0,
				seconds: dayTime.get(task.id),
				total: allTime.get(task.id) ?? 0
			});
		}
		return rows.sort((a, b) => b.seconds - a.seconds || b.delta - a.delta);
	}, [
		tasks,
		day,
		entries
	]);
	const [from, to] = dayRange(day);
	const first = dayEntries.length ? Math.max(from, Math.min(...dayEntries.map((e) => e.start))) : 0;
	const last = dayEntries.length ? Math.min(to, Math.max(...dayEntries.map((e) => e.end))) : 0;
	const breaks = Math.max(0, (last - first) / 1e3 - stat.seconds);
	const h = hours2(stat.seconds);
	const money = (n) => fmtMoney(n, settings.currency, locale);
	const maxApp = stat.apps[0]?.seconds ?? 0;
	const has = stat.seconds > 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DayStrip, {
				value: day,
				onChange: setDay
			}),
			has ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tiles, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
					label: t("billable"),
					value: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dur, { sec: stat.seconds }),
					sub: t("hoursDecimal", { h: fmtNum(h, locale) })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
					label: t("split"),
					value: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						hm(stat.auto),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mx-1.5 font-normal text-label-3",
							children: "/"
						}),
						hm(stat.manual)
					] }),
					sub: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SplitMeter, {
						auto: stat.auto,
						manual: stat.manual,
						className: "mt-1.5 mb-1.5"
					}), stat.manual > 0 ? t("manualShare", {
						d: formatDuration(stat.manual),
						p: pct(stat.manual, stat.seconds)
					}) : t("noManual")] })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
					label: boss ? t("earningsBoss") : t("earnings"),
					value: money(h * settings.hourlyRate),
					sub: t("rateLine", {
						h: fmtNum(h, locale),
						rate: money(settings.hourlyRate)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
					label: t("span"),
					value: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						timeOfDay(first),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mx-[3px] font-normal text-label-3",
							children: "–"
						}),
						last === to ? "24:00" : timeOfDay(last)
					] }),
					sub: breaks >= 60 ? t("spanBreaks", { d: formatDuration(breaks) }) : t("spanNoBreaks")
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "px-4 pt-3.5 pb-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { title: t("timeline") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Timeline, {
					entries: dayEntries,
					day,
					activeApp: hoverApp,
					onHoverApp: setHoverApp
				})]
			})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				icon: "clock",
				title: t("emptyDayTitle"),
				body: boss ? t("emptyDayBoss") : t("emptyDayMine")
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: cx("grid gap-4", has && "@3xl:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]"),
				children: [has && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "px-4 pt-3.5 pb-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { title: t("appsCount", { n: stat.apps.length }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						onPointerLeave: () => setHoverApp(null),
						children: stat.apps.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							onPointerEnter: () => setHoverApp(a.app),
							className: cx("-mx-2 rounded-[8px] px-2 py-2 transition-[background,opacity] duration-200", hoverApp === a.app && "bg-fill-2", hoverApp !== null && hoverApp !== a.app && "opacity-55"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppChip, { app: a.app }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "min-w-0 truncate text-[13px] font-medium",
										children: label(a.app)
									}),
									a.manual > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tag, {
										color: "var(--orange)",
										className: "shrink-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
												name: "hand",
												size: 11
											}),
											t("manual"),
											a.auto > 0 ? ` ${formatDuration(a.manual)}` : ""
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "flex-1" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "tabular shrink-0 text-[13px] font-semibold",
										children: formatDuration(a.seconds)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "tabular w-9 shrink-0 text-right text-[12px] text-label-2",
										children: [pct(a.seconds, stat.seconds), "%"]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-1.5 ml-[18px] flex h-1.5 gap-[2px]",
								children: [a.auto > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "rounded-full transition-[width] duration-700 ease-spring",
									style: {
										width: `${a.auto / maxApp * 100}%`,
										minWidth: 3,
										background: colorOf(a.app)
									}
								}), a.manual > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "rounded-full transition-[width] duration-700 ease-spring",
									style: {
										width: `${a.manual / maxApp * 100}%`,
										minWidth: 6,
										background: `repeating-linear-gradient(135deg, transparent 0 3px, color-mix(in srgb, var(--surface) 62%, transparent) 3px 5px), ${colorOf(a.app)}`
									}
								})]
							})]
						}, a.app))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "self-start px-4 pt-3.5 pb-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { title: t("progress") }), progress.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "pb-1 text-[12px] text-label-3",
						children: t("progressEmpty")
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-0.5",
						children: progress.map(({ task, delta, seconds, total }) => {
							const done = task.completedCount >= task.targetCount;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-center gap-2.5 py-1.5",
								children: [
									delta !== 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "tabular inline-flex h-6 min-w-9 shrink-0 items-center justify-center rounded-[7px] px-1.5 text-[12px] font-semibold",
										style: {
											color: delta > 0 ? "var(--green)" : "var(--red)",
											background: `color-mix(in srgb, ${delta > 0 ? "var(--green)" : "var(--red)"} 14%, transparent)`
										},
										children: delta > 0 ? `+${delta}` : `−${Math.abs(delta)}`
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "inline-flex h-6 min-w-9 shrink-0 items-center justify-center rounded-[7px] bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] text-accent",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
											name: "timer",
											size: 13
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: cx("truncate text-[13px]", done && "text-label-2 line-through decoration-[var(--label-3)]"),
											children: task.title
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "tabular text-[11px] text-label-3",
											children: [
												task.completedCount,
												" / ",
												task.targetCount,
												seconds > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [" · ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"data-testid": "task-day-time",
													className: "font-medium text-accent",
													children: t("taskTime", { d: formatDuration(seconds) })
												})] }),
												total > seconds + 59 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [" · ", t("taskTimeTotal", { d: formatDuration(total) })] })
											]
										})]
									}),
									done && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-green",
										title: t("done"),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
											name: "check",
											size: 13
										}), t("done")]
									})
								]
							}, task.id);
						})
					})]
				})]
			}),
			has && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActivityList, {
				entries: dayEntries,
				from,
				to,
				showEmpty: true
			})
		]
	});
}
// src/renderer/src/features/stats/charts/StackedBars.tsx
var H = 236;
var LEFT = 30;
var GAP = 2;
function StackedBars({ stats, series, onPick }) {
	const t = useT(S);
	const locale = useLocale();
	const label = useAppLabel();
	const { bind, node, hide } = useTip();
	const [ref, width] = useWidth();
	const today = dateKey(Date.now());
	const { max, step } = hourAxis(Math.max(...stats.map((s) => s.seconds)));
	const plotH = 176;
	const slot = Math.max(120, width - LEFT) / stats.length;
	const barW = Math.min(24, Math.max(10, slot * .5));
	const y = (sec) => 202 - sec / 3600 / max * plotH;
	const ticks = Array.from({ length: max / step + 1 }, (_, i) => i * step);
	const name = (app) => app === "__other__" ? t("other") : label(app);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref,
		className: "relative",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
				width,
				height: H,
				className: "block",
				role: "group",
				"aria-label": t("hoursPerDay"),
				children: [ticks.map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
					x1: LEFT,
					x2: width,
					y1: y(h * 3600) + .5,
					y2: y(h * 3600) + .5,
					stroke: "var(--separator)",
					strokeWidth: 1
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("text", {
					x: 22,
					y: y(h * 3600) + 3.5,
					textAnchor: "end",
					className: "tabular fill-[var(--label-3)] text-[10.5px]",
					children: [h, h === max ? ` ${t("hoursUnit")}` : ""]
				})] }, h)), stats.map((s, i) => {
					const cx = LEFT + slot * i + slot / 2;
					const isToday = s.day === today;
					const d = parseKey(s.day);
					const segs = series.map((app) => ({
						app,
						seconds: s.apps.find((a) => a.app === app)?.seconds ?? 0
					}));
					const other = s.seconds - segs.reduce((a, b) => a + b.seconds, 0);
					if (other > .5) segs.push({
						app: OTHER,
						seconds: other
					});
					const live = segs.filter((g) => g.seconds > 0);
					let acc = 0;
					const weekday = cap(d.toLocaleDateString(locale, {
						weekday: "long",
						day: "numeric",
						month: "long"
					}));
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
						className: "group cursor-pointer outline-none",
						tabIndex: 0,
						role: "button",
						"aria-label": `${t("openDay", { d: weekday })} — ${formatDuration(s.seconds)}`,
						onClick: () => {
							hide();
							onPick(s.day);
						},
						onKeyDown: (e) => {
							if (e.key === "Enter" || e.key === " ") {
								e.preventDefault();
								hide();
								onPick(s.day);
							}
						},
						...bind(/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-[170px]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mb-1 font-semibold",
								children: weekday
							}), s.seconds > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [[...live].reverse().map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TipRow, {
								color: colorOf(g.app),
								label: name(g.app),
								value: formatDuration(g.seconds)
							}, g.app)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-1 border-t hairline pt-1",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TipRow, {
									label: t("total"),
									value: formatDuration(s.seconds)
								})
							})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-label-2",
								children: t("noWork")
							})]
						})),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
								x: LEFT + slot * i + 2,
								y: 4,
								width: Math.max(0, slot - 4),
								height: 230,
								rx: 9,
								className: isToday ? "fill-[color-mix(in_srgb,var(--accent)_8%,transparent)] transition-[fill] duration-200 group-hover:fill-[color-mix(in_srgb,var(--accent)_14%,transparent)] group-focus-visible:fill-[color-mix(in_srgb,var(--accent)_14%,transparent)]" : "fill-transparent transition-[fill] duration-200 group-hover:fill-[var(--fill-2)] group-focus-visible:fill-[var(--fill-2)]"
							}),
							live.map((g, k) => {
								const y1 = y(acc);
								acc += g.seconds;
								const y0 = y(acc);
								const top = k === live.length - 1;
								const h = Math.max(1, y1 - y0 - (top ? 0 : GAP));
								const yy = y1 - h;
								const x = cx - barW / 2;
								const r = top ? Math.min(4, h) : 0;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
									fill: colorOf(g.app),
									d: `M${x},${yy + h} V${yy + r} Q${x},${yy} ${x + r},${yy} H${x + barW - r} Q${x + barW},${yy} ${x + barW},${yy + r} V${yy + h} Z`
								}, g.app);
							}),
							s.seconds <= 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
								x: cx - barW / 2,
								y: y(0) - 2,
								width: barW,
								height: 2,
								rx: 1,
								fill: "var(--fill)"
							}),
							s.seconds > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
								x: cx,
								y: y(s.seconds) - 7,
								textAnchor: "middle",
								className: "tabular fill-[var(--label)] text-[11px] font-semibold",
								children: hm(s.seconds)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
								x: cx,
								y: 219,
								textAnchor: "middle",
								className: isToday ? "fill-[var(--accent)] text-[11px] font-semibold" : "fill-[var(--label-2)] text-[11px] font-medium",
								children: cap(d.toLocaleDateString(locale, { weekday: "short" }).replace(".", ""))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
								x: cx,
								y: 232,
								textAnchor: "middle",
								className: isToday ? "tabular fill-[var(--accent)] text-[10.5px]" : "tabular fill-[var(--label-3)] text-[10.5px]",
								children: d.getDate()
							})
						]
					}, s.day);
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 flex flex-wrap gap-x-4 gap-y-1.5 pl-[30px] text-[11.5px] text-label-2",
				children: [...series, ...stats.some((s) => s.apps.some((a) => !series.includes(a.app))) ? [OTHER] : []].map((app) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "h-2.5 w-2.5 rounded-[3px]",
						style: { background: colorOf(app) }
					}), name(app)]
				}, app))
			}),
			node
		]
	});
}
// src/renderer/src/features/stats/WeeklyView.tsx
var TOP_N = 5;
function WeeklyView() {
	const t = useT(S);
	const locale = useLocale();
	const label = useAppLabel();
	const day = useApp((s) => s.selectedDay);
	const setDay = useApp((s) => s.setSelectedDay);
	const setTab = useApp((s) => s.setStatsTab);
	const entries = useEntries();
	const { bind, node } = useTip();
	const today = dateKey(Date.now());
	const days = (0, import_react.useMemo)(() => weekDays(day), [day]);
	const stats = (0, import_react.useMemo)(() => dayStats(entries, days), [entries, days]);
	const from = dayRange(days[0])[0];
	const to = dayRange(days[6])[1];
	const apps = (0, import_react.useMemo)(() => appBreakdown(entries, from, to), [
		entries,
		from,
		to
	]);
	const prev = (0, import_react.useMemo)(() => totalSeconds(entries, dayRange(addDays(days[0], -7))[0], from), [
		entries,
		days,
		from
	]);
	const total = stats.reduce((s, d) => s + d.seconds, 0);
	const worked = stats.filter((d) => d.seconds >= 60);
	const best = stats.reduce((a, b) => b.seconds > a.seconds ? b : a, stats[0]);
	const change = prev > 0 ? (total - prev) / prev * 100 : null;
	const rows = groupTop(apps, 7);
	const series = apps.slice(0, apps.length <= 6 ? apps.length : TOP_N).map((a) => a.app);
	const cellMax = Math.max(1, ...stats.flatMap((d) => d.apps.map((a) => a.seconds)));
	const open = (d) => {
		setDay(d);
		setTab("day");
	};
	const wd = (d, long = false) => cap(parseKey(d).toLocaleDateString(locale, { weekday: long ? "long" : "short" }).replace(".", ""));
	const secondsOn = (app, i) => app === "__other__" ? stats[i].apps.filter((a) => !rows.some((r) => r.app === a.app)).reduce((s, a) => s + a.seconds, 0) : stats[i].apps.find((a) => a.app === app)?.seconds ?? 0;
	if (total <= 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "space-y-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
			icon: "chart",
			title: t("emptyPeriodTitle"),
			body: t("emptyPeriodBody")
		}) })
	});
	const up = (change ?? 0) >= 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tiles, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
					label: t("weekTotal"),
					value: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dur, { sec: total }),
					sub: t("hoursDecimal", { h: fmtNum(hours2(total), locale) })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
					label: t("avgPerDay"),
					value: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dur, { sec: worked.length ? total / worked.length : 0 }),
					sub: t("workedDays", { n: worked.length })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
					label: t("bestDay"),
					value: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dur, { sec: best.seconds }),
					sub: cap(parseKey(best.day).toLocaleDateString(locale, {
						weekday: "long",
						day: "numeric",
						month: "short"
					}))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
					label: t("vsPrev"),
					value: change === null ? "—" : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "inline-flex h-[22px] w-[22px] items-center justify-center rounded-full text-white",
								style: { background: up ? "var(--green)" : "var(--red)" },
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
									width: "12",
									height: "12",
									viewBox: "0 0 12 12",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "2",
									strokeLinecap: "round",
									strokeLinejoin: "round",
									style: { transform: up ? void 0 : "rotate(180deg)" },
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M6 10V2.5M2.5 5.5 6 2l3.5 3.5" })
								})
							}),
							up ? "+" : "−",
							Math.abs(change).toFixed(Math.abs(change) < 10 ? 1 : 0).replace(".", locale.startsWith("pl") ? "," : "."),
							"%"
						]
					}),
					sub: prev > 0 ? t("prevWas", { d: formatDuration(prev) }) : t("prevNone")
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "px-4 pt-3.5 pb-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
					title: t("hoursPerDay"),
					hint: t("hoursPerDayHint")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StackedBars, {
					stats,
					series,
					onPick: open
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "px-4 pt-3.5 pb-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { title: t("appsWeek") }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full border-collapse text-[13px]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "text-[11px] font-medium tracking-wide text-label-3 uppercase",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "w-full pb-1.5 text-left font-medium",
										children: t("colApp")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-3 pb-1.5 font-medium @xl:px-6",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid w-[126px] grid-cols-7 text-[10px] tracking-normal @xl:w-[168px] @xl:text-[11px]",
											"aria-label": t("colDays"),
											children: days.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: d === today ? "text-accent" : void 0,
												children: wd(d).slice(0, 2)
											}, d))
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "min-w-[64px] pb-1.5 text-right font-medium",
										children: t("colTotal")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "min-w-[56px] pb-1.5 pl-2 text-right font-medium",
										children: t("colShare")
									})
								]
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: rows.map((a) => {
								const name = a.app === "__other__" ? t("other") : label(a.app);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "border-t hairline",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "max-w-0 py-2 pr-2",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppChip, { app: a.app }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "truncate font-medium",
														children: name
													}),
													a.manual > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "shrink-0 text-orange",
														title: `${t("manual")}: ${formatDuration(a.manual)}`,
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
															name: "hand",
															size: 12
														})
													})
												]
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-2 @xl:px-6",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "grid h-[22px] w-[126px] grid-cols-7 items-end @xl:w-[168px]",
												children: days.map((d, i) => {
													const sec = secondsOn(a.app, i);
													return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														tabIndex: sec > 0 ? 0 : void 0,
														className: "group flex h-full items-end justify-center outline-none",
														...bind(/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "font-semibold",
															children: name
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "tabular flex justify-between gap-4",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-label-2",
																children: wd(d, true)
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "font-semibold",
																children: sec > 0 ? formatDuration(sec) : "–"
															})]
														})] })),
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "w-[8px] rounded-t-[2.5px] transition-[height,opacity] duration-500 ease-spring group-hover:opacity-70 group-focus-visible:opacity-70 @xl:w-[10px]",
															style: sec > 0 ? {
																height: `${Math.max(12, sec / cellMax * 100)}%`,
																background: colorOf(a.app)
															} : {
																height: 2,
																borderRadius: 1,
																background: "var(--fill)"
															}
														})
													}, d);
												})
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "tabular py-2 pl-2 text-right font-semibold whitespace-nowrap",
											children: [hm(a.seconds), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "ml-0.5 text-[11px] font-medium text-label-3",
												children: "h"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "tabular py-2 text-right text-[12px] text-label-2",
											children: [pct(a.seconds, total), "%"]
										})
									]
								}, a.app);
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tfoot", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-t hairline",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "py-2 font-semibold",
										children: t("total")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "tabular py-2 text-right font-semibold whitespace-nowrap",
										children: [hm(total), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "ml-0.5 text-[11px] font-medium text-label-3",
											children: "h"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "tabular py-2 text-right text-[12px] text-label-2",
										children: "100%"
									})
								]
							}) })
						]
					}),
					node
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActivityList, {
				entries,
				from: dayRange(days[0])[0],
				to: dayRange(days[days.length - 1])[1]
			})
		]
	});
}
// src/renderer/src/features/stats/charts/Heatmap.tsx
/** surface → accent, light → dark; the top step is deepened so white text passes contrast. */
var STEPS = [
	"var(--fill-2)",
	"color-mix(in srgb, var(--accent) 15%, transparent)",
	"color-mix(in srgb, var(--accent) 30%, transparent)",
	"color-mix(in srgb, var(--accent) 50%, transparent)",
	"color-mix(in srgb, var(--accent) 86%, black)"
];
function Heatmap({ month, stats, onPick }) {
	const t = useT(S);
	const locale = useLocale();
	const { bind, node, hide } = useTip();
	const today = dateKey(Date.now());
	const byDay = new Map(stats.map((s) => [s.day, s]));
	const grid = monthGrid(month);
	const cells = grid.filter((_, i) => sameMonth(grid[Math.floor(i / 7) * 7], month) || sameMonth(grid[Math.floor(i / 7) * 7 + 6], month));
	const maxH = Math.max(...stats.map((s) => s.seconds)) / 3600;
	const bin = [
		.5,
		1,
		1.5,
		2,
		2.5,
		3,
		4,
		6
	].find((b) => b * 4 >= maxH) ?? 6;
	const level = (sec) => sec < 60 ? 0 : Math.min(4, Math.floor(sec / 3600 / bin) + 1);
	const weekdays = cells.slice(0, 7).map((d) => cap(parseKey(d).toLocaleDateString(locale, { weekday: "short" }).replace(".", "")));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid grid-cols-7 gap-1 text-center text-[10.5px] font-medium text-label-3 uppercase",
			children: weekdays.map((w) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "pb-1",
				children: w
			}, w))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid grid-cols-7 gap-1",
			children: cells.map((d) => {
				if (!sameMonth(d, month)) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}, d);
				const s = byDay.get(d);
				const sec = s?.seconds ?? 0;
				const lv = level(sec);
				const future = d > today;
				const long = cap(parseKey(d).toLocaleDateString(locale, {
					weekday: "long",
					day: "numeric",
					month: "long"
				}));
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					disabled: future,
					"aria-label": `${long}: ${sec >= 60 ? formatDuration(sec) : t("noWork")}`,
					onClick: () => {
						hide();
						onPick(d);
					},
					className: cx("spring relative flex h-[46px] min-w-0 flex-col justify-between rounded-[8px] px-1.5 py-1 text-left transition-transform hover:scale-[1.06] active:scale-95 disabled:pointer-events-none disabled:opacity-45", lv === 4 ? "text-white" : "text-label", d === today && "shadow-[0_0_0_2px_var(--surface),0_0_0_3.5px_var(--accent)]"),
					style: { background: STEPS[lv] },
					...bind(/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-semibold",
						children: long
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "tabular text-label-2",
						children: sec >= 60 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-label",
							children: formatDuration(sec)
						}), s && s.manual > 0 ? ` · ${t("manual").toLowerCase()} ${formatDuration(s.manual)}` : ""] }) : t("noWork")
					})] })),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: cx("tabular text-[10.5px] leading-none", lv === 4 ? "text-white/85" : lv === 0 ? "text-label-3" : "text-label-2"),
						children: parseKey(d).getDate()
					}), sec >= 60 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "tabular truncate text-[11.5px] leading-none font-semibold",
						children: hm(sec)
					})]
				}, d);
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "tabular mt-3 flex items-center justify-end gap-1.5 text-[10.5px] text-label-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mr-0.5",
					children: "0 h"
				}),
				STEPS.slice(1).map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "h-3 w-5 rounded-[4px]",
						style: { background: c }
					}), i < 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: String(bin * (i + 1)).replace(".", locale.startsWith("pl") ? "," : ".") })]
				}, c)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["h · ", t("more")] })
			]
		}),
		node
	] });
}
// src/renderer/src/features/stats/MonthlyView.tsx
function MonthlyView() {
	const t = useT(S);
	const locale = useLocale();
	const label = useAppLabel();
	const boss = useIsBoss();
	const day = useApp((s) => s.selectedDay);
	const setDay = useApp((s) => s.setSelectedDay);
	const setTab = useApp((s) => s.setStatsTab);
	const settings = useApp((s) => s.data.settings);
	const entries = useEntries();
	const [saved, setSaved] = (0, import_react.useState)(false);
	const month = day.slice(0, 7);
	const days = (0, import_react.useMemo)(() => monthDays(day), [month]);
	const stats = (0, import_react.useMemo)(() => dayStats(entries, days), [entries, days]);
	const from = dayRange(days[0])[0];
	const to = dayRange(days[days.length - 1])[1];
	const apps = (0, import_react.useMemo)(() => appBreakdown(entries, from, to), [
		entries,
		from,
		to
	]);
	const total = stats.reduce((s, d) => s + d.seconds, 0);
	const auto = stats.reduce((s, d) => s + d.auto, 0);
	const worked = stats.filter((d) => d.seconds >= 60).length;
	const streak = longestStreak(stats);
	const inProgress = dateKey(Date.now()).slice(0, 7) === month;
	const totalH = Math.round(total / 36);
	const autoH = Math.min(totalH, Math.round(auto / 36));
	const manualH = totalH - autoH;
	const weeks = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const s of stats) {
			const k = startOfWeek(s.day);
			const w = map.get(k) ?? {
				from: s.day,
				to: s.day,
				seconds: 0
			};
			w.to = s.day;
			w.seconds += s.seconds;
			map.set(k, w);
		}
		return [...map.values()];
	}, [stats]);
	const weekH = allocate(weeks.map((w) => w.seconds), totalH);
	const rate = settings.hourlyRate;
	const money = (n) => fmtMoney(n, settings.currency, locale);
	const hrs = (hundredths) => fmtNum(hundredths / 100, locale);
	const amount = (hundredths) => money(hundredths * rate / 100);
	const monthName = cap(parseKey(day).toLocaleDateString(locale, {
		month: "long",
		year: "numeric"
	}));
	const top = groupTop(apps, 6);
	const open = (d) => {
		setDay(d);
		setTab("day");
	};
	const dayWord = (n) => n === 1 ? t("dayOne") : t("days");
	const exportCsv = async () => {
		const rows = entries.filter((e) => e.end > from && e.start < to);
		if (await api.saveFile(`kapilot-${month}.csv`, "﻿" + toCsv(rows, label))) {
			setSaved(true);
			setTimeout(() => setSaved(false), 2200);
		}
	};
	if (total <= 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
		icon: "chart",
		title: t("emptyPeriodTitle"),
		body: t("emptyPeriodBody")
	}) });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tiles, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
					label: t("monthTotal"),
					value: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dur, { sec: total }),
					sub: t("hoursDecimal", { h: hrs(totalH) })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
					label: t("daysWorked"),
					value: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [worked, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Unit, { children: dayWord(worked) })] }),
					sub: t("daysOf", { n: days.length })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
					label: t("avgPerDay"),
					value: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dur, { sec: worked ? total / worked : 0 }),
					sub: t("workedDays", { n: worked })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tile, {
					label: t("streak"),
					value: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [streak, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Unit, { children: dayWord(streak) })] }),
					sub: t("streakSub")
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "overflow-hidden",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-5 pt-4 pb-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
							title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								t("settlement"),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-normal text-label-2",
									children: ["· ", monthName]
								})
							] }),
							hint: inProgress ? t("settlementInProgress") : void 0,
							accessory: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: saved ? "tinted" : "secondary",
								icon: saved ? "check" : "download",
								onClick: () => void exportCsv(),
								children: saved ? t("exported") : t("exportCsv")
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "tabular flex flex-wrap items-end gap-x-5 gap-y-3 pt-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Figure, {
									label: t("sHours"),
									value: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [hrs(totalH), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Unit, { children: "h" })] })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Op, { children: "×" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Figure, {
									label: t("sRate"),
									value: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [money(rate), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Unit, { children: t("perHour") })] })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Op, { children: "=" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Figure, {
									label: boss ? t("sTotal") : t("sTotalMine"),
									value: amount(totalH),
									hero: true
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid border-t hairline @xl:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SplitRow, {
							chip: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2.5 w-2.5 rounded-[3px] bg-accent" }),
							label: t("sAutoHours"),
							hours: `${hrs(autoH)} h`,
							amount: amount(autoH),
							share: pct(autoH, totalH)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SplitRow, {
							className: "border-t hairline @xl:border-t-0 @xl:border-l",
							chip: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "h-2.5 w-2.5 rounded-[3px]",
								style: {
									background: `${HATCH}, var(--orange)`,
									boxShadow: "inset 0 0 0 1.5px var(--orange)"
								}
							}),
							label: t("sManualHours"),
							hours: `${hrs(manualH)} h`,
							amount: amount(manualH),
							share: pct(manualH, totalH)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "tabular w-full border-collapse border-t hairline text-[13px]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "text-[11px] font-medium tracking-wide text-label-3 uppercase",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-5 pt-3 pb-1.5 text-left font-medium",
										children: t("sWeeks")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "pt-3 pb-1.5 text-right font-medium",
										children: t("sHours")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "w-[34%] px-5 pt-3 pb-1.5 text-right font-medium",
										children: t("sAmount")
									})
								]
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: weeks.map((w, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: weekH[i] === 0 ? "text-label-3" : void 0,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "border-t hairline py-2 pr-2 pl-5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-medium",
											children: rangeLabel(w.from, w.to, locale)
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "ml-2 hidden text-[11.5px] text-label-3 @md:inline",
											children: t("weekShort", { n: isoWeek(w.from) })
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "border-t hairline py-2 text-right",
										children: [hrs(weekH[i]), " h"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "border-t hairline px-5 py-2 text-right font-medium",
										children: amount(weekH[i])
									})
								]
							}, w.from)) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tfoot", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "bg-fill-2 font-semibold",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "border-t hairline py-2.5 pr-2 pl-5",
										children: boss ? t("sTotal") : t("sTotalMine")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "border-t hairline py-2.5 text-right",
										children: [hrs(totalH), " h"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "border-t hairline px-5 py-2.5 text-right",
										children: amount(totalH)
									})
								]
							}) })
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 @3xl:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "px-4 pt-3.5 pb-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { title: t("topApps") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", { children: top.map((a, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center gap-2.5 py-[7px]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "tabular w-3 shrink-0 text-right text-[11px] text-label-3",
							children: a.app === "__other__" ? "" : i + 1
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppChip, { app: a.app }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "min-w-0 flex-1 truncate text-[13px] font-medium",
										children: a.app === "__other__" ? t("other") : label(a.app)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "tabular shrink-0 text-[13px] font-semibold",
										children: formatDuration(a.seconds)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "tabular w-9 shrink-0 text-right text-[12px] text-label-2",
										children: [pct(a.seconds, total), "%"]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-1.5 h-1.5 rounded-full transition-[width] duration-700 ease-spring",
								style: {
									width: `${a.seconds / top.reduce((m, x) => Math.max(m, x.seconds), 1) * 100}%`,
									minWidth: 3,
									background: colorOf(a.app)
								}
							})]
						})]
					}, a.app)) })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "self-start px-4 pt-3.5 pb-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { title: t("consistency") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heatmap, {
						month: day,
						stats,
						onPick: open
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActivityList, {
				entries,
				from: dayRange(days[0])[0],
				to: dayRange(days[days.length - 1])[1]
			})
		]
	});
}
function Figure({ label, value, hero }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-w-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "text-[11px] font-medium tracking-wide text-label-2 uppercase",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: hero ? "mt-0.5 font-display text-[34px] leading-none font-semibold tracking-tight text-label" : "mt-0.5 font-display text-[24px] leading-none font-semibold tracking-tight text-label",
			children: value
		})]
	});
}
var Op = ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
	"aria-hidden": true,
	className: "pb-[1px] font-display text-[20px] leading-none font-light text-label-3",
	children
});
function SplitRow({ chip, label, hours, amount, share, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `flex items-center gap-2.5 px-5 py-3 ${className ?? ""}`,
		children: [
			chip,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "truncate text-[13px] font-medium",
					children: label
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "tabular text-[11.5px] text-label-2",
					children: [share, "%"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "tabular text-right",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-[13px] font-semibold",
					children: hours
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-[11.5px] text-label-2",
					children: amount
				})]
			})
		]
	});
}
// src/renderer/src/features/stats/StatsView.tsx
function shiftMonth(key, n) {
	const d = parseKey(key);
	const target = new Date(d.getFullYear(), d.getMonth() + n, 1);
	const last = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
	target.setDate(Math.min(d.getDate(), last));
	return dateKey(target);
}
function StatsView() {
	const t = useT(S);
	const c = useT(core);
	const locale = useLocale();
	const boss = useIsBoss();
	const tab = useApp((s) => s.statsTab);
	const setTab = useApp((s) => s.setStatsTab);
	const day = useApp((s) => s.selectedDay);
	const setDay = useApp((s) => s.setSelectedDay);
	const hasData = useApp((s) => !!s.data);
	const today = dateKey(useNow(3e4));
	const shift = (dir) => tab === "day" ? addDays(day, dir) : tab === "week" ? addDays(day, 7 * dir) : shiftMonth(day, dir);
	const periodStart = (d) => tab === "day" ? d : tab === "week" ? weekDays(d)[0] : monthDays(d)[0];
	const canNext = periodStart(shift(1)) <= today;
	const isCurrent = periodStart(day) === periodStart(today);
	const go = (dir) => {
		const next = shift(dir);
		setDay(next > today ? today : next);
	};
	const d = parseKey(day);
	const week = weekDays(day);
	const short = tab === "day" ? cap(d.toLocaleDateString(locale, {
		weekday: "short",
		day: "numeric",
		month: "short"
	})) : tab === "week" ? rangeLabel(week[0], week[6], locale) : cap(d.toLocaleDateString(locale, {
		month: "long",
		year: "numeric"
	}));
	const long = tab === "day" ? cap(d.toLocaleDateString(locale, {
		weekday: "long",
		day: "numeric",
		month: "long",
		year: "numeric"
	})) : tab === "week" ? `${t("weekNo", { n: isoWeek(day) })} · ${rangeLabel(week[0], week[6], locale, true)}` : rangeLabel(monthDays(day)[0], monthDays(day).at(-1), locale, true);
	const nav = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
				icon: "chevronLeft",
				label: t("prev"),
				onClick: () => go(-1)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "tabular min-w-[104px] px-1 text-center text-[13px] font-medium max-[1279px]:min-[1101px]:hidden",
				"aria-live": "polite",
				children: short
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
				icon: "chevronRight",
				label: t("next"),
				disabled: !canNext,
				onClick: () => go(1)
			})
		]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
		size: "sm",
		disabled: isCurrent,
		onClick: () => setDay(today),
		children: c("today")
	})] });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Page, {
		title: boss ? t("titleBoss") : t("titleMine"),
		subtitle: long,
		toolbar: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Segmented, {
			className: "w-[232px] max-[1100px]:w-[200px]",
			value: tab,
			onChange: setTab,
			options: [
				{
					value: "day",
					label: c("day")
				},
				{
					value: "week",
					label: c("week")
				},
				{
					value: "month",
					label: c("month")
				}
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex items-center gap-2 max-[1100px]:hidden",
			children: nav
		})] }),
		children: hasData && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "@container",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-3 flex items-center justify-between min-[1101px]:hidden",
				children: nav
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "animate-in",
				children: tab === "day" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DailyView, {}) : tab === "week" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WeeklyView, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MonthlyView, {})
			}, tab)]
		})
	});
}
export { StatsView as default };
