const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./ConnectorStudioModal-Bfq4rFS0.js","./react-vendor-GgLRPc-F.js","./index-DwlxFq4P.js","./three-core-NqyHJwaY.js","./three-extras-CckFTcYd.js","./index-DSECVWBG.css","./firebase-vendor-CSNYbVjQ.js"])))=>i.map(i=>d[i]);
import { r as require_react, t as require_jsx_runtime } from "./react-vendor-GgLRPc-F.js";
import { $ as Users, A as GitBranch, B as Rocket, D as Eye, F as Map, G as ShieldAlert, H as RotateCw, I as MapPin, J as Square, K as SlidersHorizontal, N as Lightbulb, O as EyeOff, P as LogOut, Q as UserCheck, S as Copy, U as Settings, X as Sun, Y as Star, _ as ChevronDown, at as Zap, b as ChevronUp, et as Volume2, g as Check, h as Camera, it as X, j as Heart, k as Gauge, m as ArrowRightLeft, nt as Wifi, p as resolvePublicAssetUrl, q as Sparkles, r as QUALITY_PROFILE_OPTIONS, rt as WifiOff, t as __vitePreload, tt as VolumeX, v as ChevronLeft, w as Crosshair, x as Compass, y as ChevronRight } from "./index-DwlxFq4P.js";
import { a as WORLD_BOUNDS, n as CHELMEK_LANDMARKS } from "./chelmekData-_NQFbWnH.js";
import { t as WEAPON_SPECS } from "./chelmekWeapons-_NyEhvKN.js";
// src/components/ChelmekHud.tsx
var import_react = require_react();
var import_jsx_runtime = require_jsx_runtime();
var ConnectorStudioModal = (0, import_react.lazy)(() => __vitePreload(() => import("./ConnectorStudioModal-Bfq4rFS0.js").then((m) => ({ default: m.ConnectorStudioModal })), __vite__mapDeps([0,1,2,3,4,5,6]), import.meta.url));
function WeaponIcon({ id, active, compact = false }) {
	const tone = active ? "#f7efe0" : "#cbbba0";
	const accent = active ? "#e2a04a" : "#8b99a8";
	const cls = compact ? "w-7 h-3.5 shrink-0" : "w-8 h-4 shrink-0";
	switch (id) {
		case 0: return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 44 20",
			className: cls,
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M8 17 L11 10 L14 9 L14 5.8 L36 5.8 L36 8.6 L21 8.6 L19.5 11.2 L16 11.2 L13.5 17 Z",
					fill: tone
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "14.5",
					y: "6.4",
					width: "11",
					height: "2",
					rx: "0.5",
					fill: accent
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "33.5",
					y: "4.7",
					width: "2",
					height: "1.4",
					fill: accent
				})
			]
		});
		case 1: return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 48 22",
			className: cls,
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M4 7 L9 7 L11 5.5 L32 5.5 L33 6.8 L43 6.8 L43 8.6 L33 8.6 L31 11 L26 11 L25 18.5 L21.5 18.5 L22.2 11 L15 11 L12 17 L8.5 17 L10.2 10.5 L4 10.5 Z",
					fill: tone
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "14",
					y: "4",
					width: "12",
					height: "1.5",
					rx: "0.5",
					fill: accent
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "22",
					y: "12.2",
					width: "3",
					height: "5.5",
					rx: "0.4",
					fill: accent
				})
			]
		});
		case 2: return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 52 22",
			className: cls,
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M3 7 L14 7 L16 5.5 L36 5.5 L37 7 L49 7 L49 8.6 L37 8.6 L36 10.5 L29 10.5 L27 17.5 L23.5 17.5 L24.5 10.5 L18 10.5 L15.5 16.5 L12 16.5 L13.5 11 L3 12 Z",
					fill: tone
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "19",
					y: "3.8",
					width: "9",
					height: "1.8",
					rx: "0.6",
					fill: accent
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "24",
					y: "12",
					width: "3.5",
					height: "5",
					rx: "0.5",
					fill: accent
				})
			]
		});
		case 3: return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 54 22",
			className: cls,
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M2 7.5 L13 7 L15 5.6 L34 5.6 L35 7.2 L51 7.2 L51 8.8 L35 8.8 L34 10.4 L28 10.4 L25.5 18 L22 18 L24 10.4 L17 10.4 L14.5 16.5 L11.2 16.5 L12.8 11 L2 12.6 Z",
					fill: tone
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "18",
					y: "4.2",
					width: "12",
					height: "1.4",
					fill: accent
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M24 11 L27 11 L25.5 17.5 L22.5 17.5 Z",
					fill: accent
				})
			]
		});
		case 4: return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 54 22",
			className: cls,
			"aria-hidden": "true",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M2 8.5 L12 8 L15 6.4 L49 6.4 L49 8.2 L38 8.2 L38 10.2 L20 10.2 L15.5 16 L11.5 16 L13.8 11.2 L2 13 Z",
				fill: tone
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "24",
				y: "8.8",
				width: "11",
				height: "2.4",
				rx: "0.8",
				fill: accent
			})]
		});
		case 5: return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 56 22",
			className: cls,
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M2 7.2 L14 7.2 L16 5.8 L36 5.8 L37 7.2 L54 7.2 L54 8.6 L37 8.6 L36 10.4 L28 10.4 L27 15.5 L23.5 15.5 L24 10.4 L17.5 10.4 L15 16.5 L11.8 16.5 L13.5 11 L2 12.2 Z",
					fill: tone
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "17",
					y: "2.8",
					width: "14",
					height: "2.6",
					rx: "1",
					fill: accent
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "51",
					y: "6.7",
					width: "3",
					height: "2.4",
					fill: accent
				})
			]
		});
		case 6: return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 58 22",
			className: cls,
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M2 7.8 L15 7.2 L17 6 L34 6 L35 7.4 L55 7.4 L55 8.8 L35 8.8 L34 10.6 L21 10.6 L19 16.5 L15.5 16.5 L17 11 L2 11.5 Z",
					fill: tone
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "18",
					y: "2.4",
					width: "15",
					height: "2.8",
					rx: "1.1",
					fill: accent
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "52",
					y: "6.6",
					width: "4",
					height: "3",
					rx: "0.4",
					fill: accent
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M32 10.5 L30 16 M32 10.5 L35 16",
					stroke: accent,
					strokeWidth: "1.4"
				})
			]
		});
		case 7: return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 56 22",
			className: cls,
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M2 7.5 L13 7.2 L15 5.4 L36 5.4 L37 7.2 L53 7.2 L53 9 L37 9 L35 11.2 L19 11.2 L16.5 16.8 L13 16.8 L14.5 11.2 L2 12.5 Z",
					fill: tone
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "22",
					y: "10.8",
					width: "8.5",
					height: "6.5",
					rx: "0.8",
					fill: accent
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M35 10.5 L33 17 M35 10.5 L38.5 17",
					stroke: accent,
					strokeWidth: "1.4"
				})
			]
		});
		case 8: return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 50 22",
			className: cls,
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M5 7 L29 7 L31 7.6 L47 7.6 L47 9.8 L31 9.8 L29 11 L22 11 L20.5 18 L17 18 L18.2 11 L11 11 L9 14 L5 14 Z",
					fill: tone
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "31",
					y: "7.1",
					width: "16",
					height: "3",
					rx: "1",
					fill: accent
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "14",
					y: "4.8",
					width: "9",
					height: "1.8",
					rx: "0.5",
					fill: accent
				})
			]
		});
		default: return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 50 22",
			className: cls,
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M3 7.5 L11 7.5 L14 5.5 L34 5.5 L34 7 L46 7 L46 10.5 L34 10.5 L33 12.2 L20 12.2 L17.5 17.5 L13.8 17.5 L15.5 11.8 L10 11.8 L3 14.2 Z",
					fill: tone
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "18.5",
					y: "5.8",
					width: "9",
					height: "6.2",
					rx: "1.4",
					fill: accent
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "42.5",
					y: "6.3",
					width: "3.5",
					height: "4.8",
					rx: "0.5",
					fill: accent
				})
			]
		});
	}
}
var COMPASS_DIRS = [
	"N",
	"NE",
	"E",
	"SE",
	"S",
	"SW",
	"W",
	"NW"
];
function yawToCompass(yawRad) {
	const deg = ((180 - yawRad * 180 / Math.PI) % 360 + 360) % 360;
	return COMPASS_DIRS[Math.round(deg / 45) % 8];
}
var QUALITY_SHORT_LABEL = {
	auto: "Auto",
	low: "Niska",
	medium: "Śred.",
	high: "Wys.",
	ultra: "Ultra"
};
var MAP_W = 640;
var MAP_H = 820;
function worldToCanvas(x, z) {
	const u = (x - WORLD_BOUNDS.x0) / (WORLD_BOUNDS.x1 - WORLD_BOUNDS.x0);
	const v = (z - WORLD_BOUNDS.z0) / (WORLD_BOUNDS.z1 - WORLD_BOUNDS.z0);
	return [u * MAP_W, v * MAP_H];
}
function canvasToWorld(cx, cy) {
	return [WORLD_BOUNDS.x0 + cx / MAP_W * (WORLD_BOUNDS.x1 - WORLD_BOUNDS.x0), WORLD_BOUNDS.z0 + cy / MAP_H * (WORLD_BOUNDS.z1 - WORLD_BOUNDS.z0)];
}
function renderBaseMapCanvas(world) {
	const cv = document.createElement("canvas");
	cv.width = MAP_W;
	cv.height = MAP_H;
	const ctx = cv.getContext("2d");
	ctx.fillStyle = "#111a20";
	ctx.fillRect(0, 0, MAP_W, MAP_H);
	for (const a of world.areas) {
		if (a.k === "water" || a.p.length < 6) continue;
		ctx.fillStyle = a.k === "forest" ? "#1a3622" : a.k === "meadow" || a.k === "grass" || a.k === "park" ? "#1e301d" : a.k === "farm" || a.k === "field" ? "#242a1b" : a.k === "residential" ? "#1e252c" : "#192229";
		ctx.beginPath();
		for (let i = 0; i < a.p.length; i += 2) {
			const [px, py] = worldToCanvas(a.p[i], a.p[i + 1]);
			if (i === 0) ctx.moveTo(px, py);
			else ctx.lineTo(px, py);
		}
		ctx.closePath();
		ctx.fill();
	}
	ctx.fillStyle = "#1f5373";
	for (const a of world.areas) {
		if (a.k !== "water" || a.p.length < 6) continue;
		ctx.beginPath();
		for (let i = 0; i < a.p.length; i += 2) {
			const [px, py] = worldToCanvas(a.p[i], a.p[i + 1]);
			if (i === 0) ctx.moveTo(px, py);
			else ctx.lineTo(px, py);
		}
		ctx.closePath();
		ctx.fill();
	}
	ctx.strokeStyle = "#2b6c91";
	ctx.lineWidth = 1.4;
	for (const st of world.streams) {
		if (st.tn || st.p.length < 4) continue;
		ctx.beginPath();
		for (let i = 0; i < st.p.length; i += 2) {
			const [px, py] = worldToCanvas(st.p[i], st.p[i + 1]);
			if (i === 0) ctx.moveTo(px, py);
			else ctx.lineTo(px, py);
		}
		ctx.stroke();
	}
	ctx.strokeStyle = "#6f7c8a";
	ctx.lineWidth = 1.6;
	ctx.setLineDash([4, 3]);
	for (const rl of world.rails) {
		if (rl.p.length < 4) continue;
		ctx.beginPath();
		for (let i = 0; i < rl.p.length; i += 2) {
			const [px, py] = worldToCanvas(rl.p[i], rl.p[i + 1]);
			if (i === 0) ctx.moveTo(px, py);
			else ctx.lineTo(px, py);
		}
		ctx.stroke();
	}
	ctx.setLineDash([]);
	ctx.strokeStyle = "#3d4a57";
	ctx.lineWidth = 1;
	for (const r of world.roads) {
		if (r.k === "primary" || r.k === "secondary" || r.k === "tertiary" || r.p.length < 4) continue;
		ctx.beginPath();
		for (let i = 0; i < r.p.length; i += 2) {
			const [px, py] = worldToCanvas(r.p[i], r.p[i + 1]);
			if (i === 0) ctx.moveTo(px, py);
			else ctx.lineTo(px, py);
		}
		ctx.stroke();
	}
	for (const r of world.roads) {
		if (r.k !== "primary" && r.k !== "secondary" && r.k !== "tertiary") continue;
		ctx.strokeStyle = r.k === "tertiary" ? "#91a1b5" : "#dba048";
		ctx.lineWidth = r.k === "tertiary" ? 1.5 : 2.3;
		ctx.beginPath();
		for (let i = 0; i < r.p.length; i += 2) {
			const [px, py] = worldToCanvas(r.p[i], r.p[i + 1]);
			if (i === 0) ctx.moveTo(px, py);
			else ctx.lineTo(px, py);
		}
		ctx.stroke();
	}
	ctx.fillStyle = "#6e7681";
	for (const b of world.buildings) {
		if (b.p.length < 6) continue;
		ctx.beginPath();
		for (let i = 0; i < b.p.length; i += 2) {
			const [px, py] = worldToCanvas(b.p[i], b.p[i + 1]);
			if (i === 0) ctx.moveTo(px, py);
			else ctx.lineTo(px, py);
		}
		ctx.closePath();
		ctx.fill();
	}
	ctx.font = "bold 13px Outfit, system-ui, sans-serif";
	ctx.textAlign = "center";
	ctx.fillStyle = "rgba(243, 234, 215, 0.72)";
	for (const [text, wx, wz] of [
		[
			"CHEŁMEK",
			0,
			-40
		],
		[
			"WZGÓRZE SKAŁA",
			-1050,
			70
		],
		[
			"GORZÓW",
			-1470,
			2240
		],
		[
			"BOBREK",
			-280,
			3760
		],
		[
			"DZIEĆKOWICE",
			-2220,
			-2800
		]
	]) {
		const [px, py] = worldToCanvas(wx, wz);
		ctx.fillText(text, px, py);
	}
	return cv;
}
function ChelmekHud({ hud, toast, world, inputRef, isMobile, showTouchControls, settings, onUpdateSettings, onPauseChanged, onReturnToMenu, onLogout, onAction, onCycleCamera, onCycleTime, onSelectWeapon, onReload, onToggleBipod, onCycleScope, onTeleport, onToggleTerrainDebug, onTriggerAbility }) {
	const [mapOpen, setMapOpen] = (0, import_react.useState)(false);
	const [settingsOpen, setSettingsOpen] = (0, import_react.useState)(false);
	const [connectorStudioOpen, setConnectorStudioOpen] = (0, import_react.useState)(false);
	const [mobileArsenalOpen, setMobileArsenalOpen] = (0, import_react.useState)(false);
	const [mpOpen, setMpOpen] = (0, import_react.useState)(false);
	const [quickQualityOpen, setQuickQualityOpen] = (0, import_react.useState)(false);
	const [hudMinimal, setHudMinimal] = (0, import_react.useState)(false);
	const [jetHelpOpen, setJetHelpOpen] = (0, import_react.useState)(false);
	const [terrainTableExpanded, setTerrainTableExpanded] = (0, import_react.useState)(false);
	const [copiedLink, setCopiedLink] = (0, import_react.useState)(false);
	const [joySprinting, setJoySprinting] = (0, import_react.useState)(false);
	const joySprintingRef = (0, import_react.useRef)(false);
	const miniCanvasRef = (0, import_react.useRef)(null);
	const fullCanvasRef = (0, import_react.useRef)(null);
	const lastMiniDrawRef = (0, import_react.useRef)({
		px: NaN,
		pz: NaN,
		yaw: NaN,
		polCount: -1,
		mpCount: -1,
		at: 0,
		canvas: null
	});
	const joyRef = (0, import_react.useRef)(null);
	const joyKnobRef = (0, import_react.useRef)(null);
	const joyOriginRef = (0, import_react.useRef)({
		cx: 0,
		cy: 0,
		maxR: 38
	});
	const joyPointerId = (0, import_react.useRef)(null);
	const firePointerId = (0, import_react.useRef)(null);
	const fireLastPosRef = (0, import_react.useRef)({
		x: 0,
		y: 0
	});
	const aimPointerId = (0, import_react.useRef)(null);
	const gasPointerId = (0, import_react.useRef)(null);
	const brakePointerId = (0, import_react.useRef)(null);
	const jetClimbPointerId = (0, import_react.useRef)(null);
	const jetDescendPointerId = (0, import_react.useRef)(null);
	const jetBoostPointerId = (0, import_react.useRef)(null);
	const baseMapCanvas = (0, import_react.useMemo)(() => world ? renderBaseMapCanvas(world) : null, [world]);
	const activeSpec = WEAPON_SPECS[hud.weapon.activeWeapon] ?? WEAPON_SPECS[0];
	const isIronManSelected = hud.ability?.characterId === "ironman";
	const isNeoSelected = hud.ability?.characterId === "neo";
	const isIronManFlightHud = Boolean(isIronManSelected && hud.ability && hud.ability.transformMix > .1);
	const isIronManAirborne = Boolean(isIronManSelected && hud.ironman && hud.ability && hud.ability.transformMix > .25);
	const isNeoAirborne = Boolean(isNeoSelected && hud.neoFlying);
	const isAnyCharFlight = isIronManAirborne || isNeoAirborne;
	const isHeliActive = Boolean(hud.heli);
	const isFlightHudActive = isIronManFlightHud || isNeoAirborne || isHeliActive;
	const isIronManCombat = Boolean(isIronManSelected && !isHeliActive && (isIronManAirborne || hud.weapon.armed));
	const isHumanArmed = hud.weapon.armed && !isIronManSelected && !isAnyCharFlight && !isHeliActive;
	const isOnFootHud = !isHeliActive && hud.weapon.armed && !isAnyCharFlight;
	const pipActive = isHumanArmed && !mapOpen && !settingsOpen && hud.camMode !== 3 && hud.weapon.activeWeapon === 5 && hud.weapon.scopeZoom > 0;
	const onPauseChangedRef = (0, import_react.useRef)(onPauseChanged);
	onPauseChangedRef.current = onPauseChanged;
	const releaseAllTouchInputs = (0, import_react.useCallback)(() => {
		joyPointerId.current = null;
		firePointerId.current = null;
		aimPointerId.current = null;
		gasPointerId.current = null;
		brakePointerId.current = null;
		jetClimbPointerId.current = null;
		jetDescendPointerId.current = null;
		jetBoostPointerId.current = null;
		if (joyRef.current) joyRef.current.style.transform = "translate3d(0px, 0px, 0px)";
		if (joyKnobRef.current) joyKnobRef.current.style.transform = "translate3d(0px, 0px, 0px)";
		if (joySprintingRef.current) {
			joySprintingRef.current = false;
			setJoySprinting(false);
		}
		inputRef.current.mx = 0;
		inputRef.current.my = 0;
		inputRef.current.sprint = false;
		inputRef.current.fire = false;
		inputRef.current.aim = false;
		inputRef.current.gas = 0;
		inputRef.current.brake = 0;
		inputRef.current.jump = false;
		inputRef.current.jetMissile = false;
		inputRef.current.jetDescend = false;
		inputRef.current.jetBoost = false;
		inputRef.current.heliSearchlight = false;
	}, [inputRef]);
	(0, import_react.useEffect)(() => {
		const onVisOrBlur = () => {
			if (document.hidden || !document.hasFocus()) releaseAllTouchInputs();
		};
		const onBlur = () => releaseAllTouchInputs();
		window.addEventListener("blur", onBlur);
		document.addEventListener("visibilitychange", onVisOrBlur);
		return () => {
			window.removeEventListener("blur", onBlur);
			document.removeEventListener("visibilitychange", onVisOrBlur);
		};
	}, [releaseAllTouchInputs]);
	(0, import_react.useEffect)(() => {
		onPauseChangedRef.current(settingsOpen);
		if (settingsOpen) {
			setQuickQualityOpen(false);
			setJetHelpOpen(false);
			releaseAllTouchInputs();
		}
	}, [settingsOpen, releaseAllTouchInputs]);
	(0, import_react.useEffect)(() => {
		if (!isFlightHudActive) setJetHelpOpen(false);
	}, [isFlightHudActive]);
	(0, import_react.useEffect)(() => {
		const onKey = (e) => {
			const target = e.target;
			if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) {
				if (e.code === "Escape") {
					setMpOpen(false);
					setQuickQualityOpen(false);
					target.blur();
				}
				return;
			}
			if (e.code === "KeyM" && !settingsOpen) {
				e.preventDefault();
				setMapOpen((prev) => {
					const next = !prev;
					if (next) releaseAllTouchInputs();
					return next;
				});
			} else if (e.code === "KeyH" && !settingsOpen && !mapOpen) {
				e.preventDefault();
				setHudMinimal((prev) => !prev);
			} else if (e.code === "Escape") {
				e.preventDefault();
				if (jetHelpOpen) setJetHelpOpen(false);
				else if (quickQualityOpen) setQuickQualityOpen(false);
				else if (mpOpen) setMpOpen(false);
				else if (mapOpen) setMapOpen(false);
				else if (mobileArsenalOpen) setMobileArsenalOpen(false);
				else setSettingsOpen((s) => !s);
			}
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [
		jetHelpOpen,
		mapOpen,
		mpOpen,
		mobileArsenalOpen,
		quickQualityOpen,
		settingsOpen,
		releaseAllTouchInputs
	]);
	(0, import_react.useEffect)(() => {
		if (mapOpen) {
			setJetHelpOpen(false);
			releaseAllTouchInputs();
		}
	}, [mapOpen, releaseAllTouchInputs]);
	(0, import_react.useEffect)(() => {
		if (hudMinimal && !showTouchControls) return;
		const cv = miniCanvasRef.current;
		if (!cv || !baseMapCanvas) return;
		const now = performance.now();
		const prev = lastMiniDrawRef.current;
		const polCount = hud.police.length;
		const mpCount = hud.multiplayer.remotePlayers.length;
		if (prev.canvas === baseMapCanvas && Math.abs(hud.px - prev.px) < .35 && Math.abs(hud.pz - prev.pz) < .35 && Math.abs(hud.yaw - prev.yaw) < .03 && polCount === prev.polCount && mpCount === prev.mpCount && polCount === 0 && mpCount === 0 && !hud.ability?.radarScanActive && now - prev.at < 750) return;
		prev.px = hud.px;
		prev.pz = hud.pz;
		prev.yaw = hud.yaw;
		prev.polCount = polCount;
		prev.mpCount = mpCount;
		prev.at = now;
		prev.canvas = baseMapCanvas;
		const ctx = cv.getContext("2d");
		if (!ctx) return;
		const w = cv.width;
		const h = cv.height;
		ctx.fillStyle = "#111922";
		ctx.fillRect(0, 0, w, h);
		const viewSpanM = 340;
		const [px, py] = worldToCanvas(hud.px, hud.pz);
		const sx = viewSpanM / (WORLD_BOUNDS.x1 - WORLD_BOUNDS.x0) * MAP_W;
		const srcW = Math.max(24, sx);
		const srcH = Math.max(20, srcW * h / w);
		ctx.drawImage(baseMapCanvas, px - srcW / 2, py - srcH / 2, srcW, srcH, 0, 0, w, h);
		for (const v of hud.vehicles) {
			const dx = (v.x - hud.px) / viewSpanM * w;
			const dz = (v.z - hud.pz) / (viewSpanM * (h / w)) * h;
			const vx = w / 2 + dx;
			const vy = h / 2 + dz;
			if (vx < 2 || vx > w - 2 || vy < 2 || vy > h - 2) continue;
			if (v.kind === 2) {
				ctx.strokeStyle = "#38bdf8";
				ctx.lineWidth = 1.6;
				ctx.beginPath();
				ctx.arc(vx, vy, 4.8, 0, Math.PI * 2);
				ctx.moveTo(vx - 4, vy - 4);
				ctx.lineTo(vx + 4, vy + 4);
				ctx.moveTo(vx + 4, vy - 4);
				ctx.lineTo(vx - 4, vy + 4);
				ctx.stroke();
				continue;
			}
			ctx.fillStyle = v.kind === 1 ? "#34d399" : "#fbbf24";
			ctx.beginPath();
			ctx.arc(vx, vy, 2.8, 0, Math.PI * 2);
			ctx.fill();
		}
		const radarScan = Boolean(hud.ability?.radarScanActive);
		if (radarScan) {
			ctx.strokeStyle = "rgba(131, 152, 168, 0.45)";
			ctx.lineWidth = 1.2;
			ctx.beginPath();
			ctx.arc(w / 2, h / 2, Math.min(w, h) * .42, 0, Math.PI * 2);
			ctx.stroke();
		}
		for (const p of hud.police) {
			const dx = (p.x - hud.px) / viewSpanM * w;
			const dz = (p.z - hud.pz) / (viewSpanM * (h / w)) * h;
			const px2 = w / 2 + dx;
			const py2 = h / 2 + dz;
			if (px2 < 3 || px2 > w - 3 || py2 < 3 || py2 > h - 3) continue;
			if (radarScan) {
				ctx.strokeStyle = "rgba(147, 197, 253, 0.9)";
				ctx.lineWidth = 1.6;
				ctx.beginPath();
				ctx.arc(px2, py2, p.kind === "car" ? 6.8 : 5.4, 0, Math.PI * 2);
				ctx.stroke();
			}
			ctx.fillStyle = p.kind === "car" ? "#ef4444" : "#60a5fa";
			ctx.strokeStyle = p.kind === "car" ? "#3b82f6" : "#ffffff";
			ctx.lineWidth = 1.4;
			ctx.beginPath();
			ctx.arc(px2, py2, p.kind === "car" ? 3.8 : 2.7, 0, Math.PI * 2);
			ctx.fill();
			ctx.stroke();
		}
		for (const rp of hud.multiplayer.remotePlayers) {
			const dx = (rp.x - hud.px) / viewSpanM * w;
			const dz = (rp.z - hud.pz) / (viewSpanM * (h / w)) * h;
			const rx = w / 2 + dx;
			const ry = h / 2 + dz;
			if (rx < 3 || rx > w - 3 || ry < 3 || ry > h - 3) continue;
			ctx.fillStyle = rp.color || "#38bdf8";
			ctx.strokeStyle = "#ffffff";
			ctx.lineWidth = 1.4;
			ctx.beginPath();
			ctx.arc(rx, ry, 3.6, 0, Math.PI * 2);
			ctx.fill();
			ctx.stroke();
		}
		ctx.save();
		ctx.translate(w / 2, h / 2);
		ctx.rotate(hud.yaw);
		ctx.fillStyle = "#e2a04a";
		ctx.strokeStyle = "#ffffff";
		ctx.lineWidth = 1.5;
		ctx.beginPath();
		ctx.moveTo(0, 8);
		ctx.lineTo(-5, -6);
		ctx.lineTo(0, -3);
		ctx.lineTo(5, -6);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.restore();
	}, [
		hud,
		baseMapCanvas,
		hudMinimal,
		showTouchControls
	]);
	(0, import_react.useEffect)(() => {
		if (!mapOpen) return;
		const cv = fullCanvasRef.current;
		if (!cv || !baseMapCanvas) return;
		const ctx = cv.getContext("2d");
		if (!ctx) return;
		ctx.clearRect(0, 0, MAP_W, MAP_H);
		ctx.drawImage(baseMapCanvas, 0, 0);
		for (const lm of CHELMEK_LANDMARKS) {
			const [lx, ly] = worldToCanvas(lm.x, lm.z);
			ctx.fillStyle = "rgba(118, 183, 216, 0.9)";
			ctx.beginPath();
			ctx.arc(lx, ly, 4.5, 0, Math.PI * 2);
			ctx.fill();
			ctx.strokeStyle = "#0d131a";
			ctx.lineWidth = 1.5;
			ctx.stroke();
		}
		for (const v of hud.vehicles) {
			const [vx, vy] = worldToCanvas(v.x, v.z);
			if (v.kind === 2) {
				ctx.fillStyle = "#0f172a";
				ctx.strokeStyle = "#38bdf8";
				ctx.lineWidth = 2;
				ctx.beginPath();
				ctx.arc(vx, vy, 6.5, 0, Math.PI * 2);
				ctx.fill();
				ctx.stroke();
				ctx.fillStyle = "#38bdf8";
				ctx.font = "bold 9px Outfit, system-ui, sans-serif";
				ctx.textAlign = "center";
				ctx.fillText("H", vx, vy + 3.2);
				continue;
			}
			ctx.fillStyle = v.kind === 1 ? "#34d399" : "#fbbf24";
			ctx.beginPath();
			ctx.arc(vx, vy, 3, 0, Math.PI * 2);
			ctx.fill();
		}
		for (const p of hud.police) {
			const [px2, py2] = worldToCanvas(p.x, p.z);
			ctx.fillStyle = p.kind === "car" ? "#ef4444" : "#60a5fa";
			ctx.strokeStyle = "#ffffff";
			ctx.lineWidth = 1.5;
			ctx.beginPath();
			ctx.arc(px2, py2, p.kind === "car" ? 5 : 3.5, 0, Math.PI * 2);
			ctx.fill();
			ctx.stroke();
		}
		ctx.font = "bold 11px Outfit, system-ui, sans-serif";
		ctx.textAlign = "center";
		for (const rp of hud.multiplayer.remotePlayers) {
			const [rx, ry] = worldToCanvas(rp.x, rp.z);
			ctx.fillStyle = rp.color || "#38bdf8";
			ctx.strokeStyle = "#ffffff";
			ctx.lineWidth = 1.8;
			ctx.beginPath();
			ctx.arc(rx, ry, 5, 0, Math.PI * 2);
			ctx.fill();
			ctx.stroke();
			ctx.fillStyle = "rgba(11, 16, 20, 0.85)";
			ctx.fillText(rp.nick, rx + 1, ry - 9);
			ctx.fillStyle = "#e0f2fe";
			ctx.fillText(rp.nick, rx, ry - 10);
		}
		const [px, py] = worldToCanvas(hud.px, hud.pz);
		ctx.fillStyle = "rgba(226, 160, 74, 0.28)";
		ctx.beginPath();
		ctx.arc(px, py, 14, 0, Math.PI * 2);
		ctx.fill();
		ctx.fillStyle = "#e2a04a";
		ctx.strokeStyle = "#ffffff";
		ctx.lineWidth = 2;
		ctx.beginPath();
		ctx.arc(px, py, 5.5, 0, Math.PI * 2);
		ctx.fill();
		ctx.stroke();
	}, [
		mapOpen,
		hud,
		baseMapCanvas
	]);
	const handleMiniMapClick = (e) => {
		const cv = miniCanvasRef.current;
		if (!cv) return;
		const rect = cv.getBoundingClientRect();
		const rx = (e.clientX - rect.left) / rect.width - .5;
		const ry = (e.clientY - rect.top) / rect.height - .5;
		const viewSpanM = 340;
		onTeleport(hud.px + rx * viewSpanM, hud.pz + ry * (viewSpanM * (cv.height / cv.width)));
	};
	const handleFullMapClick = (e) => {
		const cv = fullCanvasRef.current;
		if (!cv) return;
		const rect = cv.getBoundingClientRect();
		const [tx, tz] = canvasToWorld((e.clientX - rect.left) / rect.width * MAP_W, (e.clientY - rect.top) / rect.height * MAP_H);
		onTeleport(tx, tz);
		setMapOpen(false);
	};
	const DEAD_ZONE = .12;
	const AUTO_SPRINT_NORM = .86;
	const MAX_FLOAT_SHIFT = 24;
	const beginJoystick = (clientX, clientY) => {
		const ring = joyRef.current;
		if (!ring) return;
		ring.style.transform = "translate3d(0px, 0px, 0px)";
		const rect = ring.getBoundingClientRect();
		const restCx = rect.left + rect.width / 2;
		const restCy = rect.top + rect.height / 2;
		const shiftX = Math.max(-24, Math.min(MAX_FLOAT_SHIFT, clientX - restCx));
		const shiftY = Math.max(-24, Math.min(MAX_FLOAT_SHIFT, clientY - restCy));
		ring.style.transform = `translate3d(${shiftX.toFixed(1)}px, ${shiftY.toFixed(1)}px, 0px)`;
		joyOriginRef.current = {
			cx: restCx + shiftX,
			cy: restCy + shiftY,
			maxR: Math.max(1, rect.width * .38)
		};
		updateJoystick(clientX, clientY);
	};
	const updateJoystick = (clientX, clientY) => {
		const { cx, cy, maxR } = joyOriginRef.current;
		let dx = clientX - cx;
		let dy = clientY - cy;
		const d = Math.hypot(dx, dy);
		if (d > maxR) {
			dx = dx / d * maxR;
			dy = dy / d * maxR;
		}
		if (joyKnobRef.current) joyKnobRef.current.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0px)`;
		const norm = Math.min(1, d / maxR);
		if (norm <= DEAD_ZONE) {
			inputRef.current.mx = 0;
			inputRef.current.my = 0;
			inputRef.current.sprint = false;
			if (joySprintingRef.current) {
				joySprintingRef.current = false;
				setJoySprinting(false);
			}
			return;
		}
		const linear = (norm - DEAD_ZONE) / .88;
		const scaled = linear * .68 + linear * linear * .32;
		const inv = d > 1e-4 ? scaled / d : 0;
		inputRef.current.mx = dx * inv;
		inputRef.current.my = -dy * inv;
		const wantSprint = norm >= AUTO_SPRINT_NORM && isOnFootHud && -dy > maxR * .3;
		inputRef.current.sprint = wantSprint;
		if (wantSprint !== joySprintingRef.current) {
			joySprintingRef.current = wantSprint;
			setJoySprinting(wantSprint);
		}
	};
	const resetJoystick = () => {
		joyPointerId.current = null;
		if (joyRef.current) joyRef.current.style.transform = "translate3d(0px, 0px, 0px)";
		if (joyKnobRef.current) joyKnobRef.current.style.transform = "translate3d(0px, 0px, 0px)";
		if (joySprintingRef.current) {
			joySprintingRef.current = false;
			setJoySprinting(false);
		}
		inputRef.current.mx = 0;
		inputRef.current.my = 0;
		inputRef.current.sprint = false;
	};
	const cycleWeaponStep = (delta) => {
		onSelectWeapon(((hud.weapon.activeWeapon + delta) % WEAPON_SPECS.length + WEAPON_SPECS.length) % WEAPON_SPECS.length);
	};
	const activeAmmo = hud.weapon.ammo[hud.weapon.activeWeapon] ?? 0;
	const activeMaxAmmo = hud.weapon.maxAmmo[hud.weapon.activeWeapon] ?? 0;
	const maxHp = Math.max(1, hud.playerMaxHp ?? 100);
	const hpPct = Math.max(0, Math.min(100, hud.playerHp / maxHp * 100));
	const wantedActive = hud.wanted.level > 0;
	const showHpBar = hud.playerHp < maxHp || wantedActive || Boolean(hud.ability);
	const copyRoomInvite = () => {
		try {
			const url = `${window.location.origin}${window.location.pathname}`;
			navigator.clipboard?.writeText(url);
			setCopiedLink(true);
			window.setTimeout(() => setCopiedLink(false), 1800);
		} catch {}
	};
	const compassDir = yawToCompass(hud.yaw);
	const fpsVal = Math.max(0, Math.round(hud.fps));
	const fpsTone = fpsVal >= 50 ? "text-[#34d399]" : fpsVal >= 30 ? "text-[#fbbf24]" : "text-[#f87171]";
	const fpsStateLabel = fpsVal >= 50 ? "Płynnie" : fpsVal >= 30 ? "Stabilnie" : "Obciążony";
	const frameMsText = typeof hud.frameTimeMs === "number" && Number.isFinite(hud.frameTimeMs) ? `${hud.frameTimeMs.toFixed(1)} ms` : "";
	const scaleText = typeof hud.renderScale === "number" && Number.isFinite(hud.renderScale) ? `${hud.renderScale.toFixed(2)}×` : "";
	const minimalDesktop = hudMinimal && !showTouchControls;
	const lowHpThresh = maxHp * .38;
	const lowHpOverlayOpacity = hud.playerHp < lowHpThresh ? Math.min(.56, (lowHpThresh - hud.playerHp) / lowHpThresh * .56) : 0;
	const bustedBannerActive = (hud.bustedBannerT ?? 0) > 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pointer-events-none fixed inset-0 z-10 select-none text-[#ece6da]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": "true",
				className: "pointer-events-none fixed inset-0 z-0",
				style: { background: "radial-gradient(circle at 50% 50%, transparent 56%, rgba(4, 6, 10, 0.36) 100%)" }
			}),
			lowHpOverlayOpacity > .01 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": "true",
				className: "pointer-events-none fixed inset-0 z-0 transition-opacity duration-200",
				style: {
					opacity: lowHpOverlayOpacity,
					background: "radial-gradient(circle at 50% 50%, transparent 52%, rgba(153, 27, 27, 0.82) 100%)"
				}
			}),
			bustedBannerActive && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-testid": "hud-busted-banner",
				role: "status",
				"aria-live": "assertive",
				className: "pointer-events-none fixed inset-x-0 top-1/2 -translate-y-1/2 z-40 bg-[#07090c]/92 border-y border-[#bd453e]/80 py-6 sm:py-8 px-4 text-center shadow-[0_0_60px_rgba(0,0,0,0.85)]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-mono-tabular text-[10px] sm:text-[11px] font-bold tracking-[0.28em] uppercase text-[#c6a66b]",
						children: "Komenda Powiatowa · Chełmek"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-1 font-display text-[36px] sm:text-[54px] font-extrabold tracking-[0.14em] uppercase leading-none text-[#e0554d]",
						children: "ZATRZYMANY"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 text-[12px] sm:text-[13px] font-medium text-[#cfd6dd]",
						children: "Akta spisane · powrót do centrum Chełmka"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pointer-events-none absolute top-4 left-4 sm:top-5 sm:left-5 hud-safe-tl flex flex-col items-start gap-1.5 sm:gap-2 z-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"data-testid": "hud-location-card",
						className: isAnyCharFlight ? "hud-panel rounded-xl px-2.5 py-1.5 flex items-center gap-1.5 max-w-[calc(100vw-184px)] sm:max-w-[260px] opacity-90" : "hud-panel rounded-2xl px-2.5 py-1.5 sm:px-3.5 sm:py-2.5 [@media(max-height:460px)]:py-1 [@media(max-height:460px)]:px-2.5 min-w-[118px] max-w-[calc(100vw-184px)] sm:min-w-[164px] sm:max-w-[340px]",
						children: isAnyCharFlight ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Compass, {
								className: "w-3 h-3 shrink-0 text-[#c6a66b]",
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono-tabular text-[11px] font-bold text-[#c6a66b] shrink-0",
								children: compassDir
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": "true",
								className: "text-white/30",
								children: "·"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display text-[12px] sm:text-[13px] font-bold leading-tight text-[#edf0f2] truncate",
								children: hud.place
							})
						] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5 text-[10px] font-semibold text-[#97b0be]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Compass, {
										className: "w-3 h-3 shrink-0 text-[#c6a66b]",
										"aria-hidden": "true"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono-tabular font-bold text-[#c6a66b]",
										children: compassDir
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"aria-hidden": "true",
										className: "text-white/30",
										children: "·"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "truncate",
										children: hud.timeName
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-0.5 font-display text-[13.5px] sm:text-[15px] font-bold leading-tight text-[#edf0f2] truncate",
								children: hud.place
							}),
							hud.street && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[11px] text-[#b8c0c8] truncate mt-0.5 [@media(max-height:460px)]:hidden",
								children: hud.street
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "font-mono-tabular text-[9.5px] sm:text-[10.5px] text-[#c6a66b] mt-1 pt-1 border-t border-white/10 [@media(max-height:460px)]:hidden whitespace-nowrap truncate",
								children: [
									hud.lat.toFixed(4),
									"°N · ",
									hud.lon.toFixed(4),
									"°E · ",
									hud.alt,
									" m"
								]
							})
						] })
					}),
					!minimalDesktop && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `hud-panel-amber pointer-events-auto rounded-2xl p-1.5 touch-none-zone [@media(max-height:460px)]:hidden transition-opacity duration-150 ${isAnyCharFlight ? "w-[110px] sm:w-[138px] opacity-88 hover:opacity-100" : "w-[124px] sm:w-[168px]"}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-1 px-1 mb-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									"data-testid": "hud-radar-title",
									className: "text-[10px] font-bold text-[#e2a04a] whitespace-nowrap",
									children: ["Radar", !isAnyCharFlight && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "hidden sm:inline",
										children: " GPS"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setMapOpen(true),
									"aria-label": "Otwórz mapę GPS",
									className: "inline-flex items-center gap-1 rounded-md border border-[#e2a04a]/45 bg-[#e2a04a]/20 px-2 min-h-[26px] sm:min-h-[28px] text-[10px] font-bold text-[#f7efe0] whitespace-nowrap shrink-0 hover:bg-[#e2a04a]/35 focus-visible:outline-2 focus-visible:outline-[#e2a04a] cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Map, { className: "w-2.5 h-2.5" }), "Mapa"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
								ref: miniCanvasRef,
								width: 156,
								height: 120,
								onClick: handleMiniMapClick,
								title: "Kliknij na radar, aby teleportować w pobliżu",
								className: `block w-full rounded-xl bg-[#0e151d] border border-white/12 cursor-crosshair ${isAnyCharFlight ? "h-[62px] sm:h-[82px]" : "h-[76px] sm:h-[112px]"}`
							}),
							!isAnyCharFlight && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "hidden sm:block text-[9.5px] text-[#cbbba0] text-center mt-1 leading-tight",
								children: "Kliknij radar lub naciśnij M"
							}),
							hud.orthoActive && !isAnyCharFlight && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								"data-testid": "ortho-attribution",
								className: "text-[8.5px] text-[#9fb0be] text-center mt-0.5 leading-tight truncate",
								title: "Ortofotomapa – Geoportal.gov.pl / Źródło: GUGiK",
								children: "Ortofotomapa – Geoportal.gov.pl / GUGiK"
							})
						]
					}),
					!minimalDesktop && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pointer-events-auto relative [@media(max-height:460px)]:hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setMpOpen((v) => !v),
							"data-testid": "hud-mp-btn",
							"aria-label": "Panel trybu wieloosobowego",
							className: `hud-panel touch-none-zone ${showTouchControls ? "min-h-[44px]" : isAnyCharFlight ? "min-h-[30px]" : "min-h-[36px]"} rounded-xl px-2.5 py-1 flex items-center gap-1.5 text-[10.5px] font-bold text-[#f7efe0] hover:border-[#76b7d8]/60 focus-visible:outline-2 focus-visible:outline-[#76b7d8] cursor-pointer whitespace-nowrap shrink-0 ${isAnyCharFlight ? "opacity-85 hover:opacity-100" : ""}`,
							children: [
								hud.multiplayer.connected ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wifi, {
									className: "w-3.5 h-3.5 text-[#34d399] shrink-0",
									"aria-hidden": "true"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, {
									className: `w-3.5 h-3.5 shrink-0 ${hud.multiplayer.connecting ? "text-[#fbbf24]" : "text-[#ef4444]"}`,
									"aria-hidden": "true"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-3.5 h-3.5 text-[#76b7d8] shrink-0" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono-tabular",
									children: isAnyCharFlight ? hud.multiplayer.playersOnline : `Online: ${hud.multiplayer.playersOnline}`
								}),
								!isAnyCharFlight && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden sm:inline text-white/30",
									children: "·"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden sm:inline text-[#cbbba0] max-w-[100px] truncate",
									children: hud.multiplayer.nick
								})] })
							]
						}), mpOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hud-panel-amber mt-1.5 w-[252px] sm:w-[276px] rounded-2xl p-3 space-y-2.5 text-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-display font-bold text-[#e2a04a]",
										children: "WSPÓLNY POKÓJ"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setMpOpen(false),
										"aria-label": "Zamknij panel multiplayer",
										className: "min-w-[32px] min-h-[32px] rounded-md flex items-center justify-center text-[#cbbba0] hover:text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-[#e2a04a]",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border border-white/10 bg-black/30 p-2.5 space-y-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[11px] font-bold text-[#f7efe0]",
											children: "Gmina Chełmek — świat otwarty"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between text-[11px]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[#cbbba0]",
												children: "Twoje konto:"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-bold text-[#e2a04a] truncate max-w-[140px]",
												children: hud.multiplayer.nick
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between text-[11px]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[#cbbba0]",
												children: "Status:"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `inline-flex items-center gap-1 font-bold ${hud.multiplayer.connected ? "text-[#34d399]" : hud.multiplayer.connecting ? "text-[#fbbf24]" : "text-[#f87171]"}`,
												children: hud.multiplayer.connected ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wifi, { className: "w-3 h-3" }), "Połączono"] }) : hud.multiplayer.connecting ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, { className: "w-3 h-3" }), "Łączenie…"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, { className: "w-3 h-3" }), "Rozłączono"] })
											})]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: copyRoomInvite,
									className: "w-full min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-bold text-[#f7efe0] cursor-pointer hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-[#e2a04a]",
									children: [copiedLink ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 text-[#34d399]" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "w-3.5 h-3.5" }), copiedLink ? "Skopiowano link dla znajomych" : "Kopiuj link do gry"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-1.5 border-t border-white/10 space-y-1 max-h-28 overflow-y-auto",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-[10px] font-bold uppercase tracking-wider text-[#84bedb]",
										children: [
											"Inni gracze online (",
											hud.multiplayer.remotePlayers.length,
											")"
										]
									}), hud.multiplayer.remotePlayers.length > 0 ? hud.multiplayer.remotePlayers.map((rp) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between text-[11px]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "truncate font-semibold text-[#f7efe0]",
											children: rp.nick
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono-tabular text-[10px] text-[#cbbba0]",
											children: rp.wantedLevel > 0 ? `${rp.wantedLevel}★` : rp.inVehicle ? "AUTO" : "PIESZO"
										})]
									}, rp.id)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-[#9fb0be] leading-snug",
										children: "Brak innych graczy w tej chwili. Wyślij znajomym link powyżej — po zalogowaniu od razu się zobaczycie."
									})]
								})
							]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pointer-events-none absolute top-4 right-4 sm:top-5 sm:right-5 hud-safe-tr flex flex-col items-end gap-1.5 z-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col-reverse items-end sm:flex-row sm:items-start gap-1.5",
						children: [settings.showFps && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pointer-events-auto relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"data-testid": "hud-fps-counter",
								onClick: () => setQuickQualityOpen((o) => !o),
								"aria-expanded": quickQualityOpen,
								"aria-label": `Wydajność: ${fpsVal} FPS (${fpsStateLabel}). Kliknij, aby zmienić jakość grafiki`,
								className: "hud-panel touch-none-zone min-h-[44px] rounded-xl px-2.5 py-1 flex items-center gap-1.5 text-[10.5px] font-semibold whitespace-nowrap shrink-0 hover:border-[#e2a04a]/60 focus-visible:outline-2 focus-visible:outline-[#e2a04a] cursor-pointer",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gauge, {
										className: `w-3.5 h-3.5 shrink-0 ${fpsTone}`,
										"aria-hidden": "true"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: `font-mono-tabular font-bold ${fpsTone}`,
										children: [fpsVal, " FPS"]
									}),
									frameMsText && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"aria-hidden": "true",
										className: "hidden sm:inline text-white/25",
										children: "·"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "hidden sm:inline font-mono-tabular text-[#cbbba0]",
										children: frameMsText
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"aria-hidden": "true",
										className: "hidden md:inline text-white/25",
										children: "·"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "hidden md:inline text-[#84bedb]",
										children: [QUALITY_SHORT_LABEL[settings.qualityProfile], scaleText ? ` ${scaleText}` : ""]
									})
								]
							}), quickQualityOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"data-testid": "hud-quick-quality",
								className: "hud-panel-amber absolute right-0 mt-1.5 w-[236px] rounded-2xl p-2.5 space-y-2 text-left z-30",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between text-[11px] font-bold text-[#f7efe0]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Szybka jakość grafiki" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `font-mono-tabular text-[10px] ${fpsTone}`,
											children: fpsStateLabel
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-2 gap-1",
										children: QUALITY_PROFILE_OPTIONS.map((opt) => {
											const active = settings.qualityProfile === opt.id;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => onUpdateSettings({ qualityProfile: opt.id }),
												"aria-pressed": active,
												className: `min-h-[38px] rounded-lg px-2 py-1 text-[11px] font-bold border whitespace-nowrap transition cursor-pointer focus-visible:outline-2 focus-visible:outline-[#e2a04a] ${opt.id === "auto" ? "col-span-2" : ""} ${active ? "bg-[#e2a04a] text-[#11151a] border-[#e2a04a]" : "bg-white/5 text-[#f3ead7] border-white/12 hover:border-white/30"}`,
												children: opt.label
											}, opt.id);
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "pt-1.5 border-t border-white/10 flex items-center justify-between text-[10px] text-[#cbbba0]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono-tabular",
											children: [
												"Skala ",
												scaleText || "1.00×",
												" · Post ",
												hud.postTier ?? "off"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => {
												setQuickQualityOpen(false);
												onUpdateSettings({ showFps: false });
											},
											className: "text-[#9fc7dc] font-semibold hover:text-white cursor-pointer whitespace-nowrap px-1 py-0.5",
											children: "Ukryj FPS"
										})]
									})
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setSettingsOpen(true),
								"data-testid": "hud-settings-btn",
								"aria-label": "Ustawienia i pauza [Escape]",
								className: "pointer-events-auto hud-panel touch-none-zone min-w-[44px] min-h-[44px] rounded-xl px-2.5 flex flex-col items-center justify-center gap-0.5 text-[9.5px] font-bold text-[#f7efe0] whitespace-nowrap shrink-0 hover:border-[#e2a04a]/60 focus-visible:outline-2 focus-visible:outline-[#e2a04a] cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, { className: "w-4 h-4 text-[#e2a04a]" }), "Menu"]
							}), !minimalDesktop && !isAnyCharFlight && !isHeliActive && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "hud-panel rounded-2xl px-2.5 py-1.5 sm:px-3.5 sm:py-2 [@media(max-height:460px)]:py-1 [@media(max-height:460px)]:px-2.5 min-w-[96px] sm:min-w-[136px] text-right",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-baseline justify-end gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono-tabular text-[22px] sm:text-[29px] [@media(max-height:460px)]:text-[18px] font-extrabold leading-none text-[#f7efe0]",
											children: hud.kmh
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] font-bold text-[#f3ead7]/70",
											children: "km/h"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-0.5 text-[10.5px] font-bold text-[#e2a04a] truncate [@media(max-height:460px)]:hidden",
										children: hud.vehicleLabel
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-1 h-[3px] w-full rounded-full bg-white/10 overflow-hidden [@media(max-height:460px)]:hidden",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-full rounded-full bg-gradient-to-r from-[#d48b35] to-[#f4c06c] transition-[width] duration-100 ml-auto",
											style: { width: `${Math.max(8, Math.min(100, Math.round(hud.kmh / 95 * 100)))}%` }
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-1 pt-1 border-t border-white/10 text-[10px] font-medium text-[#cbbba0] truncate max-w-[118px] ml-auto [@media(max-height:460px)]:hidden",
										children: hud.camLabel
									})
								]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-testid": "wanted-hud",
						className: `hud-panel text-right transition ${isAnyCharFlight && !wantedActive ? "rounded-xl px-2 py-1 min-w-[116px] sm:min-w-[130px] opacity-85" : "rounded-2xl px-2.5 py-1.5 sm:px-3 sm:py-2 min-w-[136px] sm:min-w-[164px]"} ${wantedActive ? hud.wanted.policeAware ? "wanted-siren-active border-2" : "border-[#e2a04a]/75 wanted-evade-blink" : ""}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-end gap-1",
								children: [wantedActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: `w-3.5 h-3.5 mr-0.5 shrink-0 ${hud.wanted.policeAware ? "text-[#ef4444]" : "text-[#fbbf24]"}` }), [
									1,
									2,
									3,
									4,
									5
								].map((starIdx) => {
									const filled = hud.wanted.level >= starIdx;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: `w-4 h-4 sm:w-[18px] sm:h-[18px] transition-transform duration-150 ${filled ? hud.wanted.policeAware ? "text-[#fbbf24] fill-[#fbbf24] scale-110 drop-shadow-[0_0_6px_rgba(251,191,36,0.75)]" : "text-[#f59e0b] fill-[#f59e0b]/85" : "text-white/22 fill-transparent"}` }, starIdx);
								})]
							}),
							wantedActive && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-1 space-y-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2 text-[10px] font-extrabold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: hud.wanted.policeAware ? "text-[#f87171]" : "text-[#fbbf24]",
											children: hud.wanted.policeAware ? "POŚCIG" : "UCIECZKA"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono-tabular text-[#cbbba0]",
											children: ["Jedn.: ", hud.wanted.policeCount]
										})]
									}),
									hud.wanted.lastCrime && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[9.5px] font-semibold text-[#dfd3bd] truncate max-w-[152px] ml-auto",
										children: hud.wanted.lastCrime
									}),
									hud.wanted.evading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-1 w-full rounded-full bg-white/12 overflow-hidden",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-full bg-[#38bdf8] transition-[width] duration-150",
											style: { width: `${Math.round(hud.wanted.cooldownProgress * 100)}%` }
										})
									})
								]
							}),
							showHpBar && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-1.5 pt-1 border-t border-white/10 flex items-center gap-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-3 h-3 text-[#f87171] fill-[#f87171] shrink-0" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex-1 h-1.5 rounded-full bg-white/12 overflow-hidden",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: `h-full transition-[width] duration-150 ${hpPct > 45 ? "bg-[#34d399]" : "bg-[#ef4444]"}`,
											style: { width: `${hpPct}%` }
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono-tabular text-[9.5px] font-bold text-[#f7efe0]",
										children: [
											hud.playerHp,
											"/",
											maxHp
										]
									})
								]
							}),
							hud.wonderWomanStamina !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-1.5 pt-1 border-t border-white/10 space-y-0.5",
								children: [hud.isWonderWomanSprinting && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between text-[9px] font-extrabold tracking-wider text-[#fbbf24]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "SUPER SPRINT" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [hud.kmh, " km/h"] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: `w-3 h-3 shrink-0 ${hud.isWonderWomanSprinting ? "text-[#fbbf24] fill-[#fbbf24] animate-pulse" : "text-[#f59e0b] fill-[#f59e0b]"}` }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex-1 h-1.5 rounded-full bg-white/12 overflow-hidden",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: `h-full transition-[width] duration-100 ${hud.isWonderWomanSprinting ? "bg-gradient-to-r from-[#fbbf24] via-[#f59e0b] to-[#ef4444]" : "bg-gradient-to-r from-[#f59e0b] to-[#ef4444]"}`,
												style: { width: `${Math.max(0, Math.min(100, hud.wonderWomanStamina * 100))}%` }
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono-tabular text-[9.5px] font-bold text-[#f59e0b]",
											children: [Math.round(hud.wonderWomanStamina * 100), "%"]
										})
									]
								})]
							})
						]
					}),
					hud.ability && (() => {
						const ab = hud.ability;
						const isReady = ab.phase === "ready";
						const isActive = ab.phase === "active";
						const isLanding = ab.phase === "landing";
						const isCooldown = ab.phase === "cooldown";
						const isUnlimited = ab.durationSec <= 0;
						const barPct = isActive ? isUnlimited ? 100 : Math.max(0, Math.min(100, ab.remainingSec / Math.max(.1, ab.durationSec) * 100)) : isCooldown ? Math.max(0, Math.min(100, (ab.cooldownTotalSec - ab.cooldownSec) / Math.max(.1, ab.cooldownTotalSec) * 100)) : isLanding ? Math.max(0, Math.min(100, ab.transformMix * 100)) : 100;
						const statusLabel = isActive ? isUnlimited ? hud.ironman?.mode === "hover" ? "ZAWIS" : hud.ironman?.mode === "afterburner" ? "DOPAL." : "∞ LOT" : `${ab.remainingSec.toFixed(1)}s` : isLanding ? "Lądowanie" : isCooldown ? `${Math.ceil(ab.cooldownSec)}s` : isUnlimited ? "∞ Gotowe" : "Gotowe";
						const barColor = isActive || isLanding ? ab.characterId === "neo" ? "bg-[#22c55e]" : ab.characterId === "wonderwoman" ? "bg-[#c6a66b]" : ab.characterId === "ironman" ? "bg-[#38bdf8]" : "bg-[#bd453e]" : isReady ? "bg-[#c6a66b]" : "bg-[#4b5563]";
						if (isIronManAirborne && ab.characterId === "ironman" || isNeoAirborne && ab.characterId === "neo") {
							const isNeoCompact = ab.characterId === "neo";
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"data-testid": "hud-ability-btn",
								onClick: onTriggerAbility,
								disabled: isCooldown || isLanding,
								"aria-label": isLanding ? "Bezpieczne lądowanie" : "Wyląduj bezpiecznie [Q]",
								className: `pointer-events-auto touch-none-zone ${showTouchControls ? "min-h-[44px]" : "min-h-[32px]"} rounded-lg border px-2.5 py-1 inline-flex items-center gap-1.5 text-[10.5px] font-bold whitespace-nowrap shrink-0 transition focus-visible:outline-2 focus-visible:outline-[#edf0f2] ${isLanding ? "bg-[#11151a]/88 border-[#2b323b] text-[#9ca6b1] cursor-default" : isNeoCompact ? "bg-[#0c1610]/90 border-[#22c55e]/75 hover:border-[#4ade80] text-[#edf0f2] cursor-pointer active:scale-[0.98]" : "bg-[#13171c]/88 border-[#38bdf8]/75 hover:border-[#7dd3fc] text-[#edf0f2] cursor-pointer active:scale-[0.98]"}`,
								children: [
									isNeoCompact ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, {
										className: "w-3.5 h-3.5 shrink-0 text-[#4ade80]",
										"aria-hidden": "true"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rocket, {
										className: "w-3.5 h-3.5 shrink-0 text-[#38bdf8]",
										"aria-hidden": "true"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isLanding ? "Lądowanie…" : "Ląduj" }),
									!showTouchControls && !isLanding && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono-tabular text-[10px] text-[#f59e0b]",
										children: "[Q]"
									})
								]
							});
						}
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"data-testid": "hud-ability-btn",
							onClick: onTriggerAbility,
							disabled: isCooldown || isLanding,
							"aria-label": `Umiejętność specjalna ${ab.abilityName} (${statusLabel})`,
							className: `pointer-events-auto touch-none-zone min-h-[44px] min-w-[144px] sm:min-w-[164px] rounded-lg border px-2.5 py-1.5 text-left transition focus-visible:outline-2 focus-visible:outline-[#edf0f2] ${isActive ? ab.characterId === "ironman" ? "bg-[#0f1722]/95 border-[#38bdf8] text-[#edf0f2] cursor-pointer" : ab.characterId === "neo" ? "bg-[#0c1610]/95 border-[#22c55e] text-[#edf0f2] cursor-pointer" : "bg-[#191e24]/95 border-[#bd453e] text-[#edf0f2] cursor-pointer" : isReady ? "bg-[#13171c]/95 border-[#2b323b] hover:border-[#c6a66b] text-[#edf0f2] cursor-pointer active:scale-[0.98]" : "bg-[#11151a]/90 border-[#2b323b] text-[#9ca6b1] cursor-default"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2 text-[10.5px] font-bold leading-tight",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1 truncate",
										children: [ab.characterId === "ironman" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rocket, { className: "w-3.5 h-3.5 shrink-0 text-[#38bdf8]" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: `w-3.5 h-3.5 shrink-0 ${ab.characterId === "neo" ? "text-[#4ade80]" : isActive ? "text-[#bd453e]" : "text-[#c6a66b]"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "truncate",
											children: ab.abilityName
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono-tabular text-[10px] text-[#c6a66b] shrink-0",
										children: showTouchControls ? statusLabel : `[Q] ${statusLabel}`
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-1 h-1 w-full rounded-[1px] bg-[#252c35] overflow-hidden",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `h-full transition-[width] duration-100 ${barColor}`,
										style: { width: `${barPct}%` }
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-0.5 flex items-center justify-between text-[9px] text-[#9ca6b1]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "truncate",
											children: ab.characterName
										}),
										isActive && ab.canToggleOff && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[#edf0f2]",
											children: "Q: ląduj"
										}),
										ab.radarScanActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[#93c5fd]",
											children: "Zwiad 3D"
										})
									]
								})
							]
						});
					})(),
					isHumanArmed && showTouchControls && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pointer-events-auto flex flex-col items-end gap-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "hud-panel-amber rounded-xl p-0.5 flex items-center gap-0.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => cycleWeaponStep(-1),
										"aria-label": "Poprzednia broń",
										className: "touch-none-zone min-w-[36px] min-h-[44px] rounded-lg bg-white/8 flex items-center justify-center text-[#f7efe0] active:scale-95 focus-visible:outline-2 focus-visible:outline-[#e2a04a]",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-4 h-4" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setMobileArsenalOpen((o) => !o),
										"aria-label": "Otwórz wybór 10 broni",
										className: "touch-none-zone min-h-[44px] px-1.5 flex items-center gap-1 text-left focus-visible:outline-2 focus-visible:outline-[#e2a04a]",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WeaponIcon, {
												id: activeSpec.id,
												active: true,
												compact: true
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-col leading-tight",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-[9.5px] font-bold text-[#f7efe0] whitespace-nowrap",
													children: [
														"[",
														activeSpec.slotKey,
														"] ",
														activeSpec.shortName
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-mono-tabular text-[9.5px] font-bold text-[#e2a04a] whitespace-nowrap",
													children: [
														activeAmmo,
														"/",
														activeMaxAmmo
													]
												})]
											}),
											mobileArsenalOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "w-3.5 h-3.5 text-[#cbbba0] shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-3.5 h-3.5 text-[#cbbba0] shrink-0" })
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => cycleWeaponStep(1),
										"aria-label": "Następna broń",
										className: "touch-none-zone min-w-[36px] min-h-[44px] rounded-lg bg-white/8 flex items-center justify-center text-[#f7efe0] active:scale-95 focus-visible:outline-2 focus-visible:outline-[#e2a04a]",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4" })
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1.5",
								children: [activeSpec.hasPiP && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: onCycleScope,
									className: `touch-none-zone min-w-[48px] min-h-[48px] rounded-xl px-3 text-[10px] font-extrabold border focus-visible:outline-2 focus-visible:outline-[#76b7d8] ${hud.weapon.scopeZoom > 0 ? "bg-[#76b7d8] text-[#0d141b] border-[#76b7d8]" : "hud-panel text-[#f7efe0]"}`,
									children: ["PiP ", hud.weapon.scopeZoom > 0 ? `${hud.weapon.scopeZoom}×` : "OFF"]
								}), activeSpec.bipodCapable && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: onToggleBipod,
									className: `touch-none-zone min-w-[48px] min-h-[48px] rounded-xl px-3 text-[10px] font-extrabold border focus-visible:outline-2 focus-visible:outline-[#e2a04a] ${hud.weapon.bipodDeployed ? "bg-[#e2a04a] text-[#12151b] border-[#e2a04a]" : "hud-panel text-[#f7efe0]"}`,
									children: ["BIPOD ", hud.weapon.bipodDeployed ? "ON" : "OFF"]
								})]
							}),
							mobileArsenalOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "hud-panel rounded-2xl p-1.5 grid grid-cols-2 gap-1 w-[244px] max-h-[40vh] overflow-y-auto scroll-modal-y",
								children: WEAPON_SPECS.map((spec) => {
									const active = hud.weapon.activeWeapon === spec.id;
									const ammo = hud.weapon.ammo[spec.id] ?? 0;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											onSelectWeapon(spec.id);
											setMobileArsenalOpen(false);
										},
										className: `touch-none-zone min-h-[48px] rounded-xl px-2 py-1 flex items-center gap-1.5 text-left ${active ? "bg-[#e2a04a]/25 border border-[#e2a04a]" : "bg-white/5 border border-white/10"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono-tabular text-[10px] font-extrabold text-[#e2a04a]",
											children: spec.slotKey
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1 leading-tight",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[10px] font-bold text-[#f7efe0] truncate",
												children: spec.shortName
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "font-mono-tabular text-[9.5px] text-[#cbbba0]",
												children: [
													ammo,
													"/",
													spec.magSize
												]
											})]
										})]
									}, spec.id);
								})
							})
						]
					})
				]
			}),
			pipActive && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `pointer-events-none fixed z-15 ${isMobile ? "right-[16px] bottom-[196px] w-[132px] h-[132px]" : "right-[16px] bottom-[112px] w-[176px] h-[176px]"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative w-full h-full rounded-full border-[5px] border-[#0b1014] ring-2 ring-[#e2a04a]/65 shadow-[0_0_24px_rgba(0,0,0,0.72)] overflow-hidden bg-transparent",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
							viewBox: "0 0 100 100",
							className: "w-full h-full",
							"aria-hidden": "true",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: "50",
									cy: "50",
									r: "48.5",
									fill: "none",
									stroke: "rgba(11,16,20,0.85)",
									strokeWidth: "3"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
									x1: "8",
									y1: "50",
									x2: "43",
									y2: "50",
									stroke: "rgba(226,160,74,0.88)",
									strokeWidth: "0.7"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
									x1: "57",
									y1: "50",
									x2: "92",
									y2: "50",
									stroke: "rgba(226,160,74,0.88)",
									strokeWidth: "0.7"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
									x1: "50",
									y1: "8",
									x2: "50",
									y2: "43",
									stroke: "rgba(226,160,74,0.88)",
									strokeWidth: "0.7"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
									x1: "50",
									y1: "57",
									x2: "50",
									y2: "92",
									stroke: "rgba(226,160,74,0.88)",
									strokeWidth: "0.7"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: "50",
									cy: "50",
									r: "1.2",
									fill: "#ff6b52"
								}),
								[
									22,
									30,
									38,
									62,
									70,
									78
								].map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: p,
									cy: "50",
									r: "0.85",
									fill: "rgba(247,239,224,0.9)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: "50",
									cy: p,
									r: "0.85",
									fill: "rgba(247,239,224,0.9)"
								})] }, p))
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute top-1.5 left-1/2 -translate-x-1/2 rounded bg-[#0b1014]/85 px-1.5 py-0.5 font-mono-tabular text-[9.5px] font-extrabold text-[#e2a04a]",
							children: [
								"PiP ",
								hud.weapon.scopeZoom,
								"×"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute bottom-2 left-1/2 -translate-x-1/2 w-14 h-1 rounded-full bg-[#0b1014]/85 border border-white/15 overflow-hidden",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `h-full transition-[width] duration-75 ${hud.weapon.breathHold ? "bg-[#76b7d8]" : "bg-[#e2a04a]"}`,
								style: { width: `${Math.round(hud.weapon.breathStamina * 100)}%` }
							})
						})
					]
				}), !isMobile && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: onCycleScope,
					className: "pointer-events-auto absolute -top-7 right-0 rounded-md border border-[#e2a04a]/45 bg-[#0b1014]/90 px-2 py-0.5 text-[10px] font-bold text-[#f7efe0] hover:bg-[#e2a04a]/25 cursor-pointer",
					children: [
						"[Z] Luneta ",
						hud.weapon.scopeZoom,
						"×"
					]
				})]
			}),
			(isHumanArmed || isIronManCombat && !isIronManAirborne) && !mapOpen && hud.camMode !== 3 && (() => {
				const isIronManGround = isIronManCombat && !isIronManAirborne;
				const gap = isIronManGround ? 6 : Math.round(5 + hud.weapon.spread * 16);
				const hit = hud.weapon.hitMarker > 0;
				const tickTone = isIronManGround ? hud.ironman?.repulsorOverheated ? "bg-[#ef4444]" : "bg-[#38bdf8]/95" : hud.weapon.reloading ? "bg-[#e2a04a]/80" : "bg-[#f7efe0]/95";
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "pointer-events-none fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative w-0 h-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `absolute -left-[2px] -top-[2px] w-[4px] h-[4px] rounded-full shadow-[0_0_3px_rgba(0,0,0,0.95)] ${isIronManGround ? "bg-[#7dd3fc]" : "bg-[#f7efe0]"}` }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `absolute -left-[1px] w-[2px] h-[7px] rounded-full shadow-[0_0_2px_rgba(0,0,0,0.9)] ${tickTone}`,
								style: { bottom: `${gap}px` }
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `absolute -left-[1px] w-[2px] h-[7px] rounded-full shadow-[0_0_2px_rgba(0,0,0,0.9)] ${tickTone}`,
								style: { top: `${gap}px` }
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `absolute -top-[1px] h-[2px] w-[7px] rounded-full shadow-[0_0_2px_rgba(0,0,0,0.9)] ${tickTone}`,
								style: { right: `${gap}px` }
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `absolute -top-[1px] h-[2px] w-[7px] rounded-full shadow-[0_0_2px_rgba(0,0,0,0.9)] ${tickTone}`,
								style: { left: `${gap}px` }
							}),
							hit && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -left-[8px] -top-[8px] w-[7px] h-[2px] rotate-45 bg-[#ff6b52] shadow-[0_0_3px_rgba(0,0,0,0.9)]" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute left-[1px] -top-[8px] w-[7px] h-[2px] -rotate-45 bg-[#ff6b52] shadow-[0_0_3px_rgba(0,0,0,0.9)]" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -left-[8px] top-[6px] w-[7px] h-[2px] -rotate-45 bg-[#ff6b52] shadow-[0_0_3px_rgba(0,0,0,0.9)]" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute left-[1px] top-[6px] w-[7px] h-[2px] rotate-45 bg-[#ff6b52] shadow-[0_0_3px_rgba(0,0,0,0.9)]" })
							] }),
							!isIronManGround && hud.weapon.reloading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute left-1/2 top-5 -translate-x-1/2 w-11 h-1 rounded-full bg-[#0b1014]/85 border border-white/20 overflow-hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-full bg-[#e2a04a] origin-left",
									style: { width: `${Math.round(hud.weapon.reloadProgress * 100)}%` }
								})
							})
						]
					})
				});
			})(),
			hud.hint && (() => {
				const touchHint = hud.hint.replace(/^E\s*[—–-]\s*/i, "");
				const hintLabel = showTouchControls ? touchHint.charAt(0).toUpperCase() + touchHint.slice(1) : hud.hint;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"data-testid": "hud-action-hint",
					onClick: onAction,
					className: `pointer-events-auto touch-none-zone absolute left-1/2 -translate-x-1/2 rounded-xl bg-[#e2a04a] px-4 min-h-[44px] py-2 text-[13px] font-extrabold text-[#11151a] shadow-lg whitespace-nowrap shrink-0 cursor-pointer hover:brightness-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${showTouchControls ? "bottom-[204px] max-w-[calc(100vw-24px)] truncate [@media(max-height:460px)]:bottom-[120px]" : (isHumanArmed || isIronManCombat && !isIronManAirborne) && !minimalDesktop ? "bottom-[142px]" : "bottom-[58px]"}`,
					children: hintLabel
				});
			})(),
			hud.ability?.characterId === "ironman" && hud.ability.transformMix > .3 && hud.ironman && !mapOpen && hud.camMode !== 3 && (() => {
				const im = hud.ironman;
				const bankDeg = -im.bankRad * 180 / Math.PI;
				const pitchPx = Math.max(-44, Math.min(44, im.pitchRad * 65));
				const hit = hud.weapon.hitMarker > 0;
				const reticleStroke = im.repulsorOverheated ? "#ef4444" : "#38bdf8";
				const modeLabel = im.mode === "hover" ? "ZAWIS" : im.mode === "afterburner" ? "DOPALACZ" : im.mode === "landing" ? "LĄDOWANIE" : "LOT";
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-testid": "hud-ironman-reticle",
					"aria-hidden": "true",
					className: "pointer-events-none fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex items-center justify-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hidden sm:flex flex-col items-end pr-3 text-right font-mono-tabular leading-tight",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[13px] font-bold text-[#7dd3fc] drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]",
									children: hud.kmh
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[9px] font-semibold tracking-wider text-[#38bdf8]/85 drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]",
									children: "KM/H"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `mt-1 text-[9px] font-bold tracking-[0.14em] px-1 py-0.5 rounded-[2px] border bg-[#0b0e12]/75 ${im.mode === "afterburner" ? "border-[#f59e0b]/85 text-[#fbbf24]" : im.mode === "hover" ? "border-[#38bdf8]/75 text-[#7dd3fc]" : "border-[#38bdf8]/55 text-[#38bdf8]"}`,
									children: modeLabel
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative w-[164px] h-[164px] sm:w-[216px] sm:h-[216px] overflow-hidden",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
								viewBox: "-100 -100 200 200",
								className: "w-full h-full drop-shadow-[0_0_2px_rgba(0,0,0,0.95)]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
										transform: `translate(0 ${pitchPx.toFixed(1)}) rotate(${bankDeg.toFixed(1)})`,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
												x1: "-68",
												y1: "0",
												x2: "-24",
												y2: "0",
												stroke: "#38bdf8",
												strokeWidth: "1.2",
												strokeOpacity: "0.68"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
												x1: "24",
												y1: "0",
												x2: "68",
												y2: "0",
												stroke: "#38bdf8",
												strokeWidth: "1.2",
												strokeOpacity: "0.68"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
												x1: "-68",
												y1: "0",
												x2: "-68",
												y2: "6",
												stroke: "#38bdf8",
												strokeWidth: "1.2",
												strokeOpacity: "0.68"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
												x1: "68",
												y1: "0",
												x2: "68",
												y2: "6",
												stroke: "#38bdf8",
												strokeWidth: "1.2",
												strokeOpacity: "0.68"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
												x1: "-38",
												y1: "-28",
												x2: "-20",
												y2: "-28",
												stroke: "#38bdf8",
												strokeWidth: "0.95",
												strokeOpacity: "0.45"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
												x1: "20",
												y1: "-28",
												x2: "38",
												y2: "-28",
												stroke: "#38bdf8",
												strokeWidth: "0.95",
												strokeOpacity: "0.45"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
												x1: "-38",
												y1: "28",
												x2: "-20",
												y2: "28",
												stroke: "#38bdf8",
												strokeWidth: "0.95",
												strokeOpacity: "0.45",
												strokeDasharray: "3 3"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
												x1: "20",
												y1: "28",
												x2: "38",
												y2: "28",
												stroke: "#38bdf8",
												strokeWidth: "0.95",
												strokeOpacity: "0.45",
												strokeDasharray: "3 3"
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
										d: "M -82 -52 L -82 -66 L -68 -66",
										fill: "none",
										stroke: "#f59e0b",
										strokeWidth: "1.2",
										strokeOpacity: "0.68"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
										d: "M 82 -52 L 82 -66 L 68 -66",
										fill: "none",
										stroke: "#f59e0b",
										strokeWidth: "1.2",
										strokeOpacity: "0.68"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
										d: "M -82 52 L -82 66 L -68 66",
										fill: "none",
										stroke: "#f59e0b",
										strokeWidth: "1.2",
										strokeOpacity: "0.68"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
										d: "M 82 52 L 82 66 L 68 66",
										fill: "none",
										stroke: "#f59e0b",
										strokeWidth: "1.2",
										strokeOpacity: "0.68"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										cx: "0",
										cy: "0",
										r: "16",
										fill: "none",
										stroke: reticleStroke,
										strokeWidth: "1.3",
										strokeOpacity: "0.9"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										cx: "0",
										cy: "0",
										r: "21",
										fill: "none",
										stroke: im.unibeamReady ? "#fbbf24" : "#38bdf8",
										strokeWidth: "1",
										strokeOpacity: im.unibeamReady ? "0.75" : "0.28",
										strokeDasharray: im.unibeamReady ? "6 5" : "2 6"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
										x1: "-24",
										y1: "0",
										x2: "-11",
										y2: "0",
										stroke: reticleStroke,
										strokeWidth: "1.25"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
										x1: "11",
										y1: "0",
										x2: "24",
										y2: "0",
										stroke: reticleStroke,
										strokeWidth: "1.25"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
										x1: "0",
										y1: "-22",
										x2: "0",
										y2: "-11",
										stroke: reticleStroke,
										strokeWidth: "1.25"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
										x1: "0",
										y1: "11",
										x2: "0",
										y2: "22",
										stroke: reticleStroke,
										strokeWidth: "1.25"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										cx: "0",
										cy: "0",
										r: "2.2",
										fill: im.unibeamReady ? "#fbbf24" : reticleStroke
									}),
									hit && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
										stroke: "#f59e0b",
										strokeWidth: "2.1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
												x1: "-11",
												y1: "-11",
												x2: "-4",
												y2: "-4"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
												x1: "11",
												y1: "-11",
												x2: "4",
												y2: "-4"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
												x1: "-11",
												y1: "11",
												x2: "-4",
												y2: "4"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
												x1: "11",
												y1: "11",
												x2: "4",
												y2: "4"
											})
										]
									})
								]
							}), im.repulsorOverheated && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute bottom-2 left-1/2 -translate-x-1/2 font-mono-tabular text-[9px] font-extrabold tracking-[0.14em] text-[#ef4444] bg-[#0b0e12]/88 border border-[#ef4444]/70 px-1.5 py-0.5 rounded-[2px] whitespace-nowrap",
								children: "PRZEGRZANIE REPULS."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hidden sm:flex flex-col items-start pl-3 text-left font-mono-tabular leading-tight",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[13px] font-bold text-[#7dd3fc] drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]",
									children: hud.ability.altitudeAgl
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[9px] font-semibold tracking-wider text-[#38bdf8]/85 drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]",
									children: "M AGL"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `mt-1 text-[9px] font-bold tracking-[0.1em] px-1 py-0.5 rounded-[2px] border bg-[#0b0e12]/80 ${im.unibeamReady ? "border-[#fbbf24]/80 text-[#fbbf24]" : "border-[#38bdf8]/45 text-[#93c5fd]"}`,
									children: im.unibeamReady ? "UNIBEAM" : `UNI ${im.unibeamCooldown.toFixed(1)}s`
								})
							]
						})
					]
				});
			})(),
			hud.heli && !mapOpen && hud.camMode !== 3 && (() => {
				const heli = hud.heli;
				const bankDeg = -heli.bankRad * 180 / Math.PI;
				const pitchPx = Math.max(-44, Math.min(44, heli.pitchRad * 65));
				const hit = hud.weapon.hitMarker > 0;
				const reticleStroke = heli.cannonOverheated ? "#e0554d" : "#93c5a6";
				const modeLabel = heli.mode === "parked" ? "POSTÓJ" : heli.mode === "landing" ? "LĄDOWANIE" : heli.mode === "hover" ? "ZAWIS" : "LOT";
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-testid": "hud-heli-reticle",
					"aria-hidden": "true",
					className: "pointer-events-none fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex items-center justify-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hidden sm:flex flex-col items-end pr-3 text-right font-mono-tabular leading-tight",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[13px] font-bold text-[#93c5a6] drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]",
									children: hud.kmh
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[9px] font-semibold tracking-wider text-[#93c5a6]/80 drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]",
									children: "KM/H"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 text-[9px] font-bold tracking-[0.14em] px-1 py-0.5 rounded-[2px] border border-[#93c5a6]/55 bg-[#0b0e12]/75 text-[#93c5a6]",
									children: modeLabel
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative w-[164px] h-[164px] sm:w-[216px] sm:h-[216px] overflow-hidden",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
								viewBox: "-100 -100 200 200",
								className: "w-full h-full drop-shadow-[0_0_2px_rgba(0,0,0,0.95)]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
										transform: `translate(0 ${pitchPx.toFixed(1)}) rotate(${bankDeg.toFixed(1)})`,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
												x1: "-68",
												y1: "0",
												x2: "-24",
												y2: "0",
												stroke: "#93c5a6",
												strokeWidth: "1.2",
												strokeOpacity: "0.72"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
												x1: "24",
												y1: "0",
												x2: "68",
												y2: "0",
												stroke: "#93c5a6",
												strokeWidth: "1.2",
												strokeOpacity: "0.72"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
												x1: "-68",
												y1: "0",
												x2: "-68",
												y2: "6",
												stroke: "#93c5a6",
												strokeWidth: "1.2",
												strokeOpacity: "0.72"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
												x1: "68",
												y1: "0",
												x2: "68",
												y2: "6",
												stroke: "#93c5a6",
												strokeWidth: "1.2",
												strokeOpacity: "0.72"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
												x1: "-38",
												y1: "-28",
												x2: "-20",
												y2: "-28",
												stroke: "#93c5a6",
												strokeWidth: "0.95",
												strokeOpacity: "0.48"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
												x1: "20",
												y1: "-28",
												x2: "38",
												y2: "-28",
												stroke: "#93c5a6",
												strokeWidth: "0.95",
												strokeOpacity: "0.48"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
												x1: "-38",
												y1: "28",
												x2: "-20",
												y2: "28",
												stroke: "#93c5a6",
												strokeWidth: "0.95",
												strokeOpacity: "0.48",
												strokeDasharray: "3 3"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
												x1: "20",
												y1: "28",
												x2: "38",
												y2: "28",
												stroke: "#93c5a6",
												strokeWidth: "0.95",
												strokeOpacity: "0.48",
												strokeDasharray: "3 3"
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
										d: "M -82 -52 L -82 -66 L -68 -66",
										fill: "none",
										stroke: "#93c5a6",
										strokeWidth: "1.15",
										strokeOpacity: "0.55"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
										d: "M 82 -52 L 82 -66 L 68 -66",
										fill: "none",
										stroke: "#93c5a6",
										strokeWidth: "1.15",
										strokeOpacity: "0.55"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
										d: "M -82 52 L -82 66 L -68 66",
										fill: "none",
										stroke: "#93c5a6",
										strokeWidth: "1.15",
										strokeOpacity: "0.55"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
										d: "M 82 52 L 82 66 L 68 66",
										fill: "none",
										stroke: "#93c5a6",
										strokeWidth: "1.15",
										strokeOpacity: "0.55"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										cx: "0",
										cy: "0",
										r: "14",
										fill: "none",
										stroke: reticleStroke,
										strokeWidth: "1.25",
										strokeOpacity: "0.88"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
										x1: "-22",
										y1: "0",
										x2: "-10",
										y2: "0",
										stroke: reticleStroke,
										strokeWidth: "1.25"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
										x1: "10",
										y1: "0",
										x2: "22",
										y2: "0",
										stroke: reticleStroke,
										strokeWidth: "1.25"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
										x1: "0",
										y1: "-20",
										x2: "0",
										y2: "-10",
										stroke: reticleStroke,
										strokeWidth: "1.25"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
										x1: "0",
										y1: "10",
										x2: "0",
										y2: "21",
										stroke: reticleStroke,
										strokeWidth: "1.25"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										cx: "0",
										cy: "0",
										r: "2.1",
										fill: reticleStroke
									}),
									hit && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
										stroke: "#e0554d",
										strokeWidth: "2.1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
												x1: "-11",
												y1: "-11",
												x2: "-4",
												y2: "-4"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
												x1: "11",
												y1: "-11",
												x2: "4",
												y2: "-4"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
												x1: "-11",
												y1: "11",
												x2: "-4",
												y2: "4"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
												x1: "11",
												y1: "11",
												x2: "4",
												y2: "4"
											})
										]
									})
								]
							}), heli.cannonOverheated && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute bottom-2 left-1/2 -translate-x-1/2 font-mono-tabular text-[9px] font-extrabold tracking-[0.16em] text-[#e0554d] bg-[#0b0e12]/85 border border-[#bd453e]/70 px-1.5 py-0.5 rounded-[2px] whitespace-nowrap",
								children: "PRZEGRZANIE 20MM"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hidden sm:flex flex-col items-start pl-3 text-left font-mono-tabular leading-tight",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[13px] font-bold text-[#93c5a6] drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]",
									children: heli.altitudeAgl
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[9px] font-semibold tracking-wider text-[#93c5a6]/80 drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]",
									children: "M AGL"
								}),
								heli.searchlightOn && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 text-[9px] font-bold tracking-[0.12em] px-1 py-0.5 rounded-[2px] border border-[#c6a66b]/75 bg-[#0b0e12]/80 text-[#c6a66b]",
									children: "REFLEKTOR"
								})
							]
						})
					]
				});
			})(),
			showTouchControls && (isIronManFlightHud || isNeoAirborne || isHeliActive) && (hud.ability || hud.heli) && (() => {
				const heli = hud.heli;
				const im = !heli && !isNeoAirborne ? hud.ironman : void 0;
				const isNeo = !heli && isNeoAirborne;
				const heatVal = heli ? heli.cannonHeat : im?.repulsorHeat ?? 0;
				const overheated = heli ? heli.cannonOverheated : Boolean(im?.repulsorOverheated);
				const heatPct = Math.round(heatVal * 100);
				const heatTone = overheated ? "bg-[#ef4444]" : heatPct > 68 ? "bg-[#f59e0b]" : im ? "bg-[#38bdf8]" : "bg-[#93c5a6]";
				const aglVal = heli ? heli.altitudeAgl : hud.ability?.altitudeAgl ?? 0;
				const flagText = heli ? heli.mode === "parked" ? "POSTÓJ" : heli.mode === "hover" ? "ZAWIS" : heli.mode === "landing" ? "LĄD." : null : isNeo ? hud.kmh > 55 ? "DOPAL." : "LOT" : im?.mode === "afterburner" ? "DOPAL." : im?.mode === "hover" ? "ZAWIS" : im?.mode === "landing" ? "LĄD." : null;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-testid": "hud-flight-telemetry",
					className: "pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-[154px] min-[400px]:bottom-[160px] [@media(max-height:460px)]:bottom-2.5 rounded-lg border border-[#28303b]/90 bg-[#0b0f14]/84 px-2.5 py-1 flex items-center gap-2 text-[10px] font-mono-tabular text-[#edf0f2] whitespace-nowrap max-w-[94vw] overflow-hidden",
					children: [
						im && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-bold text-[#38bdf8] shrink-0",
							children: "MK VII"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							className: "text-white/25",
							children: "·"
						})] }),
						isNeo && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-bold text-[#4ade80] shrink-0",
							children: "NEO · LOT"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							className: "text-white/25",
							children: "·"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-bold text-[#edf0f2] shrink-0",
							children: [aglVal, " m"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							className: "text-white/25",
							children: "·"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-[#cfd6dd] shrink-0",
							children: [hud.kmh, " km/h"]
						}),
						heli && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": "true",
								className: "text-white/25",
								children: "·"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1.5 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: overheated ? "font-bold text-[#e0554d]" : "text-[#9fb0be]",
									children: "20 mm"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "w-10 h-1.5 rounded-[1px] bg-white/12 overflow-hidden inline-block",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `block h-full transition-[width] duration-75 ${heatTone}`,
										style: { width: `${heatPct}%` }
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": "true",
								className: "text-white/25",
								children: "·"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[#9fb0be]",
									children: "HYDRA"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: `font-bold ${heli.rockets === 0 ? "text-[#e0554d]" : "text-[#c6a66b]"}`,
									children: [
										heli.rockets,
										"/",
										heli.maxRockets
									]
								})]
							})
						] }),
						im && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": "true",
								className: "text-white/25",
								children: "·"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1.5 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: overheated ? "font-bold text-[#ef4444]" : "text-[#7dd3fc]",
									children: "REP"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "w-10 h-1.5 rounded-[1px] bg-white/12 overflow-hidden inline-block",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `block h-full transition-[width] duration-75 ${heatTone}`,
										style: { width: `${heatPct}%` }
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": "true",
								className: "text-white/25",
								children: "·"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[#9fb0be]",
									children: "UNI"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `font-bold ${im.unibeamReady ? "text-[#fbbf24]" : "text-[#93c5fd]"}`,
									children: im.unibeamReady ? "GOT." : `${im.unibeamCooldown.toFixed(1)}s`
								})]
							})
						] }),
						flagText && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							className: "hidden min-[400px]:inline text-white/25",
							children: "·"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `hidden min-[400px]:inline font-bold shrink-0 ${isNeo ? "text-[#4ade80]" : im?.mode === "afterburner" ? "text-[#fbbf24]" : "text-[#38bdf8]"}`,
							children: flagText
						})] })
					]
				});
			})(),
			toast && (isFlightHudActive ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pointer-events-none absolute left-1/2 top-2.5 sm:top-3 -translate-x-1/2 rounded-lg border border-[#28303b]/85 bg-[#0b0f14]/80 px-3 py-1 flex items-center gap-1.5 text-[11px] max-w-[70vw] sm:max-w-[52vw] z-20 whitespace-nowrap truncate",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-bold text-[#c6a66b] shrink-0",
					children: toast.title
				}), toast.body && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"aria-hidden": "true",
					className: "text-white/25 shrink-0",
					children: "·"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[#cfd6dd] truncate",
					children: toast.body
				})] })]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "hud-panel absolute left-1/2 top-[292px] sm:top-[14%] -translate-x-1/2 rounded-2xl px-4 sm:px-5 py-2 sm:py-2.5 text-center max-w-[84vw] z-20 pointer-events-none",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-[14px] sm:text-[15px] font-extrabold text-[#c6a66b]",
					children: toast.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-[11px] sm:text-xs text-[#cfd6dd] mt-0.5",
					children: toast.body
				})]
			})),
			isIronManCombat && !isIronManAirborne && !showTouchControls && !minimalDesktop && hud.ironman && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-testid": "hud-ironman-ground-bar",
				className: "pointer-events-none absolute left-1/2 bottom-10 -translate-x-1/2 flex items-center gap-2.5 hud-panel rounded-xl px-3.5 py-1.5 text-[11px] font-mono-tabular whitespace-nowrap max-w-[96vw]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-bold text-[#38bdf8]",
						children: "MARK VII"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"aria-hidden": "true",
						className: "text-white/25",
						children: "·"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: hud.ironman.repulsorOverheated ? "font-bold text-[#ef4444]" : "text-[#7dd3fc]",
							children: "[LPM] REPULSORY"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "w-16 h-1.5 rounded-[1px] bg-white/12 overflow-hidden inline-block",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `block h-full transition-[width] duration-75 ${hud.ironman.repulsorOverheated ? "bg-[#ef4444]" : hud.ironman.repulsorHeat > .68 ? "bg-[#f59e0b]" : "bg-[#38bdf8]"}`,
								style: { width: `${Math.round(hud.ironman.repulsorHeat * 100)}%` }
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"aria-hidden": "true",
						className: "text-white/25",
						children: "·"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: hud.ironman.unibeamReady ? "font-bold text-[#fbbf24]" : "text-[#93c5fd]",
								children: "[PPM / F] UNIBEAM"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "w-14 h-1.5 rounded-[1px] bg-white/12 overflow-hidden inline-block",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `block h-full transition-[width] duration-75 ${hud.ironman.unibeamReady ? "bg-[#fbbf24]" : "bg-[#38bdf8]"}`,
									style: { width: `${Math.round(hud.ironman.unibeamProgress * 100)}%` }
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: hud.ironman.unibeamReady ? "text-[#fbbf24] font-bold" : "text-[#9fb0be]",
								children: hud.ironman.unibeamReady ? "GOTOWY" : `${hud.ironman.unibeamCooldown.toFixed(1)}s`
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"aria-hidden": "true",
						className: "text-white/25",
						children: "·"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[#c6a66b] font-semibold",
						children: "[Q] Start lotu"
					})
				]
			}),
			isHumanArmed && !showTouchControls && !minimalDesktop && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pointer-events-auto absolute left-1/2 bottom-10 -translate-x-1/2 flex flex-col items-center gap-1.5 max-w-[96vw]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "hud-panel rounded-xl px-3 py-1 flex items-center gap-2 text-[11px] whitespace-nowrap",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-bold text-[#f7efe0]",
							children: activeSpec.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							className: "text-white/25",
							children: "·"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono-tabular text-[#84bedb]",
							children: activeSpec.caliber
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							className: "text-white/25",
							children: "·"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: `font-mono-tabular font-bold ${activeAmmo === 0 ? "text-[#f87171]" : "text-[#e2a04a]"}`,
							children: [
								activeAmmo,
								" / ",
								activeMaxAmmo,
								activeAmmo === 0 ? " (brak)" : ""
							]
						}),
						hud.weapon.fsmState !== "idle" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							className: "text-white/25",
							children: "·"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono-tabular text-[10px] text-[#dfd3bd]",
							children: hud.weapon.fsmState
						})] }),
						activeSpec.suppressed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							className: "text-white/25",
							children: "·"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[10px] font-semibold text-[#6ee7b7]",
							children: "Tłumik"
						})] }),
						activeSpec.bipodCapable && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onToggleBipod,
							className: `ml-1 rounded-md px-2 py-0.5 text-[10px] font-bold cursor-pointer border whitespace-nowrap shrink-0 transition ${hud.weapon.bipodDeployed ? "bg-[#e2a04a] text-[#11151a] border-[#e2a04a]" : "bg-white/5 text-[#cbbba0] border-white/15 hover:border-[#e2a04a]/60"}`,
							children: ["[B] Dwójnóg ", hud.weapon.bipodDeployed ? "ON" : "OFF"]
						}),
						activeSpec.hasPiP && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onCycleScope,
							className: `rounded-md px-2 py-0.5 text-[10px] font-bold cursor-pointer border whitespace-nowrap shrink-0 transition ${hud.weapon.scopeZoom > 0 ? "bg-[#76b7d8] text-[#0d141b] border-[#76b7d8]" : "bg-white/5 text-[#cbbba0] border-white/15 hover:border-[#76b7d8]/60"}`,
							children: ["[Z] PiP ", hud.weapon.scopeZoom > 0 ? `${hud.weapon.scopeZoom}×` : "OFF"]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-stretch gap-1 overflow-x-auto max-w-full px-1",
					children: WEAPON_SPECS.map((spec) => {
						const active = hud.weapon.activeWeapon === spec.id;
						const ammo = hud.weapon.ammo[spec.id] ?? 0;
						const lowAmmo = ammo === 0;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onSelectWeapon(spec.id),
							"aria-label": `Broń ${spec.slotKey}: ${spec.name}`,
							"aria-pressed": active,
							className: `relative overflow-hidden touch-none-zone cursor-pointer rounded-xl px-2 py-1 min-h-[44px] flex items-center gap-1.5 text-left transition whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#e2a04a] ${active ? "hud-panel-amber border-[#e2a04a]" : "hud-panel opacity-82 hover:opacity-100"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `font-mono-tabular inline-flex items-center justify-center w-4 h-4 rounded text-[10px] font-extrabold shrink-0 ${active ? "bg-[#e2a04a] text-[#11151a]" : "bg-white/10 text-[#d6c7ad]"}`,
									children: spec.slotKey
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WeaponIcon, {
									id: spec.id,
									active,
									compact: true
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col leading-tight",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `text-[10.5px] font-bold ${active ? "text-[#f7efe0]" : "text-[#d6c7ad]"}`,
										children: spec.shortName
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: `font-mono-tabular text-[10px] font-bold ${lowAmmo ? "text-[#f87171]" : active ? "text-[#e2a04a]" : "text-[#b8aa92]"}`,
										children: [
											ammo,
											"/",
											spec.magSize
										]
									})]
								}),
								active && hud.weapon.reloading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "absolute inset-x-0 bottom-0 h-[2.5px] bg-white/15",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-full bg-[#e2a04a]",
										style: { width: `${Math.round(hud.weapon.reloadProgress * 100)}%` }
									})
								})
							]
						}, spec.id);
					})
				})]
			}),
			!showTouchControls && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pointer-events-auto absolute left-1/2 bottom-2 -translate-x-1/2 flex items-center gap-1.5 max-w-[96vw] z-10",
				children: [
					!minimalDesktop && isFlightHudActive && (hud.ability || hud.heli) && (() => {
						const heli = hud.heli;
						const im = !heli && !isNeoAirborne ? hud.ironman : void 0;
						const isNeo = !heli && isNeoAirborne;
						const heatVal = heli ? heli.cannonHeat : im?.repulsorHeat ?? 0;
						const overheated = heli ? heli.cannonOverheated : Boolean(im?.repulsorOverheated);
						const heatPct = Math.round(heatVal * 100);
						const heatTone = overheated ? "bg-[#ef4444]" : heatPct > 68 ? "bg-[#f59e0b]" : im ? "bg-[#38bdf8]" : "bg-[#93c5a6]";
						const aglVal = heli ? heli.altitudeAgl : hud.ability?.altitudeAgl ?? 0;
						const modeFlag = heli ? heli.mode === "parked" ? "POSTÓJ" : heli.mode === "hover" ? "ZAWIS" : heli.mode === "landing" ? "LĄD." : null : isNeo ? hud.kmh > 55 ? "DOPAL." : "SWOBODNY LOT" : im?.mode === "afterburner" ? "DOPAL." : im?.mode === "hover" ? "ZAWIS" : im?.mode === "landing" ? "LĄD." : null;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-testid": "hud-flight-telemetry",
							className: "pointer-events-auto rounded-lg border border-[#28303b]/90 bg-[#0b0f14]/84 px-3 min-h-[28px] py-1 flex items-center gap-2.5 text-[11px] font-mono-tabular text-[#edf0f2] whitespace-nowrap",
							children: [
								heli && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold text-[#38bdf8] shrink-0",
									children: "AH-1Z"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									className: "text-white/25",
									children: "·"
								})] }),
								im && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold text-[#38bdf8] shrink-0",
									children: "MARK VII"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									className: "text-white/25",
									children: "·"
								})] }),
								isNeo && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold text-[#4ade80] shrink-0",
									children: "NEO · LOT"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									className: "text-white/25",
									children: "·"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-bold text-[#edf0f2] shrink-0",
									children: [
										aglVal,
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[9.5px] font-medium text-[#9fb0be]",
											children: "m"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									className: "text-white/25",
									children: "·"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[#dce3ea] shrink-0",
									children: [
										hud.kmh,
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[9.5px] text-[#9fb0be]",
											children: "km/h"
										})
									]
								}),
								heli && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"aria-hidden": "true",
										className: "text-white/25",
										children: "·"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1.5 shrink-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `text-[10px] font-semibold ${overheated ? "text-[#e0554d]" : "text-[#9fb0be]"}`,
												children: "20 mm"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "w-14 h-1.5 rounded-[1px] bg-white/12 overflow-hidden inline-block",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `block h-full transition-[width] duration-75 ${heatTone}`,
													style: { width: `${heatPct}%` }
												})
											}),
											overheated && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[9.5px] font-bold text-[#e0554d]",
												children: "PRZEGRZ."
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"aria-hidden": "true",
										className: "text-white/25",
										children: "·"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1.5 shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[10px] font-semibold text-[#9fb0be]",
											children: [
												"HYDRA",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: `font-bold ${heli.rockets === 0 ? "text-[#e0554d]" : "text-[#c6a66b]"}`,
													children: [
														heli.rockets,
														"/",
														heli.maxRockets
													]
												})
											]
										}), heli.rockets < heli.maxRockets && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "w-8 h-[2px] bg-white/12 overflow-hidden inline-block",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block h-full bg-[#93c5a6]",
												style: { width: `${Math.round(heli.rocketReloadProgress * 100)}%` }
											})
										})]
									})
								] }),
								im && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"aria-hidden": "true",
										className: "text-white/25",
										children: "·"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1.5 shrink-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `text-[10px] font-semibold ${overheated ? "text-[#ef4444]" : "text-[#7dd3fc]"}`,
												children: "REPULSORY"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "w-14 h-1.5 rounded-[1px] bg-white/12 overflow-hidden inline-block",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `block h-full transition-[width] duration-75 ${heatTone}`,
													style: { width: `${heatPct}%` }
												})
											}),
											overheated && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[9.5px] font-bold text-[#ef4444]",
												children: "PRZEGRZ."
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"aria-hidden": "true",
										className: "text-white/25",
										children: "·"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1.5 shrink-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `text-[10px] font-semibold ${im.unibeamReady ? "text-[#fbbf24]" : "text-[#9fb0be]"}`,
												children: "UNIBEAM"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "w-10 h-1.5 rounded-[1px] bg-white/12 overflow-hidden inline-block",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `block h-full transition-[width] duration-75 ${im.unibeamReady ? "bg-[#fbbf24]" : "bg-[#38bdf8]"}`,
													style: { width: `${Math.round(im.unibeamProgress * 100)}%` }
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `text-[10px] font-bold ${im.unibeamReady ? "text-[#fbbf24]" : "text-[#93c5fd]"}`,
												children: im.unibeamReady ? "GOTOWY" : `${im.unibeamCooldown.toFixed(1)}s`
											})
										]
									})
								] }),
								heli && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									className: "text-white/25",
									children: "·"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										inputRef.current.heliSearchlight = true;
									},
									className: `inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-bold border cursor-pointer transition ${heli.searchlightOn ? "bg-[#c6a66b] text-[#0e1217] border-[#c6a66b]" : "bg-white/5 text-[#b8c4ce] border-white/15 hover:border-[#c6a66b]/60"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, { className: "w-3 h-3" }), "[L] Refl."]
								})] }),
								modeFlag && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									className: "text-white/25",
									children: "·"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `text-[10px] font-bold shrink-0 ${isNeo ? "text-[#4ade80]" : im?.mode === "afterburner" ? "text-[#fbbf24]" : "text-[#38bdf8]"}`,
									children: modeFlag
								})] })
							]
						});
					})(),
					!minimalDesktop && !isFlightHudActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "hud-panel rounded-xl px-3.5 py-1 text-[11px] text-[#dfd3bd] whitespace-nowrap truncate",
						children: isIronManCombat ? "WASD ruch · Shift bieg · Spacja skok · Q start lotu · LPM repulsory · PPM/F Unibeam · E wsiądź · M mapa · C kamera · T pora · Esc menu" : isNeoSelected ? "WASD ruch · Shift sprint · Spacja Super Skok · Spacja w locie / Q Lot 3D · 1-0 broń · LPM strzał · E wsiądź · M mapa · Esc menu" : hud.ability?.characterId === "wonderwoman" ? "WASD ruch · Shift Super Sprint · Spacja Super/Podwójny Skok · Q Boska Aura · 1-0 broń · LPM strzał · E wsiądź · Esc menu" : "WASD ruch · Shift bieg · Spacja skok/hamulec · 1-0 broń · LPM strzał · PPM/Z celownik · R przeładuj · E wsiądź · M mapa · C kamera · T pora · Esc menu"
					}),
					isFlightHudActive && !minimalDesktop && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"data-testid": "hud-jet-help-toggle",
							onClick: () => setJetHelpOpen((o) => !o),
							"aria-expanded": jetHelpOpen,
							"aria-label": "Pokaż skróty sterowania lotem",
							title: "Sterowanie lotem",
							className: `rounded-lg border px-2 min-w-[28px] min-h-[28px] inline-flex items-center justify-center font-mono-tabular text-[11px] font-bold whitespace-nowrap shrink-0 cursor-pointer transition focus-visible:outline-2 focus-visible:outline-[#c6a66b] ${jetHelpOpen ? "bg-[#c6a66b] border-[#c6a66b] text-[#0e1217]" : "bg-[#0b0f14]/76 border-[#28303b]/90 text-[#b8c4ce] hover:text-[#edf0f2] hover:border-[#c6a66b]/60"}`,
							children: "?"
						}), jetHelpOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-testid": "hud-jet-help-popover",
							role: "dialog",
							"aria-label": "Sterowanie lotem",
							className: "absolute right-0 bottom-9 w-[264px] rounded-xl border border-[#2c3540] bg-[#0b0f14]/94 px-3 py-2.5 text-[11px] text-[#dce3ea] shadow-[0_12px_32px_rgba(0,0,0,0.72)]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between pb-1.5 mb-1.5 border-b border-white/10",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-display text-[11.5px] font-bold text-[#edf0f2]",
									children: isHeliActive ? "Sterowanie AH-1Z Cobra" : isNeoAirborne ? "Sterowanie lotem Neo" : "Sterowanie Iron Manem"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setJetHelpOpen(false),
									"aria-label": "Zamknij podpowiedź sterowania",
									className: "text-[#9fb0be] hover:text-[#edf0f2] cursor-pointer p-0.5 rounded focus-visible:outline-2 focus-visible:outline-[#c6a66b]",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5" })
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-1",
								children: (isHeliActive ? [
									["WASD", "Przechył / zawis"],
									["Spacja / Ctrl", "W górę / w dół"],
									["Shift", "Pełna moc"],
									["LPM", "Działko M197 20 mm"],
									["PPM / F", "Rakiety Hydra-70"],
									["L", "Reflektor nocny"],
									["E", "Wysiadka (< 4 m)"],
									["C", "Kamera TPP / Kokpit"]
								] : isNeoAirborne ? [
									["WASD", "Lot / zawis we wszystkich kier."],
									["Spacja / Ctrl", "W górę / w dół (X: obniż)"],
									["Shift", "Dopalacz ponaddźwiękowy"],
									["Q", "Bezpieczne lądowanie"],
									["C / M / H", "Kamera / mapa / ukryj"]
								] : [
									["WASD", "Lot / zawis we wszystkich kier."],
									["Spacja / Ctrl", "W górę / w dół (X: obniż)"],
									["Shift", "Dopalacz odrzutowy"],
									["LPM", "Repulsory dłoni"],
									["PPM / F", "Wiązka z reaktora (Unibeam)"],
									["Q", "Bezpieczne lądowanie"],
									["C / M / H", "Kamera / mapa / ukryj"]
								]).map(([key, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2 leading-tight",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono-tabular text-[10px] font-bold text-[#c6a66b] whitespace-nowrap",
										children: key
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[#cfd6dd] text-right truncate",
										children: label
									})]
								}, key))
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						"data-testid": "hud-zen-toggle",
						onClick: () => setHudMinimal((v) => !v),
						"aria-pressed": minimalDesktop,
						title: "Przełącz czysty widok [H]",
						className: `${isFlightHudActive ? "rounded-lg border border-[#28303b]/90 bg-[#0b0f14]/76" : "hud-panel rounded-xl"} px-2.5 py-1 min-h-[28px] inline-flex items-center gap-1 text-[10.5px] font-semibold text-[#cbbba0] hover:text-[#f7efe0] hover:border-[#e2a04a]/50 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#e2a04a]`,
						children: [minimalDesktop ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3.5 h-3.5 text-[#e2a04a]" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "w-3.5 h-3.5" }), minimalDesktop ? "Pokaż HUD [H]" : "Ukryj [H]"]
					})
				]
			}),
			showTouchControls && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"data-testid": "touch-joystick-zone",
					onPointerDown: (e) => {
						if (joyPointerId.current !== null && joyPointerId.current !== e.pointerId) return;
						joyPointerId.current = e.pointerId;
						try {
							e.currentTarget.setPointerCapture(e.pointerId);
						} catch {}
						beginJoystick(e.clientX, e.clientY);
					},
					onPointerMove: (e) => {
						if (joyPointerId.current === e.pointerId) updateJoystick(e.clientX, e.clientY);
					},
					onPointerUp: (e) => {
						if (joyPointerId.current === e.pointerId) resetJoystick();
					},
					onPointerCancel: (e) => {
						if (joyPointerId.current === e.pointerId) resetJoystick();
					},
					onLostPointerCapture: (e) => {
						if (joyPointerId.current === e.pointerId) resetJoystick();
					},
					className: "pointer-events-auto touch-none-zone absolute left-0 bottom-0 w-[152px] h-[156px] min-[400px]:w-[168px] min-[400px]:h-[172px] [@media(max-height:460px)]:w-[136px] [@media(max-height:460px)]:h-[136px] flex items-end justify-start pl-[10px] pb-[max(26px,calc(env(safe-area-inset-bottom,0px)+20px))] [@media(max-height:460px)]:pb-[18px]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						ref: joyRef,
						"data-testid": "touch-joystick",
						className: `relative will-change-transform w-[104px] h-[104px] min-[400px]:w-[116px] min-[400px]:h-[116px] [@media(max-height:460px)]:w-[96px] [@media(max-height:460px)]:h-[96px] rounded-full border-2 bg-[#0d141b]/82 shadow-xl flex items-center justify-center transition-colors ${joySprinting ? "border-[#e2a04a]" : "border-[#76b7d8]/50"}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-[58px] h-[58px] min-[400px]:w-[64px] min-[400px]:h-[64px] rounded-full border border-white/12 pointer-events-none" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								ref: joyKnobRef,
								className: "pointer-events-none will-change-transform absolute w-[42px] h-[42px] min-[400px]:w-[44px] min-[400px]:h-[44px] rounded-full bg-gradient-to-br from-[#f3bd68] to-[#cc7d29] border-2 border-white/65 shadow-lg"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"data-testid": "touch-joystick-label",
								className: `pointer-events-none absolute -bottom-4 text-[9px] font-bold tracking-[0.12em] whitespace-nowrap ${joySprinting ? "text-[#e2a04a]" : "text-[#f3ead7]/75"}`,
								children: isAnyCharFlight || isHeliActive ? joySprinting ? isHeliActive ? "TURBO" : "DOPAL." : "LOT" : joySprinting ? "BIEG" : isOnFootHud ? "RUCH" : "Steruj"
							})
						]
					})
				}),
				isIronManCombat && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					"data-testid": "touch-ironman-unibeam-btn",
					"aria-label": !hud.ironman || hud.ironman.unibeamReady ? "Wystrzel wiązkę Unibeam z reaktora w klatce" : `Ładowanie Unibeam (${hud.ironman.unibeamCooldown.toFixed(1)}s)`,
					disabled: Boolean(hud.ironman && !hud.ironman.unibeamReady),
					onPointerDown: (e) => {
						e.preventDefault();
						if (!hud.ironman || hud.ironman.unibeamReady) inputRef.current.jetMissile = true;
					},
					className: `pointer-events-auto touch-none-zone absolute right-[126px] min-[400px]:right-[140px] [@media(max-height:460px)]:right-[184px] bottom-[88px] min-[400px]:bottom-[96px] [@media(max-height:460px)]:bottom-[78px] w-[52px] h-[52px] rounded-xl border shadow-lg flex flex-col items-center justify-center gap-0.5 text-[9px] font-extrabold whitespace-nowrap active:scale-95 focus-visible:outline-2 focus-visible:outline-white ${!hud.ironman || hud.ironman.unibeamReady ? "bg-[#0f1c2b] border-[#fbbf24] text-[#fef3c7]" : "bg-[#101419] border-[#28303b] text-[#6d7784] opacity-75"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: `w-3.5 h-3.5 ${!hud.ironman || hud.ironman.unibeamReady ? "text-[#fbbf24]" : "text-[#6d7784]"}` }), !hud.ironman || hud.ironman.unibeamReady ? "Unibeam" : `${hud.ironman.unibeamCooldown.toFixed(1)}s`]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					"data-testid": "touch-ironman-fire-btn",
					"aria-label": "Repulsory dłoni (przeciągnij, aby celować)",
					onPointerDown: (e) => {
						firePointerId.current = e.pointerId;
						fireLastPosRef.current = {
							x: e.clientX,
							y: e.clientY
						};
						try {
							e.currentTarget.setPointerCapture(e.pointerId);
						} catch {}
						inputRef.current.fire = true;
					},
					onPointerMove: (e) => {
						if (firePointerId.current !== e.pointerId) return;
						const dx = Math.max(-70, Math.min(70, e.clientX - fireLastPosRef.current.x));
						const dy = Math.max(-70, Math.min(70, e.clientY - fireLastPosRef.current.y));
						fireLastPosRef.current = {
							x: e.clientX,
							y: e.clientY
						};
						inputRef.current.lookX += dx * 1.15;
						inputRef.current.lookY += dy * .9;
					},
					onPointerUp: (e) => {
						if (firePointerId.current === e.pointerId) {
							firePointerId.current = null;
							inputRef.current.fire = false;
						}
					},
					onPointerCancel: (e) => {
						if (firePointerId.current === e.pointerId) {
							firePointerId.current = null;
							inputRef.current.fire = false;
						}
					},
					onLostPointerCapture: (e) => {
						if (firePointerId.current === e.pointerId) {
							firePointerId.current = null;
							inputRef.current.fire = false;
						}
					},
					className: `pointer-events-auto touch-none-zone absolute right-[120px] min-[400px]:right-[132px] [@media(max-height:460px)]:right-[176px] bottom-4 w-[62px] h-[62px] min-[400px]:w-[68px] min-[400px]:h-[68px] [@media(max-height:460px)]:w-[56px] [@media(max-height:460px)]:h-[56px] rounded-full border-2 shadow-xl flex flex-col items-center justify-center gap-0.5 text-[9px] font-extrabold whitespace-nowrap active:scale-95 focus-visible:outline-2 focus-visible:outline-white ${hud.ironman?.repulsorOverheated ? "bg-[#2a1718] border-[#ef4444] text-[#fca5a5]" : "bg-gradient-to-br from-[#0ea5e9] to-[#1d4ed8] border-[#7dd3fc]/80 text-[#f0f9ff]"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "w-5 h-5" }), "Repuls."]
				})] }),
				isHeliActive && hud.heli && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					"data-testid": "touch-jet-missile-btn",
					"aria-label": `Wystrzel rakietę Hydra (${hud.heli.rockets} szt.)`,
					disabled: hud.heli.rockets <= 0,
					onPointerDown: (e) => {
						e.preventDefault();
						if (hud.heli && hud.heli.rockets > 0) inputRef.current.jetMissile = true;
					},
					className: `pointer-events-auto touch-none-zone absolute right-[126px] min-[400px]:right-[140px] [@media(max-height:460px)]:right-[184px] bottom-[88px] min-[400px]:bottom-[96px] [@media(max-height:460px)]:bottom-[78px] w-[52px] h-[52px] rounded-xl border shadow-lg flex flex-col items-center justify-center gap-0.5 text-[9.5px] font-extrabold whitespace-nowrap active:scale-95 focus-visible:outline-2 focus-visible:outline-white ${hud.heli.rockets > 0 ? "bg-[#171c22] border-[#c6a66b] text-[#edf0f2]" : "bg-[#101419] border-[#28303b] text-[#6d7784] opacity-70"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono-tabular text-[12px] leading-none text-[#c6a66b]",
						children: hud.heli.rockets
					}), "HYDRA"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					"data-testid": "touch-jet-fire-btn",
					"aria-label": "Działko 20 mm (przeciągnij, aby celować)",
					onPointerDown: (e) => {
						firePointerId.current = e.pointerId;
						fireLastPosRef.current = {
							x: e.clientX,
							y: e.clientY
						};
						try {
							e.currentTarget.setPointerCapture(e.pointerId);
						} catch {}
						inputRef.current.fire = true;
					},
					onPointerMove: (e) => {
						if (firePointerId.current !== e.pointerId) return;
						const dx = Math.max(-70, Math.min(70, e.clientX - fireLastPosRef.current.x));
						const dy = Math.max(-70, Math.min(70, e.clientY - fireLastPosRef.current.y));
						fireLastPosRef.current = {
							x: e.clientX,
							y: e.clientY
						};
						inputRef.current.lookX += dx * 1.15;
						inputRef.current.lookY += dy * .9;
					},
					onPointerUp: (e) => {
						if (firePointerId.current === e.pointerId) {
							firePointerId.current = null;
							inputRef.current.fire = false;
						}
					},
					onPointerCancel: (e) => {
						if (firePointerId.current === e.pointerId) {
							firePointerId.current = null;
							inputRef.current.fire = false;
						}
					},
					onLostPointerCapture: (e) => {
						if (firePointerId.current === e.pointerId) {
							firePointerId.current = null;
							inputRef.current.fire = false;
						}
					},
					className: `pointer-events-auto touch-none-zone absolute right-[120px] min-[400px]:right-[132px] [@media(max-height:460px)]:right-[176px] bottom-4 w-[62px] h-[62px] min-[400px]:w-[68px] min-[400px]:h-[68px] [@media(max-height:460px)]:w-[56px] [@media(max-height:460px)]:h-[56px] rounded-full border-2 shadow-xl flex flex-col items-center justify-center gap-0.5 text-[9px] font-extrabold whitespace-nowrap active:scale-95 focus-visible:outline-2 focus-visible:outline-white ${hud.heli.cannonOverheated ? "bg-[#2a1718] border-[#bd453e] text-[#e0554d]" : "bg-[#8f2d28] border-[#e5a89f]/70 text-[#f7f2ec]"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crosshair, { className: "w-5 h-5" }), "20 mm"]
				})] }),
				isHumanArmed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					"data-testid": "touch-aim-btn",
					"aria-label": "Celuj",
					onPointerDown: (e) => {
						aimPointerId.current = e.pointerId;
						try {
							e.currentTarget.setPointerCapture(e.pointerId);
						} catch {}
						inputRef.current.aim = true;
					},
					onPointerUp: (e) => {
						if (aimPointerId.current === e.pointerId) {
							aimPointerId.current = null;
							inputRef.current.aim = false;
						}
					},
					onPointerCancel: (e) => {
						if (aimPointerId.current === e.pointerId) {
							aimPointerId.current = null;
							inputRef.current.aim = false;
						}
					},
					onLostPointerCapture: (e) => {
						if (aimPointerId.current === e.pointerId) {
							aimPointerId.current = null;
							inputRef.current.aim = false;
						}
					},
					className: `pointer-events-auto touch-none-zone absolute right-[126px] min-[400px]:right-[140px] [@media(max-height:460px)]:right-[184px] bottom-[88px] min-[400px]:bottom-[96px] [@media(max-height:460px)]:bottom-[78px] w-[48px] h-[48px] min-[400px]:w-[52px] min-[400px]:h-[52px] rounded-full border shadow-lg flex flex-col items-center justify-center gap-0.5 text-[9px] font-bold whitespace-nowrap active:scale-95 focus-visible:outline-2 focus-visible:outline-white ${hud.weapon.aiming ? "bg-[#76b7d8] text-[#0d141b] border-white" : "hud-panel text-[#f7efe0]"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-4 h-4" }), "Celuj"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					"data-testid": "touch-fire-btn",
					"aria-label": "Strzelaj (przeciągnij, aby celować)",
					onPointerDown: (e) => {
						firePointerId.current = e.pointerId;
						fireLastPosRef.current = {
							x: e.clientX,
							y: e.clientY
						};
						try {
							e.currentTarget.setPointerCapture(e.pointerId);
						} catch {}
						inputRef.current.fire = true;
					},
					onPointerMove: (e) => {
						if (firePointerId.current !== e.pointerId) return;
						const dx = Math.max(-70, Math.min(70, e.clientX - fireLastPosRef.current.x));
						const dy = Math.max(-70, Math.min(70, e.clientY - fireLastPosRef.current.y));
						fireLastPosRef.current = {
							x: e.clientX,
							y: e.clientY
						};
						inputRef.current.lookX += dx * 1.15;
						inputRef.current.lookY += dy * .9;
					},
					onPointerUp: (e) => {
						if (firePointerId.current === e.pointerId) {
							firePointerId.current = null;
							inputRef.current.fire = false;
						}
					},
					onPointerCancel: (e) => {
						if (firePointerId.current === e.pointerId) {
							firePointerId.current = null;
							inputRef.current.fire = false;
						}
					},
					onLostPointerCapture: (e) => {
						if (firePointerId.current === e.pointerId) {
							firePointerId.current = null;
							inputRef.current.fire = false;
						}
					},
					className: "pointer-events-auto touch-none-zone absolute right-[120px] min-[400px]:right-[132px] [@media(max-height:460px)]:right-[176px] bottom-4 w-[62px] h-[62px] min-[400px]:w-[68px] min-[400px]:h-[68px] [@media(max-height:460px)]:w-[56px] [@media(max-height:460px)]:h-[56px] rounded-full bg-gradient-to-br from-[#f2875a] to-[#c9472c] text-[#fff6ec] border-2 border-[#ffd4bd]/70 shadow-xl flex flex-col items-center justify-center gap-0.5 text-[9.5px] font-extrabold whitespace-nowrap active:scale-95 focus-visible:outline-2 focus-visible:outline-white",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crosshair, { className: "w-5 h-5 min-[400px]:w-6 min-[400px]:h-6" }), "Ogień"]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pointer-events-auto absolute bottom-4 right-4 sm:bottom-5 sm:right-5 hud-safe-br grid grid-cols-2 [@media(max-height:460px)]:grid-cols-3 gap-1.5 min-[400px]:gap-2 [@media(max-height:460px)]:gap-1.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onCycleTime,
							"aria-label": "Zmień porę dnia",
							className: "hud-panel touch-none-zone w-[48px] h-[48px] min-[400px]:w-[54px] min-[400px]:h-[54px] [@media(max-height:460px)]:w-[46px] [@media(max-height:460px)]:h-[46px] rounded-2xl flex flex-col items-center justify-center gap-0.5 text-[9.5px] font-bold whitespace-nowrap active:scale-95 focus-visible:outline-2 focus-visible:outline-[#e2a04a]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-4 h-4 text-[#76b7d8]" }), "Pora"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onCycleCamera,
							"aria-label": "Zmień widok kamery",
							className: "hud-panel touch-none-zone w-[48px] h-[48px] min-[400px]:w-[54px] min-[400px]:h-[54px] [@media(max-height:460px)]:w-[46px] [@media(max-height:460px)]:h-[46px] rounded-2xl flex flex-col items-center justify-center gap-0.5 text-[9.5px] font-bold whitespace-nowrap active:scale-95 focus-visible:outline-2 focus-visible:outline-[#e2a04a]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "w-4 h-4 text-[#76b7d8]" }), "Cam"]
						}),
						isAnyCharFlight || isHeliActive ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							isHeliActive ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onAction,
								"aria-label": "Wysiądź ze śmigłowca",
								className: "hud-panel touch-none-zone w-[48px] h-[48px] min-[400px]:w-[54px] min-[400px]:h-[54px] [@media(max-height:460px)]:w-[46px] [@media(max-height:460px)]:h-[46px] rounded-xl border-[#e2a04a]/55 text-[#edf0f2] flex flex-col items-center justify-center gap-0.5 text-[9px] font-bold whitespace-nowrap active:scale-95 focus-visible:outline-2 focus-visible:outline-[#e2a04a]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRightLeft, { className: "w-4 h-4 text-[#e2a04a]" }), "Wyjdź"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									inputRef.current.heliSearchlight = true;
								},
								"aria-label": "Przełącz reflektor nocny",
								className: `touch-none-zone w-[48px] h-[48px] min-[400px]:w-[54px] min-[400px]:h-[54px] [@media(max-height:460px)]:w-[46px] [@media(max-height:460px)]:h-[46px] rounded-xl border flex flex-col items-center justify-center gap-0.5 text-[8.5px] font-extrabold whitespace-nowrap active:scale-95 focus-visible:outline-2 focus-visible:outline-[#c6a66b] ${hud.heli?.searchlightOn ? "bg-[#c6a66b] border-[#c6a66b] text-[#0e1217]" : "hud-panel border-[#c6a66b]/55 text-[#c6a66b]"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, { className: "w-4 h-4" }), "Refl."]
							})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"data-testid": "touch-ironman-land-btn",
								onClick: onTriggerAbility,
								"aria-label": "Wyląduj bezpiecznie",
								className: `hud-panel touch-none-zone w-[48px] h-[48px] min-[400px]:w-[54px] min-[400px]:h-[54px] [@media(max-height:460px)]:w-[46px] [@media(max-height:460px)]:h-[46px] rounded-xl text-[#edf0f2] flex flex-col items-center justify-center gap-0.5 text-[9px] font-bold whitespace-nowrap active:scale-95 focus-visible:outline-2 ${isNeoAirborne ? "border-[#22c55e]/70 focus-visible:outline-[#4ade80]" : "border-[#38bdf8]/70 focus-visible:outline-[#38bdf8]"}`,
								children: [isNeoAirborne ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "w-4 h-4 text-[#4ade80]" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rocket, { className: "w-4 h-4 text-[#38bdf8]" }), "Ląduj"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"data-testid": "touch-ironman-boost-btn",
								"aria-label": "Dopalacz lotu",
								onPointerDown: (e) => {
									jetBoostPointerId.current = e.pointerId;
									try {
										e.currentTarget.setPointerCapture(e.pointerId);
									} catch {}
									inputRef.current.jetBoost = true;
								},
								onPointerUp: (e) => {
									if (jetBoostPointerId.current === e.pointerId) {
										jetBoostPointerId.current = null;
										inputRef.current.jetBoost = false;
									}
								},
								onPointerCancel: (e) => {
									if (jetBoostPointerId.current === e.pointerId) {
										jetBoostPointerId.current = null;
										inputRef.current.jetBoost = false;
									}
								},
								onLostPointerCapture: (e) => {
									if (jetBoostPointerId.current === e.pointerId) {
										jetBoostPointerId.current = null;
										inputRef.current.jetBoost = false;
									}
								},
								className: `touch-none-zone w-[48px] h-[48px] min-[400px]:w-[54px] min-[400px]:h-[54px] [@media(max-height:460px)]:w-[46px] [@media(max-height:460px)]:h-[46px] rounded-xl border flex flex-col items-center justify-center gap-0.5 text-[8.5px] font-extrabold whitespace-nowrap active:scale-95 focus-visible:outline-2 focus-visible:outline-[#fbbf24] ${hud.ironman?.mode === "afterburner" ? "bg-[#0369a1] border-[#fbbf24] text-[#f0f9ff]" : isNeoAirborne ? "hud-panel border-[#22c55e]/60 text-[#4ade80]" : "hud-panel border-[#38bdf8]/55 text-[#7dd3fc]"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "w-4 h-4" }), "TURBO"]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"data-testid": "touch-jet-down-btn",
								"aria-label": "Obniż lot",
								onPointerDown: (e) => {
									jetDescendPointerId.current = e.pointerId;
									try {
										e.currentTarget.setPointerCapture(e.pointerId);
									} catch {}
									inputRef.current.jetDescend = true;
								},
								onPointerUp: (e) => {
									if (jetDescendPointerId.current === e.pointerId) {
										jetDescendPointerId.current = null;
										inputRef.current.jetDescend = false;
									}
								},
								onPointerCancel: (e) => {
									if (jetDescendPointerId.current === e.pointerId) {
										jetDescendPointerId.current = null;
										inputRef.current.jetDescend = false;
									}
								},
								onLostPointerCapture: (e) => {
									if (jetDescendPointerId.current === e.pointerId) {
										jetDescendPointerId.current = null;
										inputRef.current.jetDescend = false;
									}
								},
								className: "hud-panel touch-none-zone w-[48px] h-[48px] min-[400px]:w-[54px] min-[400px]:h-[54px] [@media(max-height:460px)]:w-[46px] [@media(max-height:460px)]:h-[46px] rounded-xl border-[#93c5a6]/45 text-[#edf0f2] flex flex-col items-center justify-center gap-0.5 text-[9.5px] font-bold whitespace-nowrap active:scale-95 focus-visible:outline-2 focus-visible:outline-[#93c5a6]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-4 h-4 text-[#93c5a6]" }), "Dół"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"data-testid": "touch-jet-up-btn",
								"aria-label": "Wznieś się",
								onPointerDown: (e) => {
									jetClimbPointerId.current = e.pointerId;
									try {
										e.currentTarget.setPointerCapture(e.pointerId);
									} catch {}
									inputRef.current.jump = true;
								},
								onPointerUp: (e) => {
									if (jetClimbPointerId.current === e.pointerId) {
										jetClimbPointerId.current = null;
										inputRef.current.jump = false;
									}
								},
								onPointerCancel: (e) => {
									if (jetClimbPointerId.current === e.pointerId) {
										jetClimbPointerId.current = null;
										inputRef.current.jump = false;
									}
								},
								onLostPointerCapture: (e) => {
									if (jetClimbPointerId.current === e.pointerId) {
										jetClimbPointerId.current = null;
										inputRef.current.jump = false;
									}
								},
								className: "touch-none-zone w-[48px] h-[48px] min-[400px]:w-[54px] min-[400px]:h-[54px] [@media(max-height:460px)]:w-[46px] [@media(max-height:460px)]:h-[46px] rounded-xl bg-[#1a2722] text-[#edf0f2] border border-[#93c5a6]/75 shadow-lg flex flex-col items-center justify-center gap-0.5 text-[9.5px] font-extrabold whitespace-nowrap active:scale-95 focus-visible:outline-2 focus-visible:outline-white",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "w-4 h-4 text-[#93c5a6]" }), "Góra"]
							})
						] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onAction,
								"aria-label": hud.weapon.armed ? "Wsiądź lub wejdź na wieżę" : "Wysiądź z pojazdu",
								className: "hud-panel touch-none-zone w-[48px] h-[48px] min-[400px]:w-[54px] min-[400px]:h-[54px] [@media(max-height:460px)]:w-[46px] [@media(max-height:460px)]:h-[46px] rounded-2xl flex flex-col items-center justify-center gap-0.5 text-[9.5px] font-bold whitespace-nowrap active:scale-95 focus-visible:outline-2 focus-visible:outline-[#e2a04a]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRightLeft, { className: "w-4 h-4 text-[#e2a04a]" }), hud.weapon.armed ? "Akcja" : "Wyjdź"]
							}),
							isIronManCombat ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"data-testid": "touch-ironman-takeoff-btn",
								onClick: onTriggerAbility,
								"aria-label": "Start lotu Iron Mana",
								className: "hud-panel touch-none-zone w-[48px] h-[48px] min-[400px]:w-[54px] min-[400px]:h-[54px] [@media(max-height:460px)]:w-[46px] [@media(max-height:460px)]:h-[46px] rounded-2xl border-[#38bdf8]/65 text-[#7dd3fc] flex flex-col items-center justify-center gap-0.5 text-[9.5px] font-bold whitespace-nowrap active:scale-95 focus-visible:outline-2 focus-visible:outline-[#38bdf8]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rocket, { className: "w-4 h-4 text-[#38bdf8]" }), "Lot"]
							}) : hud.weapon.armed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onReload,
								"aria-label": "Przeładuj broń",
								className: "hud-panel touch-none-zone w-[48px] h-[48px] min-[400px]:w-[54px] min-[400px]:h-[54px] [@media(max-height:460px)]:w-[46px] [@media(max-height:460px)]:h-[46px] rounded-2xl border-[#e2a04a]/45 text-[#f7efe0] flex flex-col items-center justify-center gap-0.5 text-[9.5px] font-bold whitespace-nowrap active:scale-95 focus-visible:outline-2 focus-visible:outline-[#e2a04a]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCw, { className: "w-4 h-4 text-[#e2a04a]" }), "Przeł."]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-label": "Otwórz mapę GPS",
								onClick: () => setMapOpen(true),
								className: "hud-panel touch-none-zone w-[48px] h-[48px] min-[400px]:w-[54px] min-[400px]:h-[54px] [@media(max-height:460px)]:w-[46px] [@media(max-height:460px)]:h-[46px] rounded-2xl flex flex-col items-center justify-center gap-0.5 text-[9.5px] font-bold whitespace-nowrap active:scale-95 focus-visible:outline-2 focus-visible:outline-[#e2a04a]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Compass, { className: "w-4 h-4 text-[#76b7d8]" }), "GPS"]
							}),
							hud.weapon.armed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setMapOpen(true),
								"aria-label": "Otwórz mapę GPS",
								className: "hud-panel touch-none-zone w-[48px] h-[48px] min-[400px]:w-[54px] min-[400px]:h-[54px] [@media(max-height:460px)]:w-[46px] [@media(max-height:460px)]:h-[46px] rounded-2xl flex flex-col items-center justify-center gap-0.5 text-[9.5px] font-bold whitespace-nowrap active:scale-95 focus-visible:outline-2 focus-visible:outline-[#e2a04a]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Compass, { className: "w-4 h-4 text-[#76b7d8]" }), "GPS"]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-label": "Hamulec",
								onPointerDown: (e) => {
									brakePointerId.current = e.pointerId;
									try {
										e.currentTarget.setPointerCapture(e.pointerId);
									} catch {}
									inputRef.current.brake = 1;
								},
								onPointerUp: (e) => {
									if (brakePointerId.current === e.pointerId) {
										brakePointerId.current = null;
										inputRef.current.brake = 0;
									}
								},
								onPointerCancel: (e) => {
									if (brakePointerId.current === e.pointerId) {
										brakePointerId.current = null;
										inputRef.current.brake = 0;
									}
								},
								onLostPointerCapture: (e) => {
									if (brakePointerId.current === e.pointerId) {
										brakePointerId.current = null;
										inputRef.current.brake = 0;
									}
								},
								className: "hud-panel touch-none-zone w-[48px] h-[48px] min-[400px]:w-[54px] min-[400px]:h-[54px] [@media(max-height:460px)]:w-[46px] [@media(max-height:460px)]:h-[46px] rounded-2xl border-[#ed765d]/50 text-[#ffd5c8] flex flex-col items-center justify-center gap-0.5 text-[9.5px] font-bold whitespace-nowrap active:scale-95 focus-visible:outline-2 focus-visible:outline-[#ed765d]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "w-4 h-4 text-[#ed765d] fill-current" }), "Stop"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-label": isOnFootHud ? "Bieg i skok" : "Gaz",
								onPointerDown: (e) => {
									gasPointerId.current = e.pointerId;
									try {
										e.currentTarget.setPointerCapture(e.pointerId);
									} catch {}
									inputRef.current.gas = 1;
									if (isOnFootHud) inputRef.current.jump = true;
								},
								onPointerUp: (e) => {
									if (gasPointerId.current === e.pointerId) {
										gasPointerId.current = null;
										inputRef.current.gas = 0;
									}
								},
								onPointerCancel: (e) => {
									if (gasPointerId.current === e.pointerId) {
										gasPointerId.current = null;
										inputRef.current.gas = 0;
									}
								},
								onLostPointerCapture: (e) => {
									if (gasPointerId.current === e.pointerId) {
										gasPointerId.current = null;
										inputRef.current.gas = 0;
									}
								},
								className: "touch-none-zone w-[48px] h-[48px] min-[400px]:w-[54px] min-[400px]:h-[54px] [@media(max-height:460px)]:w-[46px] [@media(max-height:460px)]:h-[46px] rounded-2xl bg-gradient-to-br from-[#f1b45d] to-[#c87927] text-[#11151a] border border-[#ffebba]/60 shadow-lg flex flex-col items-center justify-center gap-0.5 text-[9.5px] font-extrabold whitespace-nowrap active:scale-95 focus-visible:outline-2 focus-visible:outline-white",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "w-4 h-4" }), isOnFootHud ? "Skok" : "Gaz"]
							})
						] })
					]
				})
			] }),
			settingsOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "dialog",
				"aria-modal": "true",
				"aria-label": "Ustawienia i pauza",
				className: "pointer-events-auto fixed inset-0 z-50 flex items-center justify-center bg-[#080b0f]/88 p-4 overflow-y-auto scroll-modal-y",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "hud-panel-amber w-full max-w-md rounded-2xl p-5 space-y-4 shadow-2xl my-auto",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between border-b border-white/10 pb-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3 min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-11 h-11 rounded-[22%] overflow-hidden ring-1 ring-white/15 shadow-lg shrink-0 bg-[#0b1014]",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: resolvePublicAssetUrl("assets/aistudio/67b50fb0-f64d-11f1-a4c3-012e9b964398__1__7417984f_7417984f.webp"),
										alt: "Chełmek Explore 3D",
										referrerPolicy: "no-referrer",
										onError: (e) => {
											const img = e.currentTarget;
											if (!img.dataset.fb) {
												img.dataset.fb = "1";
												img.src = resolvePublicAssetUrl("pwa-512x512.png");
											} else img.style.display = "none";
										},
										className: "w-full h-full object-cover scale-[1.03]"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "w-4 h-4 text-[#e2a04a] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "font-display text-lg font-bold text-[#f7efe0] truncate",
											children: "PAUZA I USTAWIENIA"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-0.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#6ee7b7]",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "w-3.5 h-3.5" }),
											"Konto: ",
											hud.multiplayer.nick
										]
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setSettingsOpen(false),
								"aria-label": "Zamknij ustawienia",
								className: "min-w-[48px] min-h-[48px] rounded-xl bg-white/8 flex items-center justify-center text-[#f7efe0] hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-[#e2a04a] cursor-pointer",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[11px] font-bold uppercase tracking-wider text-[#cbbba0] mb-1.5",
										children: "Profil jakości grafiki"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-2 gap-1.5",
										children: QUALITY_PROFILE_OPTIONS.map((opt) => {
											const active = settings.qualityProfile === opt.id;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => onUpdateSettings({ qualityProfile: opt.id }),
												"aria-pressed": active,
												className: `min-h-[48px] rounded-xl px-3 py-2 text-xs font-bold border transition cursor-pointer focus-visible:outline-2 focus-visible:outline-[#e2a04a] ${opt.id === "auto" ? "col-span-2" : ""} ${active ? "bg-[#e2a04a] text-[#11151a] border-[#e2a04a]" : "bg-white/5 text-[#f3ead7] border-white/12 hover:border-white/30"}`,
												children: opt.label
											}, opt.id);
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-1.5 text-[11px] text-[#9fb0be]",
										children: [QUALITY_PROFILE_OPTIONS.find((q) => q.id === settings.qualityProfile)?.hint, scaleText ? ` · Skala: ${scaleText}` : ""]
									})
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-2 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[11px] font-semibold text-[#cbbba0] mb-1.5",
										children: "Licznik FPS w HUD"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"data-testid": "settings-fps-toggle",
										onClick: () => onUpdateSettings({ showFps: !settings.showFps }),
										"aria-pressed": settings.showFps,
										className: `w-full min-h-[44px] rounded-xl px-3 py-2 text-xs font-bold border inline-flex items-center justify-center gap-2 transition whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#e2a04a] ${settings.showFps ? "bg-[#34d399]/15 text-[#a7f3d0] border-[#34d399]/40" : "bg-white/5 text-[#cbbba0] border-white/12 hover:border-white/30"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gauge, { className: "w-4 h-4 shrink-0" }), settings.showFps ? "Widoczny" : "Ukryty"]
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[11px] font-semibold text-[#cbbba0] mb-1.5",
										children: "Dźwięk"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => onUpdateSettings({ muted: !settings.muted }),
										"aria-pressed": settings.muted,
										className: `w-full min-h-[44px] rounded-xl px-3 py-2 text-xs font-bold border inline-flex items-center justify-center gap-2 transition whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#e2a04a] ${settings.muted ? "bg-[#ef4444]/18 text-[#fca5a5] border-[#ef4444]/50" : "bg-[#34d399]/15 text-[#a7f3d0] border-[#34d399]/40"}`,
										children: [settings.muted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "w-4 h-4 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4 shrink-0" }), settings.muted ? "Wyciszony" : "Włączony"]
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-2 border-t border-white/10",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[11px] font-semibold text-[#cbbba0] mb-1.5",
										children: "Diagnostyka hipsometrii terenu (F9)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"data-testid": "settings-terrain-debug-toggle",
										onClick: () => onToggleTerrainDebug(),
										"aria-pressed": Boolean(hud.terrainDebug),
										className: `w-full min-h-[44px] rounded-xl px-3 py-2 text-xs font-bold border inline-flex items-center justify-center gap-2 transition whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#e2a04a] ${hud.terrainDebug ? "bg-[#e2a04a]/22 text-[#f7efe0] border-[#e2a04a]/65" : "bg-white/5 text-[#cbbba0] border-white/12 hover:border-white/30"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Map, { className: "w-4 h-4 shrink-0" }), hud.terrainDebug ? "Hipsometria i poziomice 5 m: WŁ." : "Hipsometria i poziomice 5 m: WYŁ."]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-2 border-t border-white/10",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between text-[11px] font-semibold text-[#cbbba0] mb-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Czułość obrotu kamery (mysz i dotyk)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono-tabular font-bold text-[#e2a04a]",
											children: [settings.lookSensitivity.toFixed(1), "×"]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-label": "Zmniejsz czułość kamery",
												onClick: () => onUpdateSettings({ lookSensitivity: Math.max(.5, Math.round((settings.lookSensitivity - .1) * 10) / 10) }),
												className: "min-w-[44px] min-h-[44px] rounded-xl border border-white/12 bg-white/5 text-sm font-bold text-[#f7efe0] hover:bg-white/10 cursor-pointer",
												children: "−"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "range",
												"data-testid": "settings-sensitivity-slider",
												min: .5,
												max: 2,
												step: .1,
												value: settings.lookSensitivity,
												"aria-label": "Czułość obrotu kamery",
												onChange: (e) => onUpdateSettings({ lookSensitivity: Number(e.target.value) }),
												className: "flex-1 accent-[#e2a04a] cursor-pointer"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-label": "Zwiększ czułość kamery",
												onClick: () => onUpdateSettings({ lookSensitivity: Math.min(2, Math.round((settings.lookSensitivity + .1) * 10) / 10) }),
												className: "min-w-[44px] min-h-[44px] rounded-xl border border-white/12 bg-white/5 text-sm font-bold text-[#f7efe0] hover:bg-white/10 cursor-pointer",
												children: "+"
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-2 border-t border-white/10",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[11px] font-semibold text-[#cbbba0] mb-1.5",
										children: "Sterowanie dotykowe"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-3 gap-1.5",
										children: [
											"auto",
											"show",
											"hide"
										].map((tm) => {
											const active = settings.touchMode === tm;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => onUpdateSettings({ touchMode: tm }),
												"aria-pressed": active,
												className: `min-h-[44px] rounded-xl px-2 py-1 text-xs font-bold border whitespace-nowrap transition cursor-pointer focus-visible:outline-2 focus-visible:outline-[#76b7d8] ${active ? "bg-[#76b7d8] text-[#0d141b] border-[#76b7d8]" : "bg-white/5 text-[#f3ead7] border-white/12 hover:border-white/30"}`,
												children: tm === "auto" ? "Auto" : tm === "show" ? "Pokaż" : "Ukryj"
											}, tm);
										})
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "pt-2 border-t border-white/10",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"data-testid": "open-connector-studio-hud",
										onClick: () => setConnectorStudioOpen(true),
										className: "w-full min-h-[44px] rounded-xl px-3 py-2 text-xs font-bold border border-[#e2a04a]/45 bg-[#e2a04a]/10 hover:bg-[#e2a04a]/18 text-[#f7efe0] inline-flex items-center justify-center gap-2 transition cursor-pointer focus-visible:outline-2 focus-visible:outline-[#e2a04a]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GitBranch, { className: "w-4 h-4 text-[#e2a04a] shrink-0" }), "Konektory GitHub i Studio 3D (15 repozytoriów)"]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-2 border-t border-white/10 text-[10px] leading-relaxed text-[#9a8f7a]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-[#cbbba0]",
										children: "Zasoby 3D świata: "
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "City Props — TampaJoey (Sketchfab Standard) · Grass — Georgeous (Sketchfab Standard) · Realistics Grass 06 — Digital screen official (CC-BY-4.0) · Forest in Mountains (archiwum)." })]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-3 border-t border-white/10 flex flex-col gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col sm:flex-row gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setSettingsOpen(false),
									className: "flex-1 min-h-[48px] rounded-xl bg-gradient-to-br from-[#f2b85c] to-[#c97824] px-4 py-2.5 text-sm font-extrabold text-[#11151a] cursor-pointer hover:brightness-105 focus-visible:outline-2 focus-visible:outline-white",
									children: "Wznów grę"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										setSettingsOpen(false);
										onReturnToMenu();
									},
									className: "flex-1 min-h-[48px] rounded-xl border border-white/20 bg-white/8 px-4 py-2.5 text-sm font-bold text-[#f7efe0] cursor-pointer hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-[#e2a04a]",
									children: "Powrót do menu"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setSettingsOpen(false);
									onLogout();
								},
								"data-testid": "hud-logout-btn",
								className: "w-full min-h-[48px] rounded-xl border border-[#ef4444]/40 bg-[#ef4444]/12 px-4 py-2.5 text-sm font-bold text-[#fecaca] inline-flex items-center justify-center gap-2 cursor-pointer hover:bg-[#ef4444]/20 focus-visible:outline-2 focus-visible:outline-[#ef4444]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "w-4 h-4" }),
									"Wyloguj z konta (",
									hud.multiplayer.nick,
									")"
								]
							})]
						})
					]
				})
			}),
			connectorStudioOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
				fallback: null,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConnectorStudioModal, {
					open: connectorStudioOpen,
					onClose: () => setConnectorStudioOpen(false)
				})
			}),
			mapOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pointer-events-auto fixed inset-0 z-40 flex items-center justify-center bg-[#080b0f]/88 p-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "hud-panel-amber w-full max-w-[920px] max-h-[92vh] rounded-2xl flex flex-col overflow-hidden shadow-2xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between px-4 py-3 border-b border-white/10 bg-[#141c24]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-base font-bold text-[#e2a04a] tracking-wide",
							children: "MAPA GPS GMINY CHEŁMEK (32-660)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-[#b8aa92]",
							children: ["Kliknij dowolny punkt na mapie lub wybierz lokalizację z listy", hud.orthoActive ? " · Ortofotomapa – Geoportal.gov.pl / Źródło: GUGiK" : ""]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setMapOpen(false),
							className: "inline-flex items-center gap-1.5 rounded-lg bg-[#e2a04a] px-3 min-h-[44px] text-xs font-extrabold text-[#12151b] cursor-pointer hover:brightness-105 focus-visible:outline-2 focus-visible:outline-white",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" }), "Zamknij"]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 md:grid-cols-[1fr_290px] gap-3 p-3 overflow-y-auto scroll-modal-y",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-xl bg-[#0d131a] border border-white/10 overflow-hidden flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
								ref: fullCanvasRef,
								width: MAP_W,
								height: MAP_H,
								onClick: handleFullMapClick,
								className: "block w-full h-auto max-h-[68vh] object-contain cursor-crosshair"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-col gap-1.5 max-h-[30vh] md:max-h-[68vh] overflow-y-auto scroll-modal-y pr-1",
							children: CHELMEK_LANDMARKS.map((lm) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									onTeleport(lm.x, lm.z, lm.yaw, lm.name);
									setMapOpen(false);
								},
								className: "text-left min-h-[48px] rounded-xl bg-white/5 border border-white/10 px-3 py-2 hover:bg-[#e2a04a]/20 hover:border-[#e2a04a] transition cursor-pointer focus-visible:outline-2 focus-visible:outline-[#e2a04a]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 text-[13px] font-bold text-[#f7efe0]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3.5 h-3.5 text-[#e2a04a] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "truncate",
										children: lm.name
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[11px] text-[#b8aa92] mt-0.5 pl-5 truncate",
									children: lm.sub
								})]
							}, lm.id))
						})]
					})]
				})
			}),
			hud.terrainDebug && hud.terrainReport && !settingsOpen && !mapOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
				"data-testid": "terrain-debug-panel",
				"aria-label": "Tabela kalibracji hipsometrii",
				className: "fixed z-[38] left-2 right-2 top-[132px] sm:top-auto sm:right-auto sm:bottom-4 sm:left-4 sm:w-[416px] rounded-xl bg-[#0b1014]/94 border border-white/18 text-[#f3ead7] shadow-2xl pointer-events-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-3 sm:p-4 space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs font-bold tracking-tight text-[#f7efe0] truncate",
									children: "Hipsometria Chełmka · F9"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-[11px] text-[#b8c4cf] font-mono-tabular truncate",
									children: [
										"P1: ",
										hud.terrainReport.p1InTolerance,
										"/",
										hud.terrainReport.p1Total,
										" w ±1,5 m",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											children: " · "
										}),
										"max |Δ|: ",
										hud.terrainReport.p1MaxAbsDeltaM.toFixed(2),
										" m"
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"data-testid": "terrain-debug-expand",
									onClick: () => setTerrainTableExpanded((v) => !v),
									className: "min-h-[34px] px-2.5 py-1 rounded-lg bg-white/8 hover:bg-white/14 border border-white/12 text-[11px] font-semibold text-[#f3ead7] inline-flex items-center gap-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#e2a04a]",
									children: [terrainTableExpanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "w-3.5 h-3.5" }), terrainTableExpanded ? "Zwiń" : "Tabela P1"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": "Wyłącz tryb hipsometrii",
									onClick: onToggleTerrainDebug,
									className: "min-h-[34px] min-w-[34px] rounded-lg bg-white/8 hover:bg-white/14 border border-white/12 text-[#cbbba0] inline-flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#e2a04a]",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5" })
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-[11px] text-[#9fb0be] font-mono-tabular flex flex-wrap items-center gap-x-2 gap-y-0.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Zakres: ",
									hud.terrainReport.minM.toFixed(1),
									"–",
									hud.terrainReport.maxM.toFixed(1),
									" m"
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									children: "·"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Max spadek: ",
									hud.terrainReport.maxMainRoadGradePct.toFixed(1),
									"% gł. / ",
									hud.terrainReport.maxLocalRoadGradePct.toFixed(1),
									"% gm."
								] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-2 w-full rounded-sm border border-white/15 bg-[linear-gradient(90deg,#0f3dc7_0%,#0a9e6b_16%,#6bbd24_34%,#ebc21a_56%,#eb610f_78%,#d11414_100%)]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between text-[10px] text-[#9fb0be] font-mono-tabular",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "221 m" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "235" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "255" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "275" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "296 m · co 5/20 m" })
								]
							})]
						}),
						terrainTableExpanded && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "pt-2 border-t border-white/12 max-h-[38vh] overflow-y-auto scroll-modal-y",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full text-left border-collapse text-[11px] font-mono-tabular",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "text-[#9fb0be] border-b border-white/12",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-1 pr-1 font-semibold",
											children: "#"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-1 pr-2 font-sans font-semibold",
											children: "Punkt (klik = teleport)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-1 px-1 text-right font-semibold",
											children: "NMT"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-1 px-1 text-right font-semibold",
											children: "Gra"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-1 pl-1 text-right font-semibold",
											children: "Δ"
										})
									]
								}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: hud.terrainReport.p1Rows.map((row) => {
									const sign = row.deltaM >= 0 ? "+" : "";
									const dColor = row.inTolerance ? "text-[#34d399]" : "text-[#fca5a5]";
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "border-b border-white/6 hover:bg-white/6",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-1 pr-1 text-[#8b99a8]",
												children: row.id
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-1 pr-2 font-sans",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => onTeleport(row.x, row.z, 0, row.name),
													className: "text-left text-[#f3ead7] hover:text-[#e2a04a] truncate max-w-[175px] block cursor-pointer focus-visible:outline-1 focus-visible:outline-[#e2a04a]",
													children: row.name
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-1 px-1 text-right text-[#cbd5e1]",
												children: row.targetM.toFixed(1)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-1 px-1 text-right text-[#f7efe0]",
												children: row.actualM.toFixed(1)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: `py-1 pl-1 text-right font-semibold ${dColor}`,
												children: [sign, row.deltaM.toFixed(2)]
											})
										]
									}, row.id);
								}) })]
							})
						})
					]
				})
			})
		]
	});
}
export { ChelmekHud };
