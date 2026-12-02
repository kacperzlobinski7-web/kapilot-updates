import { $ as useApp, B as fileToAvatar, E as Card, G as defineStrings, H as require_jsx_runtime, I as Tag, P as Segmented, R as TextField, St as __toESM, T as Button, W as core, j as Page, p as hashPin, q as useT, rt as api, tt as useIsBoss, xt as require_react, z as Avatar } from "./index-D9MH1l-E.js";
// src/renderer/src/features/settings/strings.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var S = defineStrings({
	title: "Ustawienia",
	appearance: "Wygląd",
	theme: "Motyw",
	themeSystem: "Systemowy",
	themeLight: "Jasny",
	themeDark: "Ciemny",
	language: "Język",
	billing: "Rozliczenie",
	rate: "Stawka godzinowa",
	currency: "Waluta",
	bossOnly: "Zmienia tylko Jakub",
	tracking: "Śledzenie aplikacji",
	idleAfter: "Bezczynność po",
	minutes: "min",
	idleAction: "Gdy wykryto bezczynność",
	idlePrompt: "Zapytaj po powrocie",
	idlePause: "Wstrzymaj timer",
	idleIgnore: "Ignoruj",
	titles: "Zapisuj tytuły okien",
	titlesHint: "Wyłączone = zapisywana jest tylko nazwa aplikacji (większa prywatność). Na macOS wymaga zgody „Nagrywanie ekranu”.",
	mode: "Tryb wykrywania",
	mode_native: "Natywny (zalecany)",
	mode_applescript: "AppleScript (awaryjny)",
	mode_powershell: "PowerShell (awaryjny)",
	mode_xprop: "X11 xprop (awaryjny)",
	mode_browser: "Przeglądarka (widoczność karty)",
	mode_simulated: "Symulacja (tryb demo)",
	mode_unavailable: "Niedostępny — tylko timer i wpisy ręczne",
	permAccessibility: "Dostępność",
	permScreen: "Nagrywanie ekranu",
	granted: "Przyznano",
	notGranted: "Brak zgody",
	openSettings: "Otwórz ustawienia systemu",
	avatars: "Avatary profili",
	avatarsHint: "Wybierz własny obrazek (PNG/JPG). Przy włączonej synchronizacji pojawi się też na drugim komputerze.",
	avatarChoose: "Wybierz obrazek…",
	avatarReset: "Przywróć domyślny",
	security: "Blokada profilu (PIN)",
	pinSet: "Ustaw PIN",
	pinRemove: "Usuń PIN",
	pinPlaceholder: "4 cyfry",
	pinOnlyOwn: "Każdy ustawia PIN tylko dla własnego profilu.",
	sync: "Synchronizacja między komputerami",
	syncHint: "Wskaż ten sam folder (Dropbox, Dysk Google, OneDrive, iCloud) na komputerze Kapilota i Jakuba — dane scalą się automatycznie.",
	syncChoose: "Wybierz folder…",
	syncOff: "Wyłącz",
	syncPeers: "Urządzenia: {n}",
	syncNever: "Wyłączona",
	updates: "Aktualizacje na żywo",
	updatesHint: "Nowy interfejs i funkcje ładują się w tle i podmieniają bez zamykania aplikacji — timer liczy dalej.",
	feed: "Adres kanału aktualizacji",
	check: "Sprawdź teraz",
	installFile: "Wgraj plik aktualizacji…",
	installFileHint: "Plik .kpu. Przy włączonej synchronizacji trafi automatycznie także na drugi komputer.",
	whatsNew: "Co nowego",
	version: "Interfejs {r} · Aplikacja {s}",
	phase_idle: "Oczekuje",
	phase_checking: "Sprawdzanie…",
	phase_downloading: "Pobieranie w tle…",
	phase_ready: "Gotowa do zastosowania",
	phase_applying: "Podmiana interfejsu…",
	phase_error: "Błąd",
	"phase_up-to-date": "Aktualna",
	phase_disabled: "Wyłączone"
}, {
	title: "Settings",
	appearance: "Appearance",
	theme: "Theme",
	themeSystem: "System",
	themeLight: "Light",
	themeDark: "Dark",
	language: "Language",
	billing: "Billing",
	rate: "Hourly rate",
	currency: "Currency",
	bossOnly: "Only Jakub can change this",
	tracking: "App tracking",
	idleAfter: "Idle after",
	minutes: "min",
	idleAction: "When idle is detected",
	idlePrompt: "Ask on return",
	idlePause: "Pause timer",
	idleIgnore: "Ignore",
	titles: "Record window titles",
	titlesHint: "Off = only the app name is stored (more private). On macOS requires the Screen Recording permission.",
	mode: "Detection mode",
	mode_native: "Native (recommended)",
	mode_applescript: "AppleScript (fallback)",
	mode_powershell: "PowerShell (fallback)",
	mode_xprop: "X11 xprop (fallback)",
	mode_browser: "Browser (tab visibility)",
	mode_simulated: "Simulated (demo mode)",
	mode_unavailable: "Unavailable — timer and manual entries only",
	permAccessibility: "Accessibility",
	permScreen: "Screen Recording",
	granted: "Granted",
	notGranted: "Not granted",
	openSettings: "Open System Settings",
	avatars: "Profile pictures",
	avatarsHint: "Pick your own image (PNG/JPG). With sync enabled it also appears on the other computer.",
	avatarChoose: "Choose image…",
	avatarReset: "Reset to default",
	security: "Profile lock (PIN)",
	pinSet: "Set PIN",
	pinRemove: "Remove PIN",
	pinPlaceholder: "4 digits",
	pinOnlyOwn: "Each person sets the PIN for their own profile only.",
	sync: "Sync between computers",
	syncHint: "Point Kapilot’s and Jakub’s computers at the same folder (Dropbox, Google Drive, OneDrive, iCloud) — data merges automatically.",
	syncChoose: "Choose folder…",
	syncOff: "Turn off",
	syncPeers: "Devices: {n}",
	syncNever: "Off",
	updates: "Live updates",
	updatesHint: "New UI and features download in the background and swap in without closing the app — the timer keeps running.",
	feed: "Update channel URL",
	check: "Check now",
	installFile: "Install update file…",
	installFileHint: ".kpu file. With sync enabled it is delivered to the other computer automatically.",
	whatsNew: "What’s new",
	version: "UI {r} · App {s}",
	phase_idle: "Waiting",
	phase_checking: "Checking…",
	phase_downloading: "Downloading in background…",
	phase_ready: "Ready to apply",
	phase_applying: "Swapping UI…",
	phase_error: "Error",
	"phase_up-to-date": "Up to date",
	phase_disabled: "Disabled"
});
// src/renderer/src/features/settings/SettingsView.tsx
var import_jsx_runtime = require_jsx_runtime();
function Row({ label, hint, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-[46px] items-center gap-4 border-b hairline px-4 py-2 last:border-b-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0 flex-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-[13px]",
				children: label
			}), hint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-0.5 text-[11.5px] leading-snug text-label-2",
				children: hint
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex shrink-0 items-center gap-2",
			children
		})]
	});
}
function Group({ title, children, hint }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mb-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mb-1.5 px-1 text-[12px] font-semibold tracking-wide text-label-2 uppercase",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children }),
			hint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1.5 px-1 text-[11.5px] text-label-3",
				children: hint
			})
		]
	});
}
function SettingsView() {
	const t = useT(S);
	const c = useT(core);
	const s = useApp((x) => x.data.settings);
	const local = useApp((x) => x.data.local);
	const profile = useApp((x) => x.profile);
	const caps = useApp((x) => x.caps);
	const update = useApp((x) => x.update);
	const sync = useApp((x) => x.sync);
	const dispatch = useApp((x) => x.dispatch);
	const boss = useIsBoss();
	const set = (patch) => void dispatch({
		type: "settings/update",
		patch
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Page, {
		title: t("title"),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-[640px]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Group, {
					title: t("appearance"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
						label: t("theme"),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Segmented, {
							className: "w-[260px]",
							value: s.theme,
							onChange: (theme) => set({ theme }),
							options: [
								{
									value: "system",
									label: t("themeSystem")
								},
								{
									value: "light",
									label: t("themeLight")
								},
								{
									value: "dark",
									label: t("themeDark")
								}
							]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
						label: t("language"),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Segmented, {
							className: "w-[160px]",
							value: s.language,
							onChange: (language) => set({ language }),
							options: [{
								value: "pl",
								label: "Polski"
							}, {
								value: "en",
								label: "English"
							}]
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Group, {
					title: t("billing"),
					hint: boss ? void 0 : t("bossOnly"),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Row, {
						label: t("rate"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
							type: "number",
							min: 0,
							step: 1,
							disabled: !boss,
							className: "w-24 text-right tabular",
							value: s.hourlyRate,
							onChange: (e) => set({ hourlyRate: Math.max(0, Number(e.target.value) || 0) })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
							disabled: !boss,
							className: "w-16 uppercase",
							maxLength: 3,
							value: s.currency,
							onChange: (e) => set({ currency: e.target.value.toUpperCase() })
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Group, {
					title: t("tracking"),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: t("mode"),
							hint: caps?.notes.join(" · ") || void 0,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, {
								color: caps?.mode === "native" ? "var(--green)" : caps?.mode === "unavailable" ? "var(--red)" : "var(--orange)",
								children: t(`mode_${caps?.mode ?? "unavailable"}`)
							})
						}),
						caps?.permissions.screenRecording !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Row, {
							label: t("permScreen"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, {
								color: caps.permissions.screenRecording ? "var(--green)" : "var(--label-3)",
								children: caps.permissions.screenRecording ? t("granted") : t("notGranted")
							}), !caps.permissions.screenRecording && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								onClick: () => void api.openPermissionSettings("screenRecording"),
								children: t("openSettings")
							})]
						}),
						caps?.permissions.accessibility !== void 0 && caps.mode === "applescript" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Row, {
							label: t("permAccessibility"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, {
								color: caps.permissions.accessibility ? "var(--green)" : "var(--label-3)",
								children: caps.permissions.accessibility ? t("granted") : t("notGranted")
							}), !caps.permissions.accessibility && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								onClick: () => void api.openPermissionSettings("accessibility"),
								children: t("openSettings")
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Row, {
							label: t("idleAfter"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								type: "number",
								min: 1,
								max: 120,
								className: "w-16 text-right tabular",
								value: s.idleThresholdMin,
								onChange: (e) => set({ idleThresholdMin: Math.min(120, Math.max(1, Number(e.target.value) || 1)) })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-label-2",
								children: t("minutes")
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: t("idleAction"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Segmented, {
								className: "w-[330px]",
								size: "sm",
								value: s.idleAction,
								onChange: (idleAction) => set({ idleAction }),
								options: [
									{
										value: "prompt",
										label: t("idlePrompt")
									},
									{
										value: "pause",
										label: t("idlePause")
									},
									{
										value: "ignore",
										label: t("idleIgnore")
									}
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: t("titles"),
							hint: t("titlesHint"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
								checked: s.captureTitles,
								onChange: (captureTitles) => set({ captureTitles })
							})
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Group, {
					title: t("avatars"),
					hint: t("avatarsHint"),
					children: ["kapilot", "jakub"].map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Row, {
						label: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
								who: p,
								size: 36
							}), c(p)]
						}),
						children: [s.avatars?.[p] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							onClick: () => {
								const { [p]: _x, ...rest } = s.avatars;
								set({ avatars: rest });
							},
							children: t("avatarReset")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "inline-flex h-7 cursor-pointer items-center rounded-[8px] bg-surface px-2.5 text-[12px] font-medium shadow-[0_0_0_0.5px_var(--separator),0_1px_2px_rgba(0,0,0,0.06)] transition-transform hover:bg-surface-2 active:scale-[0.97]",
							children: [t("avatarChoose"), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "file",
								accept: "image/png,image/jpeg,image/webp,image/gif",
								className: "hidden",
								onChange: async (e) => {
									const f = e.target.files?.[0];
									e.target.value = "";
									if (f) set({ avatars: {
										...s.avatars,
										[p]: await fileToAvatar(f)
									} });
								}
							})]
						})]
					}, p))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Group, {
					title: t("security"),
					hint: t("pinOnlyOwn"),
					children: ["kapilot", "jakub"].map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PinRow, {
						who: p,
						editable: p === profile,
						has: !!s.pins[p],
						label: c(p),
						onSet: async (pin) => set({ pins: {
							...s.pins,
							[p]: await hashPin(pin)
						} }),
						onRemove: () => {
							const { [p]: _x, ...rest } = s.pins;
							set({ pins: rest });
						}
					}, p))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Group, {
					title: t("sync"),
					hint: t("syncHint"),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Row, {
						label: sync?.enabled ? sync.folder : t("syncNever"),
						hint: sync?.error ?? (sync?.enabled ? `${t("syncPeers", { n: sync.peers + 1 })}${sync.lastSyncAt ? ` · ${new Date(sync.lastSyncAt).toLocaleTimeString()}` : ""}` : void 0),
						children: [sync?.enabled && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							onClick: async () => useApp.setState({ sync: await api.sync.disable() }),
							children: t("syncOff")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							icon: "folder",
							disabled: api.kind !== "electron",
							onClick: async () => useApp.setState({ sync: await api.sync.chooseFolder() }),
							children: t("syncChoose")
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Group, {
					title: t("updates"),
					hint: t("updatesHint"),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Row, {
							label: t("version", {
								r: update?.rendererVersion ?? "–",
								s: update?.shellVersion ?? "–"
							}),
							hint: update?.message,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, {
								color: update?.phase === "error" ? "var(--red)" : update?.phase === "ready" ? "var(--accent)" : "var(--label-2)",
								children: t(`phase_${update?.phase ?? "idle"}`)
							}), update?.phase === "ready" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "primary",
								onClick: () => void api.updates.apply(),
								children: c("updateApply")
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								disabled: update?.phase === "disabled",
								onClick: async () => useApp.setState({ update: await api.updates.check() }),
								children: t("check")
							})]
						}),
						update?.notes && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: t("whatsNew"),
							hint: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "whitespace-pre-line",
								children: update.notes
							}),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {})
						}),
						api.kind === "electron" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: t("installFile"),
							hint: t("installFileHint"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								icon: "download",
								onClick: async () => useApp.setState({ update: await api.updates.installFromFile() }),
								children: t("installFile")
							})
						}),
						api.kind === "electron" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: t("feed"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								className: "w-[300px]",
								placeholder: "https://…/kapilot-ui",
								defaultValue: local.updateFeedUrl ?? "",
								onBlur: (e) => void dispatch({
									type: "local/set",
									patch: { updateFeedUrl: e.target.value.trim() || void 0 }
								})
							})
						})
					]
				})
			]
		})
	});
}
function Switch({ checked, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		role: "switch",
		"aria-checked": checked,
		onClick: () => onChange(!checked),
		className: "relative h-[22px] w-[38px] rounded-full transition-colors duration-300",
		style: { background: checked ? "var(--green)" : "var(--fill)" },
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "spring absolute top-[2px] left-[2px] h-[18px] w-[18px] rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.25)] transition-transform",
			style: { transform: checked ? "translateX(16px)" : "none" }
		})
	});
}
function PinRow({ who, label, has, editable, onSet, onRemove }) {
	const t = useT(S);
	const [pin, setPin] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
		label: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "flex items-center gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
				who,
				size: 20
			}), label]
		}),
		children: has ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, {
			color: "var(--green)",
			children: "PIN"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			size: "sm",
			disabled: !editable,
			onClick: onRemove,
			children: t("pinRemove")
		})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
			type: "password",
			inputMode: "numeric",
			maxLength: 4,
			disabled: !editable,
			placeholder: t("pinPlaceholder"),
			className: "w-20 text-center tracking-[0.3em]",
			value: pin,
			onChange: (e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 4))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			size: "sm",
			disabled: !editable || pin.length !== 4,
			onClick: () => {
				onSet(pin);
				setPin("");
			},
			children: t("pinSet")
		})] })
	});
}
export { SettingsView as default };
