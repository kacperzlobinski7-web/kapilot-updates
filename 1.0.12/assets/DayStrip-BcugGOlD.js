import { $ as useApp, A as PRIORITY_COLOR, D as EmptyState, E as Card, H as require_jsx_runtime, K as useLocale, N as SectionHeader, St as __toESM, U as cx, V as Icon, W as core, et as useEntries, f as useAppLabel, ft as parseKey, it as addDays, k as IconButton, lt as formatDuration, ot as dateKey, q as useT, r as dayStats, t as activityBreakdown, u as appColor, w as A, xt as require_react } from "./index-D9MH1l-E.js";
// src/renderer/src/components/ActivityList.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var COLLAPSED = 6;
function ActivityList({ entries, from, to, title, showEmpty = false, className }) {
	const t = useT(A);
	const label = useAppLabel();
	const tasks = useApp((s) => s.data?.tasks);
	const currentLabel = useApp((s) => s.live?.timer.status === "running" && !s.live.idle ? s.live.current?.activity : void 0);
	const [all, setAll] = (0, import_react.useState)(false);
	const rows = (0, import_react.useMemo)(() => activityBreakdown(entries, from, to), [
		entries,
		from,
		to
	]);
	const described = rows.filter((r) => r.key !== "");
	if (!described.length && !showEmpty) return null;
	const total = rows.reduce((s, r) => s + r.seconds, 0);
	const max = Math.max(1, ...described.map((r) => r.seconds));
	const shown = all ? rows : rows.slice(0, COLLAPSED);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, {
			title: title ?? t("title"),
			accessory: total > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "tabular text-[12px] text-label-2",
				children: t("total", { d: formatDuration(total) })
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "overflow-hidden",
			children: [!described.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				icon: "pencil",
				title: t("empty"),
				body: t("emptyBody")
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "py-1.5",
				children: shown.map((r) => {
					const task = r.taskId ? tasks?.[r.taskId] : void 0;
					const none = r.key === "";
					const color = task && !task.deleted ? PRIORITY_COLOR[task.priority] : none ? "var(--label-3)" : "var(--accent)";
					const active = !none && currentLabel?.toLocaleLowerCase() === r.label.toLocaleLowerCase();
					const share = total > 0 ? r.seconds / total : 0;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						"data-testid": "activity-row",
						className: cx("mx-1.5 rounded-[10px] px-2.5 py-2", active && "bg-fill-2"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-baseline gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex min-w-0 items-center gap-1.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
												name: r.taskId ? "check" : none ? "clock" : "pencil",
												size: 13,
												className: "shrink-0 self-center",
												style: { color }
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: cx("truncate text-[13px] font-medium", none && "font-normal text-label-2"),
												children: none ? t("none") : r.label
											}),
											active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "animate-live h-1.5 w-1.5 shrink-0 self-center rounded-full bg-green" })
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "flex-1" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "tabular shrink-0 text-[13px] font-medium",
										children: formatDuration(r.seconds)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "tabular w-9 shrink-0 text-right text-[11.5px] text-label-2",
										children: [Math.round(share * 100), "%"]
									})
								]
							}),
							!none && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-1.5 h-[5px] overflow-hidden rounded-full bg-fill-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-full rounded-full transition-[width] duration-700 ease-spring",
									style: {
										width: `${Math.max(1.5, r.seconds / max * 100)}%`,
										background: color
									}
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-1.5 flex flex-wrap gap-x-3 gap-y-0.5 pl-[19px] text-[11px] text-label-2",
								children: [r.apps.slice(0, 4).map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "h-1.5 w-1.5 rounded-full",
											style: { background: appColor(a.app) }
										}),
										label(a.app),
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "tabular text-label-3",
											children: formatDuration(a.seconds)
										})
									]
								}, a.app)), r.apps.length > 4 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-label-3",
									children: ["+", r.apps.length - 4]
								})]
							})
						]
					}, r.key);
				})
			}), rows.length > COLLAPSED && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				onClick: () => setAll(!all),
				className: "h-9 w-full border-t hairline text-[12px] font-medium text-accent transition-colors hover:bg-fill-2",
				children: all ? t("showLess") : t("showAll", { n: rows.length })
			})]
		})]
	});
}
// src/renderer/src/components/DayStrip.tsx
function DayStrip({ value, onChange, days = 21 }) {
	const locale = useLocale();
	const t = useT(core);
	const entries = useEntries();
	const today = dateKey(Date.now());
	const end = value > addDays(today, -days + 1) ? today : addDays(value, 3) > today ? today : addDays(value, 3);
	const keys = (0, import_react.useMemo)(() => Array.from({ length: days }, (_, i) => addDays(end, i - days + 1)), [end, days]);
	const stats = (0, import_react.useMemo)(() => dayStats(entries, keys), [entries, keys]);
	const max = Math.max(3600, ...stats.map((s) => s.seconds));
	const ref = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		ref.current?.querySelector("[aria-selected=\"true\"]")?.scrollIntoView({
			inline: "center",
			block: "nearest",
			behavior: "smooth"
		});
	}, [value]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-1",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
				icon: "chevronLeft",
				label: t("prevDay"),
				onClick: () => onChange(addDays(value, -1))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				ref,
				role: "tablist",
				className: "flex min-w-0 flex-1 gap-1 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
				children: stats.map((s) => {
					const d = parseKey(s.day);
					const selected = s.day === value;
					const isToday = s.day === today;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						role: "tab",
						"aria-selected": selected,
						onClick: () => onChange(s.day),
						className: cx("spring group flex w-[58px] shrink-0 flex-col items-center rounded-[11px] px-1 pt-1.5 pb-1.5 transition-all", selected ? "bg-surface shadow-[0_0_0_0.5px_var(--separator),0_2px_8px_rgba(0,0,0,0.08)]" : "hover:bg-fill-2"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: cx("text-[10px] font-medium uppercase", isToday ? "text-red" : "text-label-3"),
								children: d.toLocaleDateString(locale, { weekday: "short" }).replace(".", "")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: cx("tabular mt-0.5 flex h-6 w-6 items-center justify-center rounded-full font-display text-[14px] font-semibold", isToday && selected ? "bg-red text-white" : isToday ? "text-red" : "text-label"),
								children: d.getDate()
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1 flex h-5 w-full items-end justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "w-4 rounded-[3px] transition-[height] duration-500 ease-spring",
									style: {
										height: s.seconds ? `${Math.max(12, s.seconds / max * 100)}%` : 2,
										background: s.seconds ? selected ? "var(--accent)" : "color-mix(in srgb, var(--accent) 45%, transparent)" : "var(--fill)"
									}
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: cx("tabular mt-1 text-[10px]", s.seconds ? "text-label-2" : "text-label-3"),
								children: s.seconds ? formatDuration(s.seconds, true).replace(" h ", ":").replace(" min", "m") : "–"
							})
						]
					}, s.day);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
				icon: "chevronRight",
				label: t("nextDay"),
				disabled: value >= today,
				onClick: () => onChange(addDays(value, 1))
			})
		]
	});
}
export { ActivityList as n, DayStrip as t };
