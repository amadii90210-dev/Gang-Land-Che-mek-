const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./ConnectorStudioModal-Bfq4rFS0.js","./react-vendor-GgLRPc-F.js","./firebase-vendor-CSNYbVjQ.js","./CharacterPreviewStage-9yxG_TeP.js","./three-core-NqyHJwaY.js","./three-extras-CckFTcYd.js","./chelmekTextures-DqkrjkOo.js","./chelmekData-_NQFbWnH.js","./world-map-data-DNKJVWRp.js","./ChelmekHud-B_-62_TG.js","./chelmekWeapons-_NyEhvKN.js","./chelmekEngine-CMrNx_yh.js"])))=>i.map(i=>d[i]);
import { n as require_client, r as require_react, t as require_jsx_runtime } from "./react-vendor-GgLRPc-F.js";
import { Ct as PlaneGeometry, Ft as SRGBColorSpace, P as Group, a as AnimationClip, c as Box3, ct as MeshBasicMaterial, ft as MeshPhysicalMaterial, it as MathUtils, nn as Vector2, o as AnimationMixer, pt as MeshStandardMaterial, rn as Vector3, st as Mesh, yt as Object3D } from "./three-core-NqyHJwaY.js";
import { h as clone, m as GLTFLoader } from "./three-extras-CckFTcYd.js";
// \0vite/modulepreload-polyfill.js
(function polyfill() {
	const relList = document.createElement("link").relList;
	if (relList && relList.supports && relList.supports("modulepreload")) return;
	for (const link of document.querySelectorAll("link[rel=\"modulepreload\"]")) processPreload(link);
	new MutationObserver((mutations) => {
		for (const mutation of mutations) {
			if (mutation.type !== "childList") continue;
			for (const node of mutation.addedNodes) if (node.tagName === "LINK" && node.rel === "modulepreload") processPreload(node);
		}
	}).observe(document, {
		childList: true,
		subtree: true
	});
	function getFetchOpts(link) {
		const fetchOpts = {};
		if (link.integrity) fetchOpts.integrity = link.integrity;
		if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
		if (link.crossOrigin === "use-credentials") fetchOpts.credentials = "include";
		else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
		else fetchOpts.credentials = "same-origin";
		return fetchOpts;
	}
	function processPreload(link) {
		if (link.ep) return;
		link.ep = true;
		const fetchOpts = getFetchOpts(link);
		fetch(link.href, fetchOpts);
	}
})();
// src/components/LucideIcons.tsx
var import_react = require_react();
var import_client = require_client();
var import_jsx_runtime = require_jsx_runtime();
function IconBase({ children, className = "w-4 h-4", ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: 2,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		className,
		"aria-hidden": "true",
		...rest,
		children
	});
}
function AlertCircle(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(IconBase, {
		...props,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "12",
				cy: "12",
				r: "10"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "12",
				y1: "8",
				x2: "12",
				y2: "12"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "12",
				y1: "16",
				x2: "12.01",
				y2: "16"
			})
		]
	});
}
function AlertTriangle(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(IconBase, {
		...props,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 9v4" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 17h.01" })
		]
	});
}
function ArrowLeft(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(IconBase, {
		...props,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m12 19-7-7 7-7" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M19 12H5" })]
	});
}
function ArrowRightLeft(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(IconBase, {
		...props,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m16 3 4 4-4 4" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M20 7H4" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m8 21-4-4 4-4" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4 17h16" })
		]
	});
}
function Camera(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(IconBase, {
		...props,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "12",
			cy: "13",
			r: "3"
		})]
	});
}
function Check(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconBase, {
		...props,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M20 6 9 17l-5-5" })
	});
}
function ChevronDown(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconBase, {
		...props,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m6 9 6 6 6-6" })
	});
}
function ChevronLeft(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconBase, {
		...props,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m15 18-6-6 6-6" })
	});
}
function ChevronRight(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconBase, {
		...props,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m9 18 6-6-6-6" })
	});
}
function ChevronUp(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconBase, {
		...props,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m18 15-6-6-6 6" })
	});
}
function Compass(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(IconBase, {
		...props,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "12",
			cy: "12",
			r: "10"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" })]
	});
}
function Copy(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(IconBase, {
		...props,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			width: "14",
			height: "14",
			x: "8",
			y: "8",
			rx: "2",
			ry: "2"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" })]
	});
}
function Crosshair(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(IconBase, {
		...props,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "12",
				cy: "12",
				r: "10"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "22",
				x2: "18",
				y1: "12",
				y2: "12"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "6",
				x2: "2",
				y1: "12",
				y2: "12"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "12",
				x2: "12",
				y1: "6",
				y2: "2"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "12",
				x2: "12",
				y1: "22",
				y2: "18"
			})
		]
	});
}
function Eye(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(IconBase, {
		...props,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "12",
			cy: "12",
			r: "3"
		})]
	});
}
function EyeOff(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(IconBase, {
		...props,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M9.88 9.88a3 3 0 1 0 4.24 4.24" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "2",
				x2: "22",
				y1: "2",
				y2: "22"
			})
		]
	});
}
function Gamepad2(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(IconBase, {
		...props,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "6",
				x2: "10",
				y1: "11",
				y2: "11"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "8",
				x2: "8",
				y1: "9",
				y2: "13"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "15",
				x2: "15.01",
				y1: "12",
				y2: "12"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "18",
				x2: "18.01",
				y1: "10",
				y2: "10"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z" })
		]
	});
}
function Gauge(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(IconBase, {
		...props,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m12 14 4-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3.34 19a10 10 0 1 1 17.32 0" })]
	});
}
function Heart(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconBase, {
		...props,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" })
	});
}
function Lightbulb(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(IconBase, {
		...props,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M9 18h6" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M10 22h4" })
		]
	});
}
function Lock(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(IconBase, {
		...props,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			width: "18",
			height: "11",
			x: "3",
			y: "11",
			rx: "2",
			ry: "2"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M7 11V7a5 5 0 0 1 10 0v4" })]
	});
}
function LogIn(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(IconBase, {
		...props,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", { points: "10 17 15 12 10 7" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "15",
				x2: "3",
				y1: "12",
				y2: "12"
			})
		]
	});
}
function LogOut(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(IconBase, {
		...props,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", { points: "16 17 21 12 16 7" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "21",
				x2: "9",
				y1: "12",
				y2: "12"
			})
		]
	});
}
function Map$1(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(IconBase, {
		...props,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "9",
				x2: "9",
				y1: "3",
				y2: "18"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "15",
				x2: "15",
				y1: "6",
				y2: "21"
			})
		]
	});
}
function MapPin(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(IconBase, {
		...props,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "12",
			cy: "10",
			r: "3"
		})]
	});
}
function Maximize2(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(IconBase, {
		...props,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", { points: "15 3 21 3 21 9" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", { points: "9 21 3 21 3 15" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "21",
				x2: "14",
				y1: "3",
				y2: "10"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "3",
				x2: "10",
				y1: "21",
				y2: "14"
			})
		]
	});
}
function Monitor(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(IconBase, {
		...props,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				width: "20",
				height: "14",
				x: "2",
				y: "3",
				rx: "2"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "8",
				x2: "16",
				y1: "21",
				y2: "21"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "12",
				x2: "12",
				y1: "17",
				y2: "21"
			})
		]
	});
}
function Music(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(IconBase, {
		...props,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M9 18V5l12-2v13" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "6",
				cy: "18",
				r: "3"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "18",
				cy: "16",
				r: "3"
			})
		]
	});
}
function Play(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconBase, {
		...props,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "6 3 20 12 6 21 6 3" })
	});
}
function RefreshCw(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(IconBase, {
		...props,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M21 3v5h-5" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8 16H3v5" })
		]
	});
}
function Rocket(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(IconBase, {
		...props,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" })
		]
	});
}
function RotateCcw(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(IconBase, {
		...props,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3 3v5h5" })]
	});
}
function RotateCw(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(IconBase, {
		...props,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M21 3v5h-5" })]
	});
}
function Settings(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(IconBase, {
		...props,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "12",
			cy: "12",
			r: "3"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1Z" })]
	});
}
function Shield(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconBase, {
		...props,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" })
	});
}
function ShieldAlert(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(IconBase, {
		...props,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 8v4" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 16h.01" })
		]
	});
}
function SlidersHorizontal(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(IconBase, {
		...props,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "21",
				x2: "14",
				y1: "4",
				y2: "4"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "10",
				x2: "3",
				y1: "4",
				y2: "4"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "21",
				x2: "12",
				y1: "12",
				y2: "12"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "8",
				x2: "3",
				y1: "12",
				y2: "12"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "21",
				x2: "16",
				y1: "20",
				y2: "20"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "12",
				x2: "3",
				y1: "20",
				y2: "20"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "14",
				x2: "14",
				y1: "2",
				y2: "6"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "8",
				x2: "8",
				y1: "10",
				y2: "14"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "16",
				x2: "16",
				y1: "18",
				y2: "22"
			})
		]
	});
}
function Sparkles(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconBase, {
		...props,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" })
	});
}
function Square(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconBase, {
		...props,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			width: "18",
			height: "18",
			x: "3",
			y: "3",
			rx: "2"
		})
	});
}
function Star(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconBase, {
		...props,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" })
	});
}
function Sun(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(IconBase, {
		...props,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "12",
				cy: "12",
				r: "4"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 2v2" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 20v2" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m4.93 4.93 1.41 1.41" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m17.66 17.66 1.41 1.41" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M2 12h2" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M20 12h2" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m6.34 17.66-1.41 1.41" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m19.07 4.93-1.41 1.41" })
		]
	});
}
function UserCheck(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(IconBase, {
		...props,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "9",
				cy: "7",
				r: "4"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", { points: "16 11 18 13 22 9" })
		]
	});
}
function UserPlus(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(IconBase, {
		...props,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "9",
				cy: "7",
				r: "4"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "19",
				x2: "19",
				y1: "8",
				y2: "14"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "22",
				x2: "16",
				y1: "11",
				y2: "11"
			})
		]
	});
}
function Users(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(IconBase, {
		...props,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "9",
				cy: "7",
				r: "4"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M22 21v-2a4 4 0 0 0-3-3.87" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M16 3.13a4 4 0 0 1 0 7.75" })
		]
	});
}
function Volume2(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(IconBase, {
		...props,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "11 5 6 9 2 9 2 15 6 15 11 19 11 5" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M15.54 8.46a5 5 0 0 1 0 7.07" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M19.07 4.93a10 10 0 0 1 0 14.14" })
		]
	});
}
function VolumeX(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(IconBase, {
		...props,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "11 5 6 9 2 9 2 15 6 15 11 19 11 5" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "22",
				x2: "16",
				y1: "9",
				y2: "15"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "16",
				x2: "22",
				y1: "9",
				y2: "15"
			})
		]
	});
}
function Wifi(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(IconBase, {
		...props,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M5 12.55a11 11 0 0 1 14.08 0" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M1.42 9a16 16 0 0 1 21.16 0" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8.53 16.11a6 6 0 0 1 6.95 0" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "12",
				x2: "12.01",
				y1: "20",
				y2: "20"
			})
		]
	});
}
function WifiOff(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(IconBase, {
		...props,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "2",
				x2: "22",
				y1: "2",
				y2: "22"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8.5 16.5a5 5 0 0 1 7 0" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M2 8.82a15 15 0 0 1 4.17-2.65" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M10.66 5c4.01-.36 8.14.9 11.34 3.76" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M16.85 11.25a10 10 0 0 1 2.22 1.68" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M5 13a10 10 0 0 1 5.24-2.76" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "12",
				x2: "12.01",
				y1: "20",
				y2: "20"
			})
		]
	});
}
function X(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(IconBase, {
		...props,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M18 6 6 18" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m6 6 12 12" })]
	});
}
function Zap(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconBase, {
		...props,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "13 2 3 14 12 14 11 22 21 10 12 10 13 2" })
	});
}
function ZoomIn(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(IconBase, {
		...props,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "11",
				cy: "11",
				r: "8"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "21",
				x2: "16.65",
				y1: "21",
				y2: "16.65"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "11",
				x2: "11",
				y1: "8",
				y2: "14"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "8",
				x2: "14",
				y1: "11",
				y2: "11"
			})
		]
	});
}
function GitBranch(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(IconBase, {
		...props,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "6",
				x2: "6",
				y1: "3",
				y2: "15"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "18",
				cy: "6",
				r: "3"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "6",
				cy: "18",
				r: "3"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M18 9a9 9 0 0 1-9 9" })
		]
	});
}
function Layers(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(IconBase, {
		...props,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", { points: "12 2 2 7 12 12 22 7 12 2" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", { points: "2 17 12 22 22 17" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", { points: "2 12 12 17 22 12" })
		]
	});
}
function Cpu(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(IconBase, {
		...props,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				width: "16",
				height: "16",
				x: "4",
				y: "4",
				rx: "2"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				width: "6",
				height: "6",
				x: "9",
				y: "9",
				rx: "1"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M15 2v2" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M15 20v2" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M2 15h2" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M2 9h2" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M20 15h2" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M20 9h2" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M9 2v2" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M9 20v2" })
		]
	});
}
function Database(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(IconBase, {
		...props,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
				cx: "12",
				cy: "5",
				rx: "9",
				ry: "3"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3 5v14a9 3 0 0 0 18 0V5" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3 12a9 3 0 0 0 18 0" })
		]
	});
}
function Terminal(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(IconBase, {
		...props,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", { points: "4 17 10 11 4 5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
			x1: "12",
			x2: "20",
			y1: "19",
			y2: "19"
		})]
	});
}
function ExternalLink(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(IconBase, {
		...props,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", { points: "15 3 21 3 21 9" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "10",
				x2: "21",
				y1: "14",
				y2: "3"
			})
		]
	});
}
// src/hooks/usePWAInstall.ts
function usePWAInstall() {
	const [deferredPrompt, setDeferredPrompt] = (0, import_react.useState)(null);
	const [isInstalled, setIsInstalled] = (0, import_react.useState)(false);
	const [isIOS, setIsIOS] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
		setIsInstalled(isStandalone);
		const userAgent = window.navigator.userAgent.toLowerCase();
		const isIOSDevice = /iphone|ipad|ipod/.test(userAgent);
		setIsIOS(isIOSDevice);
		const handleBeforeInstallPrompt = (e) => {
			e.preventDefault();
			setDeferredPrompt(e);
		};
		const handleAppInstalled = () => {
			setIsInstalled(true);
			setDeferredPrompt(null);
		};
		window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
		window.addEventListener("appinstalled", handleAppInstalled);
		return () => {
			window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
			window.removeEventListener("appinstalled", handleAppInstalled);
		};
	}, []);
	const install = async () => {
		if (!deferredPrompt) return false;
		await deferredPrompt.prompt();
		const { outcome } = await deferredPrompt.userChoice;
		if (outcome === "accepted") {
			setIsInstalled(true);
			setDeferredPrompt(null);
			return true;
		}
		return false;
	};
	return {
		isInstallable: !!deferredPrompt,
		isInstalled,
		isIOS,
		install
	};
}
function useOnlineStatus() {
	const [isOnline, setIsOnline] = (0, import_react.useState)(typeof navigator !== "undefined" ? navigator.onLine : true);
	(0, import_react.useEffect)(() => {
		const handleOnline = () => setIsOnline(true);
		const handleOffline = () => setIsOnline(false);
		window.addEventListener("online", handleOnline);
		window.addEventListener("offline", handleOffline);
		return () => {
			window.removeEventListener("online", handleOnline);
			window.removeEventListener("offline", handleOffline);
		};
	}, []);
	return isOnline;
}
// src/components/PWAInstallButton.tsx
function PWAInstallButton() {
	const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
	const [showIOSGuide, setShowIOSGuide] = (0, import_react.useState)(false);
	if (isInstalled) return null;
	if (isInstallable) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		"data-testid": "pwa-install-btn",
		onClick: () => {
			install();
		},
		className: "min-h-[42px] px-3 py-1.5 rounded-md border border-[#c6a66b]/60 bg-[#191e24] hover:border-[#c6a66b] text-[#edf0f2] text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#edf0f2]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
			className: "w-3.5 h-3.5 text-[#c6a66b] shrink-0",
			fill: "none",
			stroke: "currentColor",
			viewBox: "0 0 24 24",
			"aria-hidden": "true",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				strokeLinecap: "round",
				strokeLinejoin: "round",
				strokeWidth: "2",
				d: "M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Zainstaluj aplikację" })]
	});
	if (isIOS) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"data-testid": "pwa-install-ios-btn",
		onClick: () => setShowIOSGuide(true),
		className: "min-h-[42px] px-3 py-1.5 rounded-md border border-[#c6a66b]/60 bg-[#191e24] hover:border-[#c6a66b] text-[#edf0f2] text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#edf0f2]",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Dodaj na ekran iOS" })
	}), showIOSGuide && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-sm rounded-xl border border-[#2b323b] bg-[#13171c] p-6 text-left shadow-2xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-lg font-bold text-[#edf0f2]",
					children: "Instalacja na iPhone / iPad"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-xs text-[#cbd5e1] leading-relaxed",
					children: [
						"1. Dotknij ikony ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Udostępnij" }),
						" na pasku Safari.",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						"2. Przewiń i wybierz ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Do ekranu początkowego" }),
						"."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setShowIOSGuide(false),
					className: "mt-4 w-full min-h-[44px] rounded-lg bg-[#bd453e] hover:bg-[#cf4e46] py-2 text-xs font-bold text-[#edf0f2] cursor-pointer",
					children: "Zamknij"
				})
			]
		})
	})] });
	return null;
}
// src/game/chelmekAssetUrl.ts
/**
* Resolves a public/ static asset path respecting Vite's configured `BASE_URL`
* (e.g. `/` in local/Cloud Run dev and `/Che-mek-City-Explorer-/` on GitHub Pages).
*/
function resolvePublicAssetUrl(assetPath) {
	if (/^(?:https?:)?\/\//i.test(assetPath) || assetPath.startsWith("data:") || assetPath.startsWith("blob:")) return assetPath;
	const clean = assetPath.replace(/^\/+/, "");
	const rawBase = "./";
	return `${rawBase.endsWith("/") ? rawBase : `${rawBase}/`}${clean}`;
}
function isStaticHost() {
	return typeof window !== "undefined" && (window.location.hostname.endsWith("github.io") || window.location.protocol === "file:");
}
// src/game/chelmekAuth.ts
function validateNickInput(raw) {
	const collapsed = raw.trim().replace(/\s+/g, " ");
	if (collapsed.length < 3 || collapsed.length > 18) return "Nick musi mieć od 3 do 18 znaków.";
	if (!/^[\p{L}\p{N}_\- ]+$/u.test(collapsed)) return "Nick może zawierać tylko litery, cyfry, spacje oraz _ i -.";
	return null;
}
function validatePasswordInput(raw) {
	if (raw.length < 4 || raw.trim().length === 0) return "Hasło musi mieć co najmniej 4 znaki.";
	if (raw.length > 72) return "Hasło może mieć maksymalnie 72 znaki.";
	return null;
}
async function postAuth(endpoint, nick, password) {
	const cleanNick = nick.trim().replace(/\s+/g, " ");
	if (isStaticHost()) {
		const uid = `u_${cleanNick.toLowerCase().replace(/[^a-z0-9]/g, "_")}_${Math.abs(cleanNick.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0))}`;
		return {
			token: `static_jwt_${uid}_${Date.now()}`,
			user: {
				id: uid,
				nick: cleanNick
			}
		};
	}
	const url = `${typeof window !== "undefined" && window.location.protocol.startsWith("http") ? window.location.origin : ""}${endpoint}`;
	const res = await fetch(url, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({
			nick: cleanNick,
			password
		})
	});
	let data = {};
	try {
		data = await res.json();
	} catch {}
	if (!res.ok || !data.token || !data.user) throw new Error(data.error || "Błąd połączenia z serwerem logowania.");
	return {
		token: data.token,
		user: data.user
	};
}
async function registerAccount(nick, password) {
	const nickErr = validateNickInput(nick);
	if (nickErr) throw new Error(nickErr);
	const passErr = validatePasswordInput(password);
	if (passErr) throw new Error(passErr);
	return postAuth("/api/auth/register", nick, password);
}
async function loginAccount(nick, password) {
	const nickErr = validateNickInput(nick);
	if (nickErr) throw new Error(nickErr);
	const passErr = validatePasswordInput(password);
	if (passErr) throw new Error(passErr);
	return postAuth("/api/auth/login", nick, password);
}
async function logoutAccount(token) {
	if (!token || isStaticHost()) return;
	try {
		await fetch("/api/auth/logout", {
			method: "POST",
			headers: { Authorization: `Bearer ${token}` }
		});
	} catch {}
}
var CHARACTER_SPECS = {
	neo: {
		id: "neo",
		indexLabel: "01",
		name: "Neo (Matrix)",
		role: "Wybraniec · Super Skok i Lot nad miastem",
		shortRole: "Matrix",
		tagline: "Wybraniec z Matrixa: kinowy Super Skok z falą uderzeniową i spowolnieniem czasu oraz swobodny lot 3D nad całym miastem.",
		profileText: "Potężne odbicie ze Spacją wzbija Neo wysoko ponad dachy, a ponowne naciśnięcie Spacji lub Q w powietrzu uruchamia pełny lot 3D nad Chełmkiem.",
		signatureText: "Czarny długi płaszcz, okulary przeciwsłoneczne i szkielet z dynamiczną animacją płaszcza podczas skoku i lotu (Neo.glb).",
		accentHex: "#22c55e",
		goldHex: "#4ade80",
		stats: [
			{
				label: "Lot 3D",
				value: 5,
				max: 5
			},
			{
				label: "Super Skok",
				value: 5,
				max: 5
			},
			{
				label: "Precyzja",
				value: 5,
				max: 5
			}
		],
		maxHp: 165,
		walkMult: 1.08,
		sprintMult: 1.35,
		spreadMult: .72,
		reloadMult: .82,
		passiveArmorMult: .78,
		abilityName: "Lot nad miastem",
		abilityTag: "Super Skok + Swobodny Lot 3D",
		abilityDescription: "Super Skok (Spacja) z falą uderzeniową i bullet-time u szczytu oraz pełny lot nad miastem (Q lub Spacja w powietrzu, Shift dopalacz).",
		abilityDurationSec: 0,
		abilityCooldownSec: .6,
		abilityCanToggleOff: true,
		isMech: false,
		modelPath: "assets/models/Neo.glb",
		previewFullDist: 3.35,
		previewFullY: .9,
		previewCloseDist: 1.18,
		previewCloseY: 1.5
	},
	wonderwoman: {
		id: "wonderwoman",
		indexLabel: "02",
		name: "Wonder Woman",
		role: "Wojowniczka Amazonek · Super Sprint i Skok",
		shortRole: "Amazonka",
		tagline: "Legendarna bohaterka o nadludzkiej szybkości i sile: błyskawiczny super-sprint ze smugą prędkości oraz potężne, dalekie skoki z falą uderzeniową.",
		profileText: "Super szybki sprint (Shift) zostawiający smugi pyłu i iskier oraz wysokie, dalekie skoki z możliwością podwójnego odbicia w powietrzu (Spacja).",
		signatureText: "Zbrojny strój Amazonek z mieczem i tarczą, pełnym szkieletem oraz animacjami biegu, skoku i lądowania (Wonder_Woman.glb).",
		accentHex: "#f59e0b",
		goldHex: "#ef4444",
		stats: [
			{
				label: "Super Sprint",
				value: 5,
				max: 5
			},
			{
				label: "Super Skoki",
				value: 5,
				max: 5
			},
			{
				label: "Wytrzymałość",
				value: 5,
				max: 5
			}
		],
		maxHp: 175,
		walkMult: 1.14,
		sprintMult: 2.35,
		spreadMult: .68,
		reloadMult: .8,
		passiveArmorMult: .72,
		abilityName: "Boska Aura",
		abilityTag: "Tarcza Amazonek + Odnawianie Energii",
		abilityDescription: "Aktywuje tarczę Amazonek, natychmiast regeneruje energię sprintu i wzmacnia prędkość oraz skok przez 8 s.",
		abilityDurationSec: 8,
		abilityCooldownSec: 12,
		abilityCanToggleOff: false,
		isMech: false,
		modelPath: "assets/models/Wonder_Woman.glb",
		previewFullDist: 3.45,
		previewFullY: .9,
		previewCloseDist: 1.24,
		previewCloseY: 1.48
	},
	ironman: {
		id: "ironman",
		indexLabel: "03",
		name: "Iron Man",
		role: "Geniusz w pancerzu · Repulsory i Lot",
		shortRole: "Iron Man",
		tagline: "Zaawansowany pancerz Mark VII z systemem ponaddźwiękowego lotu, repulsorami w dłoniach i unibeamem z reaktora łukowego.",
		profileText: "Zapewnia pełną swobodę lotu we wszystkich kierunkach, potężne działo energetyczne oraz szybkostrzelne repulsory.",
		signatureText: "Złoto-czerwony pancerz z reaktorem łukowym w klatce piersiowej i projektorami repulsorów w dłoniach.",
		accentHex: "#f59e0b",
		goldHex: "#ef4444",
		stats: [
			{
				label: "Wytrzymałość",
				value: 5,
				max: 5
			},
			{
				label: "Mobilność w locie",
				value: 5,
				max: 5
			},
			{
				label: "Siła ognia",
				value: 5,
				max: 5
			}
		],
		maxHp: 180,
		walkMult: .95,
		sprintMult: 1,
		spreadMult: .85,
		reloadMult: .85,
		passiveArmorMult: .7,
		abilityName: "Lot i Unibeam",
		abilityTag: "Tryb lotu + działo piersiowe",
		abilityDescription: "Aktywuje pełny lot we wszystkich kierunkach (Spacja / Ctrl, dopalacz Shift), repulsory dłoni (LPM) oraz potężny promień Unibeam z reaktora (PPM / F).",
		abilityDurationSec: 0,
		abilityCooldownSec: .8,
		abilityCanToggleOff: true,
		isMech: true,
		modelPath: "assets/models/iron-man/iron-man.fbx",
		previewFullDist: 3.55,
		previewFullY: .96,
		previewCloseDist: 1.42,
		previewCloseY: 1.52
	}
};
var CHARACTER_LIST = [
	CHARACTER_SPECS.neo,
	CHARACTER_SPECS.wonderwoman,
	CHARACTER_SPECS.ironman
];
function isValidCharacterId(v) {
	return v === "neo" || v === "wonderwoman" || v === "ironman";
}
function normalizeCharacterId(v) {
	return isValidCharacterId(v) ? v : "neo";
}
// src/game/chelmekGlUtils.ts
function detectSoftwareWebGL(existingGl) {
	let ownedGl = null;
	try {
		const gl = existingGl ?? (() => {
			const probe = document.createElement("canvas");
			ownedGl = probe.getContext("webgl2") || probe.getContext("webgl");
			return ownedGl;
		})();
		if (!gl) return false;
		const dbg = gl.getExtension("WEBGL_debug_renderer_info");
		const info = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) ?? "") : String(gl.getParameter(gl.RENDERER) ?? "");
		const isSw = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(info);
		if (ownedGl) ownedGl.getExtension("WEBGL_lose_context")?.loseContext();
		return isSw;
	} catch {
		return false;
	}
}
// src/game/chelmekGlbCharacterRig.ts
var GLB_MODEL_PATHS = {
	neo: resolvePublicAssetUrl("assets/models/Neo.glb"),
	wonderwoman: resolvePublicAssetUrl("assets/models/Wonder_Woman.glb")
};
var _footPosL = new Vector3();
var _footPosR = new Vector3();
var glbCache = /* @__PURE__ */ new Map();
var glbLoadingPromises = /* @__PURE__ */ new Map();
var glbStatusById = /* @__PURE__ */ new Map();
var statusListeners = /* @__PURE__ */ new Map();
function setCharStatus(charId, status) {
	glbStatusById.set(charId, status);
	const listeners = statusListeners.get(charId);
	if (listeners) for (const cb of listeners) cb(status);
}
function getGlbLoadStatus(charId) {
	const url = GLB_MODEL_PATHS[charId];
	if (glbCache.has(url)) return "loaded";
	return glbStatusById.get(charId) ?? "idle";
}
function subscribeGlbLoadStatus(charId, listener) {
	let set = statusListeners.get(charId);
	if (!set) {
		set = /* @__PURE__ */ new Set();
		statusListeners.set(charId, set);
	}
	set.add(listener);
	return () => {
		set?.delete(listener);
	};
}
function isGlbMagic(buf) {
	if (buf.byteLength < 32) return false;
	return new DataView(buf).getUint32(0, true) === 0x46546c67;
}
function loadGlbEntry(url, charId) {
	const cached = glbCache.get(url);
	if (cached) {
		if (charId) setCharStatus(charId, "loaded");
		return Promise.resolve(cached);
	}
	const existingPromise = glbLoadingPromises.get(url);
	if (existingPromise) return existingPromise;
	if (charId) setCharStatus(charId, "loading");
	const loader = new GLTFLoader();
	const promise = (async () => {
		try {
			const res = await fetch(url);
			if (!res.ok) throw new Error(`HTTP ${res.status} loading ${url}`);
			if ((res.headers.get("content-type") || "").toLowerCase().includes("text/html")) throw new Error(`Unexpected HTML response loading ${url}`);
			const buf = await res.arrayBuffer();
			if (!isGlbMagic(buf)) throw new Error(`Invalid GLB magic header for ${url}`);
			const baseDir = url.slice(0, url.lastIndexOf("/") + 1);
			const gltf = await new Promise((resolve, reject) => {
				loader.parse(buf, baseDir, resolve, reject);
			});
			const root = gltf.scene;
			root.updateMatrixWorld(true);
			const box = new Box3().setFromObject(root);
			if (Number.isFinite(box.min.y) && Math.abs(box.min.y) > .03) root.position.y -= box.min.y;
			const entry = {
				scene: root,
				animations: gltf.animations ?? []
			};
			glbCache.set(url, entry);
			if (charId) setCharStatus(charId, "loaded");
			return entry;
		} catch (err) {
			glbLoadingPromises.delete(url);
			if (charId) setCharStatus(charId, "error");
			console.warn(`[chelmekGlbCharacterRig] Failed to load ${url}:`, err);
			return null;
		}
	})();
	glbLoadingPromises.set(url, promise);
	return promise;
}
/** Preloads a single character GLB into cache. */
function preloadCharacterGlb(charId) {
	if (typeof window === "undefined") return Promise.resolve();
	return loadGlbEntry(GLB_MODEL_PATHS[charId], charId).then(() => void 0);
}
/** Clears failed promise state and retries loading a character GLB. */
function retryCharacterGlb(charId) {
	if (typeof window === "undefined") return Promise.resolve();
	const url = GLB_MODEL_PATHS[charId];
	if (!glbCache.has(url)) glbLoadingPromises.delete(url);
	return preloadCharacterGlb(charId);
}
/** Preloads both GLB character models (Neo & Wonder Woman) in background. */
function preloadAllCharacterGlbs() {
	if (typeof window === "undefined") return;
	Object.keys(GLB_MODEL_PATHS).forEach((id) => {
		preloadCharacterGlb(id);
	});
}
function pickClip(clips, candidates) {
	for (const name of candidates) {
		const exact = AnimationClip.findByName(clips, name);
		if (exact) return exact;
	}
	const lowerCandidates = candidates.map((c) => c.toLowerCase());
	for (const clip of clips) {
		const ln = clip.name.toLowerCase();
		if (lowerCandidates.some((c) => ln.includes(c))) return clip;
	}
	return clips[0] ?? null;
}
/**
* Creates a rigged 3D GLB character controller for Neo (Matrix) or Wonder Woman.
* Uses SkeletonUtils.clone for safe SkinnedMesh duplication, per-instance material clones
* for safe disposal/emissive FX, THREE.AnimationMixer with crossfades, and dynamic coat bones on Neo.
*/
function createGlbCharacterRig(charId, textures, _uniforms) {
	const g = new Group();
	g.name = `glb_char_${charId}_root`;
	const visualPivot = new Group();
	visualPivot.name = `visual_pivot_${charId}`;
	g.add(visualPivot);
	const weaponMount = new Group();
	weaponMount.name = `weapon_mount_${charId}`;
	weaponMount.position.set(.22, .98, .22);
	weaponMount.rotation.x = Math.PI / 2;
	visualPivot.add(weaponMount);
	const footMarkerL = new Object3D();
	footMarkerL.position.set(.16, .02, .02);
	visualPivot.add(footMarkerL);
	const footMarkerR = new Object3D();
	footMarkerR.position.set(-.16, .02, .02);
	visualPivot.add(footMarkerR);
	let shadowGeo = null;
	let shadowMat = null;
	if (textures?.contactShadowMap) {
		shadowGeo = new PlaneGeometry(1.22, 1.22);
		shadowMat = new MeshBasicMaterial({
			map: textures.contactShadowMap,
			transparent: true,
			opacity: .65,
			depthWrite: false
		});
		const shadowPlane = new Mesh(shadowGeo, shadowMat);
		shadowPlane.rotation.x = -Math.PI / 2;
		shadowPlane.position.y = .012;
		g.add(shadowPlane);
	}
	let disposed = false;
	let modelGroup = null;
	let mixer = null;
	const actions = {};
	let currentSlot = null;
	let skirtFrontBone = null;
	let skirtBackBone = null;
	let skirtFrontBaseRotX = 0;
	let skirtBackBaseRotX = 0;
	const ownedMaterials = [];
	const baseEmissives = [];
	const modelUrl = GLB_MODEL_PATHS[charId];
	const crossFadeTo = (targetSlot, duration = .16, timeScale = 1) => {
		const nextAction = actions[targetSlot] ?? actions.idle;
		if (!nextAction) return;
		nextAction.setEffectiveTimeScale(timeScale);
		if (currentSlot === targetSlot) {
			if (!nextAction.isRunning()) nextAction.play();
			return;
		}
		const prevAction = currentSlot ? actions[currentSlot] : null;
		currentSlot = targetSlot;
		nextAction.enabled = true;
		nextAction.reset();
		nextAction.setEffectiveWeight(1);
		nextAction.play();
		if (prevAction && prevAction !== nextAction) prevAction.crossFadeTo(nextAction, duration, true);
	};
	const attachModelEntry = (entry) => {
		if (disposed || modelGroup) return;
		const cloned = clone(entry.scene);
		const isSw = detectSoftwareWebGL();
		modelGroup = cloned;
		cloned.traverse((obj) => {
			if (charId === "neo") {
				if (obj.name === "SkirtFront") {
					skirtFrontBone = obj;
					skirtFrontBaseRotX = obj.rotation.x;
				} else if (obj.name === "SkirtBack") {
					skirtBackBone = obj;
					skirtBackBaseRotX = obj.rotation.x;
				}
			}
			const mesh = obj;
			if (!mesh.isMesh) return;
			mesh.castShadow = !isSw;
			mesh.receiveShadow = !isSw;
			mesh.frustumCulled = false;
			const applyTexQuality = (mat) => {
				if (mat.map) {
					mat.map.colorSpace = SRGBColorSpace;
					mat.map.anisotropy = 4;
				}
				if (mat.emissiveMap) {
					mat.emissiveMap.colorSpace = SRGBColorSpace;
					mat.emissiveMap.anisotropy = 4;
				}
				for (const dataTex of [
					mat.normalMap,
					mat.roughnessMap,
					mat.metalnessMap,
					mat.aoMap
				]) if (dataTex) {
					dataTex.colorSpace = "";
					dataTex.anisotropy = 4;
				}
			};
			const toUnifiedPhysical = (src) => {
				const phys = new MeshPhysicalMaterial({
					name: src.name,
					color: src.color.clone(),
					map: src.map ?? null,
					normalMap: src.normalMap ?? null,
					normalScale: src.normalScale ? src.normalScale.clone() : new Vector2(1, 1),
					roughnessMap: src.roughnessMap ?? null,
					roughness: src.roughness,
					metalnessMap: src.metalnessMap ?? null,
					metalness: src.metalness,
					aoMap: src.aoMap ?? null,
					aoMapIntensity: src.aoMapIntensity,
					alphaMap: src.alphaMap ?? null,
					alphaTest: src.alphaTest,
					transparent: src.transparent,
					opacity: src.opacity,
					depthWrite: src.depthWrite,
					side: src.side,
					vertexColors: src.vertexColors
				});
				src.dispose();
				return phys;
			};
			const cloneMat = (m) => {
				const clonedMat = m.clone();
				if (clonedMat instanceof MeshStandardMaterial) {
					const phys = toUnifiedPhysical(clonedMat);
					const matName = (phys.name || "").toLowerCase();
					if (charId === "wonderwoman") {
						if (Boolean(phys.roughnessMap || phys.metalnessMap)) {
							phys.metalness = 1;
							phys.roughness = .96;
							phys.normalScale.set(1.15, 1.15);
							phys.color.set("#cfc3b6");
							phys.envMapIntensity = 1.08;
							phys.sheen = .08;
							phys.sheenRoughness = .78;
							phys.sheenColor.set("#d9a98e");
							phys.clearcoat = .05;
							phys.clearcoatRoughness = .42;
						} else {
							phys.color.set("#d9d1c7");
							phys.metalness = .58;
							phys.roughness = .28;
							phys.clearcoat = .45;
							phys.clearcoatRoughness = .16;
							phys.envMapIntensity = 1.15;
						}
						phys.emissive.set("#000000");
						phys.emissiveMap = null;
						phys.emissiveIntensity = 0;
					} else if (charId === "neo") {
						const isGlasses = matName.includes("glasses");
						const isEyes = matName.includes("eyes");
						const isTeeth = matName.includes("teeth");
						const isShoes = matName.includes("shoes");
						const isSkin = matName.includes("face") || matName.includes("neck") || matName.includes("hands");
						const isHair = matName.includes("hair") || matName.includes("head");
						const isCoat = matName.includes("skirt") || matName.includes("top") || matName.includes("arms");
						const isPants = matName.includes("pants");
						phys.emissive.set("#000000");
						phys.emissiveMap = null;
						phys.emissiveIntensity = 0;
						if (isCoat) {
							phys.side = 2;
							phys.color.set("#565b63");
							phys.metalness = .04;
							phys.roughness = .64;
							phys.sheen = .22;
							phys.sheenRoughness = .68;
							phys.sheenColor.set("#3f4c5c");
							phys.clearcoat = .03;
							phys.clearcoatRoughness = .52;
							phys.envMapIntensity = .58;
						} else if (isPants) {
							phys.side = 2;
							phys.color.set("#5c616a");
							phys.metalness = .03;
							phys.roughness = .72;
							phys.sheen = .12;
							phys.sheenRoughness = .75;
							phys.sheenColor.set("#384352");
							phys.envMapIntensity = .52;
						} else if (isShoes) {
							phys.side = 2;
							phys.color.set("#b8bec7");
							phys.metalness = .22;
							phys.roughness = .26;
							phys.clearcoat = .55;
							phys.clearcoatRoughness = .2;
							phys.envMapIntensity = 1.12;
						} else if (isGlasses) {
							phys.side = 2;
							phys.color.set("#c4d0dc");
							phys.metalness = .85;
							phys.roughness = .08;
							phys.clearcoat = 1;
							phys.clearcoatRoughness = .04;
							phys.envMapIntensity = 1.25;
						} else if (isEyes) {
							phys.metalness = .02;
							phys.roughness = .14;
							phys.clearcoat = .85;
							phys.clearcoatRoughness = .08;
							phys.envMapIntensity = 1.05;
						} else if (isTeeth) {
							phys.color.set("#e2dbd2");
							phys.metalness = .02;
							phys.roughness = .28;
							phys.envMapIntensity = .85;
						} else if (isSkin) {
							phys.side = 2;
							phys.color.set("#ded0c4");
							phys.metalness = .02;
							phys.roughness = .54;
							phys.sheen = .1;
							phys.sheenRoughness = .76;
							phys.sheenColor.set("#d9a98e");
							phys.envMapIntensity = .72;
						} else if (isHair) {
							phys.side = 2;
							phys.color.set("#8d939c");
							phys.metalness = .04;
							phys.roughness = .64;
							phys.sheen = .12;
							phys.sheenRoughness = .72;
							phys.sheenColor.set("#4b5563");
							phys.envMapIntensity = .6;
							if (phys.transparent || phys.alphaTest > 0) phys.alphaTest = Math.max(phys.alphaTest, .45);
						} else {
							phys.side = 2;
							phys.envMapIntensity = .85;
							phys.metalness = Math.min(phys.metalness, .12);
							phys.roughness = Math.max(.45, Math.min(phys.roughness, .7));
						}
					}
					applyTexQuality(phys);
					ownedMaterials.push(phys);
					baseEmissives.push({
						mat: phys,
						color: phys.emissive.clone(),
						intensity: phys.emissiveIntensity
					});
					return phys;
				}
				return clonedMat;
			};
			if (Array.isArray(mesh.material)) mesh.material = mesh.material.map(cloneMat);
			else if (mesh.material) mesh.material = cloneMat(mesh.material);
		});
		visualPivot.add(cloned);
		const clips = entry.animations;
		if (clips.length > 0) {
			mixer = new AnimationMixer(cloned);
			if (charId === "neo") {
				const idleC = pickClip(clips, ["Idle"]);
				const walkC = pickClip(clips, ["Walk", "Idle"]);
				const runC = pickClip(clips, ["Run", "Walk"]);
				const jumpC = pickClip(clips, ["Jump", "Fly"]);
				const fallC = pickClip(clips, ["Fall", "Jump"]);
				const flyC = pickClip(clips, ["Fly", "Jump"]);
				const attackC = pickClip(clips, ["Attack", "Idle"]);
				if (idleC) actions.idle = mixer.clipAction(idleC);
				if (walkC) actions.walk = mixer.clipAction(walkC);
				if (runC) actions.run = mixer.clipAction(runC);
				if (runC) actions.sprint = mixer.clipAction(runC);
				if (jumpC) actions.jump = mixer.clipAction(jumpC);
				if (fallC) actions.fall = mixer.clipAction(fallC);
				if (flyC) actions.fly = mixer.clipAction(flyC);
				if (attackC) actions.attack = mixer.clipAction(attackC);
			} else {
				const idleC = pickClip(clips, ["Idle"]);
				const walkC = pickClip(clips, [
					"Casual_Walk",
					"Run_02",
					"Idle"
				]);
				const runC = pickClip(clips, [
					"Run_02",
					"RunFast",
					"Casual_Walk"
				]);
				const sprintC = pickClip(clips, ["RunFast", "Run_02"]);
				const jumpC = pickClip(clips, ["Jump_Run", "RunFast"]);
				const fallC = pickClip(clips, ["Dive_Down_and_Land", "Jump_Run"]);
				const attackC = pickClip(clips, ["Charged_Spell_Cast", "Idle"]);
				if (idleC) actions.idle = mixer.clipAction(idleC);
				if (walkC) actions.walk = mixer.clipAction(walkC);
				if (runC) actions.run = mixer.clipAction(runC);
				if (sprintC) actions.sprint = mixer.clipAction(sprintC);
				if (jumpC) actions.jump = mixer.clipAction(jumpC);
				if (fallC) actions.fall = mixer.clipAction(fallC);
				if (attackC) actions.attack = mixer.clipAction(attackC);
			}
			if (actions.idle) {
				currentSlot = "idle";
				actions.idle.play();
				mixer.update(0);
				cloned.updateMatrixWorld(true);
			}
		}
	};
	let unsubStatus = null;
	const cached = glbCache.get(modelUrl);
	if (cached) attachModelEntry(cached);
	else {
		unsubStatus = subscribeGlbLoadStatus(charId, (status) => {
			if (status === "loaded" && !modelGroup && !disposed) {
				const entry = glbCache.get(modelUrl);
				if (entry) {
					attachModelEntry(entry);
					unsubStatus?.();
					unsubStatus = null;
				}
			}
		});
		loadGlbEntry(modelUrl, charId).then((entry) => {
			if (entry) attachModelEntry(entry);
		});
	}
	let lastTime = -1;
	let airborneState = {
		vy: 0,
		agl: 0,
		isFlying: false,
		windup: 0,
		pitchRad: 0,
		bankRad: 0,
		speedNorm: 0,
		time: 0
	};
	return {
		g,
		weaponMount,
		characterId: charId,
		inspectMeta: {
			hasSssSkin: false,
			morphCount: 0,
			hasTwoLayerEyes: false,
			hasHairCards: false,
			isMech: false,
			hasTransformRig: false,
			hasGlbAnimator: true,
			getFootWorldY: () => {
				footMarkerL.getWorldPosition(_footPosL);
				footMarkerR.getWorldPosition(_footPosR);
				return [_footPosL.y, _footPosR.y];
			}
		},
		setAirborneState: (state) => {
			airborneState = {
				...state,
				windup: state.windup ?? 0
			};
		},
		pose: (walkPhase, walkMix, sprintMix, time, aimMix = 0, aimPitch = 0, recoil = 0, _footOffsetL = 0, _footOffsetR = 0, _leftGripWorld = null, _lookAtTarget = null, exertion = 0) => {
			const dt = lastTime < 0 ? .016 : Math.min(.05, Math.max(1e-4, time - lastTime));
			lastTime = time;
			const windup = airborneState.windup ?? 0;
			const isFlying = charId === "neo" && airborneState.isFlying;
			const isAirborne = !isFlying && airborneState.agl > .45;
			if (mixer) {
				if (isFlying) crossFadeTo("fly", .16, .95 + airborneState.speedNorm * .4);
				else if (windup > .05) crossFadeTo("jump", .08, .55);
				else if (isAirborne) {
					if (airborneState.vy > 1.2) crossFadeTo("jump", .12, 1);
					else crossFadeTo("fall", .14, 1);
				} else if (aimMix > .55 && walkMix < .25 && recoil > .08) crossFadeTo("attack", .1, 1.15);
				else if (walkMix > .12) {
					if (charId === "wonderwoman" && (sprintMix > .55 || exertion > .65)) crossFadeTo("sprint", .14, 1.08 + sprintMix * .25);
					else if (sprintMix > .28 || exertion > .4) crossFadeTo("run", .14, 1 + sprintMix * .22);
					else crossFadeTo("walk", .16, .95 + walkMix * .15);
				} else crossFadeTo("idle", .2, 1);
				mixer.update(dt);
			}
			if (charId === "neo" && (skirtFrontBone || skirtBackBone)) {
				const airSpeedFactor = isFlying ? .45 + airborneState.speedNorm * .85 : isAirborne ? Math.min(1, Math.abs(airborneState.vy) / 18 + .3) : walkMix * (.25 + sprintMix * .55);
				const flutter = Math.sin(time * (8.5 + airSpeedFactor * 7.5)) * (.04 + airSpeedFactor * .14);
				if (skirtBackBone) skirtBackBone.rotation.x = skirtBackBaseRotX - airSpeedFactor * .38 + flutter;
				if (skirtFrontBone) skirtFrontBone.rotation.x = skirtFrontBaseRotX + airSpeedFactor * .2 + flutter * .6;
			}
			if (isFlying) {
				const hoverBob = Math.sin(time * 2.8) * .045 * (1 - Math.min(.85, airborneState.speedNorm));
				const forwardPitch = .18 + airborneState.speedNorm * .88 + airborneState.pitchRad * .55;
				visualPivot.position.set(0, hoverBob, -recoil * .04);
				visualPivot.rotation.set(MathUtils.clamp(forwardPitch, -.45, 1.25), Math.sin(time * 2.1) * .025, MathUtils.clamp(-airborneState.bankRad, -.72, .72));
			} else if (windup > .02) {
				visualPivot.position.set(0, -windup * .22, 0);
				visualPivot.rotation.set(windup * .34, 0, 0);
			} else {
				const forwardLean = (.05 + .16 * sprintMix) * walkMix + (isAirborne ? MathUtils.clamp(-airborneState.vy * .012, -.18, .22) : 0);
				const strideSway = Math.sin(walkPhase) * (.02 + .03 * sprintMix) * walkMix;
				visualPivot.position.set(0, 0, -recoil * .035);
				visualPivot.rotation.set(forwardLean + aimPitch * .24 * aimMix, 0, strideSway);
			}
			weaponMount.position.set(.22, .98, .22 - recoil * .04);
			weaponMount.rotation.x = Math.PI / 2 + aimPitch * .72 * aimMix;
		},
		ride: (pedalPhase) => {
			if (mixer) {
				crossFadeTo("idle", .18, .5);
				mixer.update(.016);
			}
			visualPivot.position.set(0, -.14, 0);
			visualPivot.rotation.set(.26, Math.sin(pedalPhase) * .04, 0);
		},
		setJacket: (hex) => {
			ownedMaterials.forEach((m) => {
				m.color.set(hex);
			});
		},
		setAbilityFx: (_intensity, _time = 0) => {
			for (const entry of baseEmissives) {
				entry.mat.emissive.copy(entry.color);
				entry.mat.emissiveIntensity = entry.intensity;
			}
		},
		dispose: () => {
			disposed = true;
			unsubStatus?.();
			unsubStatus = null;
			if (mixer && modelGroup) {
				mixer.stopAllAction();
				mixer.uncacheRoot(modelGroup);
			}
			mixer = null;
			for (const m of ownedMaterials) m.dispose();
			ownedMaterials.length = 0;
			baseEmissives.length = 0;
			shadowGeo?.dispose();
			shadowMat?.dispose();
		}
	};
}
// src/game/chelmekIntroMusic.ts
var SIXTEENTH_SEC = 60 / 84 / 4;
var STEPS_PER_BAR = 16;
var TOTAL_STEPS = 256;
function midiToHz(midi) {
	return 440 * Math.pow(2, (midi - 69) / 12);
}
var BAR_ROOTS = [
	38,
	38,
	34,
	34,
	43,
	43,
	45,
	45,
	38,
	34,
	43,
	45,
	38,
	34,
	41,
	45
];
var BAR_CHORDS = [
	[
		50,
		53,
		57
	],
	[
		50,
		53,
		57,
		62
	],
	[
		46,
		50,
		53
	],
	[
		46,
		50,
		57
	],
	[
		43,
		46,
		50,
		55
	],
	[
		43,
		46,
		53
	],
	[
		45,
		49,
		52,
		55
	],
	[
		45,
		49,
		52,
		58
	],
	[
		50,
		53,
		57,
		60
	],
	[
		46,
		50,
		53,
		57
	],
	[
		43,
		46,
		50,
		55
	],
	[
		45,
		49,
		52,
		58
	],
	[
		50,
		53,
		57,
		62
	],
	[
		46,
		50,
		53,
		58
	],
	[
		48,
		53,
		57
	],
	[
		45,
		49,
		52,
		55
	]
];
var VIOLIN_PHRASE = [
	{
		step: 64,
		midi: 62,
		len: 6,
		vel: .78
	},
	{
		step: 70,
		midi: 65,
		len: 4,
		vel: .74
	},
	{
		step: 74,
		midi: 64,
		len: 6,
		vel: .72
	},
	{
		step: 80,
		midi: 62,
		len: 4,
		vel: .76
	},
	{
		step: 84,
		midi: 61,
		len: 4,
		vel: .84
	},
	{
		step: 88,
		midi: 62,
		len: 8,
		vel: .8
	},
	{
		step: 96,
		midi: 67,
		len: 6,
		vel: .85
	},
	{
		step: 102,
		midi: 70,
		len: 4,
		vel: .88
	},
	{
		step: 106,
		midi: 69,
		len: 6,
		vel: .82
	},
	{
		step: 112,
		midi: 67,
		len: 4,
		vel: .76
	},
	{
		step: 116,
		midi: 65,
		len: 4,
		vel: .74
	},
	{
		step: 120,
		midi: 64,
		len: 4,
		vel: .8
	},
	{
		step: 124,
		midi: 61,
		len: 4,
		vel: .86
	},
	{
		step: 128,
		midi: 74,
		len: 6,
		vel: .92
	},
	{
		step: 134,
		midi: 73,
		len: 2,
		vel: .78
	},
	{
		step: 136,
		midi: 74,
		len: 4,
		vel: .88
	},
	{
		step: 140,
		midi: 77,
		len: 4,
		vel: .9
	},
	{
		step: 144,
		midi: 70,
		len: 6,
		vel: .86
	},
	{
		step: 150,
		midi: 69,
		len: 4,
		vel: .82
	},
	{
		step: 154,
		midi: 67,
		len: 6,
		vel: .84
	},
	{
		step: 160,
		midi: 70,
		len: 4,
		vel: .88
	},
	{
		step: 164,
		midi: 69,
		len: 4,
		vel: .82
	},
	{
		step: 168,
		midi: 67,
		len: 4,
		vel: .8
	},
	{
		step: 172,
		midi: 65,
		len: 4,
		vel: .78
	},
	{
		step: 176,
		midi: 64,
		len: 8,
		vel: .88
	},
	{
		step: 184,
		midi: 61,
		len: 8,
		vel: .9
	},
	{
		step: 192,
		midi: 74,
		len: 4,
		vel: .95
	},
	{
		step: 196,
		midi: 76,
		len: 4,
		vel: .86
	},
	{
		step: 200,
		midi: 77,
		len: 8,
		vel: .96
	},
	{
		step: 208,
		midi: 76,
		len: 4,
		vel: .84
	},
	{
		step: 212,
		midi: 74,
		len: 4,
		vel: .86
	},
	{
		step: 216,
		midi: 70,
		len: 8,
		vel: .9
	},
	{
		step: 224,
		midi: 69,
		len: 6,
		vel: .82
	},
	{
		step: 230,
		midi: 65,
		len: 4,
		vel: .76
	},
	{
		step: 234,
		midi: 64,
		len: 6,
		vel: .74
	},
	{
		step: 240,
		midi: 69,
		len: 6,
		vel: .85
	},
	{
		step: 246,
		midi: 67,
		len: 2,
		vel: .74
	},
	{
		step: 248,
		midi: 65,
		len: 4,
		vel: .72
	},
	{
		step: 252,
		midi: 61,
		len: 4,
		vel: .84
	}
];
var PIANO_PINGS = [
	{
		step: 0,
		midi: 62,
		len: 4,
		vel: .55
	},
	{
		step: 6,
		midi: 69,
		len: 4,
		vel: .45
	},
	{
		step: 12,
		midi: 65,
		len: 4,
		vel: .4
	},
	{
		step: 16,
		midi: 62,
		len: 4,
		vel: .5
	},
	{
		step: 24,
		midi: 61,
		len: 6,
		vel: .48
	},
	{
		step: 32,
		midi: 58,
		len: 4,
		vel: .52
	},
	{
		step: 38,
		midi: 65,
		len: 4,
		vel: .45
	},
	{
		step: 48,
		midi: 62,
		len: 4,
		vel: .48
	},
	{
		step: 56,
		midi: 69,
		len: 6,
		vel: .42
	}
];
var INTRO_TRACK_TITLE = "Chełmek Nocturne";
var ChelmekIntroMusic = class {
	constructor(initialMuted = false) {
		this.ctx = null;
		this.masterGain = null;
		this.delaySend = null;
		this.noiseBuf = null;
		this.vinylNode = null;
		this.vinylGain = null;
		this.timerId = null;
		this.fadeStopTimer = null;
		this.stepIndex = 0;
		this.nextNoteTime = 0;
		this.running = false;
		this.muted = false;
		this.targetLevel = .42;
		this.disposed = false;
		this.melodyByStep = /* @__PURE__ */ new Map();
		this.pianoByStep = /* @__PURE__ */ new Map();
		this.onVisibilityChange = () => {
			if (!this.ctx || !this.masterGain || this.disposed) return;
			const now = this.ctx.currentTime;
			if (document.hidden) {
				this.masterGain.gain.setTargetAtTime(0, now, .06);
				if (this.ctx.state === "running") this.ctx.suspend().catch(() => {});
			} else if (this.running && !this.muted) {
				if (this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
				this.nextNoteTime = Math.max(this.nextNoteTime, this.ctx.currentTime + .05);
				this.masterGain.gain.setTargetAtTime(this.targetLevel, now, .35);
			}
		};
		this.muted = initialMuted;
		for (const n of VIOLIN_PHRASE) {
			const arr = this.melodyByStep.get(n.step) ?? [];
			arr.push(n);
			this.melodyByStep.set(n.step, arr);
		}
		for (const n of PIANO_PINGS) {
			const arr = this.pianoByStep.get(n.step) ?? [];
			arr.push(n);
			this.pianoByStep.set(n.step, arr);
		}
		if (typeof document !== "undefined") document.addEventListener("visibilitychange", this.onVisibilityChange);
	}
	ensureContext() {
		if (this.disposed || typeof window === "undefined") return false;
		if (this.ctx) return true;
		const AudioCtx = window.AudioContext || window.webkitAudioContext;
		if (!AudioCtx) return false;
		try {
			const ctx = new AudioCtx();
			this.ctx = ctx;
			const comp = ctx.createDynamicsCompressor();
			comp.threshold.value = -16;
			comp.knee.value = 18;
			comp.ratio.value = 4;
			comp.attack.value = .008;
			comp.release.value = .18;
			const master = ctx.createGain();
			master.gain.value = 1e-4;
			master.connect(comp);
			comp.connect(ctx.destination);
			this.masterGain = master;
			const send = ctx.createGain();
			send.gain.value = .34;
			const dL = ctx.createDelay(1);
			const dR = ctx.createDelay(1);
			dL.delayTime.value = SIXTEENTH_SEC * 3;
			dR.delayTime.value = SIXTEENTH_SEC * 4.5;
			const lpL = ctx.createBiquadFilter();
			const lpR = ctx.createBiquadFilter();
			lpL.type = "lowpass";
			lpR.type = "lowpass";
			lpL.frequency.value = 2100;
			lpR.frequency.value = 1800;
			const fbL = ctx.createGain();
			const fbR = ctx.createGain();
			fbL.gain.value = .42;
			fbR.gain.value = .38;
			const panL = ctx.createStereoPanner();
			const panR = ctx.createStereoPanner();
			panL.pan.value = -.48;
			panR.pan.value = .48;
			send.connect(dL);
			send.connect(dR);
			dL.connect(lpL);
			lpL.connect(panL);
			panL.connect(master);
			lpL.connect(fbL);
			fbL.connect(dR);
			dR.connect(lpR);
			lpR.connect(panR);
			panR.connect(master);
			lpR.connect(fbR);
			fbR.connect(dL);
			this.delaySend = send;
			const sr = ctx.sampleRate;
			const buf = ctx.createBuffer(1, sr * 2, sr);
			const data = buf.getChannelData(0);
			for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
			this.noiseBuf = buf;
			const vBuf = ctx.createBuffer(1, sr * 4, sr);
			const vData = vBuf.getChannelData(0);
			let lp = 0;
			for (let i = 0; i < vData.length; i++) {
				const w = Math.random() * 2 - 1;
				lp = lp * .94 + w * .06;
				const pop = Math.random() < 55e-5 ? (Math.random() * 2 - 1) * .55 : 0;
				vData[i] = lp * .14 + pop;
			}
			const vSrc = ctx.createBufferSource();
			vSrc.buffer = vBuf;
			vSrc.loop = true;
			const vHp = ctx.createBiquadFilter();
			vHp.type = "highpass";
			vHp.frequency.value = 650;
			const vGain = ctx.createGain();
			vGain.gain.value = .045;
			vSrc.connect(vHp);
			vHp.connect(vGain);
			vGain.connect(master);
			vSrc.start();
			this.vinylNode = vSrc;
			this.vinylGain = vGain;
			return true;
		} catch {
			return false;
		}
	}
	start(level = .42, fadeInSec = 1.2) {
		if (this.disposed) return;
		this.targetLevel = Math.max(.05, Math.min(.8, level));
		if (this.fadeStopTimer !== null) {
			window.clearTimeout(this.fadeStopTimer);
			this.fadeStopTimer = null;
		}
		if (!this.ensureContext() || !this.ctx || !this.masterGain) return;
		if (this.ctx.state === "suspended" && !document.hidden) this.ctx.resume().catch(() => {});
		const now = this.ctx.currentTime;
		if (!this.running) {
			this.running = true;
			this.nextNoteTime = now + .06;
			this.timerId = window.setInterval(() => this.scheduler(), 45);
		}
		const goal = this.muted || document.hidden ? 1e-4 : this.targetLevel;
		this.masterGain.gain.cancelScheduledValues(now);
		this.masterGain.gain.setTargetAtTime(goal, now, Math.max(.08, fadeInSec * .35));
	}
	fadeOutAndStop(durationSec = 2.2) {
		if (!this.running || !this.ctx || !this.masterGain) return;
		if (this.fadeStopTimer !== null) {
			window.clearTimeout(this.fadeStopTimer);
			this.fadeStopTimer = null;
		}
		const now = this.ctx.currentTime;
		const cur = Math.max(1e-4, this.masterGain.gain.value);
		this.masterGain.gain.cancelScheduledValues(now);
		this.masterGain.gain.setValueAtTime(cur, now);
		this.masterGain.gain.exponentialRampToValueAtTime(1e-4, now + Math.max(.25, durationSec));
		this.fadeStopTimer = window.setTimeout(() => {
			this.fadeStopTimer = null;
			this.stopImmediate();
		}, Math.ceil(durationSec * 1e3) + 120);
	}
	stopImmediate() {
		this.running = false;
		if (this.timerId !== null) {
			window.clearInterval(this.timerId);
			this.timerId = null;
		}
		if (this.fadeStopTimer !== null) {
			window.clearTimeout(this.fadeStopTimer);
			this.fadeStopTimer = null;
		}
		if (this.ctx && this.masterGain) {
			const now = this.ctx.currentTime;
			this.masterGain.gain.cancelScheduledValues(now);
			this.masterGain.gain.setValueAtTime(1e-4, now);
			if (this.ctx.state === "running") this.ctx.suspend().catch(() => {});
		}
	}
	setMuted(muted) {
		this.muted = muted;
		if (!this.ctx || !this.masterGain) return;
		const now = this.ctx.currentTime;
		this.masterGain.gain.cancelScheduledValues(now);
		if (muted || !this.running || document.hidden) this.masterGain.gain.setTargetAtTime(1e-4, now, .08);
		else {
			if (this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
			this.masterGain.gain.setTargetAtTime(this.targetLevel, now, .2);
		}
	}
	isPlaying() {
		return this.running && !this.muted;
	}
	dispose() {
		this.disposed = true;
		this.stopImmediate();
		if (typeof document !== "undefined") document.removeEventListener("visibilitychange", this.onVisibilityChange);
		try {
			this.vinylNode?.stop();
			this.vinylNode?.disconnect();
			this.vinylGain?.disconnect();
		} catch {}
		this.vinylNode = null;
		this.vinylGain = null;
		if (this.ctx) {
			this.ctx.close().catch(() => {});
			this.ctx = null;
		}
		this.masterGain = null;
		this.delaySend = null;
		this.noiseBuf = null;
	}
	scheduler() {
		if (!this.running || !this.ctx || this.ctx.state !== "running") return;
		const lookAhead = .14;
		while (this.nextNoteTime < this.ctx.currentTime + lookAhead) {
			const swing = this.stepIndex % 2 === 1 ? SIXTEENTH_SEC * .08 : 0;
			this.scheduleStep(this.stepIndex, this.nextNoteTime + swing);
			this.nextNoteTime += SIXTEENTH_SEC;
			this.stepIndex = (this.stepIndex + 1) % TOTAL_STEPS;
		}
	}
	scheduleStep(step, t) {
		const bar = Math.floor(step / STEPS_PER_BAR);
		const s = step % STEPS_PER_BAR;
		const root = BAR_ROOTS[bar % BAR_ROOTS.length];
		const chord = BAR_CHORDS[bar % BAR_CHORDS.length];
		if (s === 0) {
			this.playCelloDrone(midiToHz(root), t, SIXTEENTH_SEC * 16.2, bar >= 8 ? .24 : .19);
			this.playStringPad(chord, t, SIXTEENTH_SEC * 16.2, bar >= 8 ? .085 : .055);
		}
		if (bar >= 1 && (s === 0 || s === 10 || bar % 2 === 1 && s === 14)) {
			const note = s === 14 ? root + 7 : root;
			this.playSubBass(midiToHz(note), t, SIXTEENTH_SEC * (s === 0 ? 5.5 : 3.2), .26);
		}
		if (bar >= 2) {
			if (s === 0 || s === 7 || s === 10 || bar % 4 === 3 && s === 15) this.playKick(t, s === 0 ? .56 : .42);
			if (s === 4 || s === 12) this.playSnare(t, s === 12 ? .34 : .3);
			if (s % 2 === 0 || bar >= 8 && s === 11) {
				const vel = s % 4 === 0 ? .095 : .055;
				this.playHat(t, vel, s === 14 && bar % 2 === 1 ? .11 : .035);
			}
		} else if (s === 0 || s === 8) this.playKick(t, .24);
		if (bar >= 8 && (s === 0 || bar % 2 === 1 && s === 12)) this.playBrassStab(chord, t, SIXTEENTH_SEC * 3.4, .13);
		const pNotes = this.pianoByStep.get(step % 64);
		if (pNotes) for (const pn of pNotes) {
			const shift = bar >= 8 ? -12 : 0;
			this.playDarkPiano(midiToHz(pn.midi + shift), t, pn.len * SIXTEENTH_SEC, pn.vel * (bar < 4 ? .22 : .14));
		}
		const vNotes = this.melodyByStep.get(step);
		if (vNotes) for (const vn of vNotes) this.playNoirViolin(midiToHz(vn.midi), t, vn.len * SIXTEENTH_SEC, vn.vel * .18);
	}
	playKick(t, vel) {
		if (!this.ctx || !this.masterGain) return;
		const osc = this.ctx.createOscillator();
		const g = this.ctx.createGain();
		osc.type = "sine";
		osc.frequency.setValueAtTime(118, t);
		osc.frequency.exponentialRampToValueAtTime(38, t + .09);
		osc.frequency.exponentialRampToValueAtTime(28, t + .28);
		g.gain.setValueAtTime(1e-4, t);
		g.gain.linearRampToValueAtTime(vel, t + .006);
		g.gain.exponentialRampToValueAtTime(1e-4, t + .34);
		osc.connect(g);
		g.connect(this.masterGain);
		osc.start(t);
		osc.stop(t + .36);
	}
	playSnare(t, vel) {
		if (!this.ctx || !this.masterGain || !this.noiseBuf) return;
		const src = this.ctx.createBufferSource();
		src.buffer = this.noiseBuf;
		const bp = this.ctx.createBiquadFilter();
		bp.type = "bandpass";
		bp.frequency.setValueAtTime(1450, t);
		bp.Q.value = .85;
		const ng = this.ctx.createGain();
		ng.gain.setValueAtTime(1e-4, t);
		ng.gain.linearRampToValueAtTime(vel, t + .004);
		ng.gain.exponentialRampToValueAtTime(1e-4, t + .19);
		src.connect(bp);
		bp.connect(ng);
		ng.connect(this.masterGain);
		if (this.delaySend) ng.connect(this.delaySend);
		src.start(t, Math.random() * .6, .22);
		const body = this.ctx.createOscillator();
		body.type = "triangle";
		body.frequency.setValueAtTime(185, t);
		body.frequency.exponentialRampToValueAtTime(92, t + .08);
		const bg = this.ctx.createGain();
		bg.gain.setValueAtTime(vel * .55, t);
		bg.gain.exponentialRampToValueAtTime(1e-4, t + .11);
		body.connect(bg);
		bg.connect(this.masterGain);
		body.start(t);
		body.stop(t + .12);
	}
	playHat(t, vel, dur) {
		if (!this.ctx || !this.masterGain || !this.noiseBuf) return;
		const src = this.ctx.createBufferSource();
		src.buffer = this.noiseBuf;
		const hp = this.ctx.createBiquadFilter();
		hp.type = "highpass";
		hp.frequency.value = 6800;
		const g = this.ctx.createGain();
		g.gain.setValueAtTime(1e-4, t);
		g.gain.linearRampToValueAtTime(vel, t + .002);
		g.gain.exponentialRampToValueAtTime(1e-4, t + dur);
		src.connect(hp);
		hp.connect(g);
		g.connect(this.masterGain);
		src.start(t, Math.random(), dur + .02);
	}
	playSubBass(hz, t, dur, vel) {
		if (!this.ctx || !this.masterGain) return;
		const osc = this.ctx.createOscillator();
		osc.type = "sawtooth";
		osc.frequency.setValueAtTime(hz, t);
		const lp = this.ctx.createBiquadFilter();
		lp.type = "lowpass";
		lp.frequency.setValueAtTime(240, t);
		lp.frequency.exponentialRampToValueAtTime(105, t + dur);
		const g = this.ctx.createGain();
		g.gain.setValueAtTime(1e-4, t);
		g.gain.linearRampToValueAtTime(vel, t + .02);
		g.gain.setValueAtTime(vel * .85, t + dur * .7);
		g.gain.exponentialRampToValueAtTime(1e-4, t + dur);
		osc.connect(lp);
		lp.connect(g);
		g.connect(this.masterGain);
		osc.start(t);
		osc.stop(t + dur + .03);
	}
	playCelloDrone(hz, t, dur, vel) {
		if (!this.ctx || !this.masterGain) return;
		const o1 = this.ctx.createOscillator();
		const o2 = this.ctx.createOscillator();
		o1.type = "sawtooth";
		o2.type = "sawtooth";
		o1.frequency.setValueAtTime(hz, t);
		o2.frequency.setValueAtTime(hz * 1.0045, t);
		const lp = this.ctx.createBiquadFilter();
		lp.type = "lowpass";
		lp.frequency.setValueAtTime(320, t);
		lp.frequency.linearRampToValueAtTime(480, t + dur * .45);
		lp.frequency.linearRampToValueAtTime(260, t + dur);
		lp.Q.value = 1.4;
		const g = this.ctx.createGain();
		g.gain.setValueAtTime(1e-4, t);
		g.gain.linearRampToValueAtTime(vel, t + .35);
		g.gain.setValueAtTime(vel * .9, t + Math.max(.4, dur - .45));
		g.gain.exponentialRampToValueAtTime(1e-4, t + dur);
		o1.connect(lp);
		o2.connect(lp);
		lp.connect(g);
		g.connect(this.masterGain);
		o1.start(t);
		o2.start(t);
		o1.stop(t + dur + .04);
		o2.stop(t + dur + .04);
	}
	playStringPad(chord, t, dur, vel) {
		if (!this.ctx || !this.masterGain) return;
		const lp = this.ctx.createBiquadFilter();
		lp.type = "lowpass";
		lp.frequency.setValueAtTime(980, t);
		lp.frequency.linearRampToValueAtTime(1450, t + dur * .5);
		lp.frequency.linearRampToValueAtTime(860, t + dur);
		const g = this.ctx.createGain();
		g.gain.setValueAtTime(1e-4, t);
		g.gain.linearRampToValueAtTime(vel, t + .45);
		g.gain.setValueAtTime(vel * .88, t + Math.max(.5, dur - .5));
		g.gain.exponentialRampToValueAtTime(1e-4, t + dur);
		lp.connect(g);
		g.connect(this.masterGain);
		for (const m of chord) {
			const osc = this.ctx.createOscillator();
			osc.type = "sawtooth";
			osc.frequency.setValueAtTime(midiToHz(m), t);
			osc.detune.value = (Math.random() - .5) * 9;
			osc.connect(lp);
			osc.start(t);
			osc.stop(t + dur + .04);
		}
	}
	playNoirViolin(hz, t, dur, vel) {
		if (!this.ctx || !this.masterGain) return;
		const o1 = this.ctx.createOscillator();
		const o2 = this.ctx.createOscillator();
		o1.type = "sawtooth";
		o2.type = "triangle";
		o1.frequency.setValueAtTime(hz * .992, t);
		o1.frequency.exponentialRampToValueAtTime(hz, t + .055);
		o2.frequency.setValueAtTime(hz * 1.003, t);
		const vib = this.ctx.createOscillator();
		const vibGain = this.ctx.createGain();
		vib.frequency.value = 5.4;
		vibGain.gain.setValueAtTime(0, t);
		vibGain.gain.linearRampToValueAtTime(hz * .009, t + Math.min(.28, dur * .45));
		vib.connect(vibGain);
		vibGain.connect(o1.frequency);
		vibGain.connect(o2.frequency);
		const bp = this.ctx.createBiquadFilter();
		bp.type = "bandpass";
		bp.frequency.setValueAtTime(Math.min(2600, hz * 2.4), t);
		bp.Q.value = .95;
		const lp = this.ctx.createBiquadFilter();
		lp.type = "lowpass";
		lp.frequency.setValueAtTime(3200, t);
		const g = this.ctx.createGain();
		const atk = Math.min(.14, dur * .28);
		g.gain.setValueAtTime(1e-4, t);
		g.gain.linearRampToValueAtTime(vel, t + atk);
		g.gain.setValueAtTime(vel * .82, t + Math.max(atk, dur - .12));
		g.gain.exponentialRampToValueAtTime(1e-4, t + dur + .14);
		o1.connect(bp);
		o2.connect(bp);
		bp.connect(lp);
		lp.connect(g);
		g.connect(this.masterGain);
		if (this.delaySend) g.connect(this.delaySend);
		vib.start(t);
		o1.start(t);
		o2.start(t);
		const stopAt = t + dur + .18;
		vib.stop(stopAt);
		o1.stop(stopAt);
		o2.stop(stopAt);
	}
	playDarkPiano(hz, t, dur, vel) {
		if (!this.ctx || !this.masterGain) return;
		const o1 = this.ctx.createOscillator();
		const o2 = this.ctx.createOscillator();
		o1.type = "triangle";
		o2.type = "sine";
		o1.frequency.setValueAtTime(hz, t);
		o2.frequency.setValueAtTime(hz * 2, t);
		const lp = this.ctx.createBiquadFilter();
		lp.type = "lowpass";
		lp.frequency.setValueAtTime(1900, t);
		lp.frequency.exponentialRampToValueAtTime(520, t + dur + .4);
		const g = this.ctx.createGain();
		g.gain.setValueAtTime(1e-4, t);
		g.gain.linearRampToValueAtTime(vel, t + .01);
		g.gain.exponentialRampToValueAtTime(1e-4, t + dur + .55);
		o1.connect(lp);
		o2.connect(lp);
		lp.connect(g);
		g.connect(this.masterGain);
		if (this.delaySend) g.connect(this.delaySend);
		o1.start(t);
		o2.start(t);
		o1.stop(t + dur + .6);
	}
	playBrassStab(chord, t, dur, vel) {
		if (!this.ctx || !this.masterGain) return;
		const lp = this.ctx.createBiquadFilter();
		lp.type = "lowpass";
		lp.frequency.setValueAtTime(280, t);
		lp.frequency.exponentialRampToValueAtTime(1650, t + .055);
		lp.frequency.exponentialRampToValueAtTime(420, t + dur);
		const g = this.ctx.createGain();
		g.gain.setValueAtTime(1e-4, t);
		g.gain.linearRampToValueAtTime(vel, t + .035);
		g.gain.exponentialRampToValueAtTime(1e-4, t + dur + .08);
		lp.connect(g);
		g.connect(this.masterGain);
		for (let i = 0; i < Math.min(3, chord.length); i++) {
			const osc = this.ctx.createOscillator();
			osc.type = "sawtooth";
			osc.frequency.setValueAtTime(midiToHz(chord[i] - 12), t);
			osc.detune.value = (i - 1) * 7;
			osc.connect(lp);
			osc.start(t);
			osc.stop(t + dur + .12);
		}
	}
};
// src/game/chelmekYoutubeMusic.ts
var DEFAULT_YT_VIDEO_ID = "6VewzN781wQ";
var DEFAULT_YT_VOLUME = .65;
var HARD_MAX_DURATION = 7200;
var YT_ID_REGEX = /^[A-Za-z0-9_-]{11}$/;
var ALLOWED_YT_HOSTS = /* @__PURE__ */ new Set([
	"youtube.com",
	"www.youtube.com",
	"m.youtube.com",
	"music.youtube.com",
	"youtu.be",
	"www.youtu.be",
	"youtube-nocookie.com",
	"www.youtube-nocookie.com"
]);
function isValidYoutubeVideoId(id) {
	return typeof id === "string" && YT_ID_REGEX.test(id);
}
/**
* Strictly parses a user-supplied YouTube URL or 11-char ID.
* Allows only https: URLs on official YouTube hostnames.
*/
function parseYoutubeVideoId(raw) {
	const trimmed = raw.trim();
	if (!trimmed) return null;
	if (YT_ID_REGEX.test(trimmed)) return trimmed;
	let normalized = trimmed;
	if (/^(?:www\.|m\.|music\.)?(?:youtube\.com|youtu\.be|youtube-nocookie\.com)\//i.test(normalized)) normalized = `https://${normalized}`;
	let parsed;
	try {
		parsed = new URL(normalized);
	} catch {
		return null;
	}
	if (parsed.protocol !== "https:") return null;
	const host = parsed.hostname.toLowerCase();
	if (!ALLOWED_YT_HOSTS.has(host)) return null;
	let candidate = null;
	if (host === "youtu.be" || host === "www.youtu.be") candidate = parsed.pathname.split("/").filter(Boolean)[0] ?? null;
	else {
		const vParam = parsed.searchParams.get("v");
		if (vParam) candidate = vParam;
		else {
			const parts = parsed.pathname.split("/").filter(Boolean);
			if (parts.length >= 2 && (parts[0] === "embed" || parts[0] === "shorts" || parts[0] === "live")) candidate = parts[1];
		}
	}
	return isValidYoutubeVideoId(candidate) ? candidate : null;
}
function formatYoutubeUrl(videoId) {
	return `https://www.youtube.com/watch?v=${isValidYoutubeVideoId(videoId) ? videoId : DEFAULT_YT_VIDEO_ID}`;
}
function formatMusicTime(sec) {
	const safe = Math.max(0, Math.floor(Number.isFinite(sec) ? sec : 0));
	const mins = Math.floor(safe / 60);
	const rem = safe % 60;
	return `${mins}:${String(rem).padStart(2, "0")}`;
}
function clampMusicVolume(v) {
	if (typeof v !== "number" || !Number.isFinite(v)) return DEFAULT_YT_VOLUME;
	return Math.max(0, Math.min(1, Math.round(v * 100) / 100));
}
function clampLoopRange(startRaw, endRaw, maxDurationRaw) {
	const maxDur = typeof maxDurationRaw === "number" && Number.isFinite(maxDurationRaw) && maxDurationRaw >= 7 ? Math.min(HARD_MAX_DURATION, Math.floor(maxDurationRaw)) : HARD_MAX_DURATION;
	let start = typeof startRaw === "number" && Number.isFinite(startRaw) ? Math.floor(startRaw) : 18;
	let end = typeof endRaw === "number" && Number.isFinite(endRaw) ? Math.floor(endRaw) : 52;
	start = Math.max(0, Math.min(maxDur - 5, start));
	end = Math.max(start + 5, Math.min(maxDur, end));
	return {
		startSec: start,
		endSec: end
	};
}
var ytApiPromise = null;
function loadYoutubeIframeApi(timeoutMs = 8500) {
	if (typeof window === "undefined" || typeof document === "undefined") return Promise.reject(/* @__PURE__ */ new Error("No browser environment"));
	if (window.YT && typeof window.YT.Player === "function") return Promise.resolve(window.YT);
	if (ytApiPromise) return ytApiPromise;
	ytApiPromise = new Promise((resolve, reject) => {
		let settled = false;
		const finishOk = (ns) => {
			if (settled) return;
			settled = true;
			window.clearTimeout(timer);
			resolve(ns);
		};
		const finishErr = (err) => {
			if (settled) return;
			settled = true;
			window.clearTimeout(timer);
			ytApiPromise = null;
			reject(err);
		};
		const timer = window.setTimeout(() => {
			finishErr(/* @__PURE__ */ new Error("Przekroczono czas ładowania odtwarzacza YouTube."));
		}, timeoutMs);
		const prevReady = window.onYouTubeIframeAPIReady;
		window.onYouTubeIframeAPIReady = () => {
			try {
				prevReady?.();
			} catch {}
			if (window.YT && typeof window.YT.Player === "function") finishOk(window.YT);
		};
		if (!document.querySelector("script[src=\"https://www.youtube.com/iframe_api\"]")) {
			const script = document.createElement("script");
			script.src = "https://www.youtube.com/iframe_api";
			script.async = true;
			script.onerror = () => finishErr(/* @__PURE__ */ new Error("Nie udało się pobrać skryptu YouTube IFrame API."));
			document.head.appendChild(script);
		}
	});
	return ytApiPromise;
}
function describeYtError(code) {
	switch (code) {
		case 2: return `Nieprawidłowy link YouTube — gra zapasowo ${INTRO_TRACK_TITLE}.`;
		case 100: return `Film YouTube jest niedostępny lub prywatny — gra zapasowo ${INTRO_TRACK_TITLE}.`;
		case 101:
		case 150: return `Właściciel filmu wyłączył osadzanie zewnętrzne — gra zapasowo ${INTRO_TRACK_TITLE}. Możesz wkleić inny link.`;
		default: return `Nie udało się odtworzyć filmu z YouTube — gra zapasowo ${INTRO_TRACK_TITLE}.`;
	}
}
var ChelmekYoutubeMusic = class {
	constructor(hostEl, initialConfig, onSnapshot) {
		this.player = null;
		this.playerReady = false;
		this.usingFallback = false;
		this.shouldPlay = false;
		this.disposed = false;
		this.mode = "idle";
		this.videoTitle = "YouTube";
		this.durationSec = 0;
		this.currentSec = 18;
		this.errorNote = null;
		this.loopTimer = null;
		this.fadeTimer = null;
		this.autoplayTimer = null;
		this.fadingOut = false;
		this.fadeGain = 1;
		this.lastSeekAt = 0;
		this.lastSnapshotEmit = 0;
		this.onVisibilityChange = () => {
			if (this.disposed) return;
			if (document.hidden) {
				if (this.player && this.playerReady) try {
					this.player.pauseVideo();
				} catch {}
				return;
			}
			if (this.shouldPlay && !this.config.muted && !this.fadingOut && !this.usingFallback) {
				if (this.player && this.playerReady) try {
					this.player.unMute();
					this.player.playVideo();
				} catch {}
			}
		};
		this.hostEl = hostEl;
		this.onSnapshot = onSnapshot;
		const clamped = clampLoopRange(initialConfig.startSec, initialConfig.endSec);
		this.config = {
			videoId: isValidYoutubeVideoId(initialConfig.videoId) ? initialConfig.videoId : DEFAULT_YT_VIDEO_ID,
			startSec: clamped.startSec,
			endSec: clamped.endSec,
			volume: clampMusicVolume(initialConfig.volume),
			muted: Boolean(initialConfig.muted)
		};
		this.currentSec = this.config.startSec;
		this.fallback = new ChelmekIntroMusic(this.config.muted);
		this.mountEl = document.createElement("div");
		this.mountEl.className = "w-full h-full";
		this.hostEl.replaceChildren(this.mountEl);
		if (typeof document !== "undefined") document.addEventListener("visibilitychange", this.onVisibilityChange);
		this.initPlayer();
		this.emitSnapshot(true);
	}
	initPlayer() {
		this.mode = "loading";
		this.playerReady = false;
		loadYoutubeIframeApi().then((YT) => {
			if (this.disposed) return;
			const origin = typeof window !== "undefined" && window.location.origin.startsWith("http") ? window.location.origin : void 0;
			const playerVars = {
				autoplay: 0,
				controls: 1,
				modestbranding: 1,
				rel: 0,
				playsinline: 1,
				fs: 0,
				disablekb: 1,
				enablejsapi: 1,
				start: Math.floor(this.config.startSec)
			};
			if (origin) playerVars.origin = origin;
			this.player = new YT.Player(this.mountEl, {
				width: "100%",
				height: "100%",
				host: "https://www.youtube.com",
				videoId: this.config.videoId,
				playerVars,
				events: {
					onReady: () => {
						if (this.disposed) return;
						this.playerReady = true;
						this.refreshMetadata();
						this.applyVolumeNow();
						if (this.shouldPlay && !this.config.muted && !this.fadingOut && !this.usingFallback) this.startYoutubePlayback(true);
						else {
							this.mode = "paused";
							this.emitSnapshot(true);
						}
					},
					onStateChange: (ev) => {
						if (this.disposed || this.usingFallback) return;
						const state = ev.data;
						if (state === 1) {
							this.clearAutoplayTimer();
							this.refreshMetadata();
							this.mode = "playing";
							this.errorNote = null;
							this.startLoopMonitor();
							this.emitSnapshot(true);
						} else if (state === 0) {
							if (this.shouldPlay && !this.config.muted && !this.fadingOut && this.player) {
								this.lastSeekAt = performance.now();
								try {
									this.player.seekTo(this.config.startSec, true);
									this.player.playVideo();
								} catch {}
							}
						} else if (state === 2) {
							if (!this.fadingOut) {
								this.mode = "paused";
								this.emitSnapshot(true);
							}
						} else if (state === 3) {
							this.mode = "loading";
							this.emitSnapshot(true);
						}
					},
					onError: (ev) => {
						if (this.disposed) return;
						this.activateFallback(describeYtError(ev.data));
					}
				}
			});
		}).catch(() => {
			if (this.disposed) return;
			this.activateFallback(`Brak dostępu do YouTube IFrame — gra zapasowo ${INTRO_TRACK_TITLE}.`);
		});
	}
	activateFallback(reason) {
		this.usingFallback = true;
		this.clearAutoplayTimer();
		this.stopLoopMonitor();
		this.cancelFade();
		this.mode = "fallback";
		this.errorNote = reason;
		if (this.player && this.playerReady) try {
			this.player.pauseVideo();
		} catch {}
		this.fallback.setMuted(this.config.muted);
		if (this.shouldPlay && !this.config.muted) {
			const level = Math.max(.08, Math.min(.65, this.config.volume * .58));
			this.fallback.start(level, 1);
		}
		this.emitSnapshot(true);
	}
	refreshMetadata() {
		if (!this.player || !this.playerReady) return;
		try {
			const d = this.player.getDuration();
			if (Number.isFinite(d) && d > 7) {
				this.durationSec = Math.floor(d);
				const clamped = clampLoopRange(this.config.startSec, this.config.endSec, this.durationSec);
				this.config.startSec = clamped.startSec;
				this.config.endSec = clamped.endSec;
			}
			const data = this.player.getVideoData?.();
			if (data?.title && data.title.trim().length > 0) this.videoTitle = data.title.trim();
		} catch {}
	}
	startYoutubePlayback(seekToStart) {
		if (!this.player || !this.playerReady || this.disposed) return;
		this.cancelFade();
		this.fadingOut = false;
		this.fadeGain = 1;
		try {
			if (seekToStart) {
				this.lastSeekAt = performance.now();
				this.currentSec = this.config.startSec;
				this.player.seekTo(this.config.startSec, true);
			}
			this.player.unMute();
			this.player.setVolume(Math.round(this.config.volume * 20));
			this.player.playVideo();
		} catch {}
		this.mode = "loading";
		this.startLoopMonitor();
		this.scheduleAutoplayCheck();
		this.emitSnapshot(true);
	}
	scheduleAutoplayCheck() {
		this.clearAutoplayTimer();
		this.autoplayTimer = window.setTimeout(() => {
			this.autoplayTimer = null;
			if (this.disposed || !this.shouldPlay || this.config.muted || this.usingFallback) return;
			if (!this.player || !this.playerReady) return;
			try {
				const st = this.player.getPlayerState();
				if (st !== 1 && st !== 3) {
					this.mode = "autoplay_blocked";
					this.errorNote = "Przeglądarka wstrzymała autoodtwarzanie — kliknij Play na minipodglądzie YouTube.";
					this.emitSnapshot(true);
				}
			} catch {}
		}, 2800);
	}
	clearAutoplayTimer() {
		if (this.autoplayTimer !== null) {
			window.clearTimeout(this.autoplayTimer);
			this.autoplayTimer = null;
		}
	}
	startLoopMonitor() {
		if (this.loopTimer !== null) return;
		this.loopTimer = window.setInterval(() => this.tickLoop(), 140);
	}
	stopLoopMonitor() {
		if (this.loopTimer !== null) {
			window.clearInterval(this.loopTimer);
			this.loopTimer = null;
		}
	}
	tickLoop() {
		if (this.disposed || this.usingFallback || !this.player || !this.playerReady) return;
		if (!this.shouldPlay || this.config.muted || document.hidden) return;
		let st = -1;
		let cur = this.currentSec;
		try {
			st = this.player.getPlayerState();
			cur = this.player.getCurrentTime();
		} catch {
			return;
		}
		if (st !== 1) return;
		if (!Number.isFinite(cur)) return;
		this.currentSec = cur;
		const { startSec, endSec, volume } = this.config;
		const span = Math.max(5, endSec - startSec);
		const now = performance.now();
		if (!(now - this.lastSeekAt < 900) && (cur >= endSec - .14 || cur < startSec - 2)) {
			this.lastSeekAt = now;
			this.currentSec = startSec;
			try {
				this.player.setVolume(Math.round(volume * 10 * this.fadeGain));
				this.player.seekTo(startSec, true);
			} catch {}
			this.emitSnapshot(false);
			return;
		}
		const fadeInLen = Math.min(1, span * .2);
		const fadeOutLen = Math.min(1.2, span * .22);
		const intoLoop = Math.max(0, cur - startSec);
		const toEnd = Math.max(0, endSec - cur);
		let env = 1;
		if (intoLoop < fadeInLen) env = Math.max(.08, intoLoop / fadeInLen);
		else if (toEnd < fadeOutLen) env = Math.max(.08, toEnd / fadeOutLen);
		const targetVol = Math.round(Math.max(0, Math.min(100, volume * 100 * env * this.fadeGain)));
		try {
			this.player.setVolume(targetVol);
		} catch {}
		this.emitSnapshot(false);
	}
	applyVolumeNow() {
		if (!this.player || !this.playerReady) return;
		try {
			if (this.config.muted) {
				this.player.mute();
				this.player.setVolume(0);
			} else {
				this.player.unMute();
				this.player.setVolume(Math.round(this.config.volume * 100 * this.fadeGain));
			}
		} catch {}
	}
	cancelFade() {
		if (this.fadeTimer !== null) {
			window.clearInterval(this.fadeTimer);
			this.fadeTimer = null;
		}
		this.fadingOut = false;
	}
	emitSnapshot(force) {
		const now = performance.now();
		if (!force && now - this.lastSnapshotEmit < 260) return;
		this.lastSnapshotEmit = now;
		this.onSnapshot({
			mode: this.mode,
			videoId: this.config.videoId,
			videoTitle: this.usingFallback ? INTRO_TRACK_TITLE : this.videoTitle,
			currentSec: this.currentSec,
			durationSec: this.durationSec,
			startSec: this.config.startSec,
			endSec: this.config.endSec,
			errorNote: this.errorNote
		});
	}
	start(seekToStart = false) {
		if (this.disposed) return;
		this.shouldPlay = true;
		this.cancelFade();
		this.fadeGain = 1;
		if (this.config.muted) {
			this.mode = "paused";
			this.emitSnapshot(true);
			return;
		}
		if (this.usingFallback) {
			this.fallback.setMuted(false);
			this.fallback.start(Math.max(.08, Math.min(.65, this.config.volume * .58)), .9);
			this.mode = "fallback";
			this.emitSnapshot(true);
			return;
		}
		if (this.player && this.playerReady) {
			const outside = this.currentSec < this.config.startSec || this.currentSec >= this.config.endSec - .5;
			this.startYoutubePlayback(seekToStart || outside);
		} else {
			this.mode = "loading";
			this.emitSnapshot(true);
		}
	}
	restartLoop() {
		if (this.disposed) return;
		this.shouldPlay = true;
		this.config.muted = false;
		this.fallback.setMuted(false);
		if (this.usingFallback) {
			this.fallback.start(Math.max(.08, Math.min(.65, this.config.volume * .58)), .4);
			this.emitSnapshot(true);
			return;
		}
		if (this.player && this.playerReady) this.startYoutubePlayback(true);
	}
	fadeOutAndPause(durationSec = 1.8) {
		if (this.disposed) return;
		this.shouldPlay = false;
		this.clearAutoplayTimer();
		if (this.usingFallback) {
			this.fallback.fadeOutAndStop(durationSec);
			this.emitSnapshot(true);
			return;
		}
		if (!this.player || !this.playerReady) {
			this.mode = "paused";
			this.emitSnapshot(true);
			return;
		}
		this.cancelFade();
		this.fadingOut = true;
		const totalMs = Math.max(250, durationSec * 1e3);
		const startAt = performance.now();
		const startGain = this.fadeGain;
		this.fadeTimer = window.setInterval(() => {
			if (this.disposed || !this.player) {
				this.cancelFade();
				return;
			}
			const p = Math.min(1, (performance.now() - startAt) / totalMs);
			this.fadeGain = startGain * (1 - p);
			try {
				this.player.setVolume(Math.round(this.config.volume * 100 * this.fadeGain));
			} catch {}
			if (p >= 1) {
				this.cancelFade();
				this.stopLoopMonitor();
				try {
					this.player.pauseVideo();
				} catch {}
				this.fadeGain = 1;
				this.mode = "paused";
				this.emitSnapshot(true);
			}
		}, 60);
	}
	pauseImmediate() {
		this.shouldPlay = false;
		this.clearAutoplayTimer();
		this.cancelFade();
		this.stopLoopMonitor();
		this.fallback.stopImmediate();
		if (this.player && this.playerReady) try {
			this.player.pauseVideo();
		} catch {}
		this.mode = this.usingFallback ? "fallback" : "paused";
		this.emitSnapshot(true);
	}
	updateConfig(patch) {
		if (this.disposed) return;
		const prevId = this.config.videoId;
		const prevMuted = this.config.muted;
		const nextId = patch.videoId !== void 0 && isValidYoutubeVideoId(patch.videoId) ? patch.videoId : this.config.videoId;
		const maxDur = nextId === prevId && this.durationSec > 0 ? this.durationSec : void 0;
		const nextRange = clampLoopRange(patch.startSec !== void 0 ? patch.startSec : this.config.startSec, patch.endSec !== void 0 ? patch.endSec : this.config.endSec, maxDur);
		const nextVol = patch.volume !== void 0 ? clampMusicVolume(patch.volume) : this.config.volume;
		const nextMuted = patch.muted !== void 0 ? Boolean(patch.muted) : this.config.muted;
		this.config = {
			videoId: nextId,
			startSec: nextRange.startSec,
			endSec: nextRange.endSec,
			volume: nextVol,
			muted: nextMuted
		};
		if (nextId !== prevId) {
			this.usingFallback = false;
			this.fallback.stopImmediate();
			this.errorNote = null;
			this.durationSec = 0;
			this.videoTitle = "YouTube";
			this.currentSec = this.config.startSec;
			if (this.player && this.playerReady) {
				this.lastSeekAt = performance.now();
				try {
					if (this.shouldPlay && !this.config.muted) {
						this.player.loadVideoById({
							videoId: nextId,
							startSeconds: this.config.startSec
						});
						this.player.unMute();
						this.startLoopMonitor();
						this.scheduleAutoplayCheck();
						this.mode = "loading";
					} else {
						this.player.cueVideoById({
							videoId: nextId,
							startSeconds: this.config.startSec
						});
						this.mode = "paused";
					}
				} catch {
					this.initPlayer();
				}
			} else this.initPlayer();
			this.emitSnapshot(true);
			return;
		}
		if (this.usingFallback) {
			this.fallback.setMuted(nextMuted);
			if (this.shouldPlay && !nextMuted && prevMuted) this.fallback.start(Math.max(.08, Math.min(.65, nextVol * .58)), .7);
			this.emitSnapshot(true);
			return;
		}
		if (nextMuted !== prevMuted) {
			if (nextMuted) {
				this.clearAutoplayTimer();
				this.stopLoopMonitor();
				if (this.player && this.playerReady) try {
					this.player.mute();
					this.player.pauseVideo();
				} catch {}
				this.mode = "paused";
			} else if (this.shouldPlay && this.player && this.playerReady) this.startYoutubePlayback(false);
		} else {
			this.applyVolumeNow();
			if (this.shouldPlay && !nextMuted && this.player && this.playerReady && (this.currentSec < nextRange.startSec || this.currentSec >= nextRange.endSec)) {
				this.lastSeekAt = performance.now();
				this.currentSec = nextRange.startSec;
				try {
					this.player.seekTo(nextRange.startSec, true);
				} catch {}
			}
		}
		this.emitSnapshot(true);
	}
	getSnapshot() {
		return {
			mode: this.mode,
			videoId: this.config.videoId,
			videoTitle: this.usingFallback ? INTRO_TRACK_TITLE : this.videoTitle,
			currentSec: this.currentSec,
			durationSec: this.durationSec,
			startSec: this.config.startSec,
			endSec: this.config.endSec,
			errorNote: this.errorNote
		};
	}
	dispose() {
		this.disposed = true;
		this.shouldPlay = false;
		this.clearAutoplayTimer();
		this.cancelFade();
		this.stopLoopMonitor();
		if (typeof document !== "undefined") document.removeEventListener("visibilitychange", this.onVisibilityChange);
		this.fallback.dispose();
		if (this.player) {
			try {
				this.player.destroy();
			} catch {}
			this.player = null;
		}
		this.hostEl.replaceChildren();
	}
};
// src/game/chelmekSettings.ts
var QUALITY_PROFILE_OPTIONS = [
	{
		id: "auto",
		label: "Automatyczna",
		hint: "Ultra na komputerze, lekki profil 50–60 FPS (DRS) na telefonie"
	},
	{
		id: "low",
		label: "Niska",
		hint: "Maksymalna płynność na starszych telefonach (bez post-processingu)"
	},
	{
		id: "medium",
		label: "Średnia",
		hint: "Zrównoważona jakość z lekkim gradingiem i antyaliasingiem SMAA"
	},
	{
		id: "high",
		label: "Wysoka",
		hint: "Pełny post-processing filmowy (GTAO, Bloom, SMAA, Grading) i gęsta roślinność"
	},
	{
		id: "ultra",
		label: "Ultra",
		hint: "Maksymalny realizm: gęsta trawa, chwasty, kamyki, pełne korony drzew i GTAO"
	}
];
var PROFILE_SPECS = {
	low: {
		id: "low",
		label: "Niska",
		tex: 256,
		shadow: 512,
		px: .9,
		far: 1200,
		near: 72,
		tfar: 380,
		dens: .48,
		aniso: 2,
		grass: 5400,
		flowers: 750,
		parts: 80,
		gsize: 64,
		lights: 1,
		post: false,
		postTier: "off",
		aoEnabled: false,
		smaaEnabled: false,
		csmMaxFar: 80,
		detailDist: 140,
		maxDprMobile: .95,
		maxDprDesktop: 1
	},
	medium: {
		id: "medium",
		label: "Średnia",
		tex: 256,
		shadow: 768,
		px: 1.05,
		far: 1650,
		near: 92,
		tfar: 500,
		dens: .58,
		aniso: 4,
		grass: 9600,
		flowers: 1250,
		parts: 120,
		gsize: 84,
		lights: 2,
		post: true,
		postTier: "light",
		aoEnabled: false,
		smaaEnabled: true,
		csmMaxFar: 110,
		detailDist: 205,
		maxDprMobile: 1.15,
		maxDprDesktop: 1.35
	},
	high: {
		id: "high",
		label: "Wysoka",
		tex: 512,
		shadow: 1536,
		px: 1.5,
		far: 2150,
		near: 120,
		tfar: 680,
		dens: .72,
		aniso: 4,
		grass: 22e3,
		flowers: 2600,
		parts: 200,
		gsize: 112,
		lights: 2,
		post: true,
		postTier: "full",
		aoEnabled: true,
		smaaEnabled: true,
		csmMaxFar: 150,
		detailDist: 290,
		maxDprMobile: 1.3,
		maxDprDesktop: 1.75
	},
	ultra: {
		id: "ultra",
		label: "Ultra",
		tex: 512,
		shadow: 2048,
		px: 1.75,
		far: 2500,
		near: 155,
		tfar: 820,
		dens: .84,
		aniso: 8,
		grass: 36e3,
		flowers: 4200,
		parts: 240,
		gsize: 132,
		lights: 3,
		post: true,
		postTier: "full",
		aoEnabled: true,
		smaaEnabled: true,
		csmMaxFar: 175,
		detailDist: 345,
		maxDprMobile: 1.35,
		maxDprDesktop: 2
	}
};
var STORAGE_KEY = "chelmek_settings_v1";
var DEFAULT_USER_SETTINGS = {
	qualityProfile: "auto",
	muted: false,
	touchMode: "auto",
	showFps: true,
	lookSensitivity: 1,
	characterId: "neo",
	ytMusicVideoId: DEFAULT_YT_VIDEO_ID,
	ytLoopStartSec: 18,
	ytLoopEndSec: 52,
	ytMusicVolume: DEFAULT_YT_VOLUME
};
function clampLookSensitivity(v) {
	if (typeof v !== "number" || !Number.isFinite(v)) return 1;
	return Math.max(.5, Math.min(2, Math.round(v * 10) / 10));
}
function loadUserSettings() {
	if (typeof window === "undefined") return { ...DEFAULT_USER_SETTINGS };
	try {
		const raw = window.localStorage.getItem(STORAGE_KEY);
		if (!raw) return { ...DEFAULT_USER_SETTINGS };
		const parsed = JSON.parse(raw);
		const qp = parsed.qualityProfile;
		const tm = parsed.touchMode;
		const loop = clampLoopRange(parsed.ytLoopStartSec, parsed.ytLoopEndSec);
		return {
			qualityProfile: qp === "auto" || qp === "low" || qp === "medium" || qp === "high" || qp === "ultra" ? qp : "auto",
			muted: typeof parsed.muted === "boolean" ? parsed.muted : false,
			touchMode: tm === "auto" || tm === "show" || tm === "hide" ? tm : "auto",
			showFps: typeof parsed.showFps === "boolean" ? parsed.showFps : true,
			lookSensitivity: clampLookSensitivity(parsed.lookSensitivity),
			characterId: normalizeCharacterId(parsed.characterId),
			ytMusicVideoId: isValidYoutubeVideoId(parsed.ytMusicVideoId) ? parsed.ytMusicVideoId : DEFAULT_YT_VIDEO_ID,
			ytLoopStartSec: loop.startSec,
			ytLoopEndSec: loop.endSec,
			ytMusicVolume: clampMusicVolume(parsed.ytMusicVolume)
		};
	} catch {
		return { ...DEFAULT_USER_SETTINGS };
	}
}
function saveUserSettings(settings) {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
	} catch {}
}
// \0vite/preload-helper.js
var scriptRel = "modulepreload";
var assetsURL = function(dep, importerUrl) {
	return new URL(dep, importerUrl).href;
};
var seen = {};
var failedCssLinks = {};
var isCssPreloadUrl = function isCssPreloadUrl(url) {
	return url.pathname.endsWith(".css");
};
var preloadOnce = function preloadOnce(seen, href, preload) {
	if (href in seen) return seen[href];
	const promise = preload();
	if (!promise) {
		seen[href] = void 0;
		return;
	}
	const preloadPromise = promise.then(() => {
		seen[href] = void 0;
	}, (err) => {
		delete seen[href];
		throw err;
	});
	seen[href] = preloadPromise;
	return preloadPromise;
};
var __vitePreload = function preload(baseModule, deps, importerUrl) {
	let promise = Promise.resolve();
	if (deps && deps.length > 0) {
		let preloadedHrefs;
		const cspNonceMeta = document.querySelector("meta[property=csp-nonce]");
		const cspNonce = cspNonceMeta?.nonce || cspNonceMeta?.getAttribute("nonce");
		function allSettled(promises) {
			return Promise.all(promises.map((p) => Promise.resolve(p).then((value) => ({
				status: "fulfilled",
				value
			}), (reason) => ({
				status: "rejected",
				reason
			}))));
		}
		function importMetaResolve(specifier) {
			if (import.meta.resolve) return new URL(import.meta.resolve(specifier));
			return new URL(
				specifier,
				/** #__KEEP__ */
				import.meta.url
			);
		}
		promise = allSettled(deps.map((depString) => {
			depString = assetsURL(depString, importerUrl);
			const dep = importMetaResolve(depString);
			const isCss = isCssPreloadUrl(dep);
			return preloadOnce(seen, dep.href, () => {
				if (preloadedHrefs === void 0) {
					preloadedHrefs = {
						all: /* @__PURE__ */ new Set(),
						styles: /* @__PURE__ */ new Set()
					};
					const links = document.getElementsByTagName("link");
					for (let i = links.length - 1; i >= 0; i--) {
						const link = links[i];
						preloadedHrefs.all.add(link.href);
						if (link.rel === "stylesheet") preloadedHrefs.styles.add(link.href);
					}
				}
				const preloadedHrefSet = isCss ? preloadedHrefs.styles : preloadedHrefs.all;
				const failedCssLink = isCss ? failedCssLinks[dep.href] : void 0;
				if (!failedCssLink && preloadedHrefSet.has(dep.href)) return;
				const link = document.createElement("link");
				link.rel = isCss ? "stylesheet" : scriptRel;
				if (!isCss) link.as = "script";
				link.crossOrigin = "";
				link.href = dep.href;
				if (cspNonce) link.setAttribute("nonce", cspNonce);
				if (failedCssLink) delete failedCssLinks[dep.href];
				if (failedCssLink?.isConnected) failedCssLink.replaceWith(link);
				else document.head.appendChild(link);
				if (isCss) return new Promise((res, rej) => {
					const handleSettle = (e) => {
						link.removeEventListener("load", handleSettle);
						link.removeEventListener("error", handleSettle);
						if (e.type === "error") {
							failedCssLinks[dep.href] = link;
							rej(/* @__PURE__ */ new Error(`Unable to preload CSS for ${dep}`));
						} else res(e);
					};
					link.addEventListener("load", handleSettle);
					link.addEventListener("error", handleSettle);
				});
			});
		}).filter((p) => p !== void 0));
	}
	function handlePreloadError(err) {
		const e = new Event("vite:preloadError", { cancelable: true });
		e.payload = err;
		window.dispatchEvent(e);
		if (!e.defaultPrevented) throw err;
	}
	return promise.then((res) => {
		for (const item of res || []) {
			if (item.status !== "rejected") continue;
			handlePreloadError(item.reason);
		}
		return baseModule().catch(handlePreloadError);
	});
};
// src/components/LoadingOverlay.tsx
var ConnectorStudioModal = (0, import_react.lazy)(() => __vitePreload(() => import("./ConnectorStudioModal-Bfq4rFS0.js").then((m) => ({ default: m.ConnectorStudioModal })), __vite__mapDeps([0,1,2]), import.meta.url));
var CharacterPreviewStage = (0, import_react.lazy)(() => __vitePreload(() => import("./CharacterPreviewStage-9yxG_TeP.js").then((m) => ({ default: m.CharacterPreviewStage })), __vite__mapDeps([3,1,4,5,6,7,8]), import.meta.url));
var TOUCH_OPTIONS = [
	{
		id: "auto",
		label: "Auto"
	},
	{
		id: "show",
		label: "Pokaż"
	},
	{
		id: "hide",
		label: "Ukryj"
	}
];
var STAT_SEGMENTS = [
	1,
	2,
	3,
	4,
	5
];
var CHELMEK_ART = {
	EMBLEM_3D: resolvePublicAssetUrl("assets/aistudio/67b50fb0-f64d-11f1-a4c3-012e9b964398__1__7417984f_7417984f.webp"),
	RIVER_VISTA: resolvePublicAssetUrl("assets/aistudio/88ad9cf0-f64d-11f1-a4c3-012e9b964398_f2b08340.jpg"),
	RAIN_STREET_JPG: resolvePublicAssetUrl("assets/aistudio/88abef40-f64d-11f1-a4c3-012e9b964398_990b1298.jpg"),
	ICON_PNG: resolvePublicAssetUrl("pwa-512x512.png"),
	ICON_JPG: resolvePublicAssetUrl("assets/aistudio/67b50fb0-f64d-11f1-a4c3-012e9b964398__1__7417984f.webp")
};
var NOIR_LOADING_SLIDES = [
	{
		index: "AKTA 01",
		subject: "DOLINA PRZEMSZY · POŚCIG",
		location: "Trasa Wojewódzka 933 · Most nad Przemszą",
		quote: "„Ciemne chmury nad doliną, ryk silnika na mokrej nawierzchni i policyjne syreny odbijające się od wody.”",
		accent: "#f59e0b",
		bgGradient: "radial-gradient(ellipse at 40% 35%, rgba(245,158,11,0.20), rgba(7,9,12,0.92) 75%)",
		photoUrl: CHELMEK_ART.RIVER_VISTA,
		photoAlt: "Dolina rzeki Przemszy w Chełmku o zmierzchu, pościg policyjny i podświetlony herb gminy przy trasie",
		objectPosition: "50% 40%"
	},
	{
		index: "AKTA 02",
		subject: "STARE MIASTO · CHEŁMEK SZPONT",
		location: "ul. Krakowska · Rynek Miejski · Nocny deszcz",
		quote: "„Mokry bruk, lśniący neon szewskiej tradycji BATA i cienie przemykające w świetle sodowych latarni.”",
		accent: "#bd453e",
		bgGradient: "radial-gradient(ellipse at 50% 40%, rgba(189,69,62,0.22), rgba(7,9,12,0.92) 75%)",
		photoUrl: CHELMEK_ART.RAIN_STREET_JPG,
		photoAlt: "Mokra brukowana ulica w Chełmku nocą, neon Chełmek Szpont, oświetlony herb i radiowóz w tle",
		objectPosition: "50% 50%"
	},
	{
		index: "AKTA 03",
		subject: "HERB GMINY CHEŁMEK · 32-660",
		location: "Północno-zachodnia Małopolska · Ziemia Oświęcimska",
		quote: "„Czarny jeleń na czerwonym tle, koło zębate i trzewik. Historia fabryki obuwia zaklęta w surowym reliefie.”",
		accent: "#c6a66b",
		bgGradient: "radial-gradient(ellipse at 50% 50%, rgba(198,166,107,0.24), rgba(6,8,11,0.94) 75%)",
		photoUrl: CHELMEK_ART.EMBLEM_3D,
		photoAlt: "Trójwymiarowy herb gminy Chełmek z porożem jelenia, kołem zębatym i szewskim trzewikiem",
		objectPosition: "50% 50%"
	},
	{
		index: "AKTA 04",
		subject: "IRON MAN · MARK VII",
		location: "Wzgórze Skała (293 m n.p.m.) · Pułap 300 m AGL",
		quote: "„Złoto-czerwony pancerz Stark Industries, stabilizatory repulsora w dłoniach i ponaddźwiękowe dysze Macha.”",
		accent: "#38bdf8",
		bgGradient: "radial-gradient(ellipse at 60% 30%, rgba(56,189,248,0.22), rgba(7,9,12,0.92) 75%)",
		photoUrl: CHELMEK_ART.RIVER_VISTA,
		photoAlt: "Widok z wysokości przelotowej na dolinę Przemszy i panoramę Chełmka",
		objectPosition: "50% 25%"
	},
	{
		index: "AKTA 05",
		subject: "HISTORIA PRZEMYSŁOWA · FABRYKA BATA",
		location: "Aleja Parkowa · Zabudowa osiedla fabrycznego",
		quote: "„W 1931 roku czeski magnat Tomáš Baťa stworzył tu modernistyczne miasto-ogród. Dzisiaj te same ulice żyją własnym życiem.”",
		accent: "#10b981",
		bgGradient: "radial-gradient(ellipse at 35% 45%, rgba(16,185,129,0.20), rgba(7,9,12,0.92) 75%)",
		photoUrl: CHELMEK_ART.RAIN_STREET_JPG,
		photoAlt: "Mroczna ulica z klimatycznym oświetleniem w stylu neo-noir",
		objectPosition: "50% 50%"
	}
];
function SettingsControlsGrid({ settings, musicSnapshot, showMiniPlayer, onUpdateSettings, onToggleMiniPlayer, onRestartMusicLoop }) {
	const activeQuality = QUALITY_PROFILE_OPTIONS.find((q) => q.id === settings.qualityProfile);
	const [urlDraft, setUrlDraft] = (0, import_react.useState)(() => formatYoutubeUrl(settings.ytMusicVideoId));
	const [urlError, setUrlError] = (0, import_react.useState)(null);
	const [studioOpen, setStudioOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setUrlDraft(formatYoutubeUrl(settings.ytMusicVideoId));
		setUrlError(null);
	}, [settings.ytMusicVideoId]);
	const sliderMax = Math.max(settings.ytLoopEndSec + 10, musicSnapshot.durationSec > 7 ? musicSnapshot.durationSec : 300);
	const loopLen = Math.max(5, settings.ytLoopEndSec - settings.ytLoopStartSec);
	const startPct = Math.max(0, Math.min(100, settings.ytLoopStartSec / sliderMax * 100));
	const widthPct = Math.max(2, Math.min(100 - startPct, loopLen / sliderMax * 100));
	const playheadPct = Math.max(0, Math.min(100, musicSnapshot.currentSec / sliderMax * 100));
	const applyYoutubeLink = () => {
		const parsedId = parseYoutubeVideoId(urlDraft);
		if (!parsedId) {
			setUrlError("Wklej poprawny link https://youtube.com/... lub 11-znakowe ID filmu.");
			return;
		}
		setUrlError(null);
		onUpdateSettings({ ytMusicVideoId: parsedId });
	};
	const resetDefaultYoutube = () => {
		setUrlError(null);
		setUrlDraft(formatYoutubeUrl(DEFAULT_YT_VIDEO_ID));
		onUpdateSettings({
			ytMusicVideoId: DEFAULT_YT_VIDEO_ID,
			ytLoopStartSec: 18,
			ytLoopEndSec: 52
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3 text-left",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#9ca6b1] mb-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "w-3.5 h-3.5 text-[#c6a66b]" }), "Jakość grafiki"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[11px] font-semibold normal-case text-[#8398a8]",
						children: activeQuality?.label
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 sm:grid-cols-5 gap-1.5",
					children: QUALITY_PROFILE_OPTIONS.map((opt) => {
						const active = settings.qualityProfile === opt.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onUpdateSettings({ qualityProfile: opt.id }),
							"aria-pressed": active,
							className: `min-h-[42px] rounded-md px-2 py-1.5 text-[11px] font-bold border transition cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#edf0f2] ${opt.id === "auto" ? "col-span-2 sm:col-span-1" : ""} ${active ? "bg-[#bd453e] text-[#edf0f2] border-[#bd453e]" : "bg-[#13171c] text-[#d5dce2] border-[#2b323b] hover:border-[#4b5563]"}`,
							children: opt.label
						}, opt.id);
					})
				}),
				activeQuality && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1.5 text-[11px] text-[#9ca6b1]",
					children: activeQuality.hint
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2.5 border-t border-[#2b323b]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-[11px] font-bold uppercase tracking-wider text-[#9ca6b1] mb-1.5",
					children: "Dźwięk"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => onUpdateSettings({ muted: !settings.muted }),
					"aria-pressed": settings.muted,
					className: `w-full min-h-[42px] rounded-md px-3 py-1.5 text-xs font-bold border inline-flex items-center justify-center gap-2 transition cursor-pointer focus-visible:outline-2 focus-visible:outline-[#edf0f2] ${settings.muted ? "bg-[#bd453e]/20 text-[#f3b4b0] border-[#bd453e]/60" : "bg-[#191e24] text-[#edf0f2] border-[#2b323b] hover:border-[#4b5563]"}`,
					children: [settings.muted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4 text-[#c6a66b]" }), settings.muted ? "Wyciszony" : "Dźwięk włączony"]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#9ca6b1] mb-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gamepad2, { className: "w-3.5 h-3.5 text-[#8398a8]" }), "Sterowanie dotykowe"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-3 gap-1",
					children: TOUCH_OPTIONS.map((t) => {
						const active = settings.touchMode === t.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onUpdateSettings({ touchMode: t.id }),
							"aria-pressed": active,
							className: `min-h-[42px] rounded-md px-2 py-1 text-[11px] font-bold border transition cursor-pointer focus-visible:outline-2 focus-visible:outline-[#edf0f2] ${active ? "bg-[#8398a8] text-[#0b0d10] border-[#8398a8]" : "bg-[#13171c] text-[#d5dce2] border-[#2b323b] hover:border-[#4b5563]"}`,
							children: t.label
						}, t.id);
					})
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2.5 border-t border-[#2b323b]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#9ca6b1] mb-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gauge, { className: "w-3.5 h-3.5 text-[#8398a8]" }), "Licznik FPS w grze"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					"data-testid": "menu-fps-toggle",
					onClick: () => onUpdateSettings({ showFps: !settings.showFps }),
					"aria-pressed": settings.showFps,
					className: `w-full min-h-[42px] rounded-md px-3 py-1.5 text-xs font-bold border inline-flex items-center justify-center gap-2 transition cursor-pointer focus-visible:outline-2 focus-visible:outline-[#edf0f2] ${settings.showFps ? "bg-[#191e24] text-[#edf0f2] border-[#8398a8]/70" : "bg-[#13171c] text-[#9ca6b1] border-[#2b323b] hover:border-[#4b5563]"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gauge, { className: "w-4 h-4" }), settings.showFps ? "Widoczny w rogu HUD" : "Ukryty"]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#9ca6b1] mb-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Czułość kamery" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-mono-tabular text-[#edf0f2]",
						children: [settings.lookSensitivity.toFixed(1), "×"]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-h-[42px] rounded-md bg-[#13171c] border border-[#2b323b] px-3 flex items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onUpdateSettings({ lookSensitivity: Math.max(.5, Number((settings.lookSensitivity - .1).toFixed(1))) }),
							"aria-label": "Zmniejsz czułość kamery",
							className: "w-7 h-7 rounded bg-[#191e24] hover:bg-[#242b33] text-[#edf0f2] text-sm font-bold leading-none cursor-pointer",
							children: "−"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "range",
							min: .5,
							max: 2,
							step: .1,
							value: settings.lookSensitivity,
							onChange: (e) => onUpdateSettings({ lookSensitivity: Number(e.target.value) }),
							"aria-label": "Czułość obrotu kamery",
							"data-testid": "menu-sensitivity-slider",
							className: "flex-1 accent-[#bd453e] cursor-pointer"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onUpdateSettings({ lookSensitivity: Math.min(2, Number((settings.lookSensitivity + .1).toFixed(1))) }),
							"aria-label": "Zwiększ czułość kamery",
							className: "w-7 h-7 rounded bg-[#191e24] hover:bg-[#242b33] text-[#edf0f2] text-sm font-bold leading-none cursor-pointer",
							children: "+"
						})
					]
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pt-3 border-t border-[#2b323b] space-y-2.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider text-[#9ca6b1]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music, { className: "w-3.5 h-3.5 text-[#c6a66b]" }), "Ścieżka YouTube · menu i ładowanie"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono-tabular text-[11px] normal-case text-[#c6a66b]",
							children: [
								formatMusicTime(settings.ytLoopStartSec),
								" – ",
								formatMusicTime(settings.ytLoopEndSec),
								" (",
								loopLen,
								"s)"
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col sm:flex-row gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "url",
							value: urlDraft,
							onChange: (e) => {
								setUrlDraft(e.target.value);
								if (urlError) setUrlError(null);
							},
							onKeyDown: (e) => {
								if (e.key === "Enter") {
									e.preventDefault();
									applyYoutubeLink();
								}
							},
							placeholder: "https://m.youtube.com/watch?v=6VewzN781wQ",
							"aria-label": "Link YouTube do ścieżki dźwiękowej",
							className: "flex-1 min-w-0 min-h-[40px] rounded-md bg-[#0b0d10] border border-[#2b323b] px-2.5 py-1.5 text-xs text-[#edf0f2] placeholder:text-[#5c6672] focus:outline-none focus:border-[#c6a66b]"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: applyYoutubeLink,
								className: "min-h-[40px] px-3 rounded-md bg-[#bd453e] hover:bg-[#cf4e46] text-[#edf0f2] text-xs font-bold cursor-pointer whitespace-nowrap",
								children: "Zastosuj"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: resetDefaultYoutube,
								title: "Przywróć domyślny link i wycinek 0:18–0:52",
								className: "min-h-[40px] px-2.5 rounded-md border border-[#2b323b] bg-[#13171c] hover:border-[#4b5563] text-[#c7cfd6] text-xs font-semibold cursor-pointer whitespace-nowrap",
								children: "Domyślny"
							})]
						})]
					}),
					urlError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						role: "alert",
						className: "text-[11px] text-[#f3b4b0]",
						children: urlError
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative h-2 w-full rounded-[2px] bg-[#0b0d10] border border-[#2b323b] overflow-hidden",
						"aria-hidden": "true",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute inset-y-0 bg-[#c6a66b]/55 border-x border-[#c6a66b]",
							style: {
								left: `${startPct}%`,
								width: `${widthPct}%`
							}
						}), musicSnapshot.mode === "playing" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute inset-y-0 w-0.5 bg-[#edf0f2]",
							style: { left: `${playheadPct}%` }
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-3 gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between text-[11px] text-[#9ca6b1]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Początek" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono-tabular text-[#edf0f2] font-semibold",
										children: formatMusicTime(settings.ytLoopStartSec)
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "range",
									min: 0,
									max: Math.max(0, sliderMax - 5),
									step: 1,
									value: settings.ytLoopStartSec,
									onChange: (e) => {
										const nextStart = Number(e.target.value);
										const nextEnd = Math.max(nextStart + 5, settings.ytLoopEndSec);
										onUpdateSettings({
											ytLoopStartSec: nextStart,
											ytLoopEndSec: Math.min(sliderMax, nextEnd)
										});
									},
									"aria-label": "Początek zapętlonego fragmentu YouTube",
									className: "w-full accent-[#c6a66b] cursor-pointer"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between text-[11px] text-[#9ca6b1]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Koniec" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono-tabular text-[#edf0f2] font-semibold",
										children: formatMusicTime(settings.ytLoopEndSec)
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "range",
									min: 5,
									max: sliderMax,
									step: 1,
									value: settings.ytLoopEndSec,
									onChange: (e) => {
										const nextEnd = Number(e.target.value);
										const nextStart = Math.min(settings.ytLoopStartSec, nextEnd - 5);
										onUpdateSettings({
											ytLoopStartSec: Math.max(0, nextStart),
											ytLoopEndSec: nextEnd
										});
									},
									"aria-label": "Koniec zapętlonego fragmentu YouTube",
									className: "w-full accent-[#c6a66b] cursor-pointer"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between text-[11px] text-[#9ca6b1]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Głośność muzyki" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono-tabular text-[#edf0f2] font-semibold",
										children: [Math.round(settings.ytMusicVolume * 100), "%"]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "range",
									min: 0,
									max: 100,
									step: 5,
									value: Math.round(settings.ytMusicVolume * 100),
									onChange: (e) => onUpdateSettings({ ytMusicVolume: Number(e.target.value) / 100 }),
									"aria-label": "Głośność muzyki z YouTube",
									className: "w-full accent-[#bd453e] cursor-pointer"
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2 pt-0.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onRestartMusicLoop,
								className: "min-h-[38px] px-2.5 rounded-md border border-[#2b323b] bg-[#13171c] hover:border-[#c6a66b]/60 text-[11px] font-bold text-[#edf0f2] inline-flex items-center gap-1.5 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-3 h-3 text-[#c6a66b] fill-current" }), "Odsłuchaj od startu"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: onToggleMiniPlayer,
								"aria-pressed": showMiniPlayer,
								className: `min-h-[38px] px-2.5 rounded-md border text-[11px] font-bold inline-flex items-center gap-1.5 cursor-pointer ${showMiniPlayer ? "border-[#c6a66b] bg-[#191e24] text-[#edf0f2]" : "border-[#2b323b] bg-[#13171c] text-[#9ca6b1] hover:text-[#edf0f2]"}`,
								children: showMiniPlayer ? "Ukryj podgląd YT" : "Pokaż podgląd YT"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[10.5px] font-mono-tabular text-[#7f8a96]",
							children: musicSnapshot.mode === "fallback" ? `Tryb zapasowy: ${INTRO_TRACK_TITLE}` : musicSnapshot.durationSec > 0 ? `Długość filmu: ${formatMusicTime(musicSnapshot.durationSec)}` : `ID: ${settings.ytMusicVideoId}`
						})]
					}),
					musicSnapshot.errorNote && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] text-[#e4c48a] leading-snug",
						children: musicSnapshot.errorNote
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pt-2.5 border-t border-[#2b323b] flex items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[11px] text-[#9ca6b1]",
					children: "Pipeline 3D i 15 repozytoriów GitHub"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					"data-testid": "open-connector-studio-menu",
					onClick: () => setStudioOpen(true),
					className: "min-h-[40px] px-3 py-1.5 rounded-md border border-[#c6a66b]/55 bg-[#13171c] hover:bg-[#191e24] text-xs font-bold text-[#edf0f2] inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GitBranch, { className: "w-3.5 h-3.5 text-[#c6a66b]" }), "Konektory GitHub i Studio 3D"]
				})]
			}),
			studioOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
				fallback: null,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConnectorStudioModal, {
					open: studioOpen,
					onClose: () => setStudioOpen(false)
				})
			})
		]
	});
}
resolvePublicAssetUrl("pwa-512x512.png");
resolvePublicAssetUrl("assets/aistudio/67b50fb0-f64d-11f1-a4c3-012e9b964398__1__7417984f_7417984f.webp");
function SzpontEmblem({ className = "w-12 h-12", alt = "Oficjalny trójwymiarowy herb Gminy Chełmek", glow = false }) {
	const [src, setSrc] = (0, import_react.useState)(CHELMEK_ART.EMBLEM_3D);
	const [failed, setFailed] = (0, import_react.useState)(false);
	if (failed) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `relative inline-flex items-center justify-center shrink-0 ${className}`,
		children: [glow && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src,
			alt: "",
			"aria-hidden": "true",
			className: "pointer-events-none absolute -inset-3 h-[calc(100%+1.5rem)] w-[calc(100%+1.5rem)] rounded-full object-contain opacity-45 blur-2xl"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "relative h-full w-full overflow-hidden rounded-[24%] ring-1 ring-white/20 shadow-[0_16px_38px_rgba(0,0,0,0.7)] bg-[#0b1014]/70",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src,
				alt,
				referrerPolicy: "no-referrer",
				decoding: "async",
				onError: () => {
					if (src === CHELMEK_ART.EMBLEM_3D) setSrc(CHELMEK_ART.ICON_PNG);
					else if (src === CHELMEK_ART.ICON_PNG) setSrc(CHELMEK_ART.ICON_JPG);
					else setFailed(true);
				},
				className: "h-full w-full object-contain p-1 scale-[1.04]"
			})
		})]
	});
}
function LoadingOverlay({ phase, progress, statusText, engineBooted, settings, authSession, authNotice, ageConfirmed, musicMuted, musicSnapshot, showMiniPlayer, onConfirmAge, onToggleIntroMusic, onToggleMiniPlayer, onRestartMusicLoop, onAuthSuccess, onLogout, onUpdateSettings, onStartOrResume, onNewSessionChangeCharacter, onCancelLoading, onRetrySafeLow }) {
	const pct = Math.max(0, Math.min(100, Math.round(progress * 100)));
	const selectedCharId = normalizeCharacterId(settings.characterId);
	const selectedChar = CHARACTER_SPECS[selectedCharId];
	const [authTab, setAuthTab] = (0, import_react.useState)("login");
	const [nickInput, setNickInput] = (0, import_react.useState)("");
	const [passInput, setPassInput] = (0, import_react.useState)("");
	const [confirmPassInput, setConfirmPassInput] = (0, import_react.useState)("");
	const [showPass, setShowPass] = (0, import_react.useState)(false);
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const [authError, setAuthError] = (0, import_react.useState)(null);
	const [onlineCount, setOnlineCount] = (0, import_react.useState)(null);
	const [loadingElapsedSec, setLoadingElapsedSec] = (0, import_react.useState)(0);
	const [slideIdx, setSlideIdx] = (0, import_react.useState)(0);
	const [settingsOpen, setSettingsOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		preloadAllCharacterGlbs();
	}, []);
	(0, import_react.useEffect)(() => {
		if (phase !== "loading") {
			setLoadingElapsedSec(0);
			return;
		}
		setSettingsOpen(false);
		const charStart = CHARACTER_LIST.findIndex((c) => c.id === selectedCharId);
		setSlideIdx(charStart >= 0 ? charStart : 0);
		const startAt = Date.now();
		setLoadingElapsedSec(0);
		const id = window.setInterval(() => {
			setLoadingElapsedSec(Math.floor((Date.now() - startAt) / 1e3));
		}, 1e3);
		const slideTimer = window.setInterval(() => {
			setSlideIdx((prev) => (prev + 1) % NOIR_LOADING_SLIDES.length);
		}, 4500);
		return () => {
			window.clearInterval(id);
			window.clearInterval(slideTimer);
		};
	}, [phase, selectedCharId]);
	(0, import_react.useEffect)(() => {
		if (isStaticHost()) return;
		let cancelled = false;
		fetch("/api/online").then((r) => r.ok ? r.json() : null).then((data) => {
			if (!cancelled && data && typeof data.playersOnline === "number") setOnlineCount(data.playersOnline);
		}).catch(() => {});
		return () => {
			cancelled = true;
		};
	}, [authSession]);
	const handleAuthSubmit = async (e) => {
		e.preventDefault();
		if (submitting) return;
		setAuthError(null);
		const nickErr = validateNickInput(nickInput);
		if (nickErr) {
			setAuthError(nickErr);
			return;
		}
		const passErr = validatePasswordInput(passInput);
		if (passErr) {
			setAuthError(passErr);
			return;
		}
		if (authTab === "register" && passInput !== confirmPassInput) {
			setAuthError("Wpisane hasła nie są identyczne.");
			return;
		}
		setSubmitting(true);
		try {
			const cleanNick = nickInput.trim().replace(/\s+/g, " ");
			const isStatic = isStaticHost();
			let session;
			if (isStatic) {
				const uid = `u_${cleanNick.toLowerCase().replace(/[^a-z0-9]/g, "_")}_${Math.abs(cleanNick.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0))}`;
				session = {
					token: `static_jwt_${uid}_${Date.now()}`,
					user: {
						id: uid,
						nick: cleanNick
					}
				};
			} else session = authTab === "register" ? await registerAccount(nickInput, passInput) : await loginAccount(nickInput, passInput);
			setPassInput("");
			setConfirmPassInput("");
			onAuthSuccess(session);
		} catch (err) {
			setAuthError(err instanceof Error ? err.message : "Nie udało się uwierzytelnić konta.");
		} finally {
			setSubmitting(false);
		}
	};
	const handleRosterKeyDown = (e) => {
		if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
		e.preventDefault();
		const curIdx = CHARACTER_LIST.findIndex((c) => c.id === selectedCharId);
		onUpdateSettings({ characterId: CHARACTER_LIST[e.key === "ArrowDown" ? (curIdx + 1) % CHARACTER_LIST.length : (curIdx - 1 + CHARACTER_LIST.length) % CHARACTER_LIST.length].id });
	};
	const displayError = authError || authNotice;
	const loopLabel = `${formatMusicTime(settings.ytLoopStartSec)}–${formatMusicTime(settings.ytLoopEndSec)}`;
	const activeTrackLabel = musicSnapshot.mode === "fallback" ? `Zapas · ${INTRO_TRACK_TITLE}` : `YT · ${loopLabel}`;
	const musicToggleButton = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		"data-testid": "intro-music-toggle",
		onClick: onToggleIntroMusic,
		"aria-pressed": !musicMuted,
		title: musicMuted ? "Włącz muzykę menu i ładowania" : `Wycisz: ${activeTrackLabel}`,
		className: `min-h-[42px] px-3 py-1.5 rounded-md border text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer focus-visible:outline-2 focus-visible:outline-[#edf0f2] ${musicMuted ? "bg-[#13171c] border-[#2b323b] text-[#9ca6b1] hover:border-[#4b5563] hover:text-[#edf0f2]" : "bg-[#181d24] border-[#c6a66b]/55 text-[#edf0f2] hover:border-[#c6a66b]"}`,
		children: [
			musicMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "w-3.5 h-3.5 text-[#7f8a96]" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music, { className: "w-3.5 h-3.5 text-[#c6a66b]" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "hidden sm:inline font-mono-tabular",
				children: musicMuted ? "Muzyka: WYŁ" : activeTrackLabel
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "sm:hidden",
				children: musicMuted ? "WYŁ" : "Muzyka"
			})
		]
	});
	if (!ageConfirmed && phase === "menu" && !engineBooted) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-testid": "age-gate-screen",
		className: "fixed inset-0 z-50 flex items-center justify-center p-5 bg-[#07090c] text-[#edf0f2] overflow-y-auto scroll-modal-y",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: CHELMEK_ART.RIVER_VISTA,
				alt: "Dolina rzeki Przemszy w Chełmku o zmierzchu z widokiem na most i zarys miasta",
				referrerPolicy: "no-referrer",
				className: "pointer-events-none fixed inset-0 h-full w-full object-cover object-center opacity-85 scale-105 transition-transform duration-1000"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": "true",
				className: "pointer-events-none fixed inset-0 bg-gradient-to-t from-[#07090c] via-[#07090c]/55 to-[#07090c]/75"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": "true",
				className: "pointer-events-none fixed inset-0 bg-radial from-transparent via-[#07090c]/40 to-[#07090c]/90"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10 w-full max-w-lg rounded-2xl border border-[#c6a66b]/40 bg-[#0c1015]/90 backdrop-blur-xl p-7 sm:p-9 text-center shadow-[0_25px_60px_rgba(0,0,0,0.9)] space-y-6 my-auto overflow-hidden",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative flex flex-col items-center gap-3.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SzpontEmblem, {
							className: "w-28 h-28 sm:w-32 sm:h-32",
							glow: true
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center justify-center gap-1.5 px-3 py-1 rounded-full bg-[#bd453e]/20 border border-[#bd453e]/50 text-[#fca5a5] font-mono-tabular text-[11px] font-bold tracking-[0.16em]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-3.5 h-3.5 text-[#ef4444]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "18+ · TREŚĆ DLA DOROSŁYCH · THRILLER NOIR" })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-3xl sm:text-4xl font-black tracking-tight text-[#edf0f2] drop-shadow-md",
							children: "CHEŁMEK EXPLORE"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs font-bold tracking-[0.18em] text-[#c6a66b] uppercase",
							children: "Chełmek Szpont · Edycja Neo-Noir · 32-660"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs sm:text-sm text-[#cbd5e1] leading-relaxed",
						children: "Swobodna eksploracja otwartego świata 3D: pościgi policyjne, dynamiczny ruch miejski, moce Neo (Matrix), Wonder Woman oraz zbroja Iron Mana Mark VII na realistycznym terenie gminy Chełmek. Wszystkie postacie i zdarzenia są fikcyjne."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pt-2 space-y-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"data-testid": "age-confirm-btn",
							onClick: () => onConfirmAge(true),
							className: "w-full min-h-[52px] inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#bd453e] via-[#c6443c] to-[#e15249] hover:brightness-110 active:scale-[0.99] px-5 py-3 text-sm font-extrabold tracking-wide text-[#ffffff] transition shadow-[0_8px_24px_rgba(189,69,62,0.45)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#edf0f2]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Potwierdzam, mam 18 lat — wejdź do gry" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"data-testid": "age-confirm-muted-btn",
							onClick: () => onConfirmAge(false),
							className: "w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl border border-[#2b3542] bg-[#12161d]/85 hover:bg-[#1a212b] px-4 py-2 text-xs font-bold text-[#94a3b8] hover:text-[#edf0f2] transition cursor-pointer focus-visible:outline-2 focus-visible:outline-[#edf0f2]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Wejdź bez muzyki wstępnej" })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-[10.5px] font-mono-tabular text-[#64748b] tracking-wide",
						children: [
							"Pętla ścieżki dźwiękowej: YouTube (",
							loopLabel,
							") · zapasowo ",
							INTRO_TRACK_TITLE
						]
					})
				]
			})
		]
	});
	if (phase === "loading") {
		const slide = NOIR_LOADING_SLIDES[slideIdx % NOIR_LOADING_SLIDES.length];
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			"data-testid": "noir-loading-screen",
			className: "fixed inset-0 z-50 flex flex-col justify-between bg-[#07090c] text-[#edf0f2] overflow-hidden select-none",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pointer-events-none absolute inset-0 overflow-hidden",
					children: [
						NOIR_LOADING_SLIDES.map((s, idx) => {
							const isCurrent = idx === slideIdx % NOIR_LOADING_SLIDES.length;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `absolute inset-0 transition-opacity duration-1000 ease-in-out ${isCurrent ? "opacity-100 z-10" : "opacity-0 z-0"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: s.photoUrl,
									alt: s.photoAlt,
									referrerPolicy: "no-referrer",
									style: { objectPosition: s.objectPosition },
									className: `h-full w-full object-cover transition-transform duration-[7000ms] ease-out ${isCurrent ? "scale-105" : "scale-100"}`
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "absolute inset-0",
									style: { backgroundImage: s.bgGradient }
								})]
							}, s.index);
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							"aria-hidden": "true",
							className: "absolute inset-0 bg-gradient-to-t from-[#07090c]/90 via-transparent to-[#07090c]/70 pointer-events-none"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							"aria-hidden": "true",
							className: "absolute inset-0 bg-gradient-to-r from-[#07090c]/70 via-transparent to-[#07090c]/70 pointer-events-none"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "relative z-20 flex items-center justify-between gap-3 px-5 py-3 sm:px-8 sm:py-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3.5 min-w-0 bg-[#090b0f]/75 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-white/10 shadow-lg",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SzpontEmblem, { className: "w-10 h-10 sm:w-11 sm:h-11" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[10px] font-mono-tabular tracking-[0.16em] text-[#c6a66b] font-bold uppercase truncate",
								children: "18+ · CHEŁMEK SZPONT · 32-660"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-display text-lg sm:text-xl font-black tracking-tight text-[#edf0f2] truncate",
								children: "CHEŁMEK EXPLORE"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "bg-[#090b0f]/75 backdrop-blur-md rounded-xl border border-white/10 p-1 shadow-lg",
						children: musicToggleButton
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-1 pointer-events-none" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					"data-testid": "loading-bottom-container",
					className: "fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 max-w-[880px] w-[calc(100%-2rem)] flex flex-col lg:flex-row gap-3 pointer-events-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex-1 rounded-2xl border border-white/15 bg-[#090c10]/92 backdrop-blur-xl p-4 sm:p-5 shadow-[0_20px_50px_rgba(0,0,0,0.85)] flex flex-col justify-between space-y-2.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 text-[11px] font-mono-tabular tracking-wider",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										style: { color: slide.accent },
										className: "font-bold",
										children: slide.index
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[#8398a8]",
										children: "·"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[#edf0f2] font-semibold truncate",
										children: slide.subject
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", {
								className: "font-display text-xs sm:text-sm md:text-base font-bold leading-snug text-[#edf0f2] drop-shadow line-clamp-3",
								children: slide.quote
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-3 pt-2 border-t border-white/10 text-[10.5px] text-[#9ca6b1]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "inline-flex items-center gap-1.5 truncate",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Compass, { className: "w-3.5 h-3.5 text-[#c6a66b] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "truncate",
										children: slide.location
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold text-[#c6a66b] shrink-0",
									children: selectedChar.name
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "w-full lg:w-[380px] shrink-0 rounded-2xl border border-[#c6a66b]/40 bg-[#090c10]/92 backdrop-blur-xl p-4 sm:p-5 shadow-[0_20px_50px_rgba(0,0,0,0.85)] flex flex-col justify-between space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2.5 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "relative w-9 h-9 rounded-xl bg-[#bd453e]/20 border border-[#bd453e]/60 flex items-center justify-center shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SzpontEmblem, { className: "w-7 h-7" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[10px] font-mono-tabular uppercase tracking-widest text-[#c6a66b] font-bold",
											children: "Ładowanie świata 3D"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-xs font-bold text-[#edf0f2] truncate",
											children: statusText
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-right shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "font-mono-tabular text-2xl font-black text-[#edf0f2] leading-none",
										children: [pct, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-sm font-bold text-[#c6a66b]",
											children: "%"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[10px] font-mono-tabular text-[#8398a8] mt-0.5",
										children: loadingElapsedSec > 0 ? `T+${loadingElapsedSec}s` : "Inicjalizacja"
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "relative h-2.5 w-full rounded-full bg-[#141922] border border-[#2b3542] overflow-hidden p-[1px]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-full rounded-full bg-gradient-to-r from-[#bd453e] via-[#eab308] to-[#c6a66b] transition-all duration-300 shadow-[0_0_14px_rgba(234,179,8,0.55)]",
									style: { width: `${pct}%` }
								})
							}),
							loadingElapsedSec >= 10 && settings.qualityProfile !== "low" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "pt-1 flex items-center justify-between gap-2 text-[11px] text-[#f3d09a]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "truncate",
									children: "Ładowanie trwa dłużej?"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: onRetrySafeLow,
									"data-testid": "loading-safe-low-btn",
									className: "px-2.5 py-1 rounded-md bg-[#c6a66b] text-[#0b0d10] font-bold text-[11px] hover:brightness-110 cursor-pointer shrink-0",
									children: "Profil Niska"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2 pt-1 border-t border-[#202733] text-[10.5px]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[#8398a8] truncate",
									children: selectedChar.isMech ? "Iron Man: Q lot · LPM repulsory · PPM Unibeam · Shift dopalacz" : selectedChar.id === "neo" ? "Neo: Spacja Super Skok · Q / Spacja w locie Lot 3D · Shift dopalacz" : "Wonder Woman: Shift Super Sprint · Spacja 2× Skok · Q Boska Aura"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: onCancelLoading,
									"data-testid": "loading-cancel-btn",
									className: "text-[#bd453e] hover:text-[#f87171] font-bold underline cursor-pointer shrink-0",
									children: "Anuluj"
								})]
							})
						]
					})]
				})
			]
		});
	}
	if (phase === "menu" && authSession && !engineBooted) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-50 bg-[#080a0d] text-[#edf0f2] overflow-y-auto scroll-modal-y",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: CHELMEK_ART.RIVER_VISTA,
				alt: "Dolina Przemszy w Chełmku z widokiem na panoramę gminy i zbroję Mark VII",
				referrerPolicy: "no-referrer",
				className: "pointer-events-none fixed inset-0 h-full w-full object-cover object-center opacity-50 scale-105 transition-all duration-700"
			}, "vista-bg"),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": "true",
				className: "pointer-events-none fixed inset-0 bg-gradient-to-b from-[#080a0d]/75 via-[#080a0d]/55 to-[#080a0d]/85"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10 min-h-[100dvh] max-w-[1360px] mx-auto px-4 py-3 sm:px-6 sm:py-4 flex flex-col gap-3 lg:h-[100dvh] lg:overflow-hidden",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#28303b] shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3.5 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SzpontEmblem, { className: "w-11 h-11 sm:w-12 sm:h-12" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2 text-[11px] font-semibold tracking-[0.1em] text-[#c6a66b]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono-tabular font-bold text-[#bd453e]",
											children: "18+"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											className: "text-[#4a5460]",
											children: "·"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3.5 h-3.5" }), "Chełmek 32-660"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											className: "text-[#4a5460]",
											children: "·"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[#9ca6b1]",
											children: "Wybór postaci"
										}),
										onlineCount !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											className: "text-[#4a5460]",
											children: "·"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1 text-[#8398a8] font-mono-tabular",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-3.5 h-3.5" }),
												"Online: ",
												onlineCount
											]
										})] })
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#edf0f2] leading-tight mt-0.5 truncate",
									children: "CHEŁMEK EXPLORE"
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								musicToggleButton,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PWAInstallButton, {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "px-3 py-1.5 rounded-md border border-[#2b323b] bg-[#13171c] flex items-center gap-2 min-h-[42px]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "w-3.5 h-3.5 text-[#c6a66b] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"data-testid": "logged-in-nick",
										className: "text-xs font-bold text-[#edf0f2] max-w-[140px] truncate",
										children: authSession.user.nick
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"data-testid": "menu-settings-toggle",
									onClick: () => setSettingsOpen((o) => !o),
									"aria-expanded": settingsOpen,
									className: `min-h-[42px] px-3 py-1.5 rounded-md border text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer focus-visible:outline-2 focus-visible:outline-[#edf0f2] ${settingsOpen ? "bg-[#191e24] border-[#c6a66b] text-[#edf0f2]" : "bg-[#13171c] border-[#2b323b] text-[#d5dce2] hover:border-[#4b5563]"}`,
									children: [settingsOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "w-3.5 h-3.5 text-[#c6a66b]" }), "Ustawienia"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: onLogout,
									"data-testid": "menu-logout-btn",
									className: "min-h-[42px] rounded-md border border-[#2b323b] bg-[#13171c] px-3 py-1.5 inline-flex items-center gap-1.5 text-xs font-bold text-[#d5dce2] hover:border-[#bd453e]/70 hover:text-[#edf0f2] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#edf0f2]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "w-3.5 h-3.5" }), "Wyloguj"]
								})
							]
						})]
					}),
					settingsOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						"aria-label": "Ustawienia gry",
						className: "rounded-lg border border-[#2b323b] bg-[#13171c] p-4 shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsControlsGrid, {
							settings,
							musicSnapshot,
							showMiniPlayer,
							onUpdateSettings,
							onToggleMiniPlayer,
							onRestartMusicLoop
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
						className: "grid grid-cols-1 lg:grid-cols-[264px_minmax(0,1fr)_356px] gap-4 flex-1 min-h-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								role: "listbox",
								"aria-label": "Lista gotowych postaci",
								onKeyDown: handleRosterKeyDown,
								className: "grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2 lg:flex lg:flex-col lg:justify-between lg:min-h-0",
								children: CHARACTER_LIST.map((ch) => {
									const active = ch.id === selectedCharId;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										role: "option",
										"aria-selected": active,
										"data-testid": `char-card-${ch.id}`,
										onClick: () => onUpdateSettings({ characterId: ch.id }),
										className: `w-full text-left rounded-lg border px-3.5 py-3 lg:flex-1 flex flex-col justify-between transition cursor-pointer focus-visible:outline-2 focus-visible:outline-[#edf0f2] ${active ? "bg-[#191e24] border-[#bd453e] text-[#edf0f2]" : "bg-[#13171c] border-[#2b323b] text-[#c7cfd6] hover:bg-[#161b21] hover:border-[#3f4955]"}`,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `font-mono-tabular text-[11px] font-bold tracking-widest ${active ? "text-[#bd453e]" : "text-[#7f8a96]"}`,
													children: ch.indexLabel
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-mono-tabular text-[11px] text-[#9ca6b1]",
													children: [ch.maxHp, " HP"]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "mt-2 lg:mt-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "font-display text-lg sm:text-xl font-bold tracking-tight text-[#edf0f2] leading-tight",
													children: ch.name
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[11px] font-medium text-[#c6a66b] mt-0.5 truncate",
													children: ch.shortRole
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "mt-2.5 pt-2 border-t border-[#2b323b] flex items-center justify-between gap-1 text-[11px] text-[#9ca6b1]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "truncate",
													children: ["Q · ", ch.abilityName]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono-tabular text-[10.5px] shrink-0",
													children: ch.abilityDurationSec === 0 ? "∞ VTOL" : `${ch.abilityDurationSec}s`
												})]
											})
										]
									}, ch.id);
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "min-h-[340px] sm:min-h-[430px] lg:min-h-0 h-full",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
									fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-full h-full rounded-lg border border-[#2b323b] bg-[#0b0e12] flex items-center justify-center text-xs text-[#9ca6b1]",
										children: "Ładowanie podglądu 3D…"
									}),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CharacterPreviewStage, { characterId: selectedCharId })
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
								className: "rounded-lg border border-[#2b323b] bg-[#13171c] p-4 sm:p-5 flex flex-col justify-between gap-4 lg:overflow-y-auto scroll-modal-y",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-[11px] font-bold uppercase tracking-[0.14em] text-[#c6a66b]",
												children: [
													selectedChar.indexLabel,
													" · ",
													selectedChar.role
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
												"data-testid": "selected-char-name",
												className: "font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#edf0f2] mt-1 leading-none",
												children: selectedChar.name
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-2.5 text-sm text-[#d2d8de] leading-relaxed",
												children: selectedChar.tagline
											})
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2.5 pt-3 border-t border-[#2b323b]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#9ca6b1]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Parametry bojowe" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-mono-tabular text-[#edf0f2]",
													children: [selectedChar.maxHp, " HP"]
												})]
											}), selectedChar.stats.map((st) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between text-xs",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-medium text-[#d5dce2]",
														children: st.label
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-mono-tabular font-bold text-[#edf0f2]",
														children: [
															st.value,
															"/",
															st.max
														]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "grid grid-cols-5 gap-1",
													"aria-hidden": "true",
													children: STAT_SEGMENTS.map((seg) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `h-1.5 rounded-[2px] ${seg <= st.value ? "bg-[#bd453e]" : "bg-[#252c35]"}` }, seg))
												})]
											}, st.label))]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-md border border-[#2b323b] bg-[#191e24] p-3 space-y-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "inline-flex items-center gap-1.5 text-xs font-bold text-[#edf0f2]",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "w-3.5 h-3.5 text-[#bd453e] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: selectedChar.abilityName })]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-mono-tabular text-[11px] text-[#c6a66b] shrink-0",
													children: selectedChar.abilityDurationSec === 0 ? "Q · Bez limitu · VTOL" : `Q · ${selectedChar.abilityDurationSec}s / ${selectedChar.abilityCooldownSec}s CD`
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-[#9ca6b1] leading-relaxed",
												children: selectedChar.abilityDescription
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2 pt-3 border-t border-[#2b323b] text-xs leading-relaxed",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-[#9ca6b1]",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-semibold text-[#d5dce2]",
														children: "Sylwetka: "
													}), selectedChar.signatureText]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-[#9ca6b1]",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-semibold text-[#d5dce2]",
														children: "Rola: "
													}), selectedChar.profileText]
												}),
												selectedChar.isMech && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] text-[#38bdf8]",
													children: "Na ziemi i w locie: LPM repulsory · PPM / F Unibeam · Spacja ↑ · Ctrl ↓ · Shift dopalacz · Q start / lądowanie."
												})
											]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-2 space-y-2 shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: onStartOrResume,
										"data-testid": "start-game-btn",
										className: "w-full min-h-[50px] inline-flex items-center justify-center gap-2.5 rounded-md bg-[#bd453e] hover:bg-[#cf4e46] active:bg-[#a93b35] px-5 py-3 text-sm sm:text-base font-extrabold tracking-wide text-[#edf0f2] transition cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#edf0f2]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-4 h-4 fill-current shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Rozpocznij grę jako ", selectedChar.name] })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-center text-[#7f8a96]",
										children: "Wybór postaci obowiązuje przez całą aktywną sesję."
									})]
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
						className: "pt-2 border-t border-[#2b323b] text-[11px] text-[#7f8a96] text-center shrink-0",
						children: "WASD ruch · Shift bieg · Spacja skok · Q umiejętność specjalna · E pojazd / wieża · M mapa · C kamera · F9 hipsometria · Esc menu"
					})
				]
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto scroll-modal-y text-[#edf0f2] ${engineBooted ? "bg-[#07090c]/74" : "bg-[#07090c]"}`,
		children: [!engineBooted && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: CHELMEK_ART.RAIN_STREET_JPG,
				alt: "Mokra brukowana ulica w Chełmku nocą, neon Chełmek Szpont i radiowóz w tle",
				referrerPolicy: "no-referrer",
				className: "pointer-events-none fixed inset-0 h-full w-full object-cover object-center opacity-80 scale-105 transition-all duration-700"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": "true",
				className: "pointer-events-none fixed inset-0 bg-gradient-to-t from-[#07090c] via-[#07090c]/60 to-[#07090c]/75"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": "true",
				className: "pointer-events-none fixed inset-0 bg-radial from-transparent via-[#07090c]/40 to-[#07090c]/90"
			})
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `relative z-10 w-full my-auto rounded-2xl border border-[#384556] bg-[#0c1016]/92 backdrop-blur-xl shadow-[0_25px_60px_rgba(0,0,0,0.9)] overflow-hidden ${!engineBooted ? "max-w-4xl lg:grid lg:grid-cols-[350px_minmax(0,1fr)] items-stretch" : "max-w-lg"}`,
			children: [!engineBooted && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "hidden lg:flex relative flex-col justify-between p-7 border-r border-[#26303d] bg-[#090c10]/95 overflow-hidden text-left",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: CHELMEK_ART.EMBLEM_3D,
						alt: "",
						"aria-hidden": "true",
						className: "pointer-events-none absolute inset-0 h-full w-full object-contain opacity-15 blur-2xl scale-125"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"aria-hidden": "true",
						className: "pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090c10] via-transparent to-[#090c10]/60"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative flex items-center justify-between text-[11px] font-mono-tabular tracking-[0.16em] text-[#c6a66b] font-bold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "EDYCJA NEO-NOIR" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "32-660" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative my-auto py-4 flex flex-col items-center justify-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SzpontEmblem, {
							className: "w-52 h-52 sm:w-56 sm:h-56",
							glow: true
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-center space-y-0.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-display text-base font-extrabold text-[#edf0f2] tracking-wide",
								children: "HERB GMINY CHEŁMEK"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[11px] font-medium text-[#94a3b8]",
								children: "Jeleń · Koło Zębate · Szewski Trzewik"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative space-y-2 pt-4 border-t border-white/10 text-xs text-[#9ca6b1]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-display text-sm font-bold text-[#edf0f2]",
							children: "Chełmek Explore · Swobodna Jazda"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "space-y-1.5 text-[11.5px] text-[#cbd5e1] leading-relaxed",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[#bd453e] font-bold",
										children: "▸"
									}), " Pełna swoboda ruchu i eksploracji"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[#c6a66b] font-bold",
										children: "▸"
									}), " Otwarty Chełmek 3D (OSM, Wzgórze Skała)"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[#38bdf8] font-bold",
										children: "▸"
									}), " Trzech bohaterów: Neo, Wonder Woman i Iron Man"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[#eab308] font-bold",
										children: "▸"
									}), " Samochody PBR, reflektory i pościgi"]
								})
							]
						})]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-5 sm:p-7 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2 mb-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2 text-[11px] font-semibold tracking-[0.1em] text-[#9ca6b1]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono-tabular font-bold text-[#bd453e]",
									children: "18+"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									className: "text-[#4a5460]",
									children: "·"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1 text-[#c6a66b]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3.5 h-3.5" }), "Chełmek 32-660"]
								}),
								onlineCount !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									className: "text-[#4a5460]",
									children: "·"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1 text-[#8398a8] font-mono-tabular",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-3.5 h-3.5" }),
										"Online: ",
										onlineCount
									]
								})] })
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PWAInstallButton, {}), !engineBooted && musicToggleButton]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: `mb-3 flex justify-center ${!engineBooted ? "lg:hidden" : ""}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SzpontEmblem, {
							className: engineBooted ? "w-20 h-20" : "w-24 h-24 sm:w-28 sm:h-28",
							glow: true
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#edf0f2] text-balance",
						children: "CHEŁMEK EXPLORE"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-xs sm:text-sm text-[#9ca6b1] leading-relaxed",
						children: "Mroczny otwarty świat 3D na realnym terenie OSM i hipsometrii gminy Chełmek."
					}),
					!authSession ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-5 space-y-3.5 text-left",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-[#2b3542] bg-[#141922] p-4 sm:p-5 space-y-3.5 shadow-md",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-bold uppercase tracking-wider text-[#c6a66b]",
										children: "Konto gracza"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center rounded-lg border border-[#2b3542] bg-[#0c1015] p-0.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => {
												setAuthTab("login");
												setAuthError(null);
											},
											"data-testid": "auth-tab-login",
											className: `min-h-[36px] rounded-md px-3 py-1 text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer focus-visible:outline-2 focus-visible:outline-[#edf0f2] ${authTab === "login" ? "bg-[#bd453e] text-[#edf0f2]" : "text-[#9ca6b1] hover:text-[#edf0f2]"}`,
											children: "Logowanie"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => {
												setAuthTab("register");
												setAuthError(null);
											},
											"data-testid": "auth-tab-register",
											className: `min-h-[36px] rounded-md px-3 py-1 text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer focus-visible:outline-2 focus-visible:outline-[#edf0f2] ${authTab === "register" ? "bg-[#bd453e] text-[#edf0f2]" : "text-[#9ca6b1] hover:text-[#edf0f2]"}`,
											children: "Nowe konto"
										})]
									})]
								}),
								displayError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									role: "alert",
									className: "rounded-md border border-[#bd453e] bg-[#bd453e]/15 px-3 py-2 text-xs font-medium text-[#f8cbc8] flex items-start gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertCircle, { className: "w-4 h-4 text-[#bd453e] shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: displayError })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: handleAuthSubmit,
									className: "space-y-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											htmlFor: "auth-nick",
											className: "block text-[11px] font-bold text-[#9ca6b1] mb-1",
											children: "Nick (3–18 znaków)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											id: "auth-nick",
											type: "text",
											autoComplete: "username",
											maxLength: 18,
											required: true,
											value: nickInput,
											onChange: (e) => setNickInput(e.target.value),
											placeholder: "np. KierowcaChelmek",
											className: "w-full min-h-[44px] rounded-lg bg-[#0b0d10] border border-[#2b3542] px-3 py-2 text-sm text-[#edf0f2] placeholder:text-[#5c6672] focus:outline-none focus:border-[#bd453e] transition-colors"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											htmlFor: "auth-password",
											className: "block text-[11px] font-bold text-[#9ca6b1] mb-1",
											children: "Hasło (min. 4 znaki)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative flex items-center",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												id: "auth-password",
												type: showPass ? "text" : "password",
												autoComplete: authTab === "register" ? "new-password" : "current-password",
												maxLength: 72,
												required: true,
												value: passInput,
												onChange: (e) => setPassInput(e.target.value),
												placeholder: "Wpisz hasło",
												className: "w-full min-h-[44px] rounded-lg bg-[#0b0d10] border border-[#2b3542] pl-3 pr-12 py-2 text-sm text-[#edf0f2] placeholder:text-[#5c6672] focus:outline-none focus:border-[#bd453e] transition-colors"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setShowPass((v) => !v),
												"aria-label": showPass ? "Ukryj hasło" : "Pokaż hasło",
												className: "absolute right-1 min-w-[40px] min-h-[40px] rounded flex items-center justify-center text-[#9ca6b1] hover:text-[#edf0f2] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#edf0f2]",
												children: showPass ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-4 h-4" })
											})]
										})] }),
										authTab === "register" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											htmlFor: "auth-password-confirm",
											className: "block text-[11px] font-bold text-[#9ca6b1] mb-1",
											children: "Powtórz hasło"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											id: "auth-password-confirm",
											type: showPass ? "text" : "password",
											autoComplete: "new-password",
											maxLength: 72,
											required: true,
											value: confirmPassInput,
											onChange: (e) => setConfirmPassInput(e.target.value),
											placeholder: "Powtórz hasło",
											className: "w-full min-h-[44px] rounded-lg bg-[#0b0d10] border border-[#2b3542] px-3 py-2 text-sm text-[#edf0f2] placeholder:text-[#5c6672] focus:outline-none focus:border-[#bd453e] transition-colors"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "submit",
											disabled: submitting,
											"data-testid": "auth-submit-btn",
											className: "w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#bd453e] to-[#cf4e46] hover:brightness-110 active:scale-[0.99] px-5 py-3 text-sm font-extrabold text-[#edf0f2] transition disabled:opacity-60 cursor-pointer shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#edf0f2]",
											children: [authTab === "register" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogIn, { className: "w-4 h-4" }), submitting ? "Sprawdzanie…" : authTab === "register" ? "Załóż konto i przejdź do gry" : "Zaloguj się i wybierz postać"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative flex py-1 items-center",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-grow border-t border-[#26303d]" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "flex-shrink mx-3 text-[10px] font-mono-tabular uppercase tracking-wider text-[#64748b]",
													children: "lub natychmiast"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-grow border-t border-[#26303d]" })
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: submitting,
											onClick: async () => {
												if (submitting) return;
												const randomNick = "Kierowca_" + Math.floor(100 + Math.random() * 900);
												const guestPass = "chelmek2026";
												setSubmitting(true);
												setAuthError(null);
												try {
													onAuthSuccess(await registerAccount(randomNick, guestPass));
												} catch {
													try {
														onAuthSuccess(await loginAccount(randomNick, guestPass));
													} catch (err) {
														setAuthError(err instanceof Error ? err.message : "Błąd szybkiego startu.");
													}
												} finally {
													setSubmitting(false);
												}
											},
											className: "w-full min-h-[42px] inline-flex items-center justify-center gap-2 rounded-lg border border-[#c6a66b]/60 bg-[#121720] hover:bg-[#1a212c] text-xs font-bold text-[#f59e0b] hover:text-[#fbbf24] transition cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "w-3.5 h-3.5 text-[#f59e0b]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Szybki start jako Gość (1-klik)" })]
										})
									]
								})
							]
						})
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 space-y-4 text-left",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rounded-md border border-[#2b323b] bg-[#191e24] p-3.5 flex items-center justify-between gap-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#c6a66b]",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3.5 h-3.5 shrink-0" }),
												"Aktywna postać (",
												authSession.user.nick,
												")"
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											"data-testid": "logged-in-nick",
											className: "sr-only",
											children: authSession.user.nick
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "font-display text-lg font-bold text-[#edf0f2] mt-0.5 truncate",
											children: [selectedChar.name, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs font-normal text-[#9ca6b1] ml-2",
												children: [
													selectedChar.shortRole,
													" · ",
													selectedChar.maxHp,
													" HP"
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-[11px] text-[#9ca6b1] mt-0.5",
											children: [
												"Q · ",
												selectedChar.abilityName,
												" — zmiana postaci wymaga nowej sesji."
											]
										})
									]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rounded-md border border-[#2b323b] bg-[#191e24] p-3.5",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsControlsGrid, {
									settings,
									musicSnapshot,
									showMiniPlayer,
									onUpdateSettings,
									onToggleMiniPlayer,
									onRestartMusicLoop
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: onStartOrResume,
									"data-testid": "start-game-btn",
									className: "w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-md bg-[#bd453e] hover:bg-[#cf4e46] px-5 py-3 text-sm sm:text-base font-extrabold tracking-wide text-[#edf0f2] transition cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#edf0f2]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-4 h-4 fill-current" }), "Wznów grę"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 sm:grid-cols-2 gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: onNewSessionChangeCharacter,
										"data-testid": "change-character-session-btn",
										className: "min-h-[44px] rounded-md border border-[#2b323b] bg-[#191e24] hover:bg-[#222830] px-3 py-2 inline-flex items-center justify-center gap-1.5 text-xs font-bold text-[#edf0f2] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#edf0f2]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-3.5 h-3.5 text-[#c6a66b]" }), "Nowa sesja (zmień postać)"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: onLogout,
										"data-testid": "menu-logout-btn",
										className: "min-h-[44px] rounded-md border border-[#2b323b] bg-[#13171c] hover:border-[#bd453e]/70 px-3 py-2 inline-flex items-center justify-center gap-1.5 text-xs font-bold text-[#d5dce2] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#edf0f2]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "w-3.5 h-3.5" }), "Wyloguj"]
									})]
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 pt-3 border-t border-[#2b323b] text-[11px] text-[#7f8a96] leading-relaxed",
						children: "WASD ruch · Shift bieg · Spacja skok · Q umiejętność · E akcja / pojazd · M mapa · C kamera · F9 hipsometria · Esc menu"
					})
				]
			})]
		})]
	});
}
// src/components/OfflineIndicator.tsx
function OfflineIndicator() {
	if (useOnlineStatus()) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "status",
		"data-testid": "offline-indicator",
		className: "fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-lg border border-[#f59e0b]/60 bg-[#13171c]/95 px-3 py-1.5 text-xs font-bold text-[#fbbf24] shadow-lg",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "h-2 w-2 rounded-full bg-[#f59e0b] animate-pulse",
			"aria-hidden": "true"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Tryb offline — używane są zasoby z pamięci podręcznej" })]
	});
}
// src/components/WebglErrorScreen.tsx
function detectDefaultGuide() {
	if (typeof navigator === "undefined") return "firefox";
	const ua = navigator.userAgent;
	if (/Android/i.test(ua)) return "android";
	if (/Firefox/i.test(ua)) return "firefox";
	if (/Safari/i.test(ua) && !/Chrome|Chromium|Edg/i.test(ua)) return "safari";
	return "chrome";
}
var BROWSER_GUIDES = [
	{
		id: "firefox",
		label: "Firefox",
		steps: [
			"Wpisz about:config w pasku adresu i zatwierdź ostrzeżenie.",
			"Wyszukaj webgl.disabled i zmień wartość na false.",
			"W Ustawieniach -> Ogólne -> Wydajność włącz akcelerację sprzętową, a następnie uruchom ponownie Firefoksa."
		]
	},
	{
		id: "chrome",
		label: "Chrome / Edge",
		steps: [
			"Otwórz ustawienia systemowe przeglądarki (chrome://settings/system lub edge://settings/system).",
			"Włącz przełącznik „Użyj akceleracji graficznej, gdy jest dostępna”.",
			"Uruchom ponownie przeglądarkę i kliknij „Uruchom ponownie scenę 3D”."
		]
	},
	{
		id: "safari",
		label: "Safari / iOS",
		steps: [
			"Sprawdź, czy masz włączone WebGL 2.0 w Safari (Zaawansowane -> Funkcje eksperymentalne).",
			"Zamknij inne karty 3D zwalniając pamięć graficzną.",
			"Odśwież stronę lub uruchom grę w profilu jakości „Niska”."
		]
	},
	{
		id: "android",
		label: "Android",
		steps: [
			"Zaktualizuj przeglądarkę Chrome oraz „Android System WebView” w Google Play.",
			"Wyłącz tryb oszczędzania energii, jeśli ogranicza układ graficzny.",
			"Uruchom grę przyciskiem „Spróbuj w profilu Niska” poniżej."
		]
	}
];
function WebglErrorScreen({ errorMsg, onRetry, onRetryLow, onReturnToMenu }) {
	const [guideId, setGuideId] = (0, import_react.useState)(() => detectDefaultGuide());
	const activeGuide = BROWSER_GUIDES.find((g) => g.id === guideId) ?? BROWSER_GUIDES[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0b1014] text-[#f3ead7] overflow-y-auto scroll-modal-y",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-lg w-full rounded-2xl border border-white/15 bg-[#131b22] p-5 sm:p-6 space-y-4 my-auto",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-10 h-10 rounded-xl bg-[#e2a04a]/15 border border-[#e2a04a]/35 flex items-center justify-center shrink-0 text-[#e2a04a]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertTriangle, { className: "w-5 h-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-xl font-bold text-[#e2a04a] text-balance",
							children: "Nie udało się uruchomić sceny 3D (WebGL2)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-[#cbbba0] leading-relaxed",
							children: errorMsg
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-white/10 bg-[#0b1014]/70 p-4 space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-xs font-semibold text-[#f3ead7]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Monitor, { className: "w-4 h-4 text-[#84bedb] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Jak włączyć WebGL w Twojej przeglądarce:" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 sm:grid-cols-4 gap-1.5",
							role: "tablist",
							"aria-label": "Wybierz przeglądarkę",
							children: BROWSER_GUIDES.map((guide) => {
								const active = guide.id === activeGuide.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									role: "tab",
									"aria-selected": active,
									onClick: () => setGuideId(guide.id),
									className: `min-h-[40px] rounded-lg px-2.5 py-1.5 text-xs font-bold whitespace-nowrap shrink-0 border transition cursor-pointer focus-visible:outline-2 focus-visible:outline-[#e2a04a] ${active ? "bg-[#e2a04a] text-[#11151a] border-[#e2a04a]" : "bg-white/5 text-[#d6c7ad] border-white/10 hover:text-white hover:border-white/25"}`,
									children: guide.label
								}, guide.id);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
							className: "space-y-1.5 text-xs text-[#cbbba0] leading-relaxed list-decimal list-inside",
							children: activeGuide.steps.map((step, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: step }, idx))
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onRetry,
						"data-testid": "webgl-retry-btn",
						className: "min-h-[48px] w-full rounded-xl bg-gradient-to-br from-[#f2b85c] to-[#c97824] px-4 py-2.5 text-sm font-extrabold text-[#11151a] inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer hover:brightness-105 focus-visible:outline-2 focus-visible:outline-white",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-4 h-4 shrink-0" }), "Uruchom ponownie scenę 3D"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onRetryLow,
							"data-testid": "webgl-retry-low-btn",
							className: "min-h-[48px] w-full rounded-xl border border-[#84bedb]/35 bg-[#84bedb]/12 px-4 py-2.5 text-xs sm:text-sm font-bold text-[#cbe6f5] inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer hover:bg-[#84bedb]/20 focus-visible:outline-2 focus-visible:outline-[#84bedb]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "w-4 h-4 shrink-0" }), "Spróbuj w profilu Niska"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onReturnToMenu,
							"data-testid": "webgl-back-menu-btn",
							className: "min-h-[48px] w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs sm:text-sm font-bold text-[#f7efe0] inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-[#e2a04a]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4 shrink-0" }), "Powrót do menu"]
						})]
					})]
				})
			]
		})
	});
}
// src/App.tsx
var ChelmekHud = (0, import_react.lazy)(() => __vitePreload(() => import("./ChelmekHud-B_-62_TG.js").then((m) => ({ default: m.ChelmekHud })), __vite__mapDeps([9,1,7,8,10,4]), import.meta.url));
var AGE_STORAGE_KEY = "chelmek_age_confirmed_v1";
function createEmptyInput() {
	return {
		mx: 0,
		my: 0,
		gas: 0,
		brake: 0,
		sprint: false,
		jump: false,
		act: false,
		camNext: false,
		timeNext: false,
		lookX: 0,
		lookY: 0,
		fire: false,
		aim: false,
		reload: false,
		bipodToggle: false,
		scopeCycle: false,
		selectWeapon: -1,
		abilityToggle: false,
		jetMissile: false,
		jetDescend: false,
		jetBoost: false
	};
}
function resetInputInPlace(input) {
	input.mx = 0;
	input.my = 0;
	input.gas = 0;
	input.brake = 0;
	input.sprint = false;
	input.jump = false;
	input.act = false;
	input.camNext = false;
	input.timeNext = false;
	input.lookX = 0;
	input.lookY = 0;
	input.fire = false;
	input.aim = false;
	input.reload = false;
	input.bipodToggle = false;
	input.scopeCycle = false;
	input.selectWeapon = -1;
	input.abilityToggle = false;
	input.jetMissile = false;
	input.jetDescend = false;
	input.jetBoost = false;
}
function detectMobileViewport() {
	if (typeof window === "undefined") return false;
	const coarse = typeof window.matchMedia === "function" && window.matchMedia("(pointer: coarse)").matches;
	const hasTouch = (navigator.maxTouchPoints ?? 0) > 0;
	return coarse || hasTouch && window.innerWidth <= 1024 || window.innerWidth < 768;
}
function App() {
	const [settings, setSettings] = (0, import_react.useState)(loadUserSettings);
	const [authSession, setAuthSession] = (0, import_react.useState)(null);
	const [authNotice, setAuthNotice] = (0, import_react.useState)(null);
	const [ageConfirmed, setAgeConfirmed] = (0, import_react.useState)(() => {
		if (typeof window === "undefined") return false;
		try {
			return window.sessionStorage.getItem(AGE_STORAGE_KEY) === "1";
		} catch {
			return false;
		}
	});
	const [musicMuted, setMusicMuted] = (0, import_react.useState)(() => settings.muted);
	const [showMiniPlayer, setShowMiniPlayer] = (0, import_react.useState)(false);
	const [musicSnapshot, setMusicSnapshot] = (0, import_react.useState)(() => ({
		mode: "idle",
		videoId: settings.ytMusicVideoId,
		videoTitle: "YouTube",
		currentSec: settings.ytLoopStartSec,
		durationSec: 0,
		startSec: settings.ytLoopStartSec,
		endSec: settings.ytLoopEndSec,
		errorNote: null
	}));
	const [phase, setPhase] = (0, import_react.useState)("menu");
	const [progress, setProgress] = (0, import_react.useState)(0);
	const [statusText, setStatusText] = (0, import_react.useState)("Przygotowywanie sceny 3D...");
	const [engineBooted, setEngineBooted] = (0, import_react.useState)(false);
	const [errorMsg, setErrorMsg] = (0, import_react.useState)(null);
	const [contextLost, setContextLost] = (0, import_react.useState)(false);
	const [hud, setHud] = (0, import_react.useState)(null);
	const [world, setWorld] = (0, import_react.useState)(null);
	const [toast, setToast] = (0, import_react.useState)(null);
	const [isMobile, setIsMobile] = (0, import_react.useState)(detectMobileViewport);
	const containerRef = (0, import_react.useRef)(null);
	const ytHostRef = (0, import_react.useRef)(null);
	const engineRef = (0, import_react.useRef)(null);
	const ytMusicRef = (0, import_react.useRef)(null);
	const inputRef = (0, import_react.useRef)(createEmptyInput());
	const bootIdRef = (0, import_react.useRef)(0);
	const toastIdRef = (0, import_react.useRef)(0);
	const toastTimerRef = (0, import_react.useRef)(null);
	const settingsRef = (0, import_react.useRef)(settings);
	settingsRef.current = settings;
	const authSessionRef = (0, import_react.useRef)(authSession);
	authSessionRef.current = authSession;
	const musicMutedRef = (0, import_react.useRef)(musicMuted);
	musicMutedRef.current = musicMuted;
	const phaseRef = (0, import_react.useRef)(phase);
	phaseRef.current = phase;
	const ageConfirmedRef = (0, import_react.useRef)(ageConfirmed);
	ageConfirmedRef.current = ageConfirmed;
	const showToast = (0, import_react.useCallback)((title, body) => {
		toastIdRef.current += 1;
		const id = toastIdRef.current;
		setToast({
			title,
			body,
			id
		});
		if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
		toastTimerRef.current = window.setTimeout(() => {
			setToast((cur) => cur && cur.id === id ? null : cur);
		}, 4200);
	}, []);
	const disposeEngine = (0, import_react.useCallback)(() => {
		bootIdRef.current += 1;
		const eng = engineRef.current;
		engineRef.current = null;
		if (eng) try {
			eng.dispose();
		} catch {}
		resetInputInPlace(inputRef.current);
		setEngineBooted(false);
		setContextLost(false);
		setHud(null);
		setWorld(null);
	}, []);
	(0, import_react.useEffect)(() => {
		const host = ytHostRef.current;
		if (!host) return;
		const cur = settingsRef.current;
		const controller = new ChelmekYoutubeMusic(host, {
			videoId: cur.ytMusicVideoId,
			startSec: cur.ytLoopStartSec,
			endSec: cur.ytLoopEndSec,
			volume: cur.ytMusicVolume,
			muted: musicMutedRef.current || cur.muted
		}, (snap) => {
			setMusicSnapshot(snap);
		});
		ytMusicRef.current = controller;
		if (ageConfirmedRef.current && !musicMutedRef.current && !cur.muted && (phaseRef.current === "menu" || phaseRef.current === "loading")) controller.start(true);
		return () => {
			controller.dispose();
			ytMusicRef.current = null;
		};
	}, []);
	(0, import_react.useEffect)(() => {
		ytMusicRef.current?.updateConfig({
			videoId: settings.ytMusicVideoId,
			startSec: settings.ytLoopStartSec,
			endSec: settings.ytLoopEndSec,
			volume: settings.ytMusicVolume,
			muted: musicMuted || settings.muted
		});
	}, [
		settings.ytMusicVideoId,
		settings.ytLoopStartSec,
		settings.ytLoopEndSec,
		settings.ytMusicVolume,
		settings.muted,
		musicMuted
	]);
	(0, import_react.useEffect)(() => {
		const ctrl = ytMusicRef.current;
		if (!ctrl) return;
		if ((phase === "menu" || phase === "loading") && ageConfirmed && !musicMuted && !settings.muted) ctrl.start(false);
		else if (phase === "playing") ctrl.fadeOutAndPause(1.8);
		else if (phase === "error") ctrl.pauseImmediate();
	}, [
		phase,
		ageConfirmed,
		musicMuted,
		settings.muted
	]);
	(0, import_react.useEffect)(() => {
		const onResize = () => setIsMobile(detectMobileViewport());
		window.addEventListener("resize", onResize);
		window.addEventListener("orientationchange", onResize);
		return () => {
			window.removeEventListener("resize", onResize);
			window.removeEventListener("orientationchange", onResize);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		return () => {
			if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
			disposeEngine();
		};
	}, [disposeEngine]);
	const autostartAttemptedRef = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		if (autostartAttemptedRef.current || typeof window === "undefined") return;
		autostartAttemptedRef.current = true;
		const params = new URLSearchParams(window.location.search);
		const charParam = params.get("char");
		if (charParam && isValidCharacterId(charParam)) setSettings((prev) => {
			const next = {
				...prev,
				characterId: charParam
			};
			settingsRef.current = next;
			saveUserSettings(next);
			return next;
		});
		if (params.get("autostart") === "1" && !authSessionRef.current) {
			setAgeConfirmed(true);
			ageConfirmedRef.current = true;
			try {
				window.sessionStorage.setItem(AGE_STORAGE_KEY, "1");
			} catch {}
			const guestNick = `Gracz_${Math.floor(1e3 + Math.random() * 8999)}`;
			const tryAuth = async () => {
				try {
					return await registerAccount(guestNick, "ChelmekAuto2026!");
				} catch {
					try {
						return await loginAccount(guestNick, "ChelmekAuto2026!");
					} catch {
						return await loginAccount("TestAuto_1", "ChelmekAuto2026!");
					}
				}
			};
			tryAuth().then((session) => {
				setAuthSession(session);
				authSessionRef.current = session;
				setAuthNotice(null);
				if (containerRef.current) window.setTimeout(() => {
					if (!engineRef.current && authSessionRef.current) bootEngineRef.current?.();
				}, 50);
			}).catch(() => {});
		}
	}, []);
	const bootEngineRef = (0, import_react.useRef)(null);
	const bootEngine = (0, import_react.useCallback)((overrideQuality) => {
		const container = containerRef.current;
		const session = authSessionRef.current;
		if (!container || !session) return;
		disposeEngine();
		const myBootId = bootIdRef.current;
		const curSettings = settingsRef.current;
		const qualityProfile = overrideQuality ?? curSettings.qualityProfile;
		setErrorMsg(null);
		setContextLost(false);
		setProgress(.02);
		setStatusText("Inicjalizacja silnika WebGL2 i terenu Chełmka...");
		setPhase("loading");
		if (!musicMutedRef.current && !curSettings.muted) ytMusicRef.current?.start(false);
		(async () => {
			try {
				const { ChelmekEngine: EngineClass } = await __vitePreload(async () => {
					const { ChelmekEngine: EngineClass } = await import("./chelmekEngine-CMrNx_yh.js");
					return { ChelmekEngine: EngineClass };
				}, __vite__mapDeps([11,4,5,7,8,6,10]), import.meta.url);
				if (bootIdRef.current !== myBootId) return;
				const engine = new EngineClass(container, inputRef.current, {
					onProgress: (p, label) => {
						if (bootIdRef.current !== myBootId) return;
						setProgress(Math.max(0, Math.min(1, p)));
						if (label) setStatusText(label);
					},
					onReady: (loadedWorld) => {
						if (bootIdRef.current !== myBootId) return;
						setWorld(loadedWorld);
						setEngineBooted(true);
						setProgress(1);
						setPhase("playing");
						setShowMiniPlayer(false);
						if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur?.();
						window.focus();
						engine.start();
						ytMusicRef.current?.fadeOutAndPause(1.8);
						const snap = engine.getHudSnapshot();
						if (snap) setHud(snap);
					},
					onHud: (snapshot) => {
						if (bootIdRef.current !== myBootId) return;
						setHud(snapshot);
					},
					onToast: (title, body) => {
						if (bootIdRef.current !== myBootId) return;
						showToast(title, body);
					},
					onError: (msg) => {
						if (bootIdRef.current !== myBootId) return;
						disposeEngine();
						ytMusicRef.current?.pauseImmediate();
						setErrorMsg(msg || "Nieznany błąd inicjalizacji WebGL2.");
						setPhase("error");
					},
					onContextLost: (lost) => {
						if (bootIdRef.current !== myBootId) return;
						setContextLost(lost);
						if (lost) resetInputInPlace(inputRef.current);
					},
					onAuthError: (msg) => {
						if (bootIdRef.current !== myBootId) return;
						setAuthSession(null);
						setAuthNotice(msg || "Sesja konta wygasła. Zaloguj się ponownie.");
						disposeEngine();
						setPhase("menu");
					}
				}, {
					qualityProfile,
					muted: curSettings.muted,
					lookSensitivity: curSettings.lookSensitivity,
					authToken: session.token,
					accountNick: session.user.nick,
					characterId: curSettings.characterId
				});
				engineRef.current = engine;
				engine.start();
			} catch (err) {
				if (bootIdRef.current !== myBootId) return;
				disposeEngine();
				ytMusicRef.current?.pauseImmediate();
				setErrorMsg(err instanceof Error ? err.message : "Nie udało się uruchomić silnika 3D.");
				setPhase("error");
			}
		})();
	}, [disposeEngine, showToast]);
	bootEngineRef.current = bootEngine;
	const handleConfirmAge = (0, import_react.useCallback)((withMusic) => {
		setAgeConfirmed(true);
		try {
			window.sessionStorage.setItem(AGE_STORAGE_KEY, "1");
		} catch {}
		const nextMuted = !withMusic || settingsRef.current.muted;
		setMusicMuted(nextMuted);
		musicMutedRef.current = nextMuted;
		ytMusicRef.current?.updateConfig({ muted: nextMuted });
		if (!nextMuted) ytMusicRef.current?.start(true);
	}, []);
	const handleToggleIntroMusic = (0, import_react.useCallback)(() => {
		setMusicMuted((prev) => {
			const next = !prev;
			musicMutedRef.current = next;
			const ctrl = ytMusicRef.current;
			if (ctrl) {
				ctrl.updateConfig({ muted: next || settingsRef.current.muted });
				if (!next && !settingsRef.current.muted && (phaseRef.current === "menu" || phaseRef.current === "loading")) ctrl.start(false);
			}
			return next;
		});
	}, []);
	const handleRestartMusicLoop = (0, import_react.useCallback)(() => {
		setMusicMuted(false);
		musicMutedRef.current = false;
		if (settingsRef.current.muted) setSettings((prev) => {
			const next = {
				...prev,
				muted: false
			};
			saveUserSettings(next);
			engineRef.current?.setMuted(false);
			return next;
		});
		ytMusicRef.current?.restartLoop();
	}, []);
	const handleAuthSuccess = (0, import_react.useCallback)((session) => {
		setAuthSession(session);
		setAuthNotice(null);
	}, []);
	const handleLogout = (0, import_react.useCallback)(() => {
		logoutAccount(authSessionRef.current?.token);
		setAuthSession(null);
		setAuthNotice(null);
		disposeEngine();
		setPhase("menu");
	}, [disposeEngine]);
	const handleUpdateSettings = (0, import_react.useCallback)((patch) => {
		setSettings((prev) => {
			const clampedLoop = patch.ytLoopStartSec !== void 0 || patch.ytLoopEndSec !== void 0 ? clampLoopRange(patch.ytLoopStartSec ?? prev.ytLoopStartSec, patch.ytLoopEndSec ?? prev.ytLoopEndSec) : {
				startSec: prev.ytLoopStartSec,
				endSec: prev.ytLoopEndSec
			};
			const next = {
				...prev,
				...patch,
				lookSensitivity: patch.lookSensitivity !== void 0 ? clampLookSensitivity(patch.lookSensitivity) : prev.lookSensitivity,
				ytMusicVideoId: patch.ytMusicVideoId !== void 0 && isValidYoutubeVideoId(patch.ytMusicVideoId) ? patch.ytMusicVideoId : prev.ytMusicVideoId,
				ytLoopStartSec: clampedLoop.startSec,
				ytLoopEndSec: clampedLoop.endSec,
				ytMusicVolume: patch.ytMusicVolume !== void 0 ? clampMusicVolume(patch.ytMusicVolume) : prev.ytMusicVolume
			};
			saveUserSettings(next);
			const eng = engineRef.current;
			if (eng) {
				if (patch.muted !== void 0) eng.setMuted(next.muted);
				if (patch.qualityProfile !== void 0) eng.setQualityProfile(next.qualityProfile);
				if (patch.lookSensitivity !== void 0) eng.setLookSensitivity(next.lookSensitivity);
			}
			if (patch.muted !== void 0) {
				setMusicMuted(next.muted);
				musicMutedRef.current = next.muted;
			}
			return next;
		});
	}, []);
	const handleStartOrResume = (0, import_react.useCallback)(() => {
		if (!authSessionRef.current) return;
		if (engineBooted && engineRef.current) {
			resetInputInPlace(inputRef.current);
			if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur?.();
			window.focus();
			engineRef.current.setPaused(false);
			setShowMiniPlayer(false);
			setPhase("playing");
			return;
		}
		bootEngine();
	}, [bootEngine, engineBooted]);
	const handleNewSessionChangeCharacter = (0, import_react.useCallback)(() => {
		disposeEngine();
		setPhase("menu");
	}, [disposeEngine]);
	const handleCancelLoading = (0, import_react.useCallback)(() => {
		disposeEngine();
		setPhase("menu");
	}, [disposeEngine]);
	const handleRetrySafeLow = (0, import_react.useCallback)(() => {
		handleUpdateSettings({ qualityProfile: "low" });
		bootEngine("low");
	}, [bootEngine, handleUpdateSettings]);
	const handlePauseChanged = (0, import_react.useCallback)((paused) => {
		if (paused) resetInputInPlace(inputRef.current);
		else {
			if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur?.();
			window.focus();
		}
		engineRef.current?.setPaused(paused);
	}, []);
	const handleReturnToMenu = (0, import_react.useCallback)(() => {
		if (document.pointerLockElement) try {
			document.exitPointerLock();
		} catch {}
		resetInputInPlace(inputRef.current);
		if (engineRef.current && engineBooted) engineRef.current.setPaused(true);
		setPhase("menu");
	}, [engineBooted]);
	const handleAction = (0, import_react.useCallback)(() => {
		inputRef.current.act = true;
	}, []);
	const handleCycleCamera = (0, import_react.useCallback)(() => {
		engineRef.current?.cycleCamera();
	}, []);
	const handleCycleTime = (0, import_react.useCallback)(() => {
		engineRef.current?.cycleTime();
	}, []);
	const handleSelectWeapon = (0, import_react.useCallback)((id) => {
		engineRef.current?.selectWeapon(id);
	}, []);
	const handleReload = (0, import_react.useCallback)(() => {
		engineRef.current?.reloadWeapon();
	}, []);
	const handleToggleBipod = (0, import_react.useCallback)(() => {
		engineRef.current?.toggleBipod();
	}, []);
	const handleCycleScope = (0, import_react.useCallback)(() => {
		engineRef.current?.cycleScope();
	}, []);
	const handleTeleport = (0, import_react.useCallback)((x, z, yaw, label) => {
		engineRef.current?.teleportTo(x, z, yaw, label);
	}, []);
	const handleToggleTerrainDebug = (0, import_react.useCallback)(() => {
		engineRef.current?.toggleTerrainDebug();
	}, []);
	const handleTriggerAbility = (0, import_react.useCallback)(() => {
		engineRef.current?.triggerAbility();
	}, []);
	const showTouchControls = settings.touchMode === "show" ? true : settings.touchMode === "hide" ? false : isMobile;
	const showFloatingYtDock = (phase === "menu" || phase === "loading") && ageConfirmed && musicSnapshot.mode !== "fallback" && (showMiniPlayer || musicSnapshot.mode === "autoplay_blocked" && !musicMuted && !settings.muted);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative w-full h-[100dvh] overflow-hidden bg-[#0b1014] text-[#f3ead7] select-none",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				ref: containerRef,
				className: "absolute inset-0 w-full h-full touch-none-zone",
				"aria-label": "Scena 3D Gminy Chełmek"
			}),
			phase === "playing" && hud && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
				fallback: null,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChelmekHud, {
					hud,
					toast,
					world,
					inputRef,
					isMobile,
					showTouchControls,
					settings,
					onUpdateSettings: handleUpdateSettings,
					onPauseChanged: handlePauseChanged,
					onReturnToMenu: handleReturnToMenu,
					onLogout: handleLogout,
					onAction: handleAction,
					onCycleCamera: handleCycleCamera,
					onCycleTime: handleCycleTime,
					onSelectWeapon: handleSelectWeapon,
					onReload: handleReload,
					onToggleBipod: handleToggleBipod,
					onCycleScope: handleCycleScope,
					onTeleport: handleTeleport,
					onToggleTerrainDebug: handleToggleTerrainDebug,
					onTriggerAbility: handleTriggerAbility
				})
			}),
			phase === "playing" && contextLost && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "alert",
				className: "fixed inset-0 z-40 flex items-center justify-center bg-[#07090c]/88 p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-sm w-full rounded-lg border border-[#c6a66b]/50 bg-[#0e1116] p-5 text-center space-y-3 shadow-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-lg font-bold text-[#edf0f2]",
							children: "Przerwano kontekst WebGL"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-[#9ca6b1] leading-relaxed",
							children: "Układ graficzny zresetował scenę 3D. Możesz poczekać na przywrócenie lub uruchomić ją ponownie."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col sm:flex-row gap-2 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => bootEngine(),
								className: "flex-1 min-h-[42px] rounded-md bg-[#bd453e] hover:bg-[#cf4e46] px-3 py-2 text-xs font-extrabold text-[#edf0f2] cursor-pointer",
								children: "Uruchom ponownie"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: handleRetrySafeLow,
								className: "flex-1 min-h-[42px] rounded-md border border-[#2b323b] bg-[#13171c] hover:bg-[#1d242d] px-3 py-2 text-xs font-bold text-[#d5dce2] cursor-pointer",
								children: "Profil Niska"
							})]
						})
					]
				})
			}),
			(phase === "menu" || phase === "loading") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingOverlay, {
				phase,
				progress,
				statusText,
				engineBooted,
				settings,
				authSession,
				authNotice,
				ageConfirmed,
				musicMuted,
				musicSnapshot,
				showMiniPlayer,
				onConfirmAge: handleConfirmAge,
				onToggleIntroMusic: handleToggleIntroMusic,
				onToggleMiniPlayer: () => setShowMiniPlayer((v) => !v),
				onRestartMusicLoop: handleRestartMusicLoop,
				onAuthSuccess: handleAuthSuccess,
				onLogout: handleLogout,
				onUpdateSettings: handleUpdateSettings,
				onStartOrResume: handleStartOrResume,
				onNewSessionChangeCharacter: handleNewSessionChangeCharacter,
				onCancelLoading: handleCancelLoading,
				onRetrySafeLow: handleRetrySafeLow
			}),
			phase === "error" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WebglErrorScreen, {
				errorMsg: errorMsg ?? "Nie udało się uruchomić kontekstu WebGL2.",
				onRetry: () => bootEngine(),
				onRetryLow: handleRetrySafeLow,
				onReturnToMenu: () => {
					disposeEngine();
					setErrorMsg(null);
					setPhase("menu");
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: showFloatingYtDock ? "fixed bottom-3 right-3 z-[60] w-[252px] rounded-lg border border-[#c6a66b]/45 bg-[#0e1116] shadow-2xl overflow-hidden" : "fixed -bottom-[260px] -right-[260px] w-[200px] h-[112px] opacity-0 pointer-events-none overflow-hidden",
				"aria-hidden": !showFloatingYtDock,
				children: [showFloatingYtDock && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2 px-2.5 py-1.5 border-b border-[#28303b] bg-[#13171c] text-[10.5px]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono-tabular text-[#c6a66b] font-bold truncate",
						children: musicSnapshot.mode === "autoplay_blocked" ? "Kliknij Play (YouTube)" : `YT · ${formatMusicTime(settings.ytLoopStartSec)}–${formatMusicTime(settings.ytLoopEndSec)}`
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							setShowMiniPlayer(false);
							if (musicSnapshot.mode === "autoplay_blocked") {
								setMusicMuted(true);
								musicMutedRef.current = true;
							}
						},
						"aria-label": "Ukryj podgląd YouTube",
						className: "w-6 h-6 rounded flex items-center justify-center text-[#9ca6b1] hover:text-[#edf0f2] hover:bg-[#222933] cursor-pointer",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5" })
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					ref: ytHostRef,
					className: showFloatingYtDock ? "w-full aspect-video bg-black" : "w-[200px] h-[112px]"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfflineIndicator, {})
		]
	});
}
// src/main.tsx
(0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime.jsx)(App, {}));
export { Users as $, GitBranch as A, Rocket as B, Cpu as C, Eye as D, ExternalLink as E, Map$1 as F, ShieldAlert as G, RotateCw as H, MapPin as I, Square as J, SlidersHorizontal as K, Maximize2 as L, Layers as M, Lightbulb as N, EyeOff as O, LogOut as P, UserCheck as Q, Play as R, Copy as S, Database as T, Settings as U, RotateCcw as V, Shield as W, Sun as X, Star as Y, Terminal as Z, ChevronDown as _, getGlbLoadStatus as a, Zap as at, ChevronUp as b, subscribeGlbLoadStatus as c, normalizeCharacterId as d, Volume2 as et, isStaticHost as f, Check as g, Camera as h, createGlbCharacterRig as i, X as it, Heart as j, Gauge as k, detectSoftwareWebGL as l, ArrowRightLeft as m, PROFILE_SPECS as n, Wifi as nt, preloadCharacterGlb as o, ZoomIn as ot, resolvePublicAssetUrl as p, Sparkles as q, QUALITY_PROFILE_OPTIONS as r, WifiOff as rt, retryCharacterGlb as s, __vitePreload as t, VolumeX as tt, CHARACTER_SPECS as u, ChevronLeft as v, Crosshair as w, Compass as x, ChevronRight as y, RefreshCw as z };
