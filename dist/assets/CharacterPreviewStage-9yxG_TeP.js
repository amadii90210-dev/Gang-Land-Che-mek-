import { r as require_react, t as require_jsx_runtime } from "./react-vendor-GgLRPc-F.js";
import { Ct as PlaneGeometry, E as DirectionalLight, Ft as SRGBColorSpace, I as HemisphereLight, Lt as Scene, M as FogExp2, P as Group, Pt as RingGeometry, St as PerspectiveCamera, Zt as TorusGeometry, b as CylinderGeometry, ct as MeshBasicMaterial, f as CanvasTexture, g as Color, it as MathUtils, l as BoxGeometry, m as CircleGeometry, pt as MeshStandardMaterial, r as WebGLRenderer, rn as Vector3, st as Mesh, t as PMREMGenerator, wt as PointLight } from "./three-core-NqyHJwaY.js";
import { p as RoomEnvironment } from "./three-extras-CckFTcYd.js";
import { B as Rocket, L as Maximize2, V as RotateCcw, W as Shield, a as getGlbLoadStatus, c as subscribeGlbLoadStatus, l as detectSoftwareWebGL, o as preloadCharacterGlb, ot as ZoomIn, q as Sparkles, s as retryCharacterGlb, u as CHARACTER_SPECS } from "./index-DwlxFq4P.js";
import { n as buildEntityTextures, o as createPlayableCharacterRig } from "./chelmekTextures-DqkrjkOo.js";
// src/components/CharacterPreviewStage.tsx
var import_react = require_react();
var import_jsx_runtime = require_jsx_runtime();
var HERO_YAW = .36;
var HERO_PITCH = .14;
function CharacterPreviewStage({ characterId }) {
	const mountRef = (0, import_react.useRef)(null);
	const [zoomMode, setZoomMode] = (0, import_react.useState)("full");
	const [flightPreview, setFlightPreview] = (0, import_react.useState)(false);
	const [unibeamPreview, setUnibeamPreview] = (0, import_react.useState)(false);
	const [resetSeq, setResetSeq] = (0, import_react.useState)(0);
	const [webglUnavailable, setWebglUnavailable] = (0, import_react.useState)(false);
	const [modelStatus, setModelStatus] = (0, import_react.useState)(() => characterId === "ironman" ? "loaded" : getGlbLoadStatus(characterId));
	const charIdRef = (0, import_react.useRef)(characterId);
	const zoomRef = (0, import_react.useRef)(zoomMode);
	const flightRef = (0, import_react.useRef)(flightPreview);
	const unibeamRef = (0, import_react.useRef)(unibeamPreview);
	const resetSeqRef = (0, import_react.useRef)(resetSeq);
	charIdRef.current = characterId;
	zoomRef.current = zoomMode;
	flightRef.current = characterId === "ironman" || characterId === "neo" ? flightPreview : false;
	unibeamRef.current = unibeamPreview;
	resetSeqRef.current = resetSeq;
	(0, import_react.useEffect)(() => {
		setFlightPreview(false);
		setUnibeamPreview(false);
		if (characterId === "neo" || characterId === "wonderwoman") {
			setModelStatus(getGlbLoadStatus(characterId));
			const unsub = subscribeGlbLoadStatus(characterId, setModelStatus);
			preloadCharacterGlb(characterId);
			return unsub;
		}
		setModelStatus("loaded");
	}, [characterId]);
	(0, import_react.useEffect)(() => {
		const container = mountRef.current;
		if (!container) return;
		preloadCharacterGlb("neo");
		preloadCharacterGlb("wonderwoman");
		let disposed = false;
		let rafId = 0;
		let swTimer = null;
		let renderer = null;
		let entityTex = null;
		let pmrem = null;
		let envRT = null;
		const rigCache = /* @__PURE__ */ new Map();
		const ownedGeos = [];
		const ownedMats = [];
		const isSw = detectSoftwareWebGL();
		const reducedMotion = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		try {
			renderer = new WebGLRenderer({
				antialias: !isSw,
				alpha: false,
				depth: true,
				powerPreference: isSw ? "default" : "high-performance",
				failIfMajorPerformanceCaveat: false
			});
		} catch {
			setWebglUnavailable(true);
			return;
		}
		const gl = renderer.getContext();
		if (!gl || gl.isContextLost()) {
			renderer.dispose();
			setWebglUnavailable(true);
			return;
		}
		renderer.setPixelRatio(isSw ? 1 : Math.min(window.devicePixelRatio || 1, 2));
		renderer.outputColorSpace = SRGBColorSpace;
		renderer.toneMapping = 4;
		renderer.toneMappingExposure = 1.03;
		renderer.shadowMap.enabled = !isSw;
		if (!isSw) renderer.shadowMap.type = 1;
		const initW = Math.max(120, container.clientWidth || 560);
		const initH = Math.max(120, container.clientHeight || 480);
		renderer.setSize(initW, initH, false);
		renderer.domElement.style.display = "block";
		renderer.domElement.style.width = "100%";
		renderer.domElement.style.height = "100%";
		renderer.domElement.style.touchAction = "none";
		container.appendChild(renderer.domElement);
		const onContextLost = (e) => {
			e.preventDefault();
			if (renderer) renderer.debug.checkShaderErrors = false;
			if (!disposed) setWebglUnavailable(true);
		};
		const onContextRestored = () => {
			if (renderer) renderer.debug.checkShaderErrors = true;
			if (!disposed) setWebglUnavailable(false);
		};
		renderer.domElement.addEventListener("webglcontextlost", onContextLost, false);
		renderer.domElement.addEventListener("webglcontextrestored", onContextRestored, false);
		const scene = new Scene();
		scene.background = new Color("#0a0c10");
		scene.fog = new FogExp2("#0a0c10", .068);
		try {
			pmrem = new PMREMGenerator(renderer);
			const roomEnv = new RoomEnvironment();
			envRT = pmrem.fromScene(roomEnv, .055);
			scene.environment = envRT.texture;
			scene.environmentIntensity = .96;
			roomEnv.dispose();
		} catch {}
		const camera = new PerspectiveCamera(36, initW / initH, .1, 55);
		camera.position.set(0, 1.35, 3.2);
		const hemi = new HemisphereLight("#adc3db", "#11161e", .58);
		scene.add(hemi);
		const keyLight = new DirectionalLight("#fff1da", 2.08);
		keyLight.position.set(3.4, 5.2, 4);
		if (!isSw) {
			keyLight.castShadow = true;
			keyLight.shadow.mapSize.set(1024, 1024);
			keyLight.shadow.camera.near = .8;
			keyLight.shadow.camera.far = 16;
			keyLight.shadow.camera.left = -3.8;
			keyLight.shadow.camera.right = 3.8;
			keyLight.shadow.camera.top = 3.8;
			keyLight.shadow.camera.bottom = -3.8;
			keyLight.shadow.bias = -5e-4;
			keyLight.shadow.normalBias = .02;
		}
		scene.add(keyLight);
		const rimLight = new DirectionalLight("#84c0ed", 2.28);
		rimLight.position.set(-3.8, 3.6, -3.2);
		scene.add(rimLight);
		const frontFill = new DirectionalLight("#cbd8e6", .46);
		frontFill.position.set(-1.6, 2.2, 3.4);
		scene.add(frontFill);
		const accentPoint = new PointLight("#bd453e", .62, 7.2, 1.75);
		accentPoint.position.set(2, .72, -1.75);
		scene.add(accentPoint);
		const floorGeo = new CircleGeometry(6.8, 64);
		floorGeo.rotateX(-Math.PI / 2);
		const floorAlphaCanvas = document.createElement("canvas");
		floorAlphaCanvas.width = 256;
		floorAlphaCanvas.height = 256;
		const fctx = floorAlphaCanvas.getContext("2d");
		if (fctx) {
			const fgrad = fctx.createRadialGradient(128, 128, 12, 128, 128, 126);
			fgrad.addColorStop(0, "#ffffff");
			fgrad.addColorStop(.32, "#c8c8c8");
			fgrad.addColorStop(.68, "#383838");
			fgrad.addColorStop(1, "#000000");
			fctx.fillStyle = fgrad;
			fctx.fillRect(0, 0, 256, 256);
		}
		const floorAlphaTex = new CanvasTexture(floorAlphaCanvas);
		floorAlphaTex.colorSpace = "";
		const floorMat = new MeshStandardMaterial({
			color: "#0e1217",
			alphaMap: floorAlphaTex,
			transparent: true,
			depthWrite: false,
			roughness: .84,
			metalness: .14
		});
		ownedGeos.push(floorGeo);
		ownedMats.push(floorMat);
		const floorMesh = new Mesh(floorGeo, floorMat);
		floorMesh.position.y = -.14;
		floorMesh.receiveShadow = !isSw;
		scene.add(floorMesh);
		const plinthGroup = new Group();
		const baseGeo = new CylinderGeometry(1.18, 1.32, .14, 56);
		const baseMat = new MeshStandardMaterial({
			color: "#151920",
			roughness: .68,
			metalness: .34
		});
		ownedGeos.push(baseGeo);
		ownedMats.push(baseMat);
		const baseMesh = new Mesh(baseGeo, baseMat);
		baseMesh.position.y = -.07;
		baseMesh.receiveShadow = !isSw;
		plinthGroup.add(baseMesh);
		const innerTopGeo = new CylinderGeometry(1.06, 1.06, .01, 56);
		const innerTopMat = new MeshStandardMaterial({
			color: "#11151b",
			roughness: .56,
			metalness: .25
		});
		ownedGeos.push(innerTopGeo);
		ownedMats.push(innerTopMat);
		const innerTop = new Mesh(innerTopGeo, innerTopMat);
		innerTop.position.y = -.002;
		innerTop.receiveShadow = !isSw;
		plinthGroup.add(innerTop);
		const rimRingGeo = new TorusGeometry(1.18, .01, 10, 64);
		rimRingGeo.rotateX(Math.PI / 2);
		const rimRingMat = new MeshStandardMaterial({
			color: "#3c4550",
			roughness: .38,
			metalness: .72
		});
		ownedGeos.push(rimRingGeo);
		ownedMats.push(rimRingMat);
		const rimRing = new Mesh(rimRingGeo, rimRingMat);
		rimRing.position.y = -.001;
		plinthGroup.add(rimRing);
		const accentRingGeo = new RingGeometry(.955, .972, 64);
		accentRingGeo.rotateX(-Math.PI / 2);
		const accentRingMat = new MeshBasicMaterial({
			color: new Color(CHARACTER_SPECS[charIdRef.current].accentHex),
			transparent: true,
			opacity: .78
		});
		ownedGeos.push(accentRingGeo);
		ownedMats.push(accentRingMat);
		const accentRing = new Mesh(accentRingGeo, accentRingMat);
		accentRing.position.y = .004;
		plinthGroup.add(accentRing);
		const tickGeo = new BoxGeometry(.018, .006, .09);
		const tickMat = new MeshStandardMaterial({
			color: "#5a6674",
			roughness: .45,
			metalness: .65
		});
		ownedGeos.push(tickGeo);
		ownedMats.push(tickMat);
		for (let i = 0; i < 8; i++) {
			const a = i / 8 * Math.PI * 2;
			const tick = new Mesh(tickGeo, tickMat);
			tick.position.set(Math.sin(a) * 1.11, .002, Math.cos(a) * 1.11);
			tick.rotation.y = a;
			plinthGroup.add(tick);
		}
		scene.add(plinthGroup);
		const backdropGeo = new PlaneGeometry(8.8, 8.8);
		const backdropCanvas = document.createElement("canvas");
		backdropCanvas.width = 256;
		backdropCanvas.height = 256;
		const bctx = backdropCanvas.getContext("2d");
		if (bctx) {
			const grad = bctx.createRadialGradient(128, 128, 8, 128, 128, 126);
			grad.addColorStop(0, "rgba(131,152,168,0.14)");
			grad.addColorStop(.55, "rgba(38,45,54,0.05)");
			grad.addColorStop(1, "rgba(10,12,16,0)");
			bctx.fillStyle = grad;
			bctx.fillRect(0, 0, 256, 256);
		}
		const backdropTex = new CanvasTexture(backdropCanvas);
		backdropTex.colorSpace = SRGBColorSpace;
		const backdropMat = new MeshBasicMaterial({
			map: backdropTex,
			transparent: true,
			depthWrite: false
		});
		ownedGeos.push(backdropGeo);
		ownedMats.push(backdropMat);
		const backdropMesh = new Mesh(backdropGeo, backdropMat);
		backdropMesh.position.set(0, 1.55, -5.6);
		scene.add(backdropMesh);
		const maxAniso = isSw ? 1 : Math.min(4, renderer.capabilities.getMaxAnisotropy());
		entityTex = buildEntityTextures(maxAniso);
		const sharedUniforms = {
			time: { value: 0 },
			night: { value: .25 },
			wind: { value: .18 },
			sunDir: { value: new Vector3(.5, .78, .58).normalize() }
		};
		const rigRoot = new Group();
		scene.add(rigRoot);
		const ensureRig = (id) => {
			const existing = rigCache.get(id);
			if (existing) return existing;
			const rig = createPlayableCharacterRig(id, entityTex, sharedUniforms);
			rig.g.traverse((obj) => {
				if (obj.isMesh) {
					obj.castShadow = !isSw;
					obj.receiveShadow = !isSw;
				}
			});
			rig.g.visible = false;
			rigRoot.add(rig.g);
			rigCache.set(id, rig);
			return rig;
		};
		let activeCharId = charIdRef.current;
		let activeRig = ensureRig(activeCharId);
		activeRig.g.visible = true;
		let targetYaw = HERO_YAW;
		let curYaw = HERO_YAW;
		let targetPitch = HERO_PITCH;
		let curPitch = HERO_PITCH;
		let autoRotate = !isSw && !reducedMotion;
		let dragging = false;
		let activePointerId = -1;
		let lastX = 0;
		let lastY = 0;
		let seenResetSeq = resetSeqRef.current;
		const initSpec = CHARACTER_SPECS[activeCharId];
		let curDist = initSpec.previewFullDist;
		let curTargetY = initSpec.previewFullY;
		let curFlightMix = 0;
		let curUnibeamMix = 0;
		const targetAccent = new Color(initSpec.accentHex);
		const lookTarget = new Vector3(0, curTargetY, 0);
		const eyeLookVec = new Vector3(0, 1.55, 4);
		const onPointerDown = (e) => {
			if (e.button !== 0 && e.pointerType === "mouse") return;
			dragging = true;
			activePointerId = e.pointerId;
			lastX = e.clientX;
			lastY = e.clientY;
			autoRotate = false;
			try {
				renderer?.domElement.setPointerCapture(e.pointerId);
			} catch {}
		};
		const onPointerMove = (e) => {
			if (!dragging || e.pointerId !== activePointerId) return;
			const dx = e.clientX - lastX;
			const dy = e.clientY - lastY;
			lastX = e.clientX;
			lastY = e.clientY;
			targetYaw += dx * .0095;
			targetPitch = Math.max(-.14, Math.min(.46, targetPitch + dy * .0055));
		};
		const endDrag = (e) => {
			if (e.pointerId !== activePointerId) return;
			dragging = false;
			activePointerId = -1;
			try {
				renderer?.domElement.releasePointerCapture(e.pointerId);
			} catch {}
		};
		const dom = renderer.domElement;
		dom.addEventListener("pointerdown", onPointerDown);
		dom.addEventListener("pointermove", onPointerMove);
		dom.addEventListener("pointerup", endDrag);
		dom.addEventListener("pointercancel", endDrag);
		const handleResize = () => {
			if (!renderer || disposed) return;
			const w = Math.max(120, container.clientWidth);
			const h = Math.max(120, container.clientHeight);
			camera.aspect = w / h;
			camera.updateProjectionMatrix();
			renderer.setSize(w, h, false);
		};
		const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(handleResize) : null;
		ro?.observe(container);
		window.addEventListener("resize", handleResize);
		const scheduleNextSw = (cb) => {
			if (disposed || !renderer) return;
			const gl2 = renderer.getContext();
			if (typeof WebGL2RenderingContext !== "undefined" && gl2 instanceof WebGL2RenderingContext) {
				const sync = gl2.fenceSync(gl2.SYNC_GPU_COMMANDS_COMPLETE, 0);
				if (sync) {
					gl2.flush();
					const poll = () => {
						if (disposed) {
							gl2.deleteSync(sync);
							return;
						}
						if (gl2.clientWaitSync(sync, 0, 0) === gl2.TIMEOUT_EXPIRED) {
							swTimer = window.setTimeout(poll, 16);
							return;
						}
						gl2.deleteSync(sync);
						swTimer = window.setTimeout(cb, 95);
					};
					swTimer = window.setTimeout(poll, 16);
					return;
				}
			}
			swTimer = window.setTimeout(cb, 110);
		};
		let lastNow = performance.now();
		let elapsed = 0;
		const renderFrame = () => {
			if (disposed || !renderer || renderer.getContext().isContextLost()) return;
			const now = performance.now();
			const dt = Math.min(.05, Math.max(.001, (now - lastNow) / 1e3));
			lastNow = now;
			elapsed += dt;
			sharedUniforms.time.value = elapsed;
			const desiredId = charIdRef.current;
			if (desiredId !== activeCharId) {
				activeRig.g.visible = false;
				activeCharId = desiredId;
				activeRig = ensureRig(activeCharId);
				activeRig.g.visible = true;
				targetAccent.set(CHARACTER_SPECS[activeCharId].accentHex);
				targetYaw = HERO_YAW;
				targetPitch = HERO_PITCH;
				if (!isSw && !reducedMotion) autoRotate = true;
			}
			if (resetSeqRef.current !== seenResetSeq) {
				seenResetSeq = resetSeqRef.current;
				targetYaw = HERO_YAW;
				targetPitch = HERO_PITCH;
				if (!isSw && !reducedMotion) autoRotate = true;
			}
			if (autoRotate && !dragging) targetYaw += dt * .22;
			curYaw = MathUtils.damp(curYaw, targetYaw, 10, dt);
			curPitch = MathUtils.damp(curPitch, targetPitch, 10, dt);
			const spec = CHARACTER_SPECS[activeCharId];
			const wantFlight = (activeCharId === "ironman" || activeCharId === "neo") && flightRef.current;
			const targetFlight = wantFlight ? 1 : 0;
			curFlightMix = MathUtils.damp(curFlightMix, targetFlight, wantFlight ? 4.8 : 5.2, dt);
			if (Math.abs(curFlightMix - targetFlight) < .002) curFlightMix = targetFlight;
			const targetUnibeam = unibeamRef.current ? 1 : 0;
			curUnibeamMix = MathUtils.damp(curUnibeamMix, targetUnibeam, 7.5, dt);
			if (Math.abs(curUnibeamMix - targetUnibeam) < .002) curUnibeamMix = targetUnibeam;
			let goalDist = zoomRef.current === "close" ? spec.previewCloseDist : spec.previewFullDist;
			let goalY = zoomRef.current === "close" ? spec.previewCloseY : spec.previewFullY;
			if ((activeCharId === "ironman" || activeCharId === "neo") && curFlightMix > .02) {
				const flightDist = zoomRef.current === "close" ? 2.15 : 4.25;
				const flightY = zoomRef.current === "close" ? 1.55 : 1.25;
				goalDist = MathUtils.lerp(goalDist, flightDist, curFlightMix);
				goalY = MathUtils.lerp(goalY, flightY, curFlightMix);
			}
			const aspect = Math.max(.55, camera.aspect);
			const minAspect = .92;
			const aspectBoost = aspect < minAspect ? 1 + (minAspect - aspect) * .68 : 1;
			curDist = MathUtils.damp(curDist, goalDist * aspectBoost, 7.5, dt);
			curTargetY = MathUtils.damp(curTargetY, goalY, 7.5, dt);
			const cp = Math.cos(curPitch);
			const sp = Math.sin(curPitch);
			camera.position.set(0, curTargetY + sp * curDist, cp * curDist);
			lookTarget.set(0, curTargetY, 0);
			camera.lookAt(lookTarget);
			rigRoot.rotation.y = curYaw;
			plinthGroup.rotation.y = curYaw;
			if (activeCharId === "ironman") {
				const hoverLift = .38 + Math.sin(elapsed * 2.5) * .05;
				activeRig.g.position.set(0, curFlightMix * hoverLift, 0);
				activeRig.g.rotation.set(0, 0, 0);
				activeRig.setFlightState?.(curFlightMix, .06, Math.sin(elapsed * 1.4) * .08, curFlightMix * .32, curFlightMix * .55, elapsed);
				const repulse = wantFlight ? .46 + .14 * Math.sin(elapsed * 6) : 0;
				activeRig.setRepulsorFx?.(repulse, repulse, curUnibeamMix * 1.05, elapsed);
				activeRig.pose(0, 0, 0, elapsed, 0, 0, 0, 0, 0);
				accentPoint.intensity = MathUtils.damp(accentPoint.intensity, .62 + curFlightMix * .85 + curUnibeamMix * 1, 6, dt);
			} else if (activeCharId === "neo") {
				const hoverLift = .36 + Math.sin(elapsed * 2.4) * .05;
				activeRig.g.position.set(0, curFlightMix * hoverLift, 0);
				activeRig.g.rotation.set(0, 0, 0);
				activeRig.setAirborneState?.({
					vy: 0,
					agl: curFlightMix * 1.8,
					isFlying: curFlightMix > .12,
					windup: 0,
					pitchRad: .08 * curFlightMix,
					bankRad: Math.sin(elapsed * 1.3) * .12 * curFlightMix,
					speedNorm: curFlightMix * .48,
					time: elapsed
				});
				activeRig.pose(0, 0, 0, elapsed, 0, 0, 0, 0, 0, void 0, eyeLookVec, 0);
				activeRig.setAbilityFx?.(curFlightMix * .75 + curUnibeamMix * .85, elapsed);
				accentPoint.intensity = MathUtils.damp(accentPoint.intensity, .62 + curFlightMix * .7 + curUnibeamMix * .8, 6, dt);
			} else {
				const sprintPreviewMix = curUnibeamMix;
				activeRig.g.position.set(0, 0, 0);
				activeRig.g.rotation.z = 0;
				activeRig.setAirborneState?.({
					vy: 0,
					agl: 0,
					isFlying: false,
					windup: 0,
					pitchRad: 0,
					bankRad: 0,
					speedNorm: sprintPreviewMix,
					time: elapsed
				});
				activeRig.pose(elapsed * 7.2 * sprintPreviewMix, sprintPreviewMix, sprintPreviewMix, elapsed, 0, 0, 0, 0, 0, void 0, eyeLookVec, sprintPreviewMix);
				activeRig.setAbilityFx?.(sprintPreviewMix, elapsed);
				accentPoint.intensity = MathUtils.damp(accentPoint.intensity, .62 + sprintPreviewMix * .95, 6, dt);
			}
			accentRingMat.color.lerp(targetAccent, Math.min(1, dt * 8));
			accentPoint.color.lerp(targetAccent, Math.min(1, dt * 8));
			backdropMesh.lookAt(camera.position);
			renderer.render(scene, camera);
			if (isSw) scheduleNextSw(renderFrame);
			else rafId = window.requestAnimationFrame(renderFrame);
		};
		renderFrame();
		return () => {
			disposed = true;
			if (rafId) window.cancelAnimationFrame(rafId);
			if (swTimer !== null) window.clearTimeout(swTimer);
			ro?.disconnect();
			window.removeEventListener("resize", handleResize);
			dom.removeEventListener("pointerdown", onPointerDown);
			dom.removeEventListener("pointermove", onPointerMove);
			dom.removeEventListener("pointerup", endDrag);
			dom.removeEventListener("pointercancel", endDrag);
			dom.removeEventListener("webglcontextlost", onContextLost);
			dom.removeEventListener("webglcontextrestored", onContextRestored);
			for (const rig of rigCache.values()) {
				rigRoot.remove(rig.g);
				rig.dispose?.();
			}
			rigCache.clear();
			for (const geo of ownedGeos) geo.dispose();
			for (const mat of ownedMats) mat.dispose();
			floorAlphaTex.dispose();
			backdropTex.dispose();
			entityTex?.dispose();
			envRT?.dispose();
			pmrem?.dispose();
			renderer?.dispose();
			try {
				renderer?.forceContextLoss();
			} catch {}
			if (dom.parentNode === container) container.removeChild(dom);
		};
	}, []);
	const spec = CHARACTER_SPECS[characterId];
	const isIronMan = characterId === "ironman";
	const isNeo = characterId === "neo";
	const isWonderWoman = characterId === "wonderwoman";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-testid": "character-preview-stage",
		className: "relative w-full h-full min-h-[340px] sm:min-h-[420px] lg:min-h-0 rounded-lg border border-[#2b323b] bg-[#0b0d10] overflow-hidden select-none",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				ref: mountRef,
				className: "w-full h-full cursor-grab active:cursor-grabbing",
				"aria-label": `Obrotowy podgląd 3D postaci ${spec.name}`
			}),
			webglUnavailable && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-[#0d1014]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-16 h-16 rounded-lg border border-[#2b323b] bg-[#13171c] flex items-center justify-center mb-3 text-[#c6a66b] font-display text-2xl font-bold",
						children: spec.indexLabel
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-display text-xl font-bold text-[#edf0f2]",
						children: spec.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs text-[#c6a66b] mt-0.5",
						children: spec.role
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-[#9ca6b1] max-w-xs mt-3 leading-relaxed",
						children: "Podgląd 3D w menu wymaga aktywnego WebGL. Możesz nadal wybrać postać i uruchomić grę."
					})
				]
			}),
			!webglUnavailable && (isNeo || isWonderWoman) && modelStatus === "loading" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "status",
				"data-testid": "preview-model-loading",
				className: "pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center px-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "inline-flex items-center gap-2 rounded-lg border border-[#2b323b] bg-[#0b0d10]/85 px-3.5 py-2 text-xs font-medium text-[#d4dce5] shadow-lg",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "h-3.5 w-3.5 rounded-full border-2 border-[#c6a66b] border-t-transparent animate-spin",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						"Ładowanie modelu 3D (",
						spec.name,
						")…"
					] })]
				})
			}),
			!webglUnavailable && (isNeo || isWonderWoman) && modelStatus === "error" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-testid": "preview-model-error",
				className: "absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-[#0b0d10]/80",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs font-medium text-[#fca5a5] max-w-xs",
					children: [
						"Nie udało się pobrać modelu 3D postaci ",
						spec.name,
						"."
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => void retryCharacterGlb(characterId),
					className: "mt-3 min-h-[38px] px-3.5 py-1.5 rounded-md border border-[#c6a66b]/60 bg-[#181d24] text-xs font-semibold text-[#f3ead7] hover:bg-[#222832] transition cursor-pointer",
					children: "Ponów ładowanie"
				})]
			}),
			!webglUnavailable && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pointer-events-none absolute inset-x-3 top-3 flex items-start justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-[11px] font-medium tracking-wide text-[#9ca6b1] bg-[#0b0d10]/85 px-2.5 py-1 rounded border border-[#2b323b] shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "sm:hidden",
						children: "Obróć 360°"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "hidden sm:inline",
						children: "Przeciągnij, aby obrócić 360°"
					})]
				}), (isIronMan || isNeo || isWonderWoman) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-[11px] font-mono-tabular uppercase tracking-wider bg-[#0b0d10]/85 px-2.5 py-1 rounded border border-[#2b323b] text-right truncate max-w-[64%]",
					style: { color: spec.accentHex },
					children: isIronMan ? flightPreview ? "Mark VII · Tryb Lotu" : "Mark VII · Pancerz" : isNeo ? flightPreview ? "Matrix · Tryb Lotu" : "Wybraniec · Gotowość" : unibeamPreview ? "Amazonka · Super Sprint" : "Amazonka · Postawa"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute inset-x-0 bottom-0 p-3 flex flex-wrap items-center justify-between gap-2 pointer-events-none bg-gradient-to-t from-[#0b0d10] via-[#0b0d10]/70 to-transparent",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pointer-events-auto inline-flex items-center rounded-md border border-[#2b323b] bg-[#13171c] overflow-hidden",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"data-testid": "preview-zoom-full",
							onClick: () => setZoomMode("full"),
							"aria-pressed": zoomMode === "full",
							className: `min-h-[40px] px-3 py-1.5 inline-flex items-center gap-1.5 text-xs font-semibold transition cursor-pointer focus-visible:outline-2 focus-visible:outline-[#edf0f2] ${zoomMode === "full" ? "bg-[#222830] text-[#edf0f2]" : "text-[#9ca6b1] hover:text-[#edf0f2] hover:bg-[#191e24]"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize2, { className: "w-3.5 h-3.5" }), "Sylwetka"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							className: "w-px h-5 bg-[#2b323b]"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"data-testid": "preview-zoom-close",
							onClick: () => setZoomMode("close"),
							"aria-pressed": zoomMode === "close",
							className: `min-h-[40px] px-3 py-1.5 inline-flex items-center gap-1.5 text-xs font-semibold transition cursor-pointer focus-visible:outline-2 focus-visible:outline-[#edf0f2] ${zoomMode === "close" ? "bg-[#222830] text-[#edf0f2]" : "text-[#9ca6b1] hover:text-[#edf0f2] hover:bg-[#191e24]"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomIn, { className: "w-3.5 h-3.5" }), "Zbliżenie"]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pointer-events-auto flex items-center gap-2",
					children: [
						(isIronMan || isNeo) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center rounded-md border border-[#f59e0b]/55 bg-[#13171c] overflow-hidden",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"data-testid": "preview-mode-ground",
									onClick: () => setFlightPreview(false),
									"aria-pressed": !flightPreview,
									className: `min-h-[40px] px-3 py-1.5 inline-flex items-center gap-1.5 text-xs font-semibold transition cursor-pointer focus-visible:outline-2 focus-visible:outline-[#edf0f2] ${!flightPreview ? isNeo ? "bg-[#15803d] text-[#edf0f2]" : "bg-[#bd453e] text-[#edf0f2]" : "text-[#9ca6b1] hover:text-[#edf0f2] hover:bg-[#191e24]"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "w-3.5 h-3.5" }), isNeo ? "Pieszo" : "Pancerz"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									className: "w-px h-5 bg-[#2b323b]"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"data-testid": "preview-mode-flight",
									onClick: () => setFlightPreview(true),
									"aria-pressed": flightPreview,
									className: `min-h-[40px] px-3 py-1.5 inline-flex items-center gap-1.5 text-xs font-semibold transition cursor-pointer focus-visible:outline-2 focus-visible:outline-[#edf0f2] ${flightPreview ? isNeo ? "bg-[#15803d] text-[#edf0f2]" : "bg-[#bd453e] text-[#edf0f2]" : "text-[#9ca6b1] hover:text-[#edf0f2] hover:bg-[#191e24]"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rocket, { className: "w-3.5 h-3.5" }), "Lot"]
								})
							]
						}),
						isIronMan && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"data-testid": "preview-unibeam-toggle",
							onClick: () => setUnibeamPreview((u) => !u),
							"aria-pressed": unibeamPreview,
							className: `min-h-[40px] px-3 py-1.5 rounded-md border text-xs font-semibold inline-flex items-center gap-1.5 transition cursor-pointer focus-visible:outline-2 focus-visible:outline-[#edf0f2] ${unibeamPreview ? "border-[#38bdf8]/80 bg-[#0c2738] text-[#7dd3fc]" : "border-[#2b323b] bg-[#13171c] text-[#9ca6b1] hover:text-[#edf0f2] hover:bg-[#191e24]"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5" }),
								"Reaktor: ",
								unibeamPreview ? "MAX" : "CZUW."
							]
						}),
						isWonderWoman && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"data-testid": "preview-sprint-toggle",
							onClick: () => setUnibeamPreview((u) => !u),
							"aria-pressed": unibeamPreview,
							className: `min-h-[40px] px-3 py-1.5 rounded-md border text-xs font-semibold inline-flex items-center gap-1.5 transition cursor-pointer focus-visible:outline-2 focus-visible:outline-[#edf0f2] ${unibeamPreview ? "border-[#f59e0b]/80 bg-[#3a2608] text-[#fde68a]" : "border-[#2b323b] bg-[#13171c] text-[#9ca6b1] hover:text-[#edf0f2] hover:bg-[#191e24]"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5" }), unibeamPreview ? "Super Sprint: ON" : "Super Sprint"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"data-testid": "preview-reset-btn",
							onClick: () => {
								setZoomMode("full");
								setResetSeq((n) => n + 1);
							},
							"aria-label": "Resetuj kąt kamery",
							className: "min-h-[40px] px-3 py-1.5 rounded-md border border-[#2b323b] bg-[#13171c] text-xs font-semibold text-[#9ca6b1] hover:text-[#edf0f2] hover:bg-[#191e24] inline-flex items-center gap-1.5 transition cursor-pointer focus-visible:outline-2 focus-visible:outline-[#edf0f2]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden sm:inline",
								children: "Reset"
							})]
						})
					]
				})]
			})
		]
	});
}
export { CharacterPreviewStage };
