import { $ as useApp, C as sanitizeHtml, D as EmptyState, E as Card, F as Sheet, G as defineStrings, H as require_jsx_runtime, I as Tag, J as useNow, K as useLocale, M as PriorityDot, O as Field, P as Segmented, R as TextField, S as isEmptyHtml, St as __toESM, T as Button, U as cx, V as Icon, W as core, Y as useDraft, _ as RichEditor, at as combine, b as R, dt as monthGrid, ft as parseKey, g as unpackNotes, gt as weekDays, h as toHref, it as addDays, j as Page, k as IconButton, m as packNotes, nt as useTasks, ot as dateKey, pt as sameMonth, q as useT, v as RichView, x as escapeText, xt as require_react, y as startDrag, z as Avatar } from "./index-D9MH1l-E.js";
// src/renderer/src/features/calendar/model.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var CATEGORIES = [
	"publication",
	"deadline",
	"task"
];
var PLATFORMS = [
	"YouTube",
	"Shorts",
	"Reels",
	"TikTok"
];
var CATEGORY = {
	publication: {
		color: "var(--purple)",
		icon: "film"
	},
	deadline: {
		color: "var(--red)",
		icon: "flag"
	},
	task: {
		color: "var(--blue)",
		icon: "check"
	}
};
var EMPTY_QUICK = {
	title: "",
	category: "publication",
	time: "",
	platform: "YouTube",
	script: "",
	files: ""
};
var DRAFT = {
	day: "calendar.day",
	month: "calendar.month",
	view: "calendar.view",
	quick: "calendar.quick",
	edit: "calendar.edit"
};
function draftFromEvent(e) {
	const l = unpackNotes(e.notes);
	return {
		id: e.id,
		title: e.title,
		date: e.date,
		time: e.time ?? "",
		category: e.category,
		platform: e.platform ?? "",
		notes: l.rich ?? (l.notes ? escapeText(l.notes) : ""),
		script: l.script,
		files: l.files
	};
}
function blankDraft(date) {
	return {
		id: null,
		title: "",
		date,
		time: "",
		category: "publication",
		platform: "YouTube",
		notes: "",
		script: "",
		files: ""
	};
}
var monthKey = (key) => `${key.slice(0, 7)}-01`;
function addMonths(key, n) {
	const [y, m] = key.split("-").map(Number);
	const d = new Date(y, m - 1 + n, 1);
	return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-01`;
}
var HOUR = 36e5;
/** Open deadlines that are past due or due within 48 h get an urgency marker. */
function urgencyOf(e, now) {
	if (e.category !== "deadline" || e.done) return null;
	const diff = combine(e.date, e.time ?? "23:59") - now;
	if (diff < 0) return { kind: "overdue" };
	if (diff <= 48 * HOUR) return {
		kind: "soon",
		hours: Math.round(diff / HOUR)
	};
	return null;
}
var capitalize = (s) => s.charAt(0).toLocaleUpperCase() + s.slice(1);
var lowerFirst = (s) => s.charAt(0).toLocaleLowerCase() + s.slice(1);
/** Polish plural form picker: 1 → one, 2–4 (not 12–14) → few, else many. */
function pluralKey(n) {
	if (n === 1) return "count_one";
	const d = n % 10;
	const h = n % 100;
	return d >= 2 && d <= 4 && !(h >= 12 && h <= 14) ? "count_few" : "count_many";
}
// src/renderer/src/features/calendar/strings.ts
var S = defineStrings({
	title: "Kalendarz",
	viewMonth: "Miesiąc",
	viewAgenda: "Agenda",
	prevMonth: "Poprzedni miesiąc",
	nextMonth: "Następny miesiąc",
	newEvent: "Nowe wydarzenie",
	editEvent: "Edytuj wydarzenie",
	cat_publication: "Publikacja",
	cat_deadline: "Deadline",
	cat_task: "Zadanie",
	more: "+{n} więcej",
	tomorrow: "Jutro",
	yesterday: "Wczoraj",
	noEvents: "Nic zaplanowanego",
	noEventsHint: "Dodaj publikację, deadline albo zadanie poniżej.",
	fromTaskList: "Z listy zadań",
	taskDue: "Termin zadania",
	quickPlaceholder: "Nowe wydarzenie…",
	fieldTitle: "Tytuł",
	fieldDate: "Data",
	fieldTime: "Godzina",
	fieldCategory: "Kategoria",
	fieldPlatform: "Platforma",
	fieldNotes: "Notatki",
	resizePanel: "Przeciągnij, aby poszerzyć (dwuklik — normalna szerokość)",
	fieldScript: "Link do scenariusza",
	fieldFiles: "Link do plików",
	scriptPlaceholder: "https://docs.google.com/…",
	filesPlaceholder: "https://drive.google.com/… albo H:\\Mój dysk\\…",
	linksHint: "Wklej link albo ścieżkę do folderu — w kalendarzu otworzysz je jednym kliknięciem.",
	openScript: "Scenariusz",
	openFiles: "Pliki",
	badLink: "To nie wygląda na link ani ścieżkę",
	titlePlaceholder: "Np. Premiera odcinka",
	notesPlaceholder: "Szczegóły, linki, ustalenia…",
	clearTime: "Usuń godzinę",
	markDone: "Oznacz jako zrobione",
	markUndone: "Oznacz jako niezrobione",
	done: "Zrobione",
	allDay: "Cały dzień",
	overdue: "Zaległe",
	overdueTag: "Po terminie",
	dueInHours: "Za {n} h",
	dueSoon: "Za chwilę",
	dueTomorrow: "Jutro",
	upcoming: "Najbliższe 60 dni",
	agendaEmpty: "Czysty kalendarz",
	agendaEmptyBody: "W ciągu najbliższych 60 dni nic nie zaplanowano.",
	count_one: "{n} pozycja",
	count_few: "{n} pozycje",
	count_many: "{n} pozycji"
}, {
	title: "Calendar",
	viewMonth: "Month",
	viewAgenda: "Agenda",
	prevMonth: "Previous month",
	nextMonth: "Next month",
	newEvent: "New event",
	editEvent: "Edit event",
	cat_publication: "Publication",
	cat_deadline: "Deadline",
	cat_task: "Task",
	more: "+{n} more",
	tomorrow: "Tomorrow",
	yesterday: "Yesterday",
	noEvents: "Nothing scheduled",
	noEventsHint: "Add a publication, deadline or task below.",
	fromTaskList: "From the task list",
	taskDue: "Task due",
	quickPlaceholder: "New event…",
	fieldTitle: "Title",
	fieldDate: "Date",
	fieldTime: "Time",
	fieldCategory: "Category",
	fieldPlatform: "Platform",
	fieldNotes: "Notes",
	resizePanel: "Drag to widen (double-click — normal width)",
	fieldScript: "Script link",
	fieldFiles: "Files link",
	scriptPlaceholder: "https://docs.google.com/…",
	filesPlaceholder: "https://drive.google.com/… or H:\\My Drive\\…",
	linksHint: "Paste a link or a folder path — open it from the calendar in one click.",
	openScript: "Script",
	openFiles: "Files",
	badLink: "This does not look like a link or a path",
	titlePlaceholder: "E.g. Episode premiere",
	notesPlaceholder: "Details, links, decisions…",
	clearTime: "Clear time",
	markDone: "Mark as done",
	markUndone: "Mark as not done",
	done: "Done",
	allDay: "All day",
	overdue: "Overdue",
	overdueTag: "Overdue",
	dueInHours: "In {n} h",
	dueSoon: "Any minute",
	dueTomorrow: "Tomorrow",
	upcoming: "Next 60 days",
	agendaEmpty: "All clear",
	agendaEmptyBody: "Nothing is scheduled for the next 60 days.",
	count_one: "{n} item",
	count_few: "{n} items",
	count_many: "{n} items"
});
// src/renderer/src/features/calendar/MonthGrid.tsx
var import_jsx_runtime = require_jsx_runtime();
var MAX_LINES = 3;
var FADE = {
	maskImage: "linear-gradient(to right, #000 calc(100% - 10px), transparent)",
	WebkitMaskImage: "linear-gradient(to right, #000 calc(100% - 10px), transparent)"
};
function EventPill({ event }) {
	const color = CATEGORY[event.category].color;
	const deadline = event.category === "deadline";
	const done = !!event.done;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cx("flex h-[18px] min-w-0 items-center gap-1 rounded-[5px] px-1 text-[11px] leading-none transition-opacity", deadline ? "font-semibold" : "font-medium", done && "opacity-45"),
		style: deadline && !done ? {
			background: color,
			color: "#fff"
		} : {
			background: `color-mix(in srgb, ${color} 14%, transparent)`,
			color: `color-mix(in srgb, ${color} 62%, var(--label))`
		},
		children: [
			deadline ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
				name: "flag",
				size: 10,
				strokeWidth: 2.4,
				className: "shrink-0"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "h-[6px] w-[6px] shrink-0 rounded-full",
				style: { background: color }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				style: FADE,
				className: cx("min-w-0 flex-1 overflow-hidden whitespace-nowrap", done && "line-through"),
				children: event.title
			}),
			event.time && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "tabular hidden shrink-0 text-[10px] font-normal opacity-70 @[640px]:inline",
				children: event.time
			})
		]
	});
}
function TaskMarker({ task }) {
	const complete = task.completedCount >= task.targetCount;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-[18px] min-w-0 items-center gap-1 px-1 text-[11px] leading-none text-label-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cx("h-[7px] w-[7px] shrink-0 rounded-[2.5px] border border-label-3", complete && "bg-label-3") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			style: FADE,
			className: cx("min-w-0 flex-1 overflow-hidden whitespace-nowrap", complete && "text-label-3 line-through"),
			children: task.title
		})]
	});
}
/** Monday-first 6×7 month grid in the spirit of Calendar on macOS; collapses to dots when narrow. */
function MonthGrid({ month, selected, today, locale, eventsByDay, tasksByDay, onSelect, onActivate, onScrollMonth }) {
	const t = useT(S);
	const days = (0, import_react.useMemo)(() => monthGrid(month), [month]);
	const weekdays = (0, import_react.useMemo)(() => weekDays(today).map((k) => parseKey(k).toLocaleDateString(locale, { weekday: "short" })), [today, locale]);
	const ref = (0, import_react.useRef)(null);
	const cb = (0, import_react.useRef)(onScrollMonth);
	cb.current = onScrollMonth;
	const [dir, setDir] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		const el = ref.current;
		if (!el) return;
		let acc = 0;
		let lastEvent = 0;
		let stepAt = -1e9;
		let resetT;
		const onWheel = (e) => {
			if (!cb.current || e.ctrlKey) return;
			const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : 0;
			if (!delta) return;
			e.preventDefault();
			const now = performance.now();
			const gap = now - lastEvent;
			lastEvent = now;
			if (now - stepAt < 1500 && gap < 150) return;
			acc += e.deltaMode === 1 ? delta * 40 : delta;
			clearTimeout(resetT);
			resetT = setTimeout(() => acc = 0, 200);
			if (Math.abs(acc) < 50) return;
			const d = acc > 0 ? 1 : -1;
			acc = 0;
			stepAt = now;
			setDir(d);
			cb.current(d);
		};
		el.addEventListener("wheel", onWheel, { passive: false });
		return () => {
			el.removeEventListener("wheel", onWheel);
			clearTimeout(resetT);
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		ref,
		className: "@container overflow-hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid grid-cols-7 border-b hairline",
			children: weekdays.map((w, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: cx("truncate px-2 py-[7px] text-right text-[11px] font-medium", i >= 5 ? "text-label-3" : "text-label-2"),
				children: w
			}, i))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			role: "grid",
			className: cx("grid grid-cols-7", dir === 1 ? "animate-month-next" : dir === -1 ? "animate-month-prev" : "animate-fade"),
			children: days.map((day, i) => {
				const date = parseKey(day);
				const inMonth = sameMonth(day, month);
				const isToday = day === today;
				const isSelected = day === selected;
				const events = eventsByDay.get(day) ?? [];
				const tasks = tasksByDay.get(day) ?? [];
				const total = events.length + tasks.length;
				const visible = total > MAX_LINES ? 2 : total;
				const shownEvents = events.slice(0, visible);
				const shownTasks = tasks.slice(0, Math.max(0, visible - shownEvents.length));
				const first = date.getDate() === 1;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					role: "gridcell",
					tabIndex: 0,
					"aria-selected": isSelected,
					"aria-label": date.toLocaleDateString(locale, {
						weekday: "long",
						day: "numeric",
						month: "long"
					}),
					"data-day": day,
					onClick: () => onSelect(day),
					onDoubleClick: () => onActivate(day),
					onKeyDown: (e) => {
						if (e.key === "Enter") {
							e.preventDefault();
							onActivate(day);
						}
						if (e.key === " ") {
							e.preventDefault();
							onSelect(day);
						}
					},
					className: cx("relative min-h-[58px] min-w-0 cursor-default border-r border-b hairline p-1 transition-colors duration-200 outline-none @[440px]:min-h-[104px]", "focus-visible:shadow-[inset_0_0_0_2px_color-mix(in_srgb,var(--accent)_55%,transparent)]", i % 7 === 6 && "border-r-0", i >= 35 && "border-b-0", isSelected ? "bg-[color-mix(in_srgb,var(--accent)_9%,transparent)]" : cx(i % 7 >= 5 && "bg-surface-2", "hover:bg-fill-2")),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex h-[22px] items-center justify-center gap-1 @[440px]:justify-end",
							children: [first && !isToday && !isSelected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden text-[11px] text-label-2 @[440px]:inline",
								children: date.toLocaleDateString(locale, { month: "short" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: cx("tabular spring inline-flex h-[22px] min-w-[22px] items-center justify-center rounded-full px-1 text-[12px] transition-[background,color]", isToday ? "bg-red font-semibold text-white" : isSelected ? "bg-label font-semibold text-surface" : inMonth ? "text-label" : "text-label-3"),
								children: date.getDate()
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: cx("mt-0.5 hidden space-y-[2px] @[440px]:block", !inMonth && "opacity-50"),
							children: [
								shownEvents.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EventPill, { event: e }, e.id)),
								shownTasks.map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TaskMarker, { task: x }, x.id)),
								total > visible && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "truncate px-1 text-[10.5px] leading-[16px] font-medium text-label-3",
									children: t("more", { n: total - visible })
								})
							]
						}),
						total > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: cx("mt-1.5 flex flex-wrap justify-center gap-[3px] @[440px]:hidden", !inMonth && "opacity-50"),
							children: [events.slice(0, 4).map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: cx("h-[5px] w-[5px] rounded-full", e.done && "opacity-40"),
								style: { background: CATEGORY[e.category].color }
							}, e.id)), tasks.length > 0 && events.length < 4 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-[5px] w-[5px] rounded-[1.5px] border border-label-3" })]
						})
					]
				}, day);
			})
		}, month)]
	});
}
// src/renderer/src/features/calendar/fields.tsx
function CategoryPicker({ value, onChange, size = "sm" }) {
	const t = useT(S);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Segmented, {
		size,
		value,
		onChange,
		options: CATEGORIES.map((c) => ({
			value: c,
			label: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "inline-flex items-center justify-center gap-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "h-[7px] w-[7px] shrink-0 rounded-full",
					style: { background: CATEGORY[c].color }
				}), t(`cat_${c}`)]
			})
		}))
	});
}
/** Toggle chips — clicking the active platform clears it (platform is optional). */
function PlatformPicker({ value, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex flex-wrap gap-1",
		role: "radiogroup",
		children: PLATFORMS.map((p) => {
			const on = p === value;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				role: "radio",
				"aria-checked": on,
				onClick: () => onChange(on ? "" : p),
				className: cx("h-6 rounded-full px-2.5 text-[11.5px] font-medium transition-[background,color,transform] duration-200 active:scale-95", on ? "text-purple" : "bg-fill-2 text-label-2 hover:bg-fill hover:text-label"),
				style: on ? { background: "color-mix(in srgb, var(--purple) 16%, transparent)" } : void 0,
				children: p
			}, p);
		})
	});
}
function TimeField({ value, onChange, label, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
		type: "time",
		"aria-label": label,
		title: label,
		value,
		onChange: (e) => onChange(e.target.value),
		className: cx("tabular !w-[104px] shrink-0", !value && "text-label-3", className)
	});
}
/** Round check control tinted with the category colour. */
function DoneToggle({ done, color, label, onToggle }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		role: "checkbox",
		"aria-checked": done,
		"aria-label": label,
		title: label,
		onClick: (e) => {
			e.stopPropagation();
			onToggle();
		},
		className: "spring mt-px inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full text-white transition-[background,box-shadow,transform] active:scale-90",
		style: {
			background: done ? color : "transparent",
			boxShadow: `inset 0 0 0 1.5px ${done ? color : `color-mix(in srgb, ${color} 65%, transparent)`}`
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
			name: "check",
			size: 11,
			strokeWidth: 2.6,
			className: cx("spring transition-[opacity,transform]", done ? "scale-100 opacity-100" : "scale-50 opacity-0")
		})
	});
}
// src/renderer/src/features/calendar/EventRow.tsx
function UrgencyTag({ event, now }) {
	const t = useT(S);
	const u = urgencyOf(event, now);
	if (!u) return null;
	if (u.kind === "overdue") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tag, {
		color: "var(--red)",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
			name: "alert",
			size: 11,
			strokeWidth: 2
		}), t("overdueTag")]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tag, {
		color: "var(--orange)",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
			name: "bolt",
			size: 11,
			strokeWidth: 2
		}), u.hours < 1 ? t("dueSoon") : t("dueInHours", { n: u.hours })]
	});
}
/** One calendar item: done toggle, title, category tag, time/platform, notes and authorship. */
function EventRow({ event, now, dateLabel, onEdit }) {
	const t = useT(S);
	const c = useT(core);
	const dispatch = useApp((s) => s.dispatch);
	const cat = CATEGORY[event.category];
	const done = !!event.done;
	const deadline = event.category === "deadline";
	const edited = event.updatedAt > event.createdAt;
	const links = unpackNotes(event.notes);
	const meta = [
		dateLabel,
		event.time,
		event.category === "publication" ? event.platform : void 0
	].filter(Boolean);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "group relative flex gap-2.5 px-4 py-3",
		onDoubleClick: () => onEdit(event),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DoneToggle, {
				done,
				color: cat.color,
				label: done ? t("markUndone") : t("markDone"),
				onToggle: () => void dispatch({
					type: "event/update",
					id: event.id,
					patch: { done: !done }
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 flex-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: cx("pr-12 text-[13px] leading-[18px] break-words transition-colors", deadline ? "font-semibold" : "font-medium", done && "text-label-3 line-through"),
						children: event.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: cx("mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-1 transition-opacity", done && "opacity-55"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tag, {
								color: cat.color,
								children: [deadline && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
									name: "flag",
									size: 11,
									strokeWidth: 2.2
								}), t(`cat_${event.category}`)]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UrgencyTag, {
								event,
								now
							}),
							meta.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "tabular text-[11.5px] text-label-2",
								children: meta.join(" · ")
							})
						]
					}),
					(links.script || links.files) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-2 flex flex-wrap gap-1.5",
						children: [links.script && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LinkChip, {
							icon: "doc",
							label: t("openScript"),
							link: links.script
						}), links.files && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LinkChip, {
							icon: "folder",
							label: t("openFiles"),
							link: links.files
						})]
					}),
					links.rich && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RichView, {
						html: links.rich,
						className: "mt-1.5 !text-[12.5px] text-label-2"
					}),
					links.notes && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1.5 text-[12px] leading-snug break-words whitespace-pre-wrap text-label-2",
						children: links.notes
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-2 flex items-start gap-1.5 text-[11px] leading-[14px] text-label-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
							who: event.createdBy,
							size: 14
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "min-w-0",
							children: [c("createdBy", { who: c(event.createdBy) }), edited && ` · ${lowerFirst(c("updatedBy", { who: c(event.updatedBy) }))}`]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute top-2 right-2.5 flex opacity-0 transition-opacity duration-200 group-focus-within:opacity-100 group-hover:opacity-100",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
					icon: "pencil",
					label: c("edit"),
					size: 24,
					onClick: () => onEdit(event)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
					icon: "trash",
					label: c("delete"),
					size: 24,
					className: "hover:text-red",
					onClick: () => void dispatch({
						type: "event/delete",
						id: event.id
					})
				})]
			})
		]
	});
}
/** Read-only marker for a task-list item that is due on this day. */
function TaskDueRow({ task }) {
	const complete = task.completedCount >= task.targetCount;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-2.5 px-4 py-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "flex w-[18px] shrink-0 justify-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PriorityDot, {
					priority: task.priority,
					size: 8
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: cx("min-w-0 flex-1 truncate text-[12.5px]", complete ? "text-label-3 line-through" : "text-label-2"),
				children: task.title
			}),
			task.targetCount > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "tabular shrink-0 text-[11px] text-label-3",
				children: [
					task.completedCount,
					"/",
					task.targetCount
				]
			}) : complete && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
				name: "check",
				size: 12,
				className: "shrink-0 text-label-3"
			})
		]
	});
}
/** Opens in the default browser / Explorer (Electron routes target=_blank to the OS). */
function LinkChip({ icon, label, link }) {
	const href = toHref(link);
	const cls = "inline-flex h-6 max-w-full items-center gap-1.5 rounded-[7px] px-2 text-[11.5px] font-medium transition-[transform,background] active:scale-[0.97]";
	if (!href) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: cx(cls, "bg-fill-2 text-label-2"),
		title: link,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
			name: icon,
			size: 12
		}), label]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
		href,
		target: "_blank",
		rel: "noreferrer",
		title: link,
		onDoubleClick: (e) => e.stopPropagation(),
		className: cx(cls, "bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] text-accent hover:bg-[color-mix(in_srgb,var(--accent)_20%,transparent)]"),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
				name: icon,
				size: 12
			}),
			label,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
				name: "chevronRight",
				size: 10,
				className: "opacity-60"
			})
		]
	});
}
// src/renderer/src/features/calendar/QuickCreate.tsx
var QUICK_INPUT_ID = "calendar-quick-title";
/** Focus the inline composer (toolbar "+", double-click on a day cell). */
function focusQuickCreate() {
	requestAnimationFrame(() => {
		const el = document.getElementById(QUICK_INPUT_ID);
		el?.focus();
		el?.scrollIntoView({
			block: "nearest",
			behavior: "smooth"
		});
	});
}
/** Inline composer in the day panel. Its input lives in a draft, so a live UI update never loses it. */
function QuickCreate({ day, onAdded }) {
	const t = useT(S);
	const c = useT(core);
	const r = useT(R);
	const dispatch = useApp((s) => s.dispatch);
	const [q, setQ] = useDraft(DRAFT.quick, EMPTY_QUICK);
	const patch = (p) => setQ((prev) => ({
		...prev,
		...p
	}));
	const publication = q.category === "publication";
	const valid = q.title.trim().length > 0;
	const submit = (e) => {
		e.preventDefault();
		if (!valid) return;
		dispatch({
			type: "event/add",
			title: q.title,
			date: day,
			time: q.time || void 0,
			category: q.category,
			platform: publication ? q.platform || void 0 : void 0,
			notes: packNotes({
				notes: "",
				script: publication ? q.script ?? "" : "",
				files: publication ? q.files ?? "" : "",
				rich: isEmptyHtml(q.note) ? void 0 : sanitizeHtml(q.note)
			})
		});
		patch({
			title: "",
			time: "",
			script: "",
			files: "",
			note: "",
			noteOpen: false
		});
		onAdded?.();
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: submit,
		className: "space-y-2 border-t hairline bg-surface-2 p-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
					id: QUICK_INPUT_ID,
					value: q.title,
					placeholder: t("quickPlaceholder"),
					"aria-label": t("newEvent"),
					autoComplete: "off",
					onChange: (e) => patch({ title: e.target.value })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					variant: "primary",
					icon: "plus",
					disabled: !valid,
					"aria-label": c("add"),
					title: c("add"),
					className: "w-8 shrink-0 !px-0"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryPicker, {
				value: q.category,
				onChange: (category) => patch({ category })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-x-2 gap-y-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TimeField, {
					value: q.time,
					onChange: (time) => patch({ time }),
					label: t("fieldTime"),
					className: "!h-7 !text-[12px]"
				}), publication && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlatformPicker, {
					value: q.platform,
					onChange: (platform) => patch({ platform })
				})]
			}),
			publication && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "animate-in space-y-1.5",
				children: [[
					"script",
					"doc",
					t("fieldScript")
				], [
					"files",
					"folder",
					t("fieldFiles")
				]].map(([key, icon, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
						name: icon,
						size: 13,
						className: "pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-label-3"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
						value: q[key] ?? "",
						placeholder: label,
						"aria-label": label,
						autoComplete: "off",
						spellCheck: false,
						className: "!h-7 !pl-7 !text-[12px]",
						onChange: (e) => patch({ [key]: e.target.value })
					})]
				}, key))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RichEditor, {
				value: q.note ?? "",
				onChange: (note) => patch({ note }),
				placeholder: r("notePlaceholder"),
				minHeight: 56,
				testid: "quick-note"
			})
		]
	});
}
// src/renderer/src/features/calendar/DayPanel.tsx
/** Inspector for the selected date: everything on that day + inline quick-create. */
function DayPanel({ day, today, now, locale, events, tasks, onEdit, onAdded }) {
	const t = useT(S);
	const c = useT(core);
	const date = parseKey(day);
	const isToday = day === today;
	const relative = isToday ? c("today") : day === addDays(today, 1) ? t("tomorrow") : day === addDays(today, -1) ? t("yesterday") : null;
	const total = events.length + tasks.length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "animate-fade flex items-center gap-3 px-4 pt-3.5 pb-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: cx("tabular font-display text-[32px] leading-none font-semibold tracking-tight", isToday && "text-red"),
					children: date.getDate()
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "truncate text-[13px] leading-tight font-semibold",
						children: [capitalize(date.toLocaleDateString(locale, { weekday: "long" })), relative && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-normal text-label-2",
							children: [" · ", relative]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "truncate text-[11.5px] text-label-2",
						children: [date.toLocaleDateString(locale, {
							month: "long",
							year: "numeric"
						}), total > 0 && ` · ${t(pluralKey(total), { n: total })}`]
					})]
				})]
			}, day),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "animate-in border-t hairline",
				children: [
					total === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-4 py-7 text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[13px] font-medium text-label-2",
							children: t("noEvents")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mx-auto mt-0.5 max-w-[220px] text-[11.5px] text-label-3",
							children: t("noEventsHint")
						})]
					}),
					events.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "divide-y divide-separator",
						children: events.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EventRow, {
							event: e,
							now,
							onEdit
						}, e.id))
					}),
					tasks.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: cx("pb-1.5", events.length > 0 && "border-t hairline"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "px-4 pt-2.5 pb-0.5 text-[11px] font-medium tracking-wide text-label-3 uppercase",
							children: t("fromTaskList")
						}), tasks.map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TaskDueRow, { task: x }, x.id))]
					})
				]
			}, `list-${day}`),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuickCreate, {
				day,
				onAdded
			})
		]
	});
}
/** Chronological list from today onward, plus open deadlines that slipped into the past. */
function AgendaView({ today, now, locale, events, eventsByDay, tasksByDay, onEdit, onPickDay }) {
	const t = useT(S);
	const c = useT(core);
	const overdue = (0, import_react.useMemo)(() => events.filter((e) => e.category === "deadline" && !e.done && e.date < today).sort((a, b) => a.date.localeCompare(b.date) || (a.time ?? "99").localeCompare(b.time ?? "99")), [events, today]);
	const groups = (0, import_react.useMemo)(() => {
		const out = [];
		for (let i = 0; i <= 60; i++) {
			const day = addDays(today, i);
			const ev = eventsByDay.get(day);
			const tk = tasksByDay.get(day);
			if (ev?.length || tk?.length) out.push({
				day,
				events: ev ?? [],
				tasks: tk ?? []
			});
		}
		return out;
	}, [
		today,
		eventsByDay,
		tasksByDay
	]);
	const tomorrow = addDays(today, 1);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-[680px] space-y-6",
		children: [overdue.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
			className: "mb-1.5 flex items-center gap-1.5 px-1 text-[12px] font-semibold tracking-wide text-red uppercase",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
					name: "alert",
					size: 13,
					strokeWidth: 2
				}),
				t("overdue"),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "tabular font-medium opacity-70",
					children: overdue.length
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			className: "divide-y divide-separator overflow-hidden",
			children: overdue.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EventRow, {
				event: e,
				now,
				onEdit,
				dateLabel: parseKey(e.date).toLocaleDateString(locale, {
					day: "numeric",
					month: "short"
				})
			}, e.id))
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "mb-1.5 px-1 text-[12px] font-semibold tracking-wide text-label-2 uppercase",
			children: t("upcoming")
		}), groups.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
			icon: "calendar",
			title: t("agendaEmpty"),
			body: t("agendaEmptyBody")
		}) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "space-y-2.5",
			children: groups.map((g) => {
				const date = parseKey(g.day);
				const isToday = g.day === today;
				const relative = isToday ? c("today") : g.day === tomorrow ? t("tomorrow") : null;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onPickDay(g.day),
						title: date.toLocaleDateString(locale, {
							weekday: "long",
							day: "numeric",
							month: "long",
							year: "numeric"
						}),
						className: "group/day w-[52px] shrink-0 rounded-[10px] py-1.5 text-center transition-colors duration-200 hover:bg-fill-2 active:scale-[0.97]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: cx("text-[10.5px] font-semibold tracking-wide uppercase", isToday ? "text-red" : "text-label-2"),
								children: date.toLocaleDateString(locale, { weekday: "short" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: cx("tabular font-display text-[22px] leading-[26px] font-semibold tracking-tight", isToday && "text-red"),
								children: date.getDate()
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[10.5px] text-label-3",
								children: date.toLocaleDateString(locale, { month: "short" })
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "min-w-0 flex-1 overflow-hidden",
						children: [
							relative && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: cx("border-b hairline px-4 py-1.5 text-[11px] font-semibold tracking-wide uppercase", isToday ? "text-red" : "text-label-2"),
								children: capitalize(relative)
							}),
							g.events.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "divide-y divide-separator",
								children: g.events.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EventRow, {
									event: e,
									now,
									onEdit
								}, e.id))
							}),
							g.tasks.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: cx("py-1", g.events.length > 0 && "border-t hairline"),
								children: g.tasks.map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TaskDueRow, { task: x }, x.id))
							})
						]
					})]
				}, g.day);
			})
		})] })]
	});
}
// src/renderer/src/features/calendar/EventSheet.tsx
var FORM_ID = "calendar-event-form";
/**
* Create / edit sheet. The whole form (and the fact that it is open) is a draft,
* so a reload or live UI swap brings the user back mid-edit.
*/
function EventSheet({ onSaved }) {
	const t = useT(S);
	const c = useT(core);
	const dispatch = useApp((s) => s.dispatch);
	const [draft, setDraft, clear] = useDraft(DRAFT.edit, null);
	const event = useApp((s) => draft?.id ? s.data?.events[draft.id] : void 0);
	const close = (0, import_react.useCallback)(() => clear(), [clear]);
	const gone = !!draft?.id && (!event || !!event.deleted);
	(0, import_react.useEffect)(() => {
		if (gone) clear();
	}, [gone, clear]);
	if (!draft || gone) return null;
	const patch = (p) => setDraft((prev) => prev ? {
		...prev,
		...p
	} : prev);
	const publication = draft.category === "publication";
	const valid = draft.title.trim().length > 0 && /^\d{4}-\d{2}-\d{2}$/.test(draft.date);
	const save = (e) => {
		e.preventDefault();
		if (!valid) return;
		const fields = {
			title: draft.title.trim(),
			date: draft.date,
			time: draft.time || void 0,
			category: draft.category,
			platform: publication ? draft.platform || void 0 : void 0,
			notes: packNotes({
				notes: "",
				script: draft.script ?? "",
				files: draft.files ?? "",
				rich: isEmptyHtml(draft.notes) ? void 0 : sanitizeHtml(draft.notes)
			})
		};
		if (draft.id) dispatch({
			type: "event/update",
			id: draft.id,
			patch: fields
		});
		else dispatch({
			type: "event/add",
			...fields
		});
		onSaved(draft.date);
		clear();
	};
	const remove = () => {
		if (draft.id) dispatch({
			type: "event/delete",
			id: draft.id
		});
		clear();
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
		open: true,
		onClose: close,
		title: draft.id ? t("editEvent") : t("newEvent"),
		width: 440,
		footer: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			draft.id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "plain",
				className: "mr-auto !text-red",
				icon: "trash",
				onClick: remove,
				children: c("delete")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				onClick: close,
				children: c("cancel")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "primary",
				type: "submit",
				form: FORM_ID,
				disabled: !valid,
				children: draft.id ? c("save") : c("add")
			})
		] }),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			id: FORM_ID,
			onSubmit: save,
			className: "space-y-3.5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: t("fieldTitle"),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
						value: draft.title,
						placeholder: t("titlePlaceholder"),
						autoComplete: "off",
						onChange: (e) => patch({ title: e.target.value })
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mb-1 block text-[11px] font-medium tracking-wide text-label-2 uppercase",
					children: t("fieldCategory")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryPicker, {
					size: "md",
					value: draft.category,
					onChange: (category) => patch({ category })
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "min-w-0 flex-1",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: t("fieldDate"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								type: "date",
								required: true,
								className: "tabular",
								value: draft.date,
								onChange: (e) => patch({ date: e.target.value })
							})
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: t("fieldTime"),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TimeField, {
							value: draft.time,
							onChange: (time) => patch({ time }),
							label: t("fieldTime"),
							className: "!w-[116px]"
						})
					})]
				}),
				publication && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "animate-in",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mb-1.5 block text-[11px] font-medium tracking-wide text-label-2 uppercase",
						children: t("fieldPlatform")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlatformPicker, {
						value: draft.platform,
						onChange: (platform) => patch({ platform })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2.5 rounded-[12px] bg-fill-2 p-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LinkField, {
							icon: "doc",
							label: t("fieldScript"),
							placeholder: t("scriptPlaceholder"),
							value: draft.script ?? "",
							bad: t("badLink"),
							onChange: (script) => patch({ script })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LinkField, {
							icon: "folder",
							label: t("fieldFiles"),
							placeholder: t("filesPlaceholder"),
							value: draft.files ?? "",
							bad: t("badLink"),
							onChange: (files) => patch({ files })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] leading-snug text-label-3",
							children: t("linksHint")
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: t("fieldNotes"),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RichEditor, {
						value: draft.notes ?? "",
						onChange: (notes) => patch({ notes }),
						placeholder: t("notesPlaceholder"),
						minHeight: 70,
						testid: "event-note"
					})
				}),
				event && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5 text-[11px] text-label-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
						who: event.createdBy,
						size: 14
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "truncate",
						children: [c("createdBy", { who: c(event.createdBy) }), event.updatedAt > event.createdAt && ` · ${lowerFirst(c("updatedBy", { who: c(event.updatedBy) }))}`]
					})]
				})
			]
		})
	});
}
function LinkField({ icon, label, placeholder, value, bad, onChange }) {
	const invalid = value.trim() !== "" && !toHref(value);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
		label,
		hint: invalid ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-orange",
			children: bad
		}) : void 0,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
				name: icon,
				size: 14,
				className: "pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-label-3"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
				value,
				placeholder,
				autoComplete: "off",
				spellCheck: false,
				className: "!pl-8",
				onChange: (e) => onChange(e.target.value)
			})]
		})
	});
}
// src/renderer/src/features/calendar/CalendarView.tsx
var KEY_RE = /^\d{4}-\d{2}-\d{2}$/;
var NO_EVENTS = [];
var NO_TASKS = [];
function CalendarView() {
	const t = useT(S);
	const c = useT(core);
	const locale = useLocale();
	const now = useNow(3e4);
	const today = dateKey(now);
	const [dayRaw, setDay] = useDraft(DRAFT.day, today);
	const [monthRaw, setMonth] = useDraft(DRAFT.month, monthKey(today));
	const [viewRaw, setView] = useDraft(DRAFT.view, "month");
	const [, setEdit] = useDraft(DRAFT.edit, null);
	const day = KEY_RE.test(String(dayRaw)) ? dayRaw : today;
	const month = KEY_RE.test(String(monthRaw)) ? monthKey(monthRaw) : monthKey(today);
	const view = viewRaw === "agenda" ? "agenda" : "month";
	const [panelW, setPanelW] = (0, import_react.useState)(null);
	const panelRef = (0, import_react.useRef)(null);
	const eventMap = useApp((s) => s.data?.events);
	const tasks = useTasks();
	const events = (0, import_react.useMemo)(() => Object.values(eventMap ?? {}).filter((e) => !e.deleted), [eventMap]);
	const eventsByDay = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const e of events) {
			const list = map.get(e.date);
			if (list) list.push(e);
			else map.set(e.date, [e]);
		}
		for (const list of map.values()) list.sort((a, b) => (a.time ?? "99").localeCompare(b.time ?? "99") || a.createdAt - b.createdAt);
		return map;
	}, [events]);
	const tasksByDay = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const x of tasks) {
			if (!x.dueDate || x.id.startsWith("film:")) continue;
			const list = map.get(x.dueDate);
			if (list) list.push(x);
			else map.set(x.dueDate, [x]);
		}
		return map;
	}, [tasks]);
	const select = (0, import_react.useCallback)((d) => {
		setDay(d);
		setMonth(monthKey(d));
	}, [setDay, setMonth]);
	const activate = (0, import_react.useCallback)((d) => {
		select(d);
		focusQuickCreate();
	}, [select]);
	const edit = (0, import_react.useCallback)((e) => setEdit(draftFromEvent(e)), [setEdit]);
	const pickFromAgenda = (0, import_react.useCallback)((d) => {
		select(d);
		setView("month");
	}, [select, setView]);
	const monthDate = parseKey(month);
	const title = view === "agenda" ? t("viewAgenda") : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		capitalize(monthDate.toLocaleDateString(locale, { month: "long" })),
		" ",
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "font-normal text-label-2",
			children: monthDate.getFullYear()
		})
	] });
	const atToday = day === today && sameMonth(month, today);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Page, {
		title,
		toolbar: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			view === "month" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-0.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						icon: "chevronLeft",
						label: t("prevMonth"),
						onClick: () => setMonth(addMonths(month, -1))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "sm",
						disabled: atToday,
						className: "disabled:opacity-100 disabled:text-label-3",
						onClick: () => select(today),
						children: c("today")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						icon: "chevronRight",
						label: t("nextMonth"),
						onClick: () => setMonth(addMonths(month, 1))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Segmented, {
				size: "sm",
				value: view,
				onChange: setView,
				options: [{
					value: "month",
					label: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ViewLabel, {
						icon: "calendar",
						text: t("viewMonth")
					})
				}, {
					value: "agenda",
					label: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ViewLabel, {
						icon: "list",
						text: t("viewAgenda")
					})
				}]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				size: "sm",
				variant: "primary",
				icon: "plus",
				"aria-label": t("newEvent"),
				title: t("newEvent"),
				className: "w-7 !px-0",
				onClick: () => setEdit(blankDraft(view === "month" ? day : today))
			})
		] }),
		children: [view === "month" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "@container",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-4 @[700px]:flex-row @[700px]:items-start",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "min-w-0 flex-1",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MonthGrid, {
						month,
						selected: day,
						today,
						locale,
						onScrollMonth: (d) => setMonth(addMonths(month, d)),
						eventsByDay,
						tasksByDay,
						onSelect: select,
						onActivate: activate
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					ref: panelRef,
					style: panelW ? { "--panel-w": `${panelW}px` } : void 0,
					className: "relative w-full shrink-0 @[700px]:sticky @[700px]:top-0 @[700px]:w-[var(--panel-w,300px)]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						role: "separator",
						"aria-orientation": "vertical",
						"aria-label": t("resizePanel"),
						title: t("resizePanel"),
						"data-testid": "day-panel-resize",
						onPointerDown: (e) => {
							const start = panelRef.current?.offsetWidth ?? 300;
							const max = Math.max(300, (panelRef.current?.parentElement?.offsetWidth ?? 900) - 320);
							startDrag(e, (dx) => setPanelW(Math.round(Math.min(max, Math.max(300, start - dx)))));
						},
						onDoubleClick: () => setPanelW(null),
						className: "group/rs absolute top-0 bottom-0 -left-[11px] z-10 hidden w-[9px] cursor-col-resize @[700px]:block",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mx-auto block h-full w-[2px] rounded-full bg-transparent transition-colors group-hover/rs:bg-accent" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DayPanel, {
						day,
						today,
						now,
						locale,
						onAdded: () => setPanelW(null),
						events: eventsByDay.get(day) ?? NO_EVENTS,
						tasks: tasksByDay.get(day) ?? NO_TASKS,
						onEdit: edit
					})]
				})]
			})
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AgendaView, {
			today,
			now,
			locale,
			events,
			eventsByDay,
			tasksByDay,
			onEdit: edit,
			onPickDay: pickFromAgenda
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EventSheet, { onSaved: select })]
	});
}
/** Text label in roomy windows, icon only when the toolbar gets tight. */
function ViewLabel({ icon, text }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "inline-flex items-center justify-center",
		title: text,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "hidden min-[1180px]:inline",
			children: text
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
			name: icon,
			size: 14,
			className: "min-[1180px]:hidden",
			"aria-label": text
		})]
	});
}
export { CalendarView as default };
