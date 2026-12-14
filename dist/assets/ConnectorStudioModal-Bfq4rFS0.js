import { r as require_react, t as require_jsx_runtime } from "./react-vendor-GgLRPc-F.js";
import { A as GitBranch, C as Cpu, E as ExternalLink, M as Layers, P as LogOut, R as Play, T as Database, Z as Terminal, g as Check, it as X, z as RefreshCw } from "./index-DwlxFq4P.js";
import { a as signOut, c as initializeApp, i as signInWithPopup, n as getAuth, o as getApp, r as onAuthStateChanged, s as getApps, t as GoogleAuthProvider } from "./firebase-vendor-CSNYbVjQ.js";
// src/game/chelmekConnectors.ts
var import_react = require_react();
var CONNECTOR_AGENT_LANES = [
	{
		id: "asset-extraction",
		title: "Agent Ekstrakcji Assetów",
		subtitle: "Dekodowanie Unity, APK i tekstur PBR do katalogów gry",
		appliedInGame: "Walidacja nagłówków binarnych GLB/FBX i manifestów pojazdów, roślinności oraz modeli postaci bez błędów 404."
	},
	{
		id: "graphics-3d",
		title: "Agent Grafiki 3D i Shaderów",
		subtitle: "Pipeline PBR, post-processing, cienie CSM i woda/teren",
		appliedInGame: "LumaSharpen 5-tap w post-processingu, wielowarstwowa woda Przemszy/Dziećkowic, wyostrzony relief skał i studio 3D."
	},
	{
		id: "design-ui",
		title: "Agent Designu Wektorowego i UI/UX",
		subtitle: "UI/UX Pro Max, czyste SVG, kontrast WCAG i ergonomia HUD",
		appliedInGame: "Zero-dependency biblioteka ikon wektorowych, brak backdrop-blur nad WebGL i czytelna typografia tabular-nums."
	},
	{
		id: "cloud-api-ops",
		title: "Agent Chmury, API i Automatyzacji",
		subtitle: "Konektory REST/WS, audyt endpointów i gotowość wdrożeniowa",
		appliedInGame: "Żywa synchronizacja konektorów GitHub, tester endpointów API w stylu Hoppscotch oraz kontrola limitu 256 MB."
	}
];
var firebase_applet_config_default = {
	projectId: "stunning-hub-gn2tx",
	appId: "1:952382900834:web:5c310314cade431ce19f3b",
	apiKey: "AIzaSyCsERAzZKDcJV9eoo7gRJdavkHPPnz-HOQ",
	authDomain: "stunning-hub-gn2tx.firebaseapp.com",
	firestoreDatabaseId: "ai-studio-chemek20-9d5c5ae9-91e0-42e5-9b54-b16008318b7c",
	storageBucket: "stunning-hub-gn2tx.firebasestorage.app",
	messagingSenderId: "952382900834",
	measurementId: "",
	oAuthClientId: "952382900834-f3mgevpn389p5j375op346mh6lglo75g.apps.googleusercontent.com",
	recaptchaSiteKey: ""
};
// src/game/chelmekDriveSync.ts
var DRIVE_READONLY_SCOPE = "https://www.googleapis.com/auth/drive.readonly";
var DRIVE_ASSET_FOLDERS = [{
	id: "16ShPaAlgp01i8wgMsLowsQ5ClYd5SysY",
	label: "Chełmek - 3D - Samochody",
	targetDir: "public/assets/vehicles/"
}, {
	id: "1nf2he1d6XFG4I97jS4OqGh9Y0FK3XJhd",
	label: "Chełmek - 3D - Roślinność i inne",
	targetDir: "public/assets/foliage & world-pack/"
}];
var firebaseAppInstance = null;
var firebaseAuthInstance = null;
var isSigningIn = false;
var cachedDriveAccessToken = null;
function ensureFirebaseAuth() {
	if (!firebaseAppInstance) firebaseAppInstance = getApps().length > 0 ? getApp() : initializeApp(firebase_applet_config_default);
	if (!firebaseAuthInstance) firebaseAuthInstance = getAuth(firebaseAppInstance);
	return firebaseAuthInstance;
}
var googleProvider = new GoogleAuthProvider();
googleProvider.addScope(DRIVE_READONLY_SCOPE);
function initDriveAuth(onAuthSuccess, onAuthFailure) {
	const auth = ensureFirebaseAuth();
	return onAuthStateChanged(auth, (user) => {
		if (user) {
			if (cachedDriveAccessToken) onAuthSuccess?.(user, cachedDriveAccessToken);
			else if (!isSigningIn) {
				cachedDriveAccessToken = null;
				onAuthFailure?.();
			}
		} else {
			cachedDriveAccessToken = null;
			onAuthFailure?.();
		}
	});
}
async function signInWithGoogleDrive() {
	const auth = ensureFirebaseAuth();
	try {
		isSigningIn = true;
		const result = await signInWithPopup(auth, googleProvider);
		const credential = GoogleAuthProvider.credentialFromResult(result);
		if (!credential?.accessToken) throw new Error("Nie udało się uzyskać tokenu dostępu Google Drive.");
		cachedDriveAccessToken = credential.accessToken;
		return {
			user: result.user,
			accessToken: cachedDriveAccessToken
		};
	} finally {
		isSigningIn = false;
	}
}
function getCachedDriveAccessToken() {
	return cachedDriveAccessToken;
}
async function signOutGoogleDrive() {
	const auth = ensureFirebaseAuth();
	await signOut(auth);
	cachedDriveAccessToken = null;
}
async function listDriveFolderFiles(folderId, accessToken) {
	const q = encodeURIComponent(`'${folderId}' in parents and trashed = false`);
	const res = await fetch(`https://www.googleapis.com/drive/v3/files?q=${q}&fields=${encodeURIComponent("files(id,name,mimeType,size,modifiedTime)")}&pageSize=50&orderBy=name`, { headers: { Authorization: `Bearer ${accessToken}` } });
	if (!res.ok) throw new Error(`Google Drive API HTTP ${res.status}`);
	const data = await res.json();
	return Array.isArray(data.files) ? data.files : [];
}
// src/components/ConnectorStudioModal.tsx
var import_jsx_runtime = require_jsx_runtime();
var API_PROBE_TARGETS = [
	{
		id: "health",
		method: "GET",
		path: "/api/health",
		label: "Stan serwera i WebSocket"
	},
	{
		id: "online",
		method: "GET",
		path: "/api/online",
		label: "Gracze online"
	},
	{
		id: "github",
		method: "GET",
		path: "/api/connectors/github",
		label: "Synchronizacja 15 repozytoriów GitHub"
	},
	{
		id: "assets",
		method: "GET",
		path: "/api/connectors/assets-audit",
		label: "Audyt GLB i limitu 256 MB"
	}
];
function formatBytesMb(bytes) {
	return `${(bytes / 1048576).toFixed(2)} MB`;
}
function formatDriveFileSize(rawSize) {
	const n = Number(rawSize || "0");
	if (!Number.isFinite(n) || n <= 0) return "—";
	if (n >= 1048576) return `${(n / 1048576).toFixed(2)} MB`;
	return `${Math.max(1, Math.round(n / 1024))} KB`;
}
function formatDatePl(iso) {
	if (!iso) return "—";
	try {
		return new Date(iso).toLocaleDateString("pl-PL", {
			year: "numeric",
			month: "short",
			day: "numeric"
		});
	} catch {
		return "—";
	}
}
function ConnectorStudioModal({ open, onClose }) {
	const [tab, setTab] = (0, import_react.useState)("repos");
	const [laneFilter, setLaneFilter] = (0, import_react.useState)("all");
	const [githubData, setGithubData] = (0, import_react.useState)(null);
	const [githubLoading, setGithubLoading] = (0, import_react.useState)(false);
	const [githubError, setGithubError] = (0, import_react.useState)(null);
	const [auditData, setAuditData] = (0, import_react.useState)(null);
	const [auditLoading, setAuditLoading] = (0, import_react.useState)(false);
	const [auditError, setAuditError] = (0, import_react.useState)(null);
	const [driveUser, setDriveUser] = (0, import_react.useState)(null);
	const [driveToken, setDriveToken] = (0, import_react.useState)(() => getCachedDriveAccessToken());
	const [driveLoading, setDriveLoading] = (0, import_react.useState)(false);
	const [driveError, setDriveError] = (0, import_react.useState)(null);
	const [driveFolders, setDriveFolders] = (0, import_react.useState)({});
	const [apiSelectedPath, setApiSelectedPath] = (0, import_react.useState)(API_PROBE_TARGETS[0].path);
	const [apiLoading, setApiLoading] = (0, import_react.useState)(false);
	const [apiResult, setApiResult] = (0, import_react.useState)(null);
	const loadGitHub = (0, import_react.useCallback)(async (forceRefresh = false) => {
		setGithubLoading(true);
		setGithubError(null);
		try {
			const res = await fetch(forceRefresh ? "/api/connectors/github?refresh=1" : "/api/connectors/github", { cache: "no-cache" });
			if (!res.ok) throw new Error(`HTTP ${res.status}`);
			const json = await res.json();
			setGithubData(json);
		} catch (err) {
			setGithubError(err instanceof Error ? err.message : "Nie udało się pobrać statusu GitHub.");
		} finally {
			setGithubLoading(false);
		}
	}, []);
	const loadAssetsAudit = (0, import_react.useCallback)(async () => {
		setAuditLoading(true);
		setAuditError(null);
		try {
			const res = await fetch("/api/connectors/assets-audit", { cache: "no-cache" });
			if (!res.ok) throw new Error(`HTTP ${res.status}`);
			const json = await res.json();
			setAuditData(json);
		} catch (err) {
			setAuditError(err instanceof Error ? err.message : "Nie udało się wykonać audytu plików.");
		} finally {
			setAuditLoading(false);
		}
	}, []);
	const refreshDriveFolders = (0, import_react.useCallback)(async (token) => {
		setDriveLoading(true);
		setDriveError(null);
		try {
			const results = await Promise.all(DRIVE_ASSET_FOLDERS.map(async (folder) => ({
				id: folder.id,
				files: await listDriveFolderFiles(folder.id, token)
			})));
			const next = {};
			for (const r of results) next[r.id] = r.files;
			setDriveFolders(next);
		} catch (err) {
			setDriveError(err instanceof Error ? err.message : "Nie udało się odczytać folderów Google Drive.");
		} finally {
			setDriveLoading(false);
		}
	}, []);
	const handleDriveSignIn = (0, import_react.useCallback)(async () => {
		setDriveLoading(true);
		setDriveError(null);
		try {
			const res = await signInWithGoogleDrive();
			if (res) {
				setDriveUser(res.user);
				setDriveToken(res.accessToken);
				await refreshDriveFolders(res.accessToken);
			}
		} catch (err) {
			setDriveError(err instanceof Error ? err.message : "Logowanie Google Drive nie powiodło się.");
		} finally {
			setDriveLoading(false);
		}
	}, [refreshDriveFolders]);
	const handleDriveSignOut = (0, import_react.useCallback)(async () => {
		await signOutGoogleDrive();
		setDriveUser(null);
		setDriveToken(null);
		setDriveFolders({});
		setDriveError(null);
	}, []);
	const runApiProbe = (0, import_react.useCallback)(async (endpointPath) => {
		setApiSelectedPath(endpointPath);
		setApiLoading(true);
		const t0 = performance.now();
		try {
			const res = await fetch(endpointPath, { cache: "no-cache" });
			const text = await res.text();
			let formatted = text;
			try {
				formatted = JSON.stringify(JSON.parse(text), null, 2);
			} catch {}
			setApiResult({
				status: res.status,
				durationMs: Math.round(performance.now() - t0),
				body: formatted.slice(0, 6e3)
			});
		} catch (err) {
			setApiResult({
				status: 0,
				durationMs: Math.round(performance.now() - t0),
				body: err instanceof Error ? err.message : "Błąd połączenia z API"
			});
		} finally {
			setApiLoading(false);
		}
	}, []);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		loadGitHub(false);
		loadAssetsAudit();
		const unsub = initDriveAuth((user, token) => {
			setDriveUser(user);
			setDriveToken(token);
			refreshDriveFolders(token);
		}, () => {
			setDriveUser(null);
			setDriveToken(null);
		});
		return () => unsub();
	}, [
		open,
		loadGitHub,
		loadAssetsAudit,
		refreshDriveFolders
	]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const onKey = (e) => {
			if (e.key === "Escape") {
				e.preventDefault();
				onClose();
			}
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [open, onClose]);
	if (!open) return null;
	const filteredRepos = githubData?.repositories.filter((r) => laneFilter === "all" || r.agentLane === laneFilter) ?? [];
	const budgetPct = auditData ? Math.min(100, Math.round(auditData.publicAssetsBytes / auditData.deployBudgetBytes * 100)) : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-testid": "connector-studio-modal",
		role: "dialog",
		"aria-label": "Konektory GitHub, Google Drive i Pipeline 3D",
		className: "fixed inset-0 z-[60] flex items-center justify-center bg-[#06080b]/92 p-3 sm:p-6 pointer-events-auto",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-5xl max-h-[90dvh] flex flex-col rounded-xl border border-[#2d3642] bg-[#0e1217] text-[#edf0f2] shadow-2xl overflow-hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-[#242c37] bg-[#0b0e13]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-[11px] font-mono-tabular text-[#c6a66b]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GitBranch, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "GitHub Pipeline · 15 Repozytoriów · Google Drive Sync" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-xl sm:text-2xl font-bold tracking-tight text-[#edf0f2] mt-0.5 truncate",
							children: "Studio Konektorów i Grafiki 3D"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								loadGitHub(true);
								loadAssetsAudit();
								if (driveToken) refreshDriveFolders(driveToken);
							},
							disabled: githubLoading || auditLoading || driveLoading,
							className: "min-h-[40px] px-3 py-1.5 rounded-lg border border-[#2b3440] bg-[#141920] hover:bg-[#1b222c] text-xs font-semibold text-[#d5dce2] inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer disabled:opacity-50",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-3.5 h-3.5 text-[#c6a66b]" }), "Odśwież"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onClose,
							"aria-label": "Zamknij Studio Konektorów",
							className: "min-h-[40px] px-3 py-1.5 rounded-lg bg-[#bd453e] hover:bg-[#cf4e46] text-xs font-bold text-[#edf0f2] inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" }), "Zamknij"]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2 px-5 py-2.5 border-b border-[#242c37] bg-[#11161d]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#090c10] border border-[#242c37]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setTab("repos"),
								className: `min-h-[36px] px-3 py-1.5 rounded-md text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition ${tab === "repos" ? "bg-[#bd453e] text-[#edf0f2]" : "text-[#9ca6b1] hover:text-[#edf0f2]"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GitBranch, { className: "w-3.5 h-3.5" }), "Repozytoria GitHub (15)"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setTab("drive"),
								className: `min-h-[36px] px-3 py-1.5 rounded-md text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition ${tab === "drive" ? "bg-[#bd453e] text-[#edf0f2]" : "text-[#9ca6b1] hover:text-[#edf0f2]"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, { className: "w-3.5 h-3.5" }), "Google Drive (2)"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setTab("assets"),
								className: `min-h-[36px] px-3 py-1.5 rounded-md text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition ${tab === "assets" ? "bg-[#bd453e] text-[#edf0f2]" : "text-[#9ca6b1] hover:text-[#edf0f2]"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "w-3.5 h-3.5" }), "Audyt 3D i Manifesty"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setTab("api"),
								className: `min-h-[36px] px-3 py-1.5 rounded-md text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition ${tab === "api" ? "bg-[#bd453e] text-[#edf0f2]" : "text-[#9ca6b1] hover:text-[#edf0f2]"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Terminal, { className: "w-3.5 h-3.5" }), "Tester API"]
							})
						]
					}), githubData && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-xs font-mono-tabular text-[#9ca6b1]",
						children: [
							"Połączono live: ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[#c6a66b] font-semibold",
								children: [
									githubData.liveCount,
									"/",
									githubData.totalConnected
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": "true",
								children: " · "
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Źródło: ", githubData.source] })
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex-1 overflow-y-auto scroll-modal-y p-5 space-y-5",
					children: [
						tab === "repos" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5",
								children: CONNECTOR_AGENT_LANES.map((lane) => {
									const active = laneFilter === lane.id;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setLaneFilter(active ? "all" : lane.id),
										className: `text-left rounded-lg border p-3.5 transition cursor-pointer ${active ? "border-[#c6a66b] bg-[#191f28]" : "border-[#252e3a] bg-[#12171e] hover:border-[#3c4858]"}`,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2 text-xs font-bold text-[#edf0f2]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "truncate",
													children: lane.title
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cpu, { className: "w-3.5 h-3.5 text-[#c6a66b] shrink-0" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-1 text-[11px] text-[#9ca6b1] leading-snug",
												children: lane.subtitle
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-2 pt-2 border-t border-[#232b35] text-[11px] text-[#d5dce2] leading-snug",
												children: lane.appliedInGame
											})
										]
									}, lane.id);
								})
							}),
							githubError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rounded-lg border border-[#bd453e] bg-[#bd453e]/15 px-4 py-3 text-xs text-[#f8cbc8]",
								children: githubError
							}),
							githubLoading && !githubData && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "py-10 text-center text-sm text-[#9ca6b1]",
								children: "Synchronizacja połączonych repozytoriów GitHub…"
							}),
							githubData && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 md:grid-cols-2 gap-3",
								children: filteredRepos.map((repo) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-[#252e3a] bg-[#12171e] p-4 flex flex-col justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
													href: repo.repoUrl,
													target: "_blank",
													rel: "noopener noreferrer",
													className: "font-display text-sm font-bold text-[#edf0f2] hover:text-[#c6a66b] inline-flex items-center gap-1.5 truncate",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: repo.fullName }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "w-3.5 h-3.5 shrink-0 text-[#8398a8]" })]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-mono-tabular text-[11px] text-[#9ca6b1] shrink-0",
													children: [
														repo.language || "Tooling",
														" · ",
														repo.defaultBranch
													]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs font-semibold text-[#c6a66b]",
												children: repo.roleTitle
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-[#aeb7c1] leading-relaxed",
												children: repo.gameIntegration
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "pt-2.5 border-t border-[#232b35] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono-tabular text-[#8b98a6]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [repo.stars !== null ? `★ ${repo.stars.toLocaleString("pl-PL")}` : "Tryb offline", repo.license ? ` · ${repo.license}` : ""] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Aktualizacja: ", formatDatePl(repo.pushedAt)] })]
									})]
								}, repo.id))
							})
						] }),
						tab === "drive" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-[#252e3a] bg-[#12171e] p-4 flex flex-wrap items-center justify-between gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-sm font-bold text-[#edf0f2]",
											children: "Integracja Google Drive (tylko do odczytu)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-[#9ca6b1]",
											children: driveUser ? `Połączono jako ${driveUser.displayName || driveUser.email || "użytkownik Google"}` : "Połącz konto Google, aby przeglądać foldery 3D bezpośrednio z Google Drive."
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex items-center gap-2",
										children: !driveToken ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => void handleDriveSignIn(),
											disabled: driveLoading,
											className: "gsi-material-button inline-flex items-center justify-center h-[40px] px-3 rounded-[4px] border border-[#747775] bg-white hover:bg-[#f8f9fa] text-[#1f1f1f] text-[14px] font-medium tracking-[0.25px] cursor-pointer disabled:opacity-60 transition",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex items-center gap-2.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
													version: "1.1",
													xmlns: "http://www.w3.org/2000/svg",
													viewBox: "0 0 48 48",
													className: "w-[18px] h-[18px] block shrink-0",
													"aria-hidden": "true",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
															fill: "#EA4335",
															d: "M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
															fill: "#4285F4",
															d: "M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
															fill: "#FBBC05",
															d: "M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
															fill: "#34A853",
															d: "M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
														})
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sign in with Google" })]
											})
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => void handleDriveSignOut(),
											className: "min-h-[40px] px-3 py-1.5 rounded-lg border border-[#2b3440] bg-[#141920] hover:bg-[#1b222c] text-xs font-semibold text-[#d5dce2] inline-flex items-center gap-1.5 cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "w-3.5 h-3.5 text-[#bd453e]" }), "Wyloguj Google Drive"]
										})
									})]
								}),
								driveError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "rounded-lg border border-[#bd453e] bg-[#bd453e]/15 px-4 py-3 text-xs text-[#f8cbc8]",
									children: driveError
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-1 md:grid-cols-2 gap-3",
									children: DRIVE_ASSET_FOLDERS.map((folder) => {
										const files = driveFolders[folder.id] || [];
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-lg border border-[#252e3a] bg-[#12171e] overflow-hidden flex flex-col",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "px-4 py-3 border-b border-[#232b35] flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "min-w-0",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-xs font-bold text-[#edf0f2] truncate",
														children: folder.label
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-[11px] font-mono-tabular text-[#8b98a6] truncate",
														children: folder.targetDir
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
													href: `https://drive.google.com/drive/folders/${folder.id}`,
													target: "_blank",
													rel: "noopener noreferrer",
													className: "text-xs text-[#c6a66b] hover:underline inline-flex items-center gap-1 shrink-0",
													children: ["Drive", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "w-3 h-3" })]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "divide-y divide-[#202731] max-h-[280px] overflow-y-auto scroll-modal-y",
												children: !driveToken ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "p-4 text-xs text-[#9ca6b1]",
													children: "Zaloguj się powyżej, aby wczytać bieżącą zawartość folderu Google Drive."
												}) : driveLoading && files.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "p-4 text-xs text-[#9ca6b1]",
													children: "Pobieranie listy plików…"
												}) : files.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "p-4 text-xs text-[#9ca6b1]",
													children: "Brak plików lub brak uprawnień do folderu."
												}) : files.map((file) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "px-4 py-2 flex items-center justify-between gap-2 text-xs font-mono-tabular",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[#d5dce2] truncate",
														children: file.name
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[#9ca6b1] shrink-0",
														children: formatDriveFileSize(file.size)
													})]
												}, file.id))
											})]
										}, folder.id);
									})
								})
							]
						}),
						tab === "assets" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4",
							children: [auditError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rounded-lg border border-[#bd453e] bg-[#bd453e]/15 px-4 py-3 text-xs text-[#f8cbc8]",
								children: auditError
							}), auditData && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-[#252e3a] bg-[#12171e] p-4 space-y-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center justify-between gap-2 text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-bold text-[#edf0f2] inline-flex items-center gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, { className: "w-4 h-4 text-[#c6a66b]" }), "Budżet paczki assetów 3D (public/assets)"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-mono-tabular text-[#c6a66b] font-semibold",
												children: [
													formatBytesMb(auditData.publicAssetsBytes),
													" / ",
													formatBytesMb(auditData.deployBudgetBytes),
													" (",
													budgetPct,
													"%)"
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-2 w-full rounded bg-[#090c10] overflow-hidden",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "h-full bg-[#bd453e]",
												style: { width: `${Math.max(2, budgetPct)}%` }
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-[11px] text-[#9ca6b1] font-mono-tabular",
											children: [
												"Plików w public/assets: ",
												auditData.totalFiles,
												" · Ostatnia kontrola: ",
												formatDatePl(auditData.checkedAt)
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5",
									children: auditData.manifests.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-lg border border-[#252e3a] bg-[#12171e] p-3.5 space-y-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2 text-xs font-bold text-[#edf0f2]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: m.label }), m.exists ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4 text-[#34d399]" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4 text-[#bd453e]" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[11px] font-mono-tabular text-[#8398a8] truncate",
												children: m.path
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-xs text-[#c6a66b] pt-1",
												children: m.summary
											})
										]
									}, m.id))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-[#252e3a] bg-[#12171e] overflow-hidden",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "px-4 py-2.5 border-b border-[#252e3a] text-xs font-bold text-[#edf0f2]",
										children: [
											"Zweryfikowane modele 3D w paczce gry (",
											auditData.models3d.length,
											")"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "divide-y divide-[#202731]",
										children: auditData.models3d.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "px-4 py-2 flex flex-wrap items-center justify-between gap-2 text-xs font-mono-tabular",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[#d5dce2] truncate",
												children: f.relPath
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-3 shrink-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[#9ca6b1]",
													children: formatBytesMb(f.sizeBytes)
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: f.validBinaryHeader ? "text-[#34d399]" : "text-[#c6a66b]",
													children: f.validBinaryHeader === true ? "GLB OK" : f.validBinaryHeader === false ? "USZKODZONY" : f.ext.toUpperCase()
												})]
											})]
										}, f.relPath))
									})]
								})
							] })]
						}),
						tab === "api" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-2",
								children: API_PROBE_TARGETS.map((ep) => {
									const active = apiSelectedPath === ep.path;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => void runApiProbe(ep.path),
										className: `text-left rounded-lg border px-3.5 py-2.5 flex items-center justify-between gap-3 cursor-pointer transition ${active ? "border-[#c6a66b] bg-[#191f28]" : "border-[#252e3a] bg-[#12171e] hover:border-[#3c4858]"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "font-mono-tabular text-xs font-bold text-[#edf0f2] truncate",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[#34d399] mr-2",
													children: ep.method
												}), ep.path]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[11px] text-[#9ca6b1] truncate mt-0.5",
												children: ep.label
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-3.5 h-3.5 text-[#c6a66b] shrink-0" })]
									}, ep.id);
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-lg border border-[#252e3a] bg-[#090c10] p-4 space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between text-xs font-mono-tabular",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[#9ca6b1]",
										children: ["Endpoint: ", apiSelectedPath]
									}), apiResult && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: apiResult.status >= 200 && apiResult.status < 300 ? "text-[#34d399]" : "text-[#bd453e]",
										children: [
											"HTTP ",
											apiResult.status,
											" · ",
											apiResult.durationMs,
											" ms"
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
									className: "text-[11px] font-mono-tabular text-[#d5dce2] overflow-x-auto max-h-[320px] leading-relaxed",
									children: apiLoading ? "Wykonywanie zapytania…" : apiResult ? apiResult.body : "Wybierz endpoint powyżej, aby przetestować połączenie z serwerem."
								})]
							})]
						})
					]
				})
			]
		})
	});
}
export { ConnectorStudioModal };
