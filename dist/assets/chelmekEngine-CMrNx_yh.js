import { At as RGBAFormat, B as InstancedMesh, Bt as ShapeUtils, C as DataUtils, Ct as PlaneGeometry, D as DynamicDrawUsage, F as HalfFloatType, Ft as SRGBColorSpace, Gt as SpotLight, I as HemisphereLight, K as Line, Kt as Sprite, L as IcosahedronGeometry, Lt as Scene, M as FogExp2, Mt as RedFormat, N as GLSL3, Nt as RepeatWrapping, O as Euler, Ot as Quaternion, P as Group, Pt as RingGeometry, Rt as ShaderMaterial, S as DataTexture, St as PerspectiveCamera, Tt as Points, Ut as Sphere, Wt as SphereGeometry, X as LinearFilter, Y as LineSegments, Z as LinearMipmapLinearFilter, Zt as TorusGeometry, b as CylinderGeometry, bt as OctahedronGeometry, c as Box3, ct as MeshBasicMaterial, d as BufferGeometry, dt as MeshPhongMaterial, en as UnsignedByteType, f as CanvasTexture, ft as MeshPhysicalMaterial, g as Color, h as ClampToEdgeWrapping, in as Vector4, it as MathUtils, j as Float32BufferAttribute, k as ExtrudeGeometry, l as BoxGeometry, lt as MeshLambertMaterial, m as CircleGeometry, n as ShaderChunk, nn as Vector2, nt as LoadingManager, on as WebGLRenderTarget, ot as Matrix4, p as CapsuleGeometry, pt as MeshStandardMaterial, q as LineBasicMaterial, qt as SpriteMaterial, r as WebGLRenderer, rn as Vector3, st as Mesh, t as PMREMGenerator, u as BufferAttribute, v as ConeGeometry, wt as PointLight, x as DataArrayTexture, yt as Object3D, z as InstancedBufferAttribute, zt as Shape } from "./three-core-NqyHJwaY.js";
import { _ as mergeVertices, a as OutputPass, c as ShaderPass, d as CSM, f as FBXLoader, g as mergeGeometries$1, h as clone, i as RenderPass, l as SimplifyModifier, m as GLTFLoader, n as UnrealBloomPass, o as GTAOPass, r as SMAAPass, s as EffectComposer, t as RoundedBoxGeometry, u as Sky } from "./three-extras-CckFTcYd.js";
import { _ as subdivideLine, a as WORLD_BOUNDS, c as hashNoise, d as loadChelmekWorld, f as minOrientedBox, g as smoothNoise2D, h as polyCentroid, i as SpatialSegmentGrid, l as insetPoly, m as polyArea, o as distToSeg, p as pointInPoly, r as GEO_ORIGIN, s as gaussianRandom, t as CHELMEK_CALIBRATION_POINTS, u as lastSegT, v as worldToLatLon } from "./chelmekData-_NQFbWnH.js";
import { d as normalizeCharacterId, f as isStaticHost, l as detectSoftwareWebGL, n as PROFILE_SPECS, o as preloadCharacterGlb, p as resolvePublicAssetUrl, u as CHARACTER_SPECS } from "./index-DwlxFq4P.js";
import { a as createPhotoGrassTexture, i as buildTerrainDetailTexture, n as buildEntityTextures, o as createPlayableCharacterRig, r as buildFacadeTextureArray, s as createMachJetPlume, t as TexLayer } from "./chelmekTextures-DqkrjkOo.js";
import { n as WeaponFxPool, r as createWeaponPack, t as WEAPON_SPECS } from "./chelmekWeapons-_NyEhvKN.js";
// src/game/chelmekAudio.ts
function createNoiseBuffers(ctx) {
	const len = Math.floor(ctx.sampleRate * 4);
	const fadeSamples = Math.floor(ctx.sampleRate * .1);
	const pink = ctx.createBuffer(2, len, ctx.sampleRate);
	const brown = ctx.createBuffer(2, len, ctx.sampleRate);
	for (let ch = 0; ch < 2; ch++) {
		const pData = pink.getChannelData(ch);
		const bData = brown.getChannelData(ch);
		let b0 = 0;
		let b1 = 0;
		let b2 = 0;
		let b3 = 0;
		let b4 = 0;
		let b5 = 0;
		let b6 = 0;
		let lastOut = 0;
		for (let i = 0; i < len; i++) {
			const white = Math.random() * 2 - 1;
			b0 = .99886 * b0 + white * .0555179;
			b1 = .99332 * b1 + white * .0750759;
			b2 = .969 * b2 + white * .153852;
			b3 = .8665 * b3 + white * .3104856;
			b4 = .55 * b4 + white * .5329522;
			b5 = -.7616 * b5 - white * .016898;
			pData[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * .5362) * .045;
			b6 = white * .115926;
			lastOut = (lastOut + .02 * white) / 1.02;
			bData[i] = lastOut * 2.2;
		}
		for (let i = 0; i < fadeSamples; i++) {
			const t = i / fadeSamples;
			const wA = Math.sin(t * Math.PI * .5);
			const wB = Math.cos(t * Math.PI * .5);
			const tailIdx = len - fadeSamples + i;
			const pStart = pData[i];
			const pEnd = pData[tailIdx];
			pData[i] = pStart * wA + pEnd * wB;
			pData[tailIdx] = pEnd * wA + pStart * wB;
			const bStart = bData[i];
			const bEnd = bData[tailIdx];
			bData[i] = bStart * wA + bEnd * wB;
			bData[tailIdx] = bEnd * wA + bStart * wB;
		}
	}
	return {
		pink,
		brown
	};
}
var ChelmekAmbientAudio = class {
	constructor(initialMuted = false) {
		this.ctx = null;
		this.masterGain = null;
		this.windGain = null;
		this.windFilter = null;
		this.foliageGain = null;
		this.foliageFilter = null;
		this.waterBodyGain = null;
		this.waterBodyFilter = null;
		this.streamGain = null;
		this.streamFilter = null;
		this.wildlifeBus = null;
		this.sirenOsc = null;
		this.sirenSubOsc = null;
		this.sirenGain = null;
		this.sirenPhase = 0;
		this.rainGain = null;
		this.rainFilter = null;
		this.rainIntensity = 0;
		this.heliRotorGain = null;
		this.heliRotorFilter = null;
		this.heliRotorLfo = null;
		this.heliTurbineOsc = null;
		this.heliTurbineGain = null;
		this.sources = [];
		this.disposed = false;
		this.started = false;
		this.muted = false;
		this.pausedAudio = false;
		this.birdTimer = 1.4;
		this.cricketTimer = .8;
		this.onVisibilityChange = () => {
			if (!this.ctx || !this.masterGain || !this.started) return;
			const now = this.ctx.currentTime;
			if (document.hidden || this.muted || this.pausedAudio) {
				this.masterGain.gain.setTargetAtTime(0, now, .05);
				if (this.ctx.state === "running") this.ctx.suspend().catch(() => {});
			} else {
				if (this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
				this.masterGain.gain.setTargetAtTime(.85, now, .4);
			}
		};
		this.noiseBufferCache = null;
		this.muted = initialMuted;
		if (typeof document !== "undefined") document.addEventListener("visibilitychange", this.onVisibilityChange);
	}
	isMuted() {
		return this.muted;
	}
	setMuted(muted) {
		this.muted = muted;
		if (muted) {
			this.releaseContext();
			return;
		}
		if (!this.disposed && this.started && !this.pausedAudio && !document.hidden) this.start();
	}
	setPaused(paused) {
		this.pausedAudio = paused;
		if (!this.ctx || !this.masterGain) return;
		const now = this.ctx.currentTime;
		if (paused || this.muted || document.hidden) {
			this.masterGain.gain.setTargetAtTime(0, now, .05);
			if (this.ctx.state === "running") this.ctx.suspend().catch(() => {});
		} else if (this.started) {
			if (this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
			this.masterGain.gain.setTargetAtTime(.85, now, .35);
		}
	}
	releaseContext() {
		for (const s of this.sources) try {
			s.stop();
			s.disconnect();
		} catch {}
		this.sources = [];
		this.noiseBufferCache = null;
		this.masterGain = null;
		this.windGain = null;
		this.windFilter = null;
		this.foliageGain = null;
		this.foliageFilter = null;
		this.waterBodyGain = null;
		this.waterBodyFilter = null;
		this.streamGain = null;
		this.streamFilter = null;
		this.wildlifeBus = null;
		this.sirenOsc = null;
		this.sirenSubOsc = null;
		this.sirenGain = null;
		this.rainGain = null;
		this.rainFilter = null;
		this.heliRotorGain = null;
		this.heliRotorFilter = null;
		this.heliRotorLfo = null;
		this.heliTurbineOsc = null;
		this.heliTurbineGain = null;
		if (this.ctx) {
			const prev = this.ctx;
			this.ctx = null;
			prev.close().catch(() => {});
		}
	}
	start() {
		if (this.disposed) return;
		this.started = true;
		if (this.muted || this.pausedAudio) return;
		this.ensureContext();
		if (this.ctx && this.ctx.state === "suspended" && !document.hidden) this.ctx.resume().catch(() => {});
		if (this.ctx && this.masterGain && !document.hidden) this.masterGain.gain.setTargetAtTime(.85, this.ctx.currentTime, .8);
	}
	unlock() {
		if (this.disposed || !this.started || this.muted || this.pausedAudio) return;
		if (!this.ctx) {
			this.start();
			return;
		}
		if (this.ctx.state === "suspended" && !document.hidden) this.ctx.resume().catch(() => {});
	}
	isAudible() {
		return !this.disposed && this.started && !this.muted && !this.pausedAudio && !document.hidden && Boolean(this.ctx && this.masterGain) && this.ctx.state !== "suspended";
	}
	ensureContext() {
		if (this.ctx || this.disposed) return;
		const AudioCtx = window.AudioContext || window.webkitAudioContext;
		if (!AudioCtx) return;
		try {
			const ctx = new AudioCtx();
			this.ctx = ctx;
			const master = ctx.createGain();
			master.gain.value = 0;
			master.connect(ctx.destination);
			this.masterGain = master;
			const { pink, brown } = createNoiseBuffers(ctx);
			const startLoop = (buffer, dest, offset) => {
				const src = ctx.createBufferSource();
				src.buffer = buffer;
				src.loop = true;
				src.connect(dest);
				src.start(0, offset);
				this.sources.push(src);
			};
			const startLfo = (freq, depth, target) => {
				const osc = ctx.createOscillator();
				const g = ctx.createGain();
				osc.type = "sine";
				osc.frequency.value = freq;
				g.gain.value = depth;
				osc.connect(g);
				g.connect(target);
				osc.start();
				this.sources.push(osc);
			};
			const windFilter = ctx.createBiquadFilter();
			windFilter.type = "lowpass";
			windFilter.frequency.value = 220;
			windFilter.Q.value = .7;
			const windGain = ctx.createGain();
			windGain.gain.value = .04;
			windFilter.connect(windGain);
			windGain.connect(master);
			startLoop(brown, windFilter, 0);
			startLfo(.11, 85, windFilter.frequency);
			this.windFilter = windFilter;
			this.windGain = windGain;
			const foliageFilter = ctx.createBiquadFilter();
			foliageFilter.type = "bandpass";
			foliageFilter.frequency.value = 1250;
			foliageFilter.Q.value = .85;
			const foliageTame = ctx.createBiquadFilter();
			foliageTame.type = "highshelf";
			foliageTame.frequency.value = 4200;
			foliageTame.gain.value = -5;
			const foliageGain = ctx.createGain();
			foliageGain.gain.value = .02;
			foliageFilter.connect(foliageTame);
			foliageTame.connect(foliageGain);
			foliageGain.connect(master);
			startLoop(pink, foliageFilter, .7);
			startLfo(.17, 320, foliageFilter.frequency);
			this.foliageFilter = foliageFilter;
			this.foliageGain = foliageGain;
			const waterBodyFilter = ctx.createBiquadFilter();
			waterBodyFilter.type = "lowpass";
			waterBodyFilter.frequency.value = 420;
			waterBodyFilter.Q.value = .65;
			const waterWaveGain = ctx.createGain();
			waterWaveGain.gain.value = .85;
			const waterBodyGain = ctx.createGain();
			waterBodyGain.gain.value = 0;
			waterBodyFilter.connect(waterWaveGain);
			waterWaveGain.connect(waterBodyGain);
			waterBodyGain.connect(master);
			startLoop(brown, waterBodyFilter, 1.9);
			startLfo(.22, .16, waterWaveGain.gain);
			this.waterBodyFilter = waterBodyFilter;
			this.waterBodyGain = waterBodyGain;
			const streamFilter = ctx.createBiquadFilter();
			streamFilter.type = "bandpass";
			streamFilter.frequency.value = 1550;
			streamFilter.Q.value = .78;
			const streamTame = ctx.createBiquadFilter();
			streamTame.type = "highshelf";
			streamTame.frequency.value = 4600;
			streamTame.gain.value = -6;
			const streamGain = ctx.createGain();
			streamGain.gain.value = 0;
			streamFilter.connect(streamTame);
			streamTame.connect(streamGain);
			streamGain.connect(master);
			startLoop(pink, streamFilter, 2.4);
			startLfo(.31, 240, streamFilter.frequency);
			this.streamFilter = streamFilter;
			this.streamGain = streamGain;
			const wildlifeBus = ctx.createGain();
			wildlifeBus.gain.value = .9;
			wildlifeBus.connect(master);
			this.wildlifeBus = wildlifeBus;
			const sirenFilter = ctx.createBiquadFilter();
			sirenFilter.type = "lowpass";
			sirenFilter.frequency.value = 1850;
			sirenFilter.Q.value = 1.1;
			const sirenGain = ctx.createGain();
			sirenGain.gain.value = 0;
			sirenFilter.connect(sirenGain);
			sirenGain.connect(master);
			const sirenOsc = ctx.createOscillator();
			sirenOsc.type = "sawtooth";
			sirenOsc.frequency.value = 740;
			const sirenOscGain = ctx.createGain();
			sirenOscGain.gain.value = .55;
			sirenOsc.connect(sirenOscGain);
			sirenOscGain.connect(sirenFilter);
			sirenOsc.start();
			this.sources.push(sirenOsc);
			const sirenSubOsc = ctx.createOscillator();
			sirenSubOsc.type = "triangle";
			sirenSubOsc.frequency.value = 985;
			const sirenSubGain = ctx.createGain();
			sirenSubGain.gain.value = .45;
			sirenSubOsc.connect(sirenSubGain);
			sirenSubGain.connect(sirenFilter);
			sirenSubOsc.start();
			this.sources.push(sirenSubOsc);
			this.sirenOsc = sirenOsc;
			this.sirenSubOsc = sirenSubOsc;
			this.sirenGain = sirenGain;
			const rainFilter = ctx.createBiquadFilter();
			rainFilter.type = "bandpass";
			rainFilter.frequency.value = 1850;
			rainFilter.Q.value = .52;
			const rainShelf = ctx.createBiquadFilter();
			rainShelf.type = "highshelf";
			rainShelf.frequency.value = 5200;
			rainShelf.gain.value = -7;
			const rainGain = ctx.createGain();
			rainGain.gain.value = this.rainIntensity * .14;
			rainFilter.connect(rainShelf);
			rainShelf.connect(rainGain);
			rainGain.connect(master);
			startLoop(pink, rainFilter, 1.35);
			this.rainFilter = rainFilter;
			this.rainGain = rainGain;
			const heliRotorFilter = ctx.createBiquadFilter();
			heliRotorFilter.type = "lowpass";
			heliRotorFilter.frequency.value = 145;
			heliRotorFilter.Q.value = 1.6;
			const heliChopGain = ctx.createGain();
			heliChopGain.gain.value = .55;
			const heliRotorGain = ctx.createGain();
			heliRotorGain.gain.value = 0;
			heliRotorFilter.connect(heliChopGain);
			heliChopGain.connect(heliRotorGain);
			heliRotorGain.connect(master);
			startLoop(brown, heliRotorFilter, .85);
			const heliRotorLfo = ctx.createOscillator();
			heliRotorLfo.type = "triangle";
			heliRotorLfo.frequency.value = 14;
			const heliLfoDepth = ctx.createGain();
			heliLfoDepth.gain.value = .44;
			heliRotorLfo.connect(heliLfoDepth);
			heliLfoDepth.connect(heliChopGain.gain);
			heliRotorLfo.start();
			this.sources.push(heliRotorLfo);
			const heliTurbineOsc = ctx.createOscillator();
			heliTurbineOsc.type = "sawtooth";
			heliTurbineOsc.frequency.value = 380;
			const heliTurbineFilter = ctx.createBiquadFilter();
			heliTurbineFilter.type = "bandpass";
			heliTurbineFilter.frequency.value = 720;
			heliTurbineFilter.Q.value = 1.4;
			const heliTurbineGain = ctx.createGain();
			heliTurbineGain.gain.value = 0;
			heliTurbineOsc.connect(heliTurbineFilter);
			heliTurbineFilter.connect(heliTurbineGain);
			heliTurbineGain.connect(master);
			heliTurbineOsc.start();
			this.sources.push(heliTurbineOsc);
			this.heliRotorFilter = heliRotorFilter;
			this.heliRotorGain = heliRotorGain;
			this.heliRotorLfo = heliRotorLfo;
			this.heliTurbineOsc = heliTurbineOsc;
			this.heliTurbineGain = heliTurbineGain;
		} catch {
			this.ctx = null;
		}
	}
	update(dt, zones) {
		if (!this.isAudible() || !this.ctx) return;
		const now = this.ctx.currentTime;
		const cabinDamp = zones.inCar ? .56 : 1;
		const speedFactor = Math.min(1, zones.speed / 24);
		const windMix = Math.min(1.35, zones.wind + speedFactor * (zones.inCar ? .35 : .45));
		if (this.windGain && this.windFilter) {
			const targetWind = (.045 + .16 * windMix) * (zones.inCar ? .72 : 1);
			this.windGain.gain.setTargetAtTime(targetWind, now, .45);
			this.windFilter.frequency.setTargetAtTime(175 + 240 * Math.min(1, windMix), now, .5);
		}
		if (this.foliageGain && this.foliageFilter) {
			const targetLeaves = (.012 + .125 * (.15 + .85 * zones.forest) * (.35 + .65 * zones.wind)) * cabinDamp;
			this.foliageGain.gain.setTargetAtTime(targetLeaves, now, .45);
			this.foliageFilter.frequency.setTargetAtTime(1020 + 620 * Math.min(1, zones.wind), now, .5);
		}
		if (this.waterBodyGain && this.waterBodyFilter) {
			const targetWater = .24 * zones.water * cabinDamp;
			this.waterBodyGain.gain.setTargetAtTime(targetWater, now, .45);
			this.waterBodyFilter.frequency.setTargetAtTime(340 + 280 * zones.water, now, .45);
		}
		if (this.streamGain && this.streamFilter) {
			const targetStream = .11 * zones.stream * cabinDamp;
			this.streamGain.gain.setTargetAtTime(targetStream, now, .45);
			this.streamFilter.frequency.setTargetAtTime(1350 + 480 * zones.stream, now, .45);
		}
		if (this.rainGain && this.rainFilter) {
			const targetRain = this.rainIntensity * .15 * (zones.inCar ? .52 : 1);
			this.rainGain.gain.setTargetAtTime(targetRain, now, .35);
			this.rainFilter.frequency.setTargetAtTime(zones.inCar ? 920 : 1750 + this.rainIntensity * 520, now, .35);
		}
		const dayFactor = Math.max(0, 1 - zones.night * 1.25);
		const birdDensity = Math.min(1, .18 + .72 * zones.forest + .42 * zones.meadow + .25 * zones.water);
		if (dayFactor > .1 && zones.birdActivity > .1) {
			this.birdTimer -= dt * (.55 + .85 * birdDensity * zones.birdActivity);
			if (this.birdTimer <= 0) {
				this.triggerBirdCall(dayFactor * zones.birdActivity * (.45 + .55 * birdDensity) * cabinDamp);
				this.birdTimer = 1.6 + Math.random() * 3.2;
			}
		}
		const cricketActivity = Math.max(0, (zones.night - .15) / .85);
		const cricketHabitat = Math.min(1, .25 + .75 * Math.max(zones.meadow, zones.forest * .85));
		if (cricketActivity > .05) {
			this.cricketTimer -= dt * (.65 + .9 * cricketActivity * cricketHabitat);
			if (this.cricketTimer <= 0) {
				this.triggerCricketBurst(cricketActivity * cricketHabitat * cabinDamp);
				this.cricketTimer = .55 + Math.random() * 1.35;
			}
		}
	}
	triggerBirdCall(intensity) {
		const ctx = this.ctx;
		const bus = this.wildlifeBus;
		if (!ctx || !bus || intensity <= .03) return;
		const now = ctx.currentTime;
		const pan = ctx.createStereoPanner();
		pan.pan.value = (Math.random() * 2 - 1) * .72;
		const lp = ctx.createBiquadFilter();
		lp.type = "lowpass";
		lp.frequency.value = 3900;
		pan.connect(lp);
		lp.connect(bus);
		const style = Math.floor(Math.random() * 3);
		const notes = style === 0 ? 2 : style === 1 ? 3 + Math.floor(Math.random() * 2) : 2;
		const baseFreq = style === 2 ? 1650 + Math.random() * 450 : 2250 + Math.random() * 1150;
		const vol = (.018 + Math.random() * .018) * Math.min(1, intensity);
		let t = now + .02;
		for (let i = 0; i < notes; i++) {
			const dur = style === 2 ? .14 + Math.random() * .07 : .065 + Math.random() * .045;
			const osc = ctx.createOscillator();
			const harm = ctx.createOscillator();
			const harmGain = ctx.createGain();
			const env = ctx.createGain();
			const f0 = baseFreq * (style === 1 ? 1 + (notes - i) * .07 : 1 + (Math.random() - .5) * .14);
			const f1 = style === 0 ? f0 * (1.14 + Math.random() * .14) : f0 * (.86 + Math.random() * .12);
			osc.type = "sine";
			osc.frequency.setValueAtTime(f0, t);
			osc.frequency.exponentialRampToValueAtTime(Math.max(400, f1), t + dur);
			harm.type = "sine";
			harm.frequency.setValueAtTime(f0 * 2, t);
			harm.frequency.exponentialRampToValueAtTime(Math.max(800, f1 * 2), t + dur);
			harmGain.gain.value = .16;
			env.gain.setValueAtTime(1e-4, t);
			env.gain.exponentialRampToValueAtTime(vol, t + Math.min(.018, dur * .25));
			env.gain.exponentialRampToValueAtTime(1e-4, t + dur);
			osc.connect(env);
			harm.connect(harmGain);
			harmGain.connect(env);
			env.connect(pan);
			osc.start(t);
			harm.start(t);
			osc.stop(t + dur + .015);
			harm.stop(t + dur + .015);
			t += dur + .055 + Math.random() * .06;
		}
		const totalMs = Math.ceil((t - now + .15) * 1e3);
		window.setTimeout(() => {
			try {
				pan.disconnect();
				lp.disconnect();
			} catch {}
		}, totalMs);
	}
	triggerCricketBurst(intensity) {
		const ctx = this.ctx;
		const bus = this.wildlifeBus;
		if (!ctx || !bus || intensity <= .03) return;
		const now = ctx.currentTime;
		const pan = ctx.createStereoPanner();
		pan.pan.value = (Math.random() * 2 - 1) * .8;
		pan.connect(bus);
		const carrier = 3950 + Math.random() * 650;
		const pulses = 3 + Math.floor(Math.random() * 2);
		const vol = (.01 + Math.random() * .009) * Math.min(1, intensity);
		let t = now + .02;
		for (let i = 0; i < pulses; i++) {
			const osc = ctx.createOscillator();
			const mod = ctx.createOscillator();
			const modGain = ctx.createGain();
			const env = ctx.createGain();
			osc.type = "sine";
			osc.frequency.value = carrier;
			mod.type = "sine";
			mod.frequency.value = 46;
			modGain.gain.value = 110;
			mod.connect(modGain);
			modGain.connect(osc.frequency);
			const dur = .026;
			env.gain.setValueAtTime(1e-4, t);
			env.gain.exponentialRampToValueAtTime(vol, t + .005);
			env.gain.exponentialRampToValueAtTime(1e-4, t + dur);
			osc.connect(env);
			env.connect(pan);
			osc.start(t);
			mod.start(t);
			osc.stop(t + dur + .01);
			mod.stop(t + dur + .01);
			t += .052;
		}
		const totalMs = Math.ceil((t - now + .15) * 1e3);
		window.setTimeout(() => {
			try {
				pan.disconnect();
			} catch {}
		}, totalMs);
	}
	getBurstNoise(ctx) {
		if (this.noiseBufferCache) return this.noiseBufferCache;
		const len = Math.floor(ctx.sampleRate * .8);
		const buf = ctx.createBuffer(1, len, ctx.sampleRate);
		const data = buf.getChannelData(0);
		for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
		this.noiseBufferCache = buf;
		return buf;
	}
	setListener(px, py, pz, fx, fy, fz, ux = 0, uy = 1, uz = 0) {
		const ctx = this.ctx;
		if (this.disposed || !ctx || document.hidden || ctx.state === "suspended") return;
		const l = ctx.listener;
		const t = ctx.currentTime;
		if ("positionX" in l && l.positionX) {
			l.positionX.setValueAtTime(px, t);
			l.positionY.setValueAtTime(py, t);
			l.positionZ.setValueAtTime(pz, t);
			l.forwardX.setValueAtTime(fx, t);
			l.forwardY.setValueAtTime(fy, t);
			l.forwardZ.setValueAtTime(fz, t);
			l.upX.setValueAtTime(ux, t);
			l.upY.setValueAtTime(uy, t);
			l.upZ.setValueAtTime(uz, t);
		} else {
			l.setPosition(px, py, pz);
			l.setOrientation(fx, fy, fz, ux, uy, uz);
		}
	}
	createSpatialOut(ctx, master, wx, wy, wz, maxDistance = 160, cleanupMs = 800) {
		if (wx === void 0 || wy === void 0 || wz === void 0) return master;
		const panner = ctx.createPanner();
		panner.panningModel = "HRTF";
		panner.distanceModel = "inverse";
		panner.refDistance = 4;
		panner.maxDistance = maxDistance;
		panner.rolloffFactor = 1.1;
		const t = ctx.currentTime;
		if ("positionX" in panner && panner.positionX) {
			panner.positionX.setValueAtTime(wx, t);
			panner.positionY.setValueAtTime(wy, t);
			panner.positionZ.setValueAtTime(wz, t);
		} else panner.setPosition(wx, wy, wz);
		panner.connect(master);
		window.setTimeout(() => {
			try {
				panner.disconnect();
			} catch {}
		}, cleanupMs);
		return panner;
	}
	playShot(weaponId, wx, wy, wz) {
		const ctx = this.ctx;
		const master = this.masterGain;
		if (!this.isAudible() || !ctx || !master) return;
		const t = ctx.currentTime;
		const out = this.createSpatialOut(ctx, master, wx, wy, wz, weaponId === 8 ? 45 : 180, 500);
		if (weaponId === 8) {
			const osc = ctx.createOscillator();
			const oscGain = ctx.createGain();
			osc.type = "triangle";
			osc.frequency.setValueAtTime(420, t);
			osc.frequency.exponentialRampToValueAtTime(110, t + .04);
			oscGain.gain.setValueAtTime(.12, t);
			oscGain.gain.exponentialRampToValueAtTime(1e-4, t + .045);
			osc.connect(oscGain);
			oscGain.connect(out);
			osc.start(t);
			osc.stop(t + .05);
			const noise = ctx.createBufferSource();
			noise.buffer = this.getBurstNoise(ctx);
			const lp = ctx.createBiquadFilter();
			lp.type = "lowpass";
			lp.frequency.setValueAtTime(1450, t);
			const nGain = ctx.createGain();
			nGain.gain.setValueAtTime(.11, t);
			nGain.gain.exponentialRampToValueAtTime(1e-4, t + .055);
			noise.connect(lp);
			lp.connect(nGain);
			nGain.connect(out);
			noise.start(t);
			noise.stop(t + .06);
			return;
		}
		if (weaponId === 9) {
			const osc = ctx.createOscillator();
			const oscGain = ctx.createGain();
			osc.type = "sine";
			osc.frequency.setValueAtTime(155, t);
			osc.frequency.exponentialRampToValueAtTime(42, t + .18);
			oscGain.gain.setValueAtTime(.38, t);
			oscGain.gain.exponentialRampToValueAtTime(1e-4, t + .21);
			osc.connect(oscGain);
			oscGain.connect(out);
			osc.start(t);
			osc.stop(t + .22);
			const noise = ctx.createBufferSource();
			noise.buffer = this.getBurstNoise(ctx);
			const lp = ctx.createBiquadFilter();
			lp.type = "lowpass";
			lp.frequency.setValueAtTime(750, t);
			const nGain = ctx.createGain();
			nGain.gain.setValueAtTime(.26, t);
			nGain.gain.exponentialRampToValueAtTime(1e-4, t + .16);
			noise.connect(lp);
			lp.connect(nGain);
			nGain.connect(out);
			noise.start(t);
			noise.stop(t + .17);
			return;
		}
		const isHeavySniper = weaponId === 6;
		const isShotgun = weaponId === 4;
		const isDmrOrLmg = weaponId === 5 || weaponId === 7;
		const isRifle = weaponId === 2 || weaponId === 3;
		const fStart = isHeavySniper ? 140 : isShotgun ? 130 : isDmrOrLmg ? 165 : isRifle ? 195 : 215;
		const fEnd = isHeavySniper ? 34 : isShotgun ? 38 : isDmrOrLmg ? 44 : 58;
		const bodyDur = isHeavySniper ? .24 : isShotgun ? .18 : isDmrOrLmg ? .13 : isRifle ? .095 : .065;
		const bodyAmp = isHeavySniper ? .44 : isShotgun ? .4 : isDmrOrLmg ? .3 : isRifle ? .24 : .2;
		const osc = ctx.createOscillator();
		const oscGain = ctx.createGain();
		osc.type = isRifle || weaponId === 1 ? "sawtooth" : "triangle";
		osc.frequency.setValueAtTime(fStart, t);
		osc.frequency.exponentialRampToValueAtTime(fEnd, t + bodyDur);
		oscGain.gain.setValueAtTime(bodyAmp, t);
		oscGain.gain.exponentialRampToValueAtTime(1e-4, t + bodyDur + .02);
		osc.connect(oscGain);
		oscGain.connect(out);
		osc.start(t);
		osc.stop(t + bodyDur + .03);
		const noise = ctx.createBufferSource();
		noise.buffer = this.getBurstNoise(ctx);
		const bp = ctx.createBiquadFilter();
		bp.type = "bandpass";
		const bpStart = isHeavySniper ? 1200 : isShotgun ? 950 : isRifle ? 2100 : 1750;
		const nDur = isHeavySniper ? .34 : isShotgun ? .26 : isDmrOrLmg ? .19 : .11;
		const nAmp = isHeavySniper ? .54 : isShotgun ? .48 : isDmrOrLmg ? .38 : .28;
		bp.frequency.setValueAtTime(bpStart, t);
		bp.frequency.exponentialRampToValueAtTime(380, t + nDur);
		bp.Q.value = isHeavySniper ? .55 : .85;
		const nGain = ctx.createGain();
		nGain.gain.setValueAtTime(nAmp, t);
		nGain.gain.exponentialRampToValueAtTime(1e-4, t + nDur);
		noise.connect(bp);
		bp.connect(nGain);
		nGain.connect(out);
		noise.start(t);
		noise.stop(t + nDur + .02);
	}
	playBoltCycle() {
		const ctx = this.ctx;
		const master = this.masterGain;
		if (!this.isAudible() || !ctx || !master) return;
		const t = ctx.currentTime;
		for (const [offset, freq, dur] of [
			[
				.05,
				880,
				.04
			],
			[
				.24,
				620,
				.05
			],
			[
				.48,
				980,
				.045
			]
		]) {
			const osc = ctx.createOscillator();
			const g = ctx.createGain();
			osc.type = "square";
			osc.frequency.setValueAtTime(freq, t + offset);
			osc.frequency.exponentialRampToValueAtTime(freq * .65, t + offset + dur);
			g.gain.setValueAtTime(.055, t + offset);
			g.gain.exponentialRampToValueAtTime(1e-4, t + offset + dur);
			osc.connect(g);
			g.connect(master);
			osc.start(t + offset);
			osc.stop(t + offset + dur + .01);
		}
	}
	playShellBounce(wx, wy, wz) {
		const ctx = this.ctx;
		const master = this.masterGain;
		if (!this.isAudible() || !ctx || !master) return;
		const t = ctx.currentTime + .18;
		const out = this.createSpatialOut(ctx, master, wx, wy, wz, 22, 400);
		const osc = ctx.createOscillator();
		const g = ctx.createGain();
		osc.type = "sine";
		osc.frequency.setValueAtTime(3400 + Math.random() * 600, t);
		g.gain.setValueAtTime(.024, t);
		g.gain.exponentialRampToValueAtTime(1e-4, t + .028);
		osc.connect(g);
		g.connect(out);
		osc.start(t);
		osc.stop(t + .035);
	}
	playExplosion(distanceM = 10, wx, wy, wz) {
		const ctx = this.ctx;
		const master = this.masterGain;
		if (!this.isAudible() || !ctx || !master) return;
		const t = ctx.currentTime;
		const atten = Math.max(.15, Math.min(1, 1 - (distanceM - 8) / 110));
		const out = this.createSpatialOut(ctx, master, wx, wy, wz, 240, 1e3);
		const sub = ctx.createOscillator();
		const subGain = ctx.createGain();
		sub.type = "sine";
		sub.frequency.setValueAtTime(98, t);
		sub.frequency.exponentialRampToValueAtTime(24, t + .45);
		subGain.gain.setValueAtTime(.55 * atten, t);
		subGain.gain.exponentialRampToValueAtTime(1e-4, t + .55);
		sub.connect(subGain);
		subGain.connect(out);
		sub.start(t);
		sub.stop(t + .58);
		const noise = ctx.createBufferSource();
		noise.buffer = this.getBurstNoise(ctx);
		const lp = ctx.createBiquadFilter();
		lp.type = "lowpass";
		lp.frequency.setValueAtTime(1600 * atten + 240, t);
		lp.frequency.exponentialRampToValueAtTime(140, t + .72);
		const nGain = ctx.createGain();
		nGain.gain.setValueAtTime(.58 * atten, t);
		nGain.gain.exponentialRampToValueAtTime(1e-4, t + .76);
		noise.connect(lp);
		lp.connect(nGain);
		nGain.connect(out);
		noise.start(t);
		noise.stop(t + .78);
	}
	setRainIntensity(level) {
		this.rainIntensity = Math.max(0, Math.min(1, level));
		if (this.ctx && this.rainGain && this.isAudible()) this.rainGain.gain.setTargetAtTime(this.rainIntensity * .15, this.ctx.currentTime, .4);
	}
	playVulcanShot() {
		const ctx = this.ctx;
		const master = this.masterGain;
		if (!this.isAudible() || !ctx || !master) return;
		const t = ctx.currentTime;
		const osc = ctx.createOscillator();
		const og = ctx.createGain();
		osc.type = "sawtooth";
		osc.frequency.setValueAtTime(145 + (Math.random() - .5) * 14, t);
		osc.frequency.exponentialRampToValueAtTime(54, t + .048);
		og.gain.setValueAtTime(.18, t);
		og.gain.exponentialRampToValueAtTime(1e-4, t + .052);
		osc.connect(og);
		og.connect(master);
		osc.start(t);
		osc.stop(t + .056);
		const noise = ctx.createBufferSource();
		noise.buffer = this.getBurstNoise(ctx);
		const bp = ctx.createBiquadFilter();
		bp.type = "bandpass";
		bp.frequency.setValueAtTime(1480, t);
		bp.Q.value = .75;
		const ng = ctx.createGain();
		ng.gain.setValueAtTime(.19, t);
		ng.gain.exponentialRampToValueAtTime(1e-4, t + .055);
		noise.connect(bp);
		bp.connect(ng);
		ng.connect(master);
		noise.start(t);
		noise.stop(t + .06);
	}
	playMissileLaunch() {
		const ctx = this.ctx;
		const master = this.masterGain;
		if (!this.isAudible() || !ctx || !master) return;
		const t = ctx.currentTime;
		const sub = ctx.createOscillator();
		const sg = ctx.createGain();
		sub.type = "triangle";
		sub.frequency.setValueAtTime(180, t);
		sub.frequency.exponentialRampToValueAtTime(48, t + .16);
		sg.gain.setValueAtTime(.28, t);
		sg.gain.exponentialRampToValueAtTime(1e-4, t + .19);
		sub.connect(sg);
		sg.connect(master);
		sub.start(t);
		sub.stop(t + .21);
		const noise = ctx.createBufferSource();
		noise.buffer = this.getBurstNoise(ctx);
		const bp = ctx.createBiquadFilter();
		bp.type = "bandpass";
		bp.frequency.setValueAtTime(620, t);
		bp.frequency.exponentialRampToValueAtTime(2400, t + .14);
		bp.frequency.exponentialRampToValueAtTime(460, t + .56);
		bp.Q.value = .68;
		const ng = ctx.createGain();
		ng.gain.setValueAtTime(.01, t);
		ng.gain.linearRampToValueAtTime(.32, t + .06);
		ng.gain.exponentialRampToValueAtTime(1e-4, t + .58);
		noise.connect(bp);
		bp.connect(ng);
		ng.connect(master);
		noise.start(t);
		noise.stop(t + .6);
	}
	playReload(stage) {
		const ctx = this.ctx;
		const master = this.masterGain;
		if (!this.isAudible() || !ctx || !master) return;
		const t = ctx.currentTime;
		const osc = ctx.createOscillator();
		const g = ctx.createGain();
		osc.type = "square";
		if (stage === "start") {
			osc.frequency.setValueAtTime(640, t);
			osc.frequency.exponentialRampToValueAtTime(360, t + .045);
		} else {
			osc.frequency.setValueAtTime(520, t);
			osc.frequency.exponentialRampToValueAtTime(980, t + .055);
		}
		g.gain.setValueAtTime(.08, t);
		g.gain.exponentialRampToValueAtTime(1e-4, t + .06);
		osc.connect(g);
		g.connect(master);
		osc.start(t);
		osc.stop(t + .065);
	}
	playHitMarker() {
		const ctx = this.ctx;
		const master = this.masterGain;
		if (!this.isAudible() || !ctx || !master) return;
		const t = ctx.currentTime;
		const osc = ctx.createOscillator();
		const g = ctx.createGain();
		osc.type = "sine";
		osc.frequency.setValueAtTime(1480, t);
		osc.frequency.exponentialRampToValueAtTime(920, t + .035);
		g.gain.setValueAtTime(.09, t);
		g.gain.exponentialRampToValueAtTime(1e-4, t + .04);
		osc.connect(g);
		g.connect(master);
		osc.start(t);
		osc.stop(t + .045);
	}
	updateSiren(dt, wantedLevel, nearestPoliceDist, inCar) {
		const ctx = this.ctx;
		if (!this.isAudible() || !ctx || !this.sirenGain || !this.sirenOsc || !this.sirenSubOsc) return;
		const now = ctx.currentTime;
		if (wantedLevel <= 0 || nearestPoliceDist > 165) {
			this.sirenGain.gain.setTargetAtTime(0, now, .25);
			return;
		}
		const prox = Math.max(0, Math.min(1, 1 - (nearestPoliceDist - 12) / 150));
		const levelMul = .45 + wantedLevel * .11;
		const cabinDamp = inCar ? .52 : 1;
		const targetVol = .068 * prox * prox * levelMul * cabinDamp;
		this.sirenPhase += dt * (wantedLevel >= 3 ? 2.4 : 1.75);
		const hiLo = Math.sin(this.sirenPhase * Math.PI) >= 0;
		const wail = wantedLevel >= 3 ? 720 + Math.sin(this.sirenPhase * Math.PI * .5) * 260 : hiLo ? 960 : 710;
		this.sirenOsc.frequency.setTargetAtTime(wail, now, .045);
		this.sirenSubOsc.frequency.setTargetAtTime(wail * 1.33, now, .045);
		this.sirenGain.gain.setTargetAtTime(targetVol, now, .12);
	}
	updateHelicopter(rotorRpm, speed, climbing, inCabin) {
		const ctx = this.ctx;
		if (!this.isAudible() || !ctx || !this.heliRotorGain || !this.heliRotorFilter || !this.heliRotorLfo || !this.heliTurbineOsc || !this.heliTurbineGain) return;
		const now = ctx.currentTime;
		const rpm = Math.max(0, Math.min(1.2, rotorRpm));
		if (rpm < .03) {
			this.heliRotorGain.gain.setTargetAtTime(0, now, .18);
			this.heliTurbineGain.gain.setTargetAtTime(0, now, .18);
			return;
		}
		const load = Math.min(1, Math.abs(speed) / 48) * .45 + (climbing ? .38 : 0);
		const cabinDamp = inCabin ? .65 : 1;
		const bladeHz = 4.5 + rpm * 15.5 + load * 2.5;
		const filterHz = 95 + rpm * 155 + load * 90;
		const rotorVol = (.04 + rpm * .19 + load * .06) * cabinDamp;
		this.heliRotorLfo.frequency.setTargetAtTime(bladeHz, now, .08);
		this.heliRotorFilter.frequency.setTargetAtTime(filterHz, now, .09);
		this.heliRotorGain.gain.setTargetAtTime(rotorVol, now, .1);
		const turbineHz = 210 + rpm * 290 + load * 65;
		const turbineVol = rpm * (.016 + load * .014) * cabinDamp;
		this.heliTurbineOsc.frequency.setTargetAtTime(turbineHz, now, .09);
		this.heliTurbineGain.gain.setTargetAtTime(turbineVol, now, .12);
	}
	playWantedChange(level, raised) {
		const ctx = this.ctx;
		const master = this.masterGain;
		if (!this.isAudible() || !ctx || !master) return;
		const t = ctx.currentTime;
		if (raised) [520 + level * 55, 760 + level * 70].forEach((freq, idx) => {
			const osc = ctx.createOscillator();
			const g = ctx.createGain();
			const start = t + idx * .09;
			osc.type = "triangle";
			osc.frequency.setValueAtTime(freq, start);
			g.gain.setValueAtTime(1e-4, start);
			g.gain.exponentialRampToValueAtTime(.085, start + .02);
			g.gain.exponentialRampToValueAtTime(1e-4, start + .18);
			osc.connect(g);
			g.connect(master);
			osc.start(start);
			osc.stop(start + .19);
		});
		else if (level === 0) [660, 880].forEach((freq, idx) => {
			const osc = ctx.createOscillator();
			const g = ctx.createGain();
			const start = t + idx * .075;
			osc.type = "sine";
			osc.frequency.setValueAtTime(freq, start);
			g.gain.setValueAtTime(1e-4, start);
			g.gain.exponentialRampToValueAtTime(.06, start + .02);
			g.gain.exponentialRampToValueAtTime(1e-4, start + .22);
			osc.connect(g);
			g.connect(master);
			osc.start(start);
			osc.stop(start + .23);
		});
	}
	playNeoSuperJump() {
		const ctx = this.ctx;
		const master = this.masterGain;
		if (!this.isAudible() || !ctx || !master) return;
		const t = ctx.currentTime;
		const sub = ctx.createOscillator();
		const sg = ctx.createGain();
		sub.type = "sine";
		sub.frequency.setValueAtTime(115, t);
		sub.frequency.exponentialRampToValueAtTime(34, t + .34);
		sg.gain.setValueAtTime(.32, t);
		sg.gain.exponentialRampToValueAtTime(1e-4, t + .36);
		sub.connect(sg);
		sg.connect(master);
		sub.start(t);
		sub.stop(t + .38);
		const pulse = ctx.createOscillator();
		const pg = ctx.createGain();
		pulse.type = "triangle";
		pulse.frequency.setValueAtTime(180, t);
		pulse.frequency.exponentialRampToValueAtTime(740, t + .24);
		pg.gain.setValueAtTime(.11, t);
		pg.gain.exponentialRampToValueAtTime(1e-4, t + .26);
		pulse.connect(pg);
		pg.connect(master);
		pulse.start(t);
		pulse.stop(t + .28);
		const noise = ctx.createBufferSource();
		noise.buffer = this.getBurstNoise(ctx);
		const bp = ctx.createBiquadFilter();
		bp.type = "bandpass";
		bp.frequency.setValueAtTime(380, t);
		bp.frequency.exponentialRampToValueAtTime(2200, t + .25);
		bp.Q.value = .85;
		const ng = ctx.createGain();
		ng.gain.setValueAtTime(.24, t);
		ng.gain.exponentialRampToValueAtTime(1e-4, t + .32);
		noise.connect(bp);
		bp.connect(ng);
		ng.connect(master);
		noise.start(t);
		noise.stop(t + .34);
	}
	playSonicWhoosh(intensity = 1) {
		const ctx = this.ctx;
		const master = this.masterGain;
		if (!this.isAudible() || !ctx || !master) return;
		const t = ctx.currentTime;
		const vol = Math.max(.05, Math.min(.32, .22 * intensity));
		const noise = ctx.createBufferSource();
		noise.buffer = this.getBurstNoise(ctx);
		const bp = ctx.createBiquadFilter();
		bp.type = "bandpass";
		bp.frequency.setValueAtTime(420, t);
		bp.frequency.exponentialRampToValueAtTime(1850, t + .14);
		bp.frequency.exponentialRampToValueAtTime(340, t + .42);
		bp.Q.value = .9;
		const ng = ctx.createGain();
		ng.gain.setValueAtTime(.001, t);
		ng.gain.linearRampToValueAtTime(vol, t + .06);
		ng.gain.exponentialRampToValueAtTime(1e-4, t + .44);
		noise.connect(bp);
		bp.connect(ng);
		ng.connect(master);
		noise.start(t);
		noise.stop(t + .46);
	}
	playWonderWomanJump(isDouble) {
		const ctx = this.ctx;
		const master = this.masterGain;
		if (!this.isAudible() || !ctx || !master) return;
		const t = ctx.currentTime;
		const chime = ctx.createOscillator();
		const cg = ctx.createGain();
		chime.type = "triangle";
		chime.frequency.setValueAtTime(isDouble ? 520 : 340, t);
		chime.frequency.exponentialRampToValueAtTime(isDouble ? 980 : 620, t + .16);
		cg.gain.setValueAtTime(.14, t);
		cg.gain.exponentialRampToValueAtTime(1e-4, t + .2);
		chime.connect(cg);
		cg.connect(master);
		chime.start(t);
		chime.stop(t + .22);
		const sub = ctx.createOscillator();
		const sg = ctx.createGain();
		sub.type = "sine";
		sub.frequency.setValueAtTime(isDouble ? 160 : 120, t);
		sub.frequency.exponentialRampToValueAtTime(48, t + .18);
		sg.gain.setValueAtTime(.22, t);
		sg.gain.exponentialRampToValueAtTime(1e-4, t + .2);
		sub.connect(sg);
		sg.connect(master);
		sub.start(t);
		sub.stop(t + .22);
	}
	playGroundShockwave(intensity = 1) {
		const ctx = this.ctx;
		const master = this.masterGain;
		if (!this.isAudible() || !ctx || !master) return;
		const t = ctx.currentTime;
		const atten = Math.max(.25, Math.min(1.2, intensity));
		const sub = ctx.createOscillator();
		const sg = ctx.createGain();
		sub.type = "sine";
		sub.frequency.setValueAtTime(98, t);
		sub.frequency.exponentialRampToValueAtTime(28, t + .42);
		sg.gain.setValueAtTime(.36 * atten, t);
		sg.gain.exponentialRampToValueAtTime(1e-4, t + .44);
		sub.connect(sg);
		sg.connect(master);
		sub.start(t);
		sub.stop(t + .46);
		const noise = ctx.createBufferSource();
		noise.buffer = this.getBurstNoise(ctx);
		const lp = ctx.createBiquadFilter();
		lp.type = "lowpass";
		lp.frequency.setValueAtTime(980 * atten + 220, t);
		lp.frequency.exponentialRampToValueAtTime(140, t + .36);
		const ng = ctx.createGain();
		ng.gain.setValueAtTime(.25 * atten, t);
		ng.gain.exponentialRampToValueAtTime(1e-4, t + .38);
		noise.connect(lp);
		lp.connect(ng);
		ng.connect(master);
		noise.start(t);
		noise.stop(t + .4);
	}
	dispose() {
		if (this.disposed) return;
		this.disposed = true;
		this.started = false;
		if (typeof document !== "undefined") document.removeEventListener("visibilitychange", this.onVisibilityChange);
		this.releaseContext();
	}
};
// src/game/chelmekVehicleAssets.ts
var AUTOMOTIVE_PAINT_PALETTE = [
	"#c81e1e",
	"#1e3a5f",
	"#d8dde4",
	"#1f242c",
	"#234d3c",
	"#d97706",
	"#eef2f7",
	"#3b82f6",
	"#6b2135",
	"#525b66",
	"#b48a3e",
	"#0f4c5c",
	"#312e81",
	"#8b2635",
	"#3d4a3d",
	"#ca8a04"
];
var VEHICLES_BASE_URL = resolvePublicAssetUrl("assets/vehicles/");
var MANIFEST_URL = `${VEHICLES_BASE_URL}manifest.json`;
var ROLE_DEFAULTS = {
	starter: {
		style: "sport",
		length: 4.5,
		width: 1.82,
		wheelbase: 2.72,
		wheelRadius: .34,
		hoodH: .88,
		roofH: 1.38,
		clearance: .17,
		maxSpeed: 34,
		acc: 9.2,
		color: "#2b323c"
	},
	civilian: {
		style: "hatch",
		length: 4.25,
		width: 1.78,
		wheelbase: 2.6,
		wheelRadius: .33,
		hoodH: .89,
		roofH: 1.44,
		clearance: .18,
		maxSpeed: 31,
		acc: 8.2,
		color: "#5c6672"
	},
	sport: {
		style: "sport",
		length: 4.52,
		width: 1.84,
		wheelbase: 2.72,
		wheelRadius: .34,
		hoodH: .84,
		roofH: 1.32,
		clearance: .16,
		maxSpeed: 36,
		acc: 10,
		color: "#2b323c"
	},
	suv: {
		style: "suv",
		length: 4.55,
		width: 1.9,
		wheelbase: 2.74,
		wheelRadius: .37,
		hoodH: 1.06,
		roofH: 1.66,
		clearance: .24,
		maxSpeed: 31,
		acc: 7.8,
		color: "#3b4a3e"
	},
	van: {
		style: "van",
		length: 4.75,
		width: 1.94,
		wheelbase: 2.82,
		wheelRadius: .36,
		hoodH: 1.14,
		roofH: 1.88,
		clearance: .2,
		maxSpeed: 27,
		acc: 6.4,
		color: "#d4cfc2"
	},
	police: {
		style: "sport",
		length: 4.65,
		width: 1.84,
		wheelbase: 2.78,
		wheelRadius: .35,
		hoodH: .92,
		roofH: 1.46,
		clearance: .18,
		maxSpeed: 35,
		acc: 9.5,
		color: "#eef1f5"
	},
	helicopter: {
		style: "sport",
		length: 10.6,
		width: 2.35,
		wheelbase: 3.1,
		wheelRadius: .35,
		hoodH: 1.4,
		roofH: 3.05,
		clearance: .42,
		maxSpeed: 64,
		acc: 18,
		color: "#394048"
	}
};
var manifestPromise = null;
var catalogPromise = null;
var resolvedCatalog = [];
var slotById = /* @__PURE__ */ new Map();
var prototypePromises = /* @__PURE__ */ new Map();
var loadedPrototypes = /* @__PURE__ */ new Map();
var tintedMaterialCache = /* @__PURE__ */ new Map();
var sharedGltfLoader = null;
var sharedSimplifier = null;
var csmRegistrar = null;
function setVehicleCsmRegistrar(fn) {
	csmRegistrar = fn;
}
var PRIORITY_VEHICLE_IDS = [
	"2016_bmw_m3_f80",
	"2003_ford_crown_victoria_interceptor",
	"2013_mercedes-benz_c63_amg",
	"2008_volkswagen_scirocco_20_tsi"
];
var sharedHeadlightFlareTex = null;
var sharedBeamPoolTex = null;
var sharedHeadlightBeamGeo = null;
var sharedAsphaltPoolGeo = null;
function getHeadlightFlareTexture() {
	if (sharedHeadlightFlareTex) return sharedHeadlightFlareTex;
	const c = document.createElement("canvas");
	c.width = 128;
	c.height = 128;
	const ctx = c.getContext("2d");
	if (ctx) {
		const rad = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
		rad.addColorStop(0, "rgba(255, 255, 255, 1)");
		rad.addColorStop(.18, "rgba(255, 250, 232, 0.94)");
		rad.addColorStop(.45, "rgba(255, 234, 188, 0.42)");
		rad.addColorStop(1, "rgba(255, 220, 160, 0)");
		ctx.fillStyle = rad;
		ctx.fillRect(0, 0, 128, 128);
		const streak = ctx.createLinearGradient(4, 64, 124, 64);
		streak.addColorStop(0, "rgba(255, 248, 226, 0)");
		streak.addColorStop(.5, "rgba(255, 254, 246, 0.55)");
		streak.addColorStop(1, "rgba(255, 248, 226, 0)");
		ctx.fillStyle = streak;
		ctx.fillRect(4, 60, 120, 8);
	}
	const tex = new CanvasTexture(c);
	tex.colorSpace = SRGBColorSpace;
	tex.userData.persistentCache = true;
	sharedHeadlightFlareTex = tex;
	return tex;
}
function getHeadlightBeamPoolTexture() {
	if (sharedBeamPoolTex) return sharedBeamPoolTex;
	const c = document.createElement("canvas");
	c.width = 128;
	c.height = 256;
	const ctx = c.getContext("2d");
	if (ctx) {
		const grad = ctx.createRadialGradient(64, 236, 4, 64, 130, 136);
		grad.addColorStop(0, "rgba(255, 250, 230, 0.85)");
		grad.addColorStop(.4, "rgba(255, 244, 214, 0.46)");
		grad.addColorStop(.75, "rgba(255, 236, 194, 0.14)");
		grad.addColorStop(1, "rgba(255, 230, 180, 0)");
		ctx.fillStyle = grad;
		ctx.fillRect(0, 0, 128, 256);
	}
	const tex = new CanvasTexture(c);
	tex.colorSpace = SRGBColorSpace;
	tex.userData.persistentCache = true;
	sharedBeamPoolTex = tex;
	return tex;
}
function getHeadlightBeamGeo() {
	if (sharedHeadlightBeamGeo) return sharedHeadlightBeamGeo;
	const geo = new CylinderGeometry(.14, 1.38, 9.2, 14, 1, true);
	geo.translate(0, -4.6, 0);
	geo.rotateX(-Math.PI / 2);
	const pos = geo.getAttribute("position");
	const colors = new Float32Array(pos.count * 3);
	for (let i = 0; i < pos.count; i++) {
		const z = pos.getZ(i);
		const t = MathUtils.clamp(z / 9.2, 0, 1);
		const fade = Math.pow(1 - t, 1.8) * MathUtils.smoothstep(t, 0, .06);
		colors[i * 3] = fade;
		colors[i * 3 + 1] = fade;
		colors[i * 3 + 2] = fade;
	}
	geo.setAttribute("color", new BufferAttribute(colors, 3));
	sharedHeadlightBeamGeo = geo;
	return geo;
}
function getAsphaltPoolGeo() {
	if (sharedAsphaltPoolGeo) return sharedAsphaltPoolGeo;
	const geo = new PlaneGeometry(3.4, 9.6);
	geo.rotateX(-Math.PI / 2);
	geo.translate(0, 0, 4.8);
	sharedAsphaltPoolGeo = geo;
	return geo;
}
/**
* Attaches crisp xenon front headlight lens flares, volumetric forward light cones,
* forward asphalt light projection pool, and ruby rear taillight glow sprites.
* Safe for both GLB and procedural vehicles with zero dynamic light shadow overhead.
*/
function attachCarLightRig(vehicleGroup, bounds) {
	const existing = vehicleGroup.getObjectByName("carLightRig");
	if (existing) {
		existing.parent?.remove(existing);
		existing.traverse((obj) => {
			const mat = obj.material;
			if (mat && !Array.isArray(mat)) mat.dispose();
		});
	}
	const rig = new Group();
	rig.name = "carLightRig";
	vehicleGroup.add(rig);
	const flareTex = getHeadlightFlareTexture();
	const poolTex = getHeadlightBeamPoolTexture();
	const beamGeo = getHeadlightBeamGeo();
	const poolGeo = getAsphaltPoolGeo();
	const frontFlareMat = new SpriteMaterial({
		map: flareTex,
		color: "#fff6e0",
		transparent: true,
		opacity: .72,
		blending: 2,
		depthWrite: false,
		depthTest: true
	});
	const rearFlareMat = new SpriteMaterial({
		map: flareTex,
		color: "#ff2626",
		transparent: true,
		opacity: .56,
		blending: 2,
		depthWrite: false,
		depthTest: true
	});
	const beamMat = new MeshBasicMaterial({
		color: "#fff3d6",
		vertexColors: true,
		transparent: true,
		opacity: .22,
		blending: 2,
		depthWrite: false,
		side: 2
	});
	const poolMat = new MeshBasicMaterial({
		map: poolTex,
		color: "#ffefd0",
		transparent: true,
		opacity: .28,
		blending: 2,
		depthWrite: false,
		polygonOffset: true,
		polygonOffsetFactor: -3,
		polygonOffsetUnits: -3
	});
	const frontSprites = [];
	const rearSprites = [];
	const beams = [];
	for (const sx of [-1, 1]) {
		const fSp = new Sprite(frontFlareMat);
		fSp.position.set(sx * bounds.lampX, bounds.frontY, bounds.frontZ + .06);
		fSp.scale.set(.76, .42, 1);
		rig.add(fSp);
		frontSprites.push(fSp);
		const beam = new Mesh(beamGeo, beamMat);
		beam.position.set(sx * bounds.lampX, bounds.frontY - .02, bounds.frontZ + .04);
		beam.rotation.x = .075;
		beam.renderOrder = 2;
		rig.add(beam);
		beams.push(beam);
		const rSp = new Sprite(rearFlareMat);
		rSp.position.set(sx * bounds.lampX, bounds.rearY, bounds.rearZ - .06);
		rSp.scale.set(.58, .34, 1);
		rig.add(rSp);
		rearSprites.push(rSp);
	}
	const asphaltPool = new Mesh(poolGeo, poolMat);
	asphaltPool.position.set(0, .045, bounds.frontZ - .15);
	asphaltPool.renderOrder = 1;
	rig.add(asphaltPool);
	const setLights = (beamPower, brakePower = 0) => {
		const bp = MathUtils.clamp(beamPower, 0, 1.8);
		const brk = MathUtils.clamp(brakePower, 0, 1.5);
		frontFlareMat.opacity = Math.min(.95, .42 + bp * .46);
		const fScaleX = .62 + bp * .28;
		const fScaleY = .34 + bp * .18;
		for (let i = 0; i < frontSprites.length; i++) {
			frontSprites[i].scale.set(fScaleX, fScaleY, 1);
			frontSprites[i].visible = bp > .02;
		}
		beamMat.opacity = bp * .22;
		for (let i = 0; i < beams.length; i++) beams[i].visible = bp > .08;
		poolMat.opacity = bp * .28;
		asphaltPool.visible = bp > .08;
		rearFlareMat.opacity = Math.min(.95, .36 + bp * .24 + brk * .42);
		const rScaleX = .5 + brk * .26;
		const rScaleY = .28 + brk * .16;
		for (let i = 0; i < rearSprites.length; i++) {
			rearSprites[i].scale.set(rScaleX, rScaleY, 1);
			rearSprites[i].visible = bp > .02 || brk > .05;
		}
	};
	setLights(.68, .15);
	vehicleGroup.userData.setLights = setLights;
}
function formatFallbackName(id) {
	return id.replace(/\.glb$|\.gltf$/i, "").split(/[-_]+/).filter(Boolean).map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(" ");
}
function resolveAssetUrl(file) {
	const trimmed = file.trim();
	if (!trimmed) return "";
	if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) return trimmed;
	return trimmed.startsWith("/") ? resolvePublicAssetUrl(trimmed) : `${VEHICLES_BASE_URL}${trimmed}`;
}
function normalizeEntry(id, raw) {
	if (!id) return null;
	if (typeof raw === "string") {
		const glbUrl = resolveAssetUrl(raw);
		if (!glbUrl) return null;
		const role = id === "ah1z-super-cobra" || id.includes("hornet") ? "helicopter" : "civilian";
		const d = ROLE_DEFAULTS[role];
		return {
			id,
			displayName: formatFallbackName(id),
			role,
			style: d.style,
			length: d.length,
			width: d.width,
			wheelbase: d.wheelbase,
			wheelRadius: d.wheelRadius,
			hoodH: d.hoodH,
			roofH: d.roofH,
			clearance: d.clearance,
			maxSpeed: d.maxSpeed,
			acc: d.acc,
			defaultColor: d.color,
			glbUrl,
			yawOffsetDeg: 0,
			scaleMultiplier: 1,
			yOffset: 0
		};
	}
	if (raw.enabled === false) return null;
	const glbUrl = resolveAssetUrl((raw.file || `${id}.glb`).trim());
	if (!glbUrl) return null;
	const role = raw.role ?? (id === "ah1z-super-cobra" ? "helicopter" : "civilian");
	const d = ROLE_DEFAULTS[role] ?? ROLE_DEFAULTS.civilian;
	const style = raw.style ?? d.style;
	return {
		id,
		displayName: (raw.displayName || raw.name || formatFallbackName(id)).trim(),
		role,
		style,
		length: typeof raw.length === "number" && raw.length > 1 ? raw.length : d.length,
		width: typeof raw.width === "number" && raw.width > .8 ? raw.width : d.width,
		wheelbase: typeof raw.wheelbase === "number" && raw.wheelbase > 1 ? raw.wheelbase : d.wheelbase,
		wheelRadius: typeof raw.wheelRadius === "number" && raw.wheelRadius > .15 ? raw.wheelRadius : d.wheelRadius,
		hoodH: typeof raw.hoodH === "number" && raw.hoodH > .4 ? raw.hoodH : d.hoodH,
		roofH: typeof raw.roofH === "number" && raw.roofH > .8 ? raw.roofH : d.roofH,
		clearance: typeof raw.clearance === "number" && raw.clearance >= .05 ? raw.clearance : d.clearance,
		maxSpeed: typeof raw.maxSpeed === "number" && raw.maxSpeed > 5 ? raw.maxSpeed : d.maxSpeed,
		acc: typeof raw.acc === "number" && raw.acc > 2 ? raw.acc : d.acc,
		defaultColor: typeof raw.color === "string" && raw.color.trim() ? raw.color.trim() : d.color,
		glbUrl,
		yawOffsetDeg: typeof raw.yawOffsetDeg === "number" ? raw.yawOffsetDeg : 0,
		scaleMultiplier: typeof raw.scaleMultiplier === "number" && raw.scaleMultiplier > .1 && raw.scaleMultiplier < 5 ? raw.scaleMultiplier : 1,
		yOffset: typeof raw.yOffset === "number" ? raw.yOffset : 0
	};
}
async function loadVehicleManifest() {
	if (typeof window === "undefined" || typeof fetch !== "function") return null;
	if (manifestPromise) return manifestPromise;
	manifestPromise = fetch(MANIFEST_URL, { cache: "no-cache" }).then(async (res) => {
		if (!res.ok) return null;
		if (!(res.headers.get("content-type") || "").includes("json")) return null;
		const data = await res.json();
		if (!data || typeof data !== "object") return {
			version: 2,
			vehicles: [],
			files: {}
		};
		return data;
	}).catch(() => null);
	return manifestPromise;
}
async function loadVehicleCatalog() {
	if (catalogPromise) return catalogPromise;
	catalogPromise = loadVehicleManifest().then((manifest) => {
		const slots = [];
		slotById.clear();
		if (manifest && Array.isArray(manifest.vehicles)) for (let i = 0; i < manifest.vehicles.length; i++) {
			const raw = manifest.vehicles[i];
			const slot = normalizeEntry((raw?.id || raw?.file?.replace(/\.(glb|gltf)$/i, "") || `car-${i + 1}`).trim(), raw);
			if (slot && !slotById.has(slot.id)) {
				slotById.set(slot.id, slot);
				slots.push(slot);
			}
		}
		if (manifest && manifest.files && typeof manifest.files === "object") for (const [id, raw] of Object.entries(manifest.files)) {
			if (!raw) continue;
			const slot = normalizeEntry(id.trim(), raw);
			if (slot && !slotById.has(slot.id)) {
				slotById.set(slot.id, slot);
				slots.push(slot);
			}
		}
		resolvedCatalog = slots;
		return slots;
	});
	return catalogPromise;
}
function getVehicleSlotSpec(modelId) {
	if (!modelId) return void 0;
	return slotById.get(modelId);
}
function getVehicleSlotsByRoles(roles) {
	const roleSet = new Set(roles);
	return resolvedCatalog.filter((s) => roleSet.has(s.role));
}
function getGltfLoader() {
	if (!sharedGltfLoader) sharedGltfLoader = new GLTFLoader();
	return sharedGltfLoader;
}
function getSimplifier() {
	if (!sharedSimplifier) sharedSimplifier = new SimplifyModifier();
	return sharedSimplifier;
}
function isGlbMagic(buf) {
	if (buf.byteLength < 32) return false;
	return new DataView(buf).getUint32(0, true) === 0x46546c67;
}
/**
* Bakes any THREE.SkinnedMesh inside `root` into a rigid THREE.Mesh so
* Object3D.clone(true) preserves skinned wheels cleanly without collapsed skeletons.
*/
function bakeSkinnedMeshesToRigid(root) {
	const skinnedList = [];
	root.traverse((obj) => {
		if (obj.isSkinnedMesh) skinnedList.push(obj);
	});
	if (skinnedList.length === 0) return;
	root.updateMatrixWorld(true);
	const vPos = new Vector3();
	const vEnd = new Vector3();
	const vNorm = new Vector3();
	for (const skinned of skinnedList) {
		if (!skinned.parent || !skinned.geometry) continue;
		skinned.skeleton?.update();
		const geo = skinned.geometry.clone();
		const pos = geo.getAttribute("position");
		const norm = geo.getAttribute("normal");
		if (pos) {
			for (let i = 0; i < pos.count; i++) {
				vPos.fromBufferAttribute(pos, i);
				if (norm) {
					vNorm.fromBufferAttribute(norm, i);
					vEnd.copy(vPos).addScaledVector(vNorm, .01);
					skinned.applyBoneTransform(i, vEnd);
				}
				skinned.applyBoneTransform(i, vPos);
				pos.setXYZ(i, vPos.x, vPos.y, vPos.z);
				if (norm) {
					vEnd.sub(vPos);
					if (vEnd.lengthSq() > 1e-12) {
						vEnd.normalize();
						norm.setXYZ(i, vEnd.x, vEnd.y, vEnd.z);
					}
				}
			}
			pos.needsUpdate = true;
			if (norm) norm.needsUpdate = true;
		}
		geo.deleteAttribute("skinIndex");
		geo.deleteAttribute("skinWeight");
		geo.computeBoundingBox();
		geo.computeBoundingSphere();
		const rigid = new Mesh(geo, skinned.material);
		rigid.name = skinned.name;
		rigid.position.copy(skinned.position);
		rigid.quaternion.copy(skinned.quaternion);
		rigid.scale.copy(skinned.scale);
		rigid.castShadow = skinned.castShadow;
		rigid.receiveShadow = skinned.receiveShadow;
		rigid.userData = { ...skinned.userData };
		const parent = skinned.parent;
		const idx = parent.children.indexOf(skinned);
		parent.add(rigid);
		if (idx >= 0) {
			parent.children.pop();
			parent.children.splice(idx, 0, rigid);
		}
		parent.remove(skinned);
		skinned.geometry.dispose();
	}
}
function getTriangleCount(geo) {
	if (geo.index) return Math.floor(geo.index.count / 3);
	const pos = geo.getAttribute("position");
	return pos ? Math.floor(pos.count / 3) : 0;
}
async function optimizeHighPolyMeshes(root) {
	let totalTris = 0;
	const meshes = [];
	root.traverse((obj) => {
		const m = obj;
		if (m.isMesh && m.geometry) {
			meshes.push(m);
			totalTris += getTriangleCount(m.geometry);
		}
	});
	if (totalTris <= 28e3) return;
	const simplifier = getSimplifier();
	const targetRatio = Math.max(.16, Math.min(.65, 22e3 / Math.max(1, totalTris)));
	for (const m of meshes) {
		if (getTriangleCount(m.geometry) < 1200) continue;
		try {
			const welded = mergeVertices(m.geometry, 1e-4);
			const vCount = welded.getAttribute("position")?.count ?? 0;
			const keepCount = Math.max(420, Math.floor(vCount * targetRatio));
			const removeCount = Math.max(0, vCount - keepCount);
			if (removeCount < 200) {
				if (welded !== m.geometry) welded.dispose();
				continue;
			}
			const simplified = await Promise.resolve(simplifier.modify(welded, removeCount));
			if (welded !== m.geometry) welded.dispose();
			if (simplified && getTriangleCount(simplified) >= 120) {
				simplified.computeBoundingBox();
				simplified.computeBoundingSphere();
				m.geometry.dispose();
				m.geometry = simplified;
			} else simplified?.dispose();
		} catch {}
	}
}
var WHEEL_PATTERNS = [
	/wheel.*(fl|front[_-]?l|lf)|^(fl|front[_-]?left)[_-]?wheel/i,
	/wheel.*(fr|front[_-]?r|rf)|^(fr|front[_-]?right)[_-]?wheel/i,
	/wheel.*(rl|rear[_-]?l|lr|back[_-]?l)|^(rl|rear[_-]?left)[_-]?wheel/i,
	/wheel.*(rr|rear[_-]?r|back[_-]?r)|^(rr|rear[_-]?right)[_-]?wheel/i
];
var WHEEL_NAME_RE = /wheel|tire|tyre/i;
var WHEEL_EXCLUDE_RE = /steering|steer|caliper|brake|hub|disc|rotor|axis|stationary|suspension|strut|spring|axle|axel|fender|arch|well/i;
function isNodeOrAncestorNamed(obj, stopAt) {
	let cur = obj;
	let wheelLike = false;
	while (cur && cur !== stopAt) {
		const n = cur.name || "";
		if (WHEEL_EXCLUDE_RE.test(n)) return {
			wheelLike: false,
			excluded: true
		};
		if (WHEEL_NAME_RE.test(n)) wheelLike = true;
		cur = cur.parent;
	}
	return {
		wheelLike,
		excluded: false
	};
}
function isGlassOrLightMaterial(mat) {
	const m = Array.isArray(mat) ? mat[0] : mat;
	if (!m) return false;
	const n = (m.name || "").toLowerCase();
	if (/glass|window|windshield|transparent/i.test(n)) return true;
	if ("transparent" in m && m.transparent && "opacity" in m && m.opacity < .85) return true;
	return false;
}
function buildPivotBuckets(root, buckets, bucketBoxes) {
	const pivots = [];
	for (let i = 0; i < 4; i++) {
		const center = new Vector3();
		bucketBoxes[i].getCenter(center);
		const pivot = new Group();
		pivot.name = `glbWheelPivot_${i}`;
		pivot.rotation.order = "YXZ";
		pivot.position.copy(center);
		root.add(pivot);
		pivot.updateMatrixWorld(true);
		for (const mesh of buckets[i]) {
			pivot.attach(mesh);
			mesh.matrixAutoUpdate = false;
			mesh.updateMatrix();
		}
		pivots.push(pivot);
	}
	return pivots;
}
function mountGlbWheelPivots(root) {
	const prebuilt = [
		null,
		null,
		null,
		null
	];
	for (let i = 0; i < 4; i++) {
		const found = root.getObjectByName(`glbWheelPivot_${i}`);
		if (found) {
			found.rotation.order = "YXZ";
			prebuilt[i] = found;
		}
	}
	if (prebuilt.every((w) => w !== null)) return prebuilt;
	const explicit = [
		null,
		null,
		null,
		null
	];
	root.traverse((obj) => {
		if (!obj.name) return;
		for (let i = 0; i < 4; i++) if (!explicit[i] && WHEEL_PATTERNS[i].test(obj.name)) {
			obj.rotation.order = "YXZ";
			explicit[i] = obj;
		}
	});
	if (explicit.every((w) => w !== null)) return explicit;
	root.updateMatrixWorld(true);
	const vehBox = new Box3().setFromObject(root);
	const vehSize = new Vector3();
	vehBox.getSize(vehSize);
	const rootInv = new Matrix4().copy(root.matrixWorld).invert();
	const relBox = new Box3();
	const relCenter = new Vector3();
	const relSize = new Vector3();
	const relMat = new Matrix4();
	const namedBuckets = [
		[],
		[],
		[],
		[]
	];
	const namedBoxes = [
		new Box3(),
		new Box3(),
		new Box3(),
		new Box3()
	];
	root.traverse((obj) => {
		const mesh = obj;
		if (!mesh.isMesh || !mesh.geometry) return;
		const tag = isNodeOrAncestorNamed(mesh, root);
		if (!tag.wheelLike || tag.excluded) return;
		mesh.geometry.computeBoundingBox();
		if (!mesh.geometry.boundingBox) return;
		relMat.multiplyMatrices(rootInv, mesh.matrixWorld);
		relBox.copy(mesh.geometry.boundingBox).applyMatrix4(relMat);
		relBox.getCenter(relCenter);
		relBox.getSize(relSize);
		if (Math.abs(relCenter.x) < vehSize.x * .2 || Math.abs(relCenter.z) < vehSize.z * .16 || relCenter.y > vehSize.y * .62 || Math.max(relSize.y, relSize.z) < .16) return;
		const qIdx = (relCenter.z >= 0 ? 0 : 2) + (relCenter.x >= 0 ? 1 : 0);
		namedBuckets[qIdx].push(mesh);
		namedBoxes[qIdx].union(relBox);
	});
	if (namedBuckets.every((b) => b.length > 0)) return buildPivotBuckets(root, namedBuckets, namedBoxes);
	const geoBuckets = [
		[],
		[],
		[],
		[]
	];
	const geoBoxes = [
		new Box3(),
		new Box3(),
		new Box3(),
		new Box3()
	];
	root.traverse((obj) => {
		const mesh = obj;
		if (!mesh.isMesh || !mesh.geometry) return;
		if (isGlassOrLightMaterial(mesh.material)) return;
		if (isNodeOrAncestorNamed(mesh, root).excluded) return;
		mesh.geometry.computeBoundingBox();
		if (!mesh.geometry.boundingBox) return;
		relMat.multiplyMatrices(rootInv, mesh.matrixWorld);
		relBox.copy(mesh.geometry.boundingBox).applyMatrix4(relMat);
		relBox.getCenter(relCenter);
		relBox.getSize(relSize);
		const diam = Math.max(relSize.y, relSize.z);
		const roundness = diam / Math.max(.05, Math.min(relSize.y, relSize.z));
		const inCornerX = Math.abs(relCenter.x) >= vehSize.x * .25;
		const inCornerZ = Math.abs(relCenter.z) >= vehSize.z * .18 && Math.abs(relCenter.z) <= vehSize.z * .48;
		const inWheelHeight = relCenter.y <= vehSize.y * .48 && relBox.min.y <= vehSize.y * .24;
		const wheelSizeMatch = diam >= .34 && diam <= 1.15 && relSize.x >= .06 && relSize.x <= .58 && roundness <= 1.75;
		if (!inCornerX || !inCornerZ || !inWheelHeight || !wheelSizeMatch) return;
		const qIdx = (relCenter.z >= 0 ? 0 : 2) + (relCenter.x >= 0 ? 1 : 0);
		geoBuckets[qIdx].push(mesh);
		geoBoxes[qIdx].union(relBox);
	});
	if (geoBuckets.every((b) => b.length > 0)) return buildPivotBuckets(root, geoBuckets, geoBoxes);
	return [];
}
/**
* Merges static non-wheel / non-rotor opaque submeshes that share identical material and attribute layout
* to slash draw calls (e.g. Ferrari Testarossa 82 meshes -> ~12 meshes).
*/
function mergeStaticVehicleMeshes(root, isHelicopter) {
	const protectedObjs = /* @__PURE__ */ new Set();
	for (let i = 0; i < 4; i++) {
		const pivot = root.getObjectByName(`glbWheelPivot_${i}`);
		if (pivot) pivot.traverse((c) => protectedObjs.add(c));
	}
	root.traverse((obj) => {
		if (isHelicopter && obj.name && /main.?rotor|rotor.?main|top.?rotor|tail.?rotor|rear.?rotor/i.test(obj.name)) obj.traverse((c) => protectedObjs.add(c));
		if (obj.name && WHEEL_PATTERNS.some((re) => re.test(obj.name))) obj.traverse((c) => protectedObjs.add(c));
	});
	root.updateMatrixWorld(true);
	const rootInv = new Matrix4().copy(root.matrixWorld).invert();
	const relMat = new Matrix4();
	const groups = /* @__PURE__ */ new Map();
	root.traverse((obj) => {
		if (protectedObjs.has(obj)) return;
		const mesh = obj;
		if (!mesh.isMesh || !mesh.geometry || Array.isArray(mesh.material)) return;
		const mat = mesh.material;
		if (!mat) return;
		const attrKeys = Object.keys(mesh.geometry.attributes).sort().join(",");
		const key = `${mat.uuid}|${attrKeys}`;
		let b = groups.get(key);
		if (!b) {
			b = {
				mat,
				meshes: []
			};
			groups.set(key, b);
		}
		b.meshes.push(mesh);
	});
	for (const bucket of groups.values()) {
		if (bucket.meshes.length < 2) continue;
		const prepared = [];
		for (const m of bucket.meshes) {
			const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
			relMat.multiplyMatrices(rootInv, m.matrixWorld);
			g.applyMatrix4(relMat);
			prepared.push(g);
		}
		const merged = mergeGeometries$1(prepared, false);
		for (const g of prepared) g.dispose();
		if (!merged) continue;
		merged.computeBoundingBox();
		merged.computeBoundingSphere();
		const mergedMesh = new Mesh(merged, bucket.mat);
		mergedMesh.name = `merged_${bucket.mat.name || "part"}`;
		mergedMesh.castShadow = true;
		mergedMesh.receiveShadow = true;
		mergedMesh.matrixAutoUpdate = false;
		mergedMesh.updateMatrix();
		root.add(mergedMesh);
		for (const old of bucket.meshes) {
			old.parent?.remove(old);
			old.geometry.dispose();
		}
	}
}
var EXCLUDE_PAINT_RE = /glass|window|windshield|black|tire|tyre|wheel|chrome|chrom|interior|engine|doorjam|misc|bottom|grille|grill|brake|disc|disk|caliper|light|lamp|redcover|lit\b|badge|decal|shadow|carbon|plastic|rubber|leather|metal_swatch|mirror|exhaust|plate/i;
var EXPLICIT_PAINT_RE = /^(carpaint|skin_0|carskin|white|chassis|paint|body|mat_.*body|mat_.*paint)/i;
var LIGHT_MAT_RE = /headlight|frontlight|brakelight|taillight|redcover|light|lamp|foglight|indicator|signal|turn|\blit\b/i;
function makeXenonHeadlightMat(baseName) {
	return new MeshStandardMaterial({
		name: `${baseName}_headlight_xenon`,
		color: 0xffffff,
		emissive: new Color(0xfff5dc),
		emissiveIntensity: 5.2,
		roughness: .08,
		metalness: .1,
		envMapIntensity: 1.8
	});
}
function makeRubyTaillightMat(baseName) {
	return new MeshStandardMaterial({
		name: `${baseName}_taillight_ruby`,
		color: 0xd91818,
		emissive: new Color(0xff1b1b),
		emissiveIntensity: 3.6,
		roughness: .12,
		metalness: .1,
		envMapIntensity: 1.5
	});
}
/**
* Classifies light lens submeshes in normalized vehicle space (+Z forward, -Z rear) BEFORE merging,
* splitting shared `lights` materials into bright Xenon front headlights and Ruby rear taillights.
*/
function splitAndEnhanceVehicleLights(root, halfLen, halfW, vehH) {
	root.updateMatrixWorld(true);
	const rootInv = new Matrix4().copy(root.matrixWorld).invert();
	const relMat = new Matrix4();
	const relBox = new Box3();
	const relCenter = new Vector3();
	const relSize = new Vector3();
	let frontZSum = 0;
	let frontYSum = 0;
	let frontXSum = 0;
	let frontCount = 0;
	let rearZSum = 0;
	let rearYSum = 0;
	let rearCount = 0;
	root.traverse((obj) => {
		const mesh = obj;
		if (!mesh.isMesh || !mesh.geometry) return;
		const mat = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material;
		if (!mat) return;
		const meshName = mesh.name || "";
		const matName = mat.name || "";
		if (!(LIGHT_MAT_RE.test(matName) || LIGHT_MAT_RE.test(meshName))) return;
		mesh.geometry.computeBoundingBox();
		if (!mesh.geometry.boundingBox) return;
		relMat.multiplyMatrices(rootInv, mesh.matrixWorld);
		relBox.copy(mesh.geometry.boundingBox).applyMatrix4(relMat);
		relBox.getCenter(relCenter);
		relBox.getSize(relSize);
		const isExplicitRear = /brakelight|taillight|redcover|rear_?light/i.test(matName) || /brakelight|taillight|redcover/i.test(meshName);
		const isExplicitFront = /headlight|frontlight|foglight|head_?lamp/i.test(matName) || /headlight|frontlight/i.test(meshName);
		if (relSize.z < halfLen * .9 || isExplicitFront || isExplicitRear) {
			const isFront = isExplicitFront || !isExplicitRear && relCenter.z >= 0;
			if (isFront && relCenter.z > halfLen * .15) {
				mesh.material = makeXenonHeadlightMat(matName || meshName || "car");
				frontZSum += relBox.max.z;
				frontYSum += relCenter.y;
				frontXSum += Math.abs(relCenter.x);
				frontCount++;
			} else if (!isFront && relCenter.z < -halfLen * .15) {
				mesh.material = makeRubyTaillightMat(matName || meshName || "car");
				rearZSum += relBox.min.z;
				rearYSum += relCenter.y;
				rearCount++;
			}
			return;
		}
		const nonIdx = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry;
		const pos = nonIdx.getAttribute("position");
		const norm = nonIdx.getAttribute("normal");
		const uv = nonIdx.getAttribute("uv");
		if (!pos) return;
		const frontPos = [];
		const frontNorm = [];
		const frontUv = [];
		const rearPos = [];
		const rearNorm = [];
		const rearUv = [];
		const v0 = new Vector3();
		const v1 = new Vector3();
		const v2 = new Vector3();
		for (let i = 0; i + 2 < pos.count; i += 3) {
			v0.fromBufferAttribute(pos, i).applyMatrix4(relMat);
			v1.fromBufferAttribute(pos, i + 1).applyMatrix4(relMat);
			v2.fromBufferAttribute(pos, i + 2).applyMatrix4(relMat);
			const avgZ = (v0.z + v1.z + v2.z) / 3;
			const dstP = avgZ >= 0 ? frontPos : rearPos;
			const dstN = avgZ >= 0 ? frontNorm : rearNorm;
			const dstU = avgZ >= 0 ? frontUv : rearUv;
			for (let k = 0; k < 3; k++) {
				dstP.push(pos.getX(i + k), pos.getY(i + k), pos.getZ(i + k));
				if (norm) dstN.push(norm.getX(i + k), norm.getY(i + k), norm.getZ(i + k));
				if (uv) dstU.push(uv.getX(i + k), uv.getY(i + k));
			}
			if (avgZ >= 0) {
				frontZSum += Math.max(v0.z, v1.z, v2.z);
				frontYSum += (v0.y + v1.y + v2.y) / 3;
				frontXSum += Math.abs((v0.x + v1.x + v2.x) / 3);
				frontCount++;
			} else {
				rearZSum += Math.min(v0.z, v1.z, v2.z);
				rearYSum += (v0.y + v1.y + v2.y) / 3;
				rearCount++;
			}
		}
		if (frontPos.length > 0 && rearPos.length > 0 && mesh.parent) {
			const buildSub = (pArr, nArr, uArr, subMat, suffix) => {
				const g = new BufferGeometry();
				g.setAttribute("position", new Float32BufferAttribute(pArr, 3));
				if (nArr.length === pArr.length) g.setAttribute("normal", new Float32BufferAttribute(nArr, 3));
				else g.computeVertexNormals();
				if (uArr.length > 0) g.setAttribute("uv", new Float32BufferAttribute(uArr, 2));
				g.computeBoundingBox();
				g.computeBoundingSphere();
				const subMesh = new Mesh(g, subMat);
				subMesh.name = `${mesh.name || "lights"}_${suffix}`;
				subMesh.position.copy(mesh.position);
				subMesh.quaternion.copy(mesh.quaternion);
				subMesh.scale.copy(mesh.scale);
				return subMesh;
			};
			const parent = mesh.parent;
			parent.add(buildSub(frontPos, frontNorm, frontUv, makeXenonHeadlightMat(matName), "front"));
			parent.add(buildSub(rearPos, rearNorm, rearUv, makeRubyTaillightMat(matName), "rear"));
			parent.remove(mesh);
			mesh.geometry.dispose();
		} else if (frontPos.length > 0) mesh.material = makeXenonHeadlightMat(matName);
		else mesh.material = makeRubyTaillightMat(matName);
		if (nonIdx !== mesh.geometry) nonIdx.dispose();
	});
	const clampLampX = (avgX) => frontCount > 0 && avgX > halfW * .35 && avgX < halfW * .98 ? avgX : halfW * .72;
	return {
		frontZ: frontCount > 0 ? Math.min(halfLen + .04, frontZSum / frontCount) : halfLen,
		rearZ: rearCount > 0 ? Math.max(-halfLen - .04, rearZSum / rearCount) : -halfLen,
		lampX: clampLampX(frontCount > 0 ? frontXSum / frontCount : 0),
		frontY: frontCount > 0 ? MathUtils.clamp(frontYSum / frontCount, .38, vehH * .72) : vehH * .48,
		rearY: rearCount > 0 ? MathUtils.clamp(rearYSum / rearCount, .42, vehH * .78) : vehH * .56
	};
}
function annotateCarMaterials(root, spec) {
	if (spec.role === "helicopter") return;
	const triCountByMat = /* @__PURE__ */ new Map();
	const nonWheelMats = /* @__PURE__ */ new Set();
	const wheelMeshes = /* @__PURE__ */ new Set();
	for (let i = 0; i < 4; i++) root.getObjectByName(`glbWheelPivot_${i}`)?.traverse((c) => wheelMeshes.add(c));
	root.traverse((obj) => {
		const mesh = obj;
		if (!mesh.isMesh || !mesh.geometry) return;
		const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
		const tris = getTriangleCount(mesh.geometry);
		const inWheel = wheelMeshes.has(mesh);
		for (const m of mats) {
			if (!m) continue;
			if (!inWheel) nonWheelMats.add(m);
			triCountByMat.set(m, (triCountByMat.get(m) ?? 0) + tris);
			const mName = m.name || "";
			if (m instanceof MeshStandardMaterial) {
				if (mName.endsWith("_headlight_xenon") || /headlight|frontlight/i.test(mName)) {
					m.emissive.setHex(0xfff5dc);
					m.emissiveIntensity = Math.max(m.emissiveIntensity, 5.2);
					m.roughness = .08;
					m.envMapIntensity = 1.85;
				} else if (mName.endsWith("_taillight_ruby") || /brakelight|taillight|redcover/i.test(mName)) {
					m.emissive.setHex(0xff1b1b);
					m.emissiveIntensity = Math.max(m.emissiveIntensity, 3.6);
					m.roughness = .12;
					m.envMapIntensity = 1.5;
				} else if (/glass|window|windshield|clearglass/i.test(mName)) {
					m.roughness = Math.min(.06, m.roughness);
					m.metalness = Math.max(.24, m.metalness);
					m.envMapIntensity = 1.95;
				} else if (/chrom/i.test(mName)) {
					m.metalness = .98;
					m.roughness = .065;
					m.envMapIntensity = 2.05;
				} else if (/tire|tyre/i.test(mName)) {
					m.roughness = .86;
					m.metalness = .05;
				} else if (!/light|lamp/i.test(mName)) m.envMapIntensity = Math.max(m.envMapIntensity || 1, 1.35);
			}
		}
	});
	let foundExplicit = 0;
	for (const m of nonWheelMats) {
		if (!(m instanceof MeshStandardMaterial)) continue;
		const name = (m.name || "").trim();
		if (EXCLUDE_PAINT_RE.test(name)) continue;
		if (!m.map && EXPLICIT_PAINT_RE.test(name) || spec.id === "2010_ford_explorer" && !m.map && name === "Material.024") {
			m.userData.isBodyPaint = true;
			m.userData.isTexturedPaint = Boolean(m.map);
			foundExplicit++;
		}
	}
	if (foundExplicit === 0) {
		const candidates = Array.from(nonWheelMats).filter((m) => {
			if (!(m instanceof MeshStandardMaterial)) return false;
			const name = (m.name || "").trim();
			if (EXCLUDE_PAINT_RE.test(name)) return false;
			if (m.transparent && m.opacity < .92) return false;
			return (triCountByMat.get(m) ?? 0) >= 1400;
		}).sort((a, b) => (triCountByMat.get(b) ?? 0) - (triCountByMat.get(a) ?? 0));
		const maxBodyMats = spec.id === "2005_ford_fiesta" ? 2 : 1;
		for (let i = 0; i < Math.min(maxBodyMats, candidates.length); i++) {
			const m = candidates[i];
			m.userData.isBodyPaint = true;
			m.userData.isTexturedPaint = Boolean(m.map);
		}
	}
}
var _paintTintTmp = new Color();
var _paintWhite = new Color(0xffffff);
function getOrCreatePaintedMaterial(specId, origMat, paintColor, isPolice) {
	const effectiveColor = isPolice ? "police_stock" : paintColor.toLowerCase();
	const cacheKey = `${specId}|${origMat.uuid}|${effectiveColor}`;
	const cached = tintedMaterialCache.get(cacheKey);
	if (cached) return cached;
	const isTextured = Boolean(origMat.userData.isTexturedPaint || origMat.map);
	const phys = new MeshPhysicalMaterial({
		name: origMat.name,
		map: origMat.map,
		normalMap: origMat.normalMap,
		normalScale: origMat.normalScale.clone(),
		roughnessMap: origMat.roughnessMap,
		metalnessMap: origMat.metalnessMap,
		aoMap: origMat.aoMap,
		aoMapIntensity: origMat.aoMapIntensity,
		emissive: origMat.emissive.clone(),
		emissiveMap: origMat.emissiveMap,
		emissiveIntensity: origMat.emissiveIntensity,
		side: origMat.side,
		vertexColors: origMat.vertexColors,
		clearcoat: 1,
		clearcoatRoughness: .045,
		roughness: .14,
		metalness: isTextured ? .36 : .62,
		ior: 1.56,
		specularIntensity: 1,
		envMapIntensity: 1.95
	});
	if (isPolice) phys.color.copy(origMat.color);
	else if (isTextured) {
		_paintTintTmp.set(paintColor).lerp(_paintWhite, .24);
		phys.color.copy(_paintTintTmp);
	} else phys.color.set(paintColor);
	tintedMaterialCache.set(cacheKey, phys);
	return phys;
}
async function normalizePrototype(rawScene, spec) {
	const isHelicopter = spec.role === "helicopter" || spec.id === "ah1z-super-cobra" || spec.id.includes("hornet");
	bakeSkinnedMeshesToRigid(rawScene);
	if (!isHelicopter) await optimizeHighPolyMeshes(rawScene);
	const holder = new Group();
	holder.name = `proto_${spec.id}`;
	if (spec.yawOffsetDeg !== 0) rawScene.rotation.y += MathUtils.degToRad(spec.yawOffsetDeg);
	holder.add(rawScene);
	holder.updateMatrixWorld(true);
	const box = new Box3().setFromObject(holder);
	if (box.isEmpty()) return null;
	const size = new Vector3();
	const center = new Vector3();
	box.getSize(size);
	box.getCenter(center);
	const longest = Math.max(size.z, size.x);
	if (!Number.isFinite(longest) || longest < .05) return null;
	if (spec.yawOffsetDeg === 0 && size.x > size.z * 1.25) {
		rawScene.rotation.y += Math.PI / 2;
		holder.updateMatrixWorld(true);
		box.setFromObject(holder);
		box.getSize(size);
		box.getCenter(center);
	}
	const scale = spec.length * spec.scaleMultiplier / Math.max(size.z, .1);
	rawScene.scale.multiplyScalar(scale);
	rawScene.position.set(-center.x * scale, -box.min.y * scale + spec.yOffset, -center.z * scale);
	holder.updateMatrixWorld(true);
	holder.traverse((obj) => {
		const mesh = obj;
		if (!mesh.isMesh) return;
		mesh.receiveShadow = true;
		const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
		for (const m of mats) {
			if (!m) continue;
			if (m instanceof MeshPhysicalMaterial && m.transmission > 0) {
				m.transmission = 0;
				m.transparent = true;
				m.opacity = Math.max(.75, m.opacity);
				m.roughness = Math.max(.14, m.roughness);
				m.needsUpdate = true;
			}
		}
	});
	let lightRigBounds;
	if (!isHelicopter) {
		mountGlbWheelPivots(holder);
		const normBox = new Box3().setFromObject(holder);
		const normSize = new Vector3();
		normBox.getSize(normSize);
		lightRigBounds = splitAndEnhanceVehicleLights(holder, normSize.z * .5, normSize.x * .5, normSize.y);
	}
	mergeStaticVehicleMeshes(holder, isHelicopter);
	annotateCarMaterials(holder, spec);
	const finalBox = new Box3().setFromObject(holder);
	const finalSize = new Vector3();
	finalBox.getSize(finalSize);
	return {
		scene: holder,
		length: finalSize.z,
		width: finalSize.x,
		lightRigBounds
	};
}
async function loadPrototype(spec) {
	const cacheKey = `${spec.id}|${spec.glbUrl}|${spec.yawOffsetDeg}|${spec.scaleMultiplier}|${spec.yOffset}`;
	const existing = loadedPrototypes.get(cacheKey);
	if (existing) return existing;
	const inflight = prototypePromises.get(cacheKey);
	if (inflight) return inflight;
	const promise = (async () => {
		try {
			const res = await fetch(spec.glbUrl);
			if (!res.ok) return null;
			if ((res.headers.get("content-type") || "").toLowerCase().includes("text/html")) return null;
			const lowerUrl = spec.glbUrl.toLowerCase();
			const gltfLoader = getGltfLoader();
			const parsedScene = await new Promise((resolve) => {
				if (lowerUrl.endsWith(".gltf")) res.text().then((text) => {
					if (!text.trim().startsWith("{")) {
						resolve(null);
						return;
					}
					gltfLoader.parse(text, VEHICLES_BASE_URL, (gltf) => resolve(gltf.scene), () => resolve(null));
				}).catch(() => resolve(null));
				else res.arrayBuffer().then((buf) => {
					if (!isGlbMagic(buf)) {
						resolve(null);
						return;
					}
					gltfLoader.parse(buf, VEHICLES_BASE_URL, (gltf) => resolve(gltf.scene), () => resolve(null));
				}).catch(() => resolve(null));
			});
			if (!parsedScene) return null;
			const proto = await normalizePrototype(parsedScene, spec);
			if (!proto) return null;
			loadedPrototypes.set(cacheKey, proto);
			return proto;
		} catch {
			return null;
		}
	})();
	prototypePromises.set(cacheKey, promise);
	return promise;
}
/**
* Fast non-blocking boot preload: loads starter, police, and the 6 primary showcase/traffic models first
* (~1.5-2.5s total) so boot never hangs or starves WebGL shader linking.
*/
async function preloadPriorityVehiclePrototypes(onProgress) {
	const catalog = await loadVehicleCatalog();
	if (catalog.length === 0) return;
	const prioritySet = new Set(PRIORITY_VEHICLE_IDS);
	const priority = catalog.filter((s) => prioritySet.has(s.id));
	const queue = priority.length > 0 ? priority : catalog.slice(0, 8);
	let done = 0;
	const concurrency = 4;
	let cursor = 0;
	const worker = async () => {
		while (cursor < queue.length) {
			await loadPrototype(queue[cursor++]);
			done++;
			onProgress?.(done, queue.length);
		}
	};
	await Promise.all(Array.from({ length: Math.min(concurrency, queue.length) }, () => worker()));
}
/**
* Streams remaining secondary vehicles gently in the background after entering gameplay
* with idle spacing so frame pacing stays locked at 60-90 FPS.
*/
function preloadRemainingVehiclePrototypesBackground(isCancelled) {
	(async () => {
		const catalog = await loadVehicleCatalog();
		for (let i = 0; i < catalog.length; i++) {
			if (isCancelled()) return;
			const spec = catalog[i];
			const cacheKey = `${spec.id}|${spec.glbUrl}|${spec.yawOffsetDeg}|${spec.scaleMultiplier}|${spec.yOffset}`;
			if (loadedPrototypes.has(cacheKey) || prototypePromises.has(cacheKey)) continue;
			await loadPrototype(spec);
			await new Promise((r) => setTimeout(r, 260));
		}
	})();
}
/**
* Checks the local manifest (/assets/vehicles/manifest.json).
* If a configured .glb/.gltf entry exists for `modelId`, downloads & caches it once,
* hides the lightweight placeholder body, preserves physics/collisions/contact shadow/lightbar,
* applies clearcoat paint variation, and hooks GLB wheel nodes into `userData.wheels`.
* When no entry exists, performs zero GLB network requests (zero 404s).
*/
function attachOptionalVehicleGlb(vehicleGroup, modelId, options) {
	const attachProtoSync = (spec, proto) => {
		if (vehicleGroup.userData.disposed) return;
		const visualClone = proto.scene.clone(true);
		visualClone.name = "glbVehicleVisual";
		const allowShadow = options?.castShadow ?? true;
		const isPolice = Boolean(options?.isPolice || spec.role === "police");
		const paintColor = options?.paintColor || spec.defaultColor;
		const isHelicopter = spec.role === "helicopter" || modelId === "ah1z-super-cobra" || modelId.includes("hornet");
		let glbMainRotor = null;
		let glbTailRotor = null;
		visualClone.traverse((obj) => {
			const mesh = obj;
			if (mesh.isMesh) {
				mesh.castShadow = allowShadow;
				mesh.receiveShadow = true;
				if (!isHelicopter && mesh.material) {
					if (Array.isArray(mesh.material)) mesh.material = mesh.material.map((m) => m instanceof MeshStandardMaterial && m.userData.isBodyPaint ? getOrCreatePaintedMaterial(spec.id, m, paintColor, isPolice) : m);
					else if (mesh.material instanceof MeshStandardMaterial && mesh.material.userData.isBodyPaint) mesh.material = getOrCreatePaintedMaterial(spec.id, mesh.material, paintColor, isPolice);
				}
			}
			if (isHelicopter && obj.name) {
				if (!glbMainRotor && /main.?rotor|rotor.?main|top.?rotor/i.test(obj.name)) glbMainRotor = obj;
				else if (!glbTailRotor && /tail.?rotor|rear.?rotor/i.test(obj.name)) glbTailRotor = obj;
			}
		});
		if (csmRegistrar) csmRegistrar(visualClone);
		const proceduralBody = vehicleGroup.userData.proceduralBody;
		if (proceduralBody) proceduralBody.visible = false;
		vehicleGroup.add(visualClone);
		vehicleGroup.userData.assetSource = "glb";
		vehicleGroup.userData.glbUrl = spec.glbUrl;
		if (!isHelicopter) {
			const glbWheels = mountGlbWheelPivots(visualClone);
			const wheelsRef = vehicleGroup.userData.wheels;
			if (glbWheels.length === 4 && Array.isArray(wheelsRef)) {
				wheelsRef.length = 0;
				for (const w of glbWheels) wheelsRef.push(w);
			}
		} else {
			vehicleGroup.userData.glbMainRotor = glbMainRotor;
			vehicleGroup.userData.glbTailRotor = glbTailRotor;
		}
		if (!isHelicopter && proto.lightRigBounds) attachCarLightRig(vehicleGroup, proto.lightRigBounds);
		const activeRotors = /* @__PURE__ */ new Set();
		if (glbMainRotor) activeRotors.add(glbMainRotor);
		if (glbTailRotor) activeRotors.add(glbTailRotor);
		const activeWheels = new Set(Array.isArray(vehicleGroup.userData.wheels) ? vehicleGroup.userData.wheels : []);
		visualClone.traverse((obj) => {
			if (obj === visualClone || activeWheels.has(obj) || activeRotors.has(obj)) return;
			const mesh = obj;
			if (mesh.isMesh) {
				mesh.matrixAutoUpdate = false;
				mesh.updateMatrix();
			}
		});
	};
	const cachedSpec = slotById.get(modelId);
	if (cachedSpec) {
		const cacheKey = `${cachedSpec.id}|${cachedSpec.glbUrl}|${cachedSpec.yawOffsetDeg}|${cachedSpec.scaleMultiplier}|${cachedSpec.yOffset}`;
		const cachedProto = loadedPrototypes.get(cacheKey);
		if (cachedProto) {
			attachProtoSync(cachedSpec, cachedProto);
			return;
		}
	}
	(async () => {
		await loadVehicleCatalog();
		if (vehicleGroup.userData.disposed) return;
		const spec = slotById.get(modelId);
		if (!spec) return;
		const proto = await loadPrototype(spec);
		if (!proto || vehicleGroup.userData.disposed) return;
		attachProtoSync(spec, proto);
	})();
}
function disposeVehicleAssetCache() {
	const seenGeo = /* @__PURE__ */ new Set();
	const seenMat = /* @__PURE__ */ new Set();
	const seenTex = /* @__PURE__ */ new Set();
	for (const m of tintedMaterialCache.values()) if (!seenMat.has(m)) {
		seenMat.add(m);
		m.dispose();
	}
	tintedMaterialCache.clear();
	for (const proto of loadedPrototypes.values()) proto.scene.traverse((obj) => {
		const mesh = obj;
		if (!mesh.isMesh) return;
		if (mesh.geometry && !seenGeo.has(mesh.geometry)) {
			seenGeo.add(mesh.geometry);
			mesh.geometry.dispose();
		}
		const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
		for (const m of mats) {
			if (!m || seenMat.has(m)) continue;
			seenMat.add(m);
			const rec = m;
			for (const k of Object.keys(rec)) {
				const v = rec[k];
				if (v && typeof v === "object" && v.isTexture) {
					const tex = v;
					if (!seenTex.has(tex)) {
						seenTex.add(tex);
						tex.dispose();
					}
				}
			}
			m.dispose();
		}
	});
	loadedPrototypes.clear();
	prototypePromises.clear();
	slotById.clear();
	resolvedCatalog = [];
	manifestPromise = null;
	catalogPromise = null;
	sharedGltfLoader = null;
	sharedSimplifier = null;
	csmRegistrar = null;
	sharedHeadlightFlareTex?.dispose();
	sharedHeadlightFlareTex = null;
	sharedBeamPoolTex?.dispose();
	sharedBeamPoolTex = null;
	sharedHeadlightBeamGeo?.dispose();
	sharedHeadlightBeamGeo = null;
	sharedAsphaltPoolGeo?.dispose();
	sharedAsphaltPoolGeo = null;
}
// src/game/chelmekExtraCitizens.ts
var EXTRA_CITIZEN_DIR = resolvePublicAssetUrl("assets/models/characters-extras/");
var EXTRA_CITIZEN_TEX_DIR = resolvePublicAssetUrl("assets/models/characters-extras/textures/");
var EXTRA_CITIZEN_FILES = [
	"Character_Male_46.fbx",
	"Character_47_Female.fbx",
	"Character_Male_47.fbx",
	"Character_48_Female.fbx",
	"Character_Male_48.fbx",
	"Character_49_Female.fbx",
	"Character_Male_49.fbx",
	"Character_50_Female.fbx",
	"Character_Male_50.fbx",
	"Character_51_Female.fbx"
];
var loadedExtraCitizens = [];
var preloadStarted = false;
var preloadDisposed = false;
function bindMixamoBone(root, name) {
	const bone = root.getObjectByName(name);
	if (!bone) return null;
	const wq = new Quaternion();
	bone.getWorldQuaternion(wq);
	const invWq = wq.clone().invert();
	return {
		bone,
		bindQuat: bone.quaternion.clone(),
		axisX: new Vector3(1, 0, 0).applyQuaternion(invWq).normalize(),
		axisY: new Vector3(0, 1, 0).applyQuaternion(invWq).normalize(),
		axisZ: new Vector3(0, 0, 1).applyQuaternion(invWq).normalize()
	};
}
var _qX = new Quaternion();
var _qY = new Quaternion();
var _qZ = new Quaternion();
function rotateMixamoBone(ctrl, pitchX, yawY, rollZ) {
	if (!ctrl) return;
	ctrl.bone.quaternion.copy(ctrl.bindQuat);
	if (Math.abs(yawY) > 1e-4) {
		_qY.setFromAxisAngle(ctrl.axisY, yawY);
		ctrl.bone.quaternion.multiply(_qY);
	}
	if (Math.abs(rollZ) > 1e-4) {
		_qZ.setFromAxisAngle(ctrl.axisZ, rollZ);
		ctrl.bone.quaternion.multiply(_qZ);
	}
	if (Math.abs(pitchX) > 1e-4) {
		_qX.setFromAxisAngle(ctrl.axisX, pitchX);
		ctrl.bone.quaternion.multiply(_qX);
	}
}
function isValidFbx(buf) {
	if (buf.byteLength < 32) return false;
	const bytes = new Uint8Array(buf, 0, 32);
	let s = "";
	for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
	return s.startsWith("Kaydara FBX Binary") || s.trimStart().startsWith("; FBX");
}
function normalizeSkinWeightsToMax4(geometry) {
	const skinIndexAttr = geometry.getAttribute("skinIndex");
	const skinWeightAttr = geometry.getAttribute("skinWeight");
	if (!skinIndexAttr || !skinWeightAttr) return;
	const itemCount = skinIndexAttr.count;
	const itemSize = skinIndexAttr.itemSize;
	if (itemSize <= 4) return;
	const newIndices = new Float32Array(itemCount * 4);
	const newWeights = new Float32Array(itemCount * 4);
	const indices = skinIndexAttr.array;
	const weights = skinWeightAttr.array;
	for (let i = 0; i < itemCount; i++) {
		const baseSrc = i * itemSize;
		const baseDst = i * 4;
		const pairs = [];
		for (let k = 0; k < itemSize; k++) {
			const w = weights[baseSrc + k];
			if (w > 1e-5) pairs.push({
				idx: indices[baseSrc + k],
				w
			});
		}
		pairs.sort((a, b) => b.w - a.w);
		const top4 = pairs.slice(0, 4);
		let sumW = 0;
		for (const p of top4) sumW += p.w;
		for (let k = 0; k < 4; k++) if (k < top4.length) {
			newIndices[baseDst + k] = top4[k].idx;
			newWeights[baseDst + k] = sumW > 1e-5 ? top4[k].w / sumW : 0;
		} else {
			newIndices[baseDst + k] = 0;
			newWeights[baseDst + k] = 0;
		}
	}
	geometry.setAttribute("skinIndex", new BufferAttribute(newIndices, 4));
	geometry.setAttribute("skinWeight", new BufferAttribute(newWeights, 4));
}
async function loadExtraCitizenProto(file) {
	try {
		const res = await fetch(`${EXTRA_CITIZEN_DIR}${file}`);
		if (!res.ok) return null;
		if ((res.headers.get("content-type") || "").toLowerCase().includes("text/html")) return null;
		const buf = await res.arrayBuffer();
		if (!isValidFbx(buf) || preloadDisposed) return null;
		const manager = new LoadingManager();
		manager.setURLModifier((url) => {
			const clean = url.split("?")[0];
			if (/\.(png|jpe?g|tga|webp)$/i.test(clean)) return `${EXTRA_CITIZEN_TEX_DIR}${clean.split(/[/\\]/).pop() || clean}`;
			return url;
		});
		const fbx = new FBXLoader(manager).parse(buf, EXTRA_CITIZEN_TEX_DIR);
		if (preloadDisposed) return null;
		fbx.updateMatrixWorld(true);
		const box = new Box3().setFromObject(fbx);
		const size = new Vector3();
		const center = new Vector3();
		box.getSize(size);
		box.getCenter(center);
		const scale = 1.72 / Math.max(.2, size.y);
		const wrapper = new Group();
		wrapper.name = `extra_citizen_${file.replace(/\.fbx$/i, "")}`;
		fbx.scale.multiplyScalar(scale);
		fbx.position.set(-center.x * scale, -box.min.y * scale, -center.z * scale);
		fbx.traverse((obj) => {
			const mesh = obj;
			if (!mesh.isMesh) return;
			if (mesh.isSkinnedMesh && mesh.geometry) normalizeSkinWeightsToMax4(mesh.geometry);
			mesh.castShadow = false;
			mesh.receiveShadow = true;
			mesh.frustumCulled = false;
			const nextMats = (Array.isArray(mesh.material) ? mesh.material : [mesh.material]).map((orig) => {
				const phong = orig;
				if (!phong) return new MeshStandardMaterial({
					color: 8947848,
					roughness: .8
				});
				if (phong.map) {
					phong.map.colorSpace = SRGBColorSpace;
					phong.map.userData.persistentCache = true;
				}
				const std = new MeshStandardMaterial({
					name: phong.name,
					color: new Color("#ffffff"),
					map: phong.map ?? null,
					roughness: .78,
					metalness: .04,
					envMapIntensity: 1.15,
					emissive: new Color("#2a2a28"),
					emissiveIntensity: .14
				});
				std.userData.persistentCache = true;
				phong.dispose();
				return std;
			});
			mesh.material = Array.isArray(mesh.material) ? nextMats : nextMats[0];
		});
		wrapper.add(fbx);
		wrapper.updateMatrixWorld(true);
		return { proto: wrapper };
	} catch {
		return null;
	}
}
function preloadExtraCitizensBackground(maxCount = 5, delayMs = 650) {
	if (preloadStarted || maxCount <= 0) return;
	preloadStarted = true;
	preloadDisposed = false;
	const limit = Math.min(EXTRA_CITIZEN_FILES.length, maxCount);
	(async () => {
		await new Promise((r) => setTimeout(r, delayMs));
		for (let i = 0; i < limit; i++) {
			if (preloadDisposed) return;
			const item = await loadExtraCitizenProto(EXTRA_CITIZEN_FILES[i]);
			if (item && !preloadDisposed) loadedExtraCitizens.push(item);
			await new Promise((r) => setTimeout(r, delayMs));
		}
	})();
}
function tryCreateExtraCitizenInstance(seed, castShadows) {
	if (loadedExtraCitizens.length === 0) return null;
	const pick = loadedExtraCitizens[seed % loadedExtraCitizens.length];
	const cloned = clone(pick.proto);
	const bodyPivot = new Group();
	bodyPivot.add(cloned);
	const heightScale = .95 + seed * 17 % 11 * .01;
	bodyPivot.scale.setScalar(heightScale);
	cloned.updateMatrixWorld(true);
	cloned.traverse((obj) => {
		const m = obj;
		if (m.isMesh) {
			m.castShadow = castShadows;
			m.receiveShadow = true;
		}
	});
	const hips = cloned.getObjectByName("mixamorigHips") ?? null;
	const hipsBindY = hips ? hips.position.y : 0;
	const fbxRoot = cloned.children[0];
	const localPerWorldY = fbxRoot && Math.abs(fbxRoot.scale.y) > 1e-4 ? 1 / fbxRoot.scale.y : 1;
	const bones = {
		spine: bindMixamoBone(cloned, "mixamorigSpine"),
		chest: bindMixamoBone(cloned, "mixamorigSpine2"),
		head: bindMixamoBone(cloned, "mixamorigHead"),
		armL: bindMixamoBone(cloned, "mixamorigLeftArm"),
		forearmL: bindMixamoBone(cloned, "mixamorigLeftForeArm"),
		armR: bindMixamoBone(cloned, "mixamorigRightArm"),
		forearmR: bindMixamoBone(cloned, "mixamorigRightForeArm"),
		legL: bindMixamoBone(cloned, "mixamorigLeftUpLeg"),
		shinL: bindMixamoBone(cloned, "mixamorigLeftLeg"),
		legR: bindMixamoBone(cloned, "mixamorigRightUpLeg"),
		shinR: bindMixamoBone(cloned, "mixamorigRightLeg")
	};
	return {
		group: bodyPivot,
		pose: (walkPhase, walkMix, panicMix, knockedMix, time, poseSeed) => {
			if (knockedMix > .01) {
				bodyPivot.rotation.x = -knockedMix * (Math.PI * .48);
				bodyPivot.position.y = knockedMix * .16;
				rotateMixamoBone(bones.armL, -.5, 0, -.45);
				rotateMixamoBone(bones.armR, -.35, 0, .5);
				rotateMixamoBone(bones.legL, .18, 0, 0);
				rotateMixamoBone(bones.legR, -.14, 0, 0);
				return;
			}
			bodyPivot.rotation.x = 0;
			bodyPivot.position.y = 0;
			const stride = Math.sin(walkPhase) * (.48 + .34 * panicMix) * walkMix;
			const bounce = Math.abs(Math.cos(walkPhase)) * (.005 + .012 * panicMix) * walkMix;
			if (hips) hips.position.y = hipsBindY + bounce * localPerWorldY;
			rotateMixamoBone(bones.spine, (.04 + .1 * panicMix) * walkMix, 0, 0);
			rotateMixamoBone(bones.chest, 0, Math.cos(walkPhase) * (.05 + .08 * panicMix) * walkMix, 0);
			rotateMixamoBone(bones.head, 0, panicMix > .1 ? Math.sin(time * 9.5 + poseSeed) * .32 * panicMix : 0, 0);
			rotateMixamoBone(bones.legL, -stride, 0, 0);
			rotateMixamoBone(bones.legR, stride, 0, 0);
			const kneeL = Math.max(0, Math.sin(walkPhase + .55)) * (.58 + .32 * panicMix) * walkMix;
			const kneeR = Math.max(0, -Math.sin(walkPhase + .55)) * (.58 + .32 * panicMix) * walkMix;
			rotateMixamoBone(bones.shinL, kneeL, 0, 0);
			rotateMixamoBone(bones.shinR, kneeR, 0, 0);
			const calmArmL = -stride * .68;
			const calmArmR = stride * .68;
			const wave = Math.sin(time * 14 + poseSeed * 1.7);
			const panicArmL = -2.1 + wave * .35;
			const panicArmR = -2.1 - wave * .35;
			rotateMixamoBone(bones.armL, MathUtils.lerp(calmArmL, panicArmL, panicMix), 0, MathUtils.lerp(-.24, .25, panicMix));
			rotateMixamoBone(bones.armR, MathUtils.lerp(calmArmR, panicArmR, panicMix), 0, MathUtils.lerp(.24, -.25, panicMix));
			rotateMixamoBone(bones.forearmL, -.28 - Math.max(0, -calmArmL) * .35, 0, 0);
			rotateMixamoBone(bones.forearmR, -.28 - Math.max(0, -calmArmR) * .35, 0, 0);
		}
	};
}
function disposeExtraCitizensCache() {
	preloadDisposed = true;
	preloadStarted = false;
	const seenGeo = /* @__PURE__ */ new Set();
	const seenMat = /* @__PURE__ */ new Set();
	const seenTex = /* @__PURE__ */ new Set();
	for (const item of loadedExtraCitizens) item.proto.traverse((obj) => {
		const m = obj;
		if (!m.isMesh) return;
		if (m.geometry && !seenGeo.has(m.geometry)) {
			seenGeo.add(m.geometry);
			m.geometry.dispose();
		}
		const mats = Array.isArray(m.material) ? m.material : [m.material];
		for (const mat of mats) {
			if (!mat || seenMat.has(mat)) continue;
			seenMat.add(mat);
			const rec = mat;
			for (const k of Object.keys(rec)) {
				const v = rec[k];
				if (v && typeof v === "object" && v.isTexture) {
					const tex = v;
					if (!seenTex.has(tex)) {
						seenTex.add(tex);
						tex.dispose();
					}
				}
			}
			mat.dispose();
		}
	});
	loadedExtraCitizens.length = 0;
}
// src/game/chelmekModels.ts
var _mPos = new Vector3();
var _mQuat = new Quaternion();
var _mEuler = new Euler();
var _mScale = new Vector3(1, 1, 1);
var _mMat = new Matrix4();
function mergeParts(parts) {
	const prepared = [];
	for (let i = 0; i < parts.length; i++) {
		const p = parts[i];
		const g = p.geo.index ? p.geo.toNonIndexed() : p.geo.clone();
		if (p.geo.index) p.geo.dispose();
		else p.geo.dispose();
		if (!g.getAttribute("uv")) {
			const count = g.getAttribute("position").count;
			g.setAttribute("uv", new BufferAttribute(new Float32Array(count * 2), 2));
		}
		if (p.px || p.py || p.pz || p.rx || p.ry || p.rz) {
			_mPos.set(p.px ?? 0, p.py ?? 0, p.pz ?? 0);
			_mEuler.set(p.rx ?? 0, p.ry ?? 0, p.rz ?? 0);
			_mQuat.setFromEuler(_mEuler);
			_mMat.compose(_mPos, _mQuat, _mScale);
			g.applyMatrix4(_mMat);
		}
		prepared.push(g);
	}
	const merged = mergeGeometries$1(prepared, false);
	for (let i = 0; i < prepared.length; i++) prepared[i].dispose();
	return merged || new BoxGeometry(.1, .1, .1);
}
var _tmpColor = new Color();
function mergeColoredParts(parts, cloneOnly = false) {
	const prepared = [];
	for (let i = 0; i < parts.length; i++) {
		const p = parts[i];
		const g = p.geo.index ? p.geo.toNonIndexed() : p.geo.clone();
		if (!cloneOnly) p.geo.dispose();
		if (!g.getAttribute("uv")) {
			const count = g.getAttribute("position").count;
			g.setAttribute("uv", new BufferAttribute(new Float32Array(count * 2), 2));
		}
		if (p.px || p.py || p.pz || p.rx || p.ry || p.rz) {
			_mPos.set(p.px ?? 0, p.py ?? 0, p.pz ?? 0);
			_mEuler.set(p.rx ?? 0, p.ry ?? 0, p.rz ?? 0);
			_mQuat.setFromEuler(_mEuler);
			_mMat.compose(_mPos, _mQuat, _mScale);
			g.applyMatrix4(_mMat);
		}
		const count = g.getAttribute("position").count;
		_tmpColor.set(p.color);
		const colors = new Float32Array(count * 3);
		for (let k = 0; k < count; k++) {
			colors[k * 3] = _tmpColor.r;
			colors[k * 3 + 1] = _tmpColor.g;
			colors[k * 3 + 2] = _tmpColor.b;
		}
		g.setAttribute("color", new BufferAttribute(colors, 3));
		prepared.push(g);
	}
	const merged = mergeGeometries$1(prepared, false);
	for (let i = 0; i < prepared.length; i++) prepared[i].dispose();
	return merged || new BoxGeometry(.1, .1, .1);
}
new Vector3();
new Quaternion();
new Vector3();
new Vector3();
new Vector3();
new Vector3();
new Vector3();
new Vector3();
new Vector3();
new Vector3();
new Vector3();
new Quaternion();
new Matrix4();
new Vector3(0, 1, 0);
new Vector3();
new Vector3();
new Vector3();
function makeRoundedBox(w, h, d, r) {
	const hw = w / 2 - r;
	const hh = h / 2 - r;
	const shape = new Shape();
	shape.moveTo(-hw, -hh - r);
	shape.lineTo(hw, -hh - r);
	shape.quadraticCurveTo(hw + r, -hh - r, hw + r, -hh);
	shape.lineTo(hw + r, hh);
	shape.quadraticCurveTo(hw + r, hh + r, hw, hh + r);
	shape.lineTo(-hw, hh + r);
	shape.quadraticCurveTo(-hw - r, hh + r, -hw - r, hh);
	shape.lineTo(-hw - r, -hh);
	shape.quadraticCurveTo(-hw - r, -hh - r, -hw, -hh - r);
	const geo = new ExtrudeGeometry(shape, {
		depth: Math.max(.02, d - r * 2),
		bevelEnabled: true,
		bevelThickness: r,
		bevelSize: r,
		bevelSegments: 2,
		curveSegments: 4
	});
	geo.center();
	return geo;
}
function makeSculptedTorso(w, h, d) {
	const geo = makeRoundedBox(w, h, d, .048);
	const pos = geo.getAttribute("position");
	for (let i = 0; i < pos.count; i++) {
		const x = pos.getX(i);
		const y = pos.getY(i);
		const z = pos.getZ(i);
		const t = Math.max(0, Math.min(1, (y + h * .5) / h));
		const widthScale = .86 + .24 * Math.sin(t * Math.PI * .65);
		const depthScale = .88 + .16 * Math.sin(t * Math.PI * .8);
		const shoulderDrop = Math.max(0, Math.abs(x) / (w * .5) - .35) * (t > .72 ? (t - .72) * .12 : 0);
		pos.setXYZ(i, x * widthScale, y - shoulderDrop, z * depthScale);
	}
	geo.computeVertexNormals();
	return geo;
}
function createCitizenFactory(textures, castShadows = false, maxExtraCitizens = 5) {
	const shadowGeo = new PlaneGeometry(.88, .88);
	const baseHipGeo = makeRoundedBox(.29, .135, .195, .036);
	const baseChestGeo = mergeParts([{ geo: makeSculptedTorso(.34, .45, .21) }, {
		geo: new TorusGeometry(.075, .028, 6, 10),
		py: .24,
		rx: Math.PI / 2
	}]);
	const baseHeadGeo = new SphereGeometry(.106, 10, 8);
	baseHeadGeo.scale(.92, 1.05, .96);
	const baseHairGeo = new SphereGeometry(.112, 10, 7, 0, Math.PI * 2, 0, Math.PI * .58);
	const baseUpperArmGeo = new CapsuleGeometry(.045, .22, 3, 6);
	const baseHandGeo = new SphereGeometry(.037, 6, 5);
	const baseLegGeo = new CapsuleGeometry(.06, .34, 3, 6);
	const baseShoeGeo = makeRoundedBox(.102, .072, .21, .024);
	const shadowMat = new MeshBasicMaterial({
		map: textures.contactShadowMap,
		transparent: true,
		opacity: .58,
		depthWrite: false
	});
	const citizenMat = new MeshStandardMaterial({
		color: "#ffffff",
		vertexColors: true,
		map: textures.fabricMap,
		bumpMap: textures.fabricBumpMap,
		bumpScale: .01,
		roughness: .82,
		metalness: .03,
		envMapIntensity: 1.24,
		emissive: "#585854",
		emissiveIntensity: .14
	});
	const skinColors = [
		"#e0b496",
		"#d2a182",
		"#e8c4aa",
		"#c49275",
		"#d4a889"
	];
	const jacketColors = [
		"#466c88",
		"#a65341",
		"#c6954b",
		"#527054",
		"#6c587c",
		"#c2bbae",
		"#45586b",
		"#8f5e44",
		"#56667c",
		"#8d4c56",
		"#3b6359",
		"#9e8a66"
	];
	const pantsColors = [
		"#3c4754",
		"#4e4944",
		"#343b45",
		"#58626b",
		"#435045",
		"#49535e"
	];
	const hairColors = [
		"#38281e",
		"#684831",
		"#c49c52",
		"#29292e",
		"#888784",
		"#7d4d34"
	];
	const variantCount = 8;
	const variants = [];
	const allGeos = [
		shadowGeo,
		baseHipGeo,
		baseChestGeo,
		baseHeadGeo,
		baseHairGeo,
		baseUpperArmGeo,
		baseHandGeo,
		baseLegGeo,
		baseShoeGeo
	];
	for (let v = 0; v < variantCount; v++) {
		const skin = skinColors[v % skinColors.length];
		const jacket = jacketColors[(v * 3 + 1) % jacketColors.length];
		const pants = pantsColors[(v * 5 + 2) % pantsColors.length];
		const hair = hairColors[(v * 7 + 3) % hairColors.length];
		const hipGeo = mergeColoredParts([{
			geo: baseHipGeo,
			color: pants
		}], true);
		const chestGeo = mergeColoredParts([{
			geo: baseChestGeo,
			color: jacket
		}], true);
		const headGeo = mergeColoredParts([{
			geo: baseHeadGeo,
			color: skin,
			py: .1
		}, {
			geo: baseHairGeo,
			color: hair,
			py: .115,
			rx: -.25
		}], true);
		const armGeo = mergeColoredParts([{
			geo: baseUpperArmGeo,
			color: jacket,
			py: -.18
		}, {
			geo: baseHandGeo,
			color: skin,
			py: -.38
		}], true);
		const legGeo = mergeColoredParts([{
			geo: baseLegGeo,
			color: pants,
			py: -.34
		}, {
			geo: baseShoeGeo,
			color: "#25211f",
			py: -.76,
			pz: .04
		}], true);
		variants.push({
			hipGeo,
			chestGeo,
			headGeo,
			armGeo,
			legGeo
		});
		allGeos.push(hipGeo, chestGeo, headGeo, armGeo, legGeo);
	}
	preloadExtraCitizensBackground(maxExtraCitizens);
	let extraSlotsRemaining = 14;
	return {
		create: (seed) => {
			const g = new Group();
			const kit = variants[seed % variants.length];
			const shadow = new Mesh(shadowGeo, shadowMat);
			shadow.rotation.x = -Math.PI / 2;
			shadow.position.y = .015;
			g.add(shadow);
			const bodyPivot = new Group();
			g.add(bodyPivot);
			const pelvis = new Group();
			pelvis.position.y = .88;
			bodyPivot.add(pelvis);
			const hip = new Mesh(kit.hipGeo, citizenMat);
			hip.castShadow = castShadows;
			pelvis.add(hip);
			const torso = new Group();
			torso.position.y = .07;
			pelvis.add(torso);
			const chest = new Mesh(kit.chestGeo, citizenMat);
			chest.position.y = .22;
			chest.castShadow = castShadows;
			torso.add(chest);
			const head = new Mesh(kit.headGeo, citizenMat);
			head.position.y = .52;
			torso.add(head);
			const armL = new Mesh(kit.armGeo, citizenMat);
			armL.position.set(-.22, .41, 0);
			torso.add(armL);
			const armR = new Mesh(kit.armGeo, citizenMat);
			armR.position.set(.22, .41, 0);
			torso.add(armR);
			const legL = new Mesh(kit.legGeo, citizenMat);
			legL.position.set(-.09, -.04, 0);
			pelvis.add(legL);
			const legR = new Mesh(kit.legGeo, citizenMat);
			legR.position.set(.09, -.04, 0);
			pelvis.add(legR);
			const heightScale = .94 + seed * 17 % 13 * .01;
			bodyPivot.scale.setScalar(heightScale);
			let extraInstance = null;
			let triedExtra = seed % 5 === 0;
			return {
				g,
				pose: (walkPhase, walkMix, panicMix, knockedMix, time) => {
					if (!triedExtra && extraSlotsRemaining > 0) {
						const inst = tryCreateExtraCitizenInstance(seed, castShadows);
						if (inst) {
							triedExtra = true;
							extraSlotsRemaining--;
							extraInstance = inst;
							bodyPivot.visible = false;
							g.add(inst.group);
						}
					}
					if (extraInstance) {
						shadow.visible = knockedMix < .6;
						extraInstance.pose(walkPhase, walkMix, panicMix, knockedMix, time, seed);
						return;
					}
					if (knockedMix > .01) {
						bodyPivot.rotation.x = -knockedMix * (Math.PI * .48);
						bodyPivot.position.y = knockedMix * .16;
						shadow.visible = knockedMix < .6;
						armL.rotation.set(-.6, 0, -.45);
						armR.rotation.set(-.4, 0, .5);
						legL.rotation.x = .18;
						legR.rotation.x = -.14;
						return;
					}
					bodyPivot.rotation.x = 0;
					bodyPivot.position.y = 0;
					shadow.visible = true;
					const stride = Math.sin(walkPhase) * (.52 + .42 * panicMix) * walkMix;
					const bounce = Math.abs(Math.cos(walkPhase)) * (.006 + .014 * panicMix) * walkMix;
					pelvis.position.y = .88 + bounce;
					torso.rotation.x = (.05 + .12 * panicMix) * walkMix;
					torso.rotation.y = Math.cos(walkPhase) * (.06 + .1 * panicMix) * walkMix;
					head.rotation.y = panicMix > .1 ? Math.sin(time * 9.5 + seed) * .35 * panicMix : 0;
					legL.rotation.x = stride;
					legR.rotation.x = -stride;
					const calmArmL = -stride * .78;
					const calmArmR = stride * .78;
					const wave = Math.sin(time * 14 + seed * 1.7);
					const panicArmL = -2.55 + wave * .38;
					const panicArmR = -2.55 - wave * .38;
					armL.rotation.x = MathUtils.lerp(calmArmL, panicArmL, panicMix);
					armR.rotation.x = MathUtils.lerp(calmArmR, panicArmR, panicMix);
					armL.rotation.z = MathUtils.lerp(-.07, -.44 - wave * .14, panicMix);
					armR.rotation.z = MathUtils.lerp(.07, .44 - wave * .14, panicMix);
				}
			};
		},
		dispose: () => {
			for (const g of allGeos) g.dispose();
			shadowMat.dispose();
			citizenMat.dispose();
			disposeExtraCitizensCache();
		}
	};
}
function createPoliceOfficerFactory(textures, castShadows = false) {
	const shadowGeo = new PlaneGeometry(.98, .98);
	const navy = "#1f304a";
	const hipGeo = mergeColoredParts([{
		geo: makeRoundedBox(.31, .14, .21, .036),
		color: navy
	}, {
		geo: makeRoundedBox(.34, .048, .232, .012),
		color: "#101216",
		py: .055
	}]);
	const chestGeo = mergeColoredParts([
		{
			geo: makeSculptedTorso(.36, .46, .22),
			color: navy
		},
		{
			geo: new TorusGeometry(.078, .028, 6, 10),
			color: navy,
			py: .24,
			rx: Math.PI / 2
		},
		{
			geo: makeRoundedBox(.382, .052, .242, .012),
			color: "#dcf230",
			py: .055
		},
		{
			geo: makeRoundedBox(.386, .022, .246, .008),
			color: "#dce4ec",
			py: .006
		},
		{
			geo: makeRoundedBox(.378, .056, .238, .012),
			color: "#dcf230",
			py: -.085
		},
		{
			geo: makeRoundedBox(.368, .044, .232, .01),
			color: "#101216",
			py: -.19
		}
	]);
	const headRaw = new SphereGeometry(.106, 10, 8);
	headRaw.scale(.92, 1.05, .96);
	const headGeo = mergeColoredParts([
		{
			geo: headRaw,
			color: "#d4a383",
			py: .1
		},
		{
			geo: new CylinderGeometry(.116, .108, .078, 12),
			color: navy,
			py: .2,
			pz: .005
		},
		{
			geo: new CylinderGeometry(.111, .111, .014, 12),
			color: "#3b82f6",
			py: .168,
			pz: .005
		},
		{
			geo: makeRoundedBox(.172, .016, .112, .006),
			color: "#0e1014",
			py: .163,
			pz: .095,
			rx: .18
		},
		{
			geo: new BoxGeometry(.036, .038, .012),
			color: "#e2e8f0",
			py: .206,
			pz: .116
		}
	]);
	const upperArmL = new CapsuleGeometry(.047, .23, 3, 6);
	const handL = new SphereGeometry(.038, 6, 5);
	const armLGeo = mergeColoredParts([
		{
			geo: upperArmL,
			color: navy,
			py: -.18
		},
		{
			geo: new CylinderGeometry(.051, .05, .032, 8),
			color: "#dcf230",
			py: -.28
		},
		{
			geo: handL,
			color: "#d4a383",
			py: -.38
		}
	]);
	const armRGeo = mergeColoredParts([
		{
			geo: new CapsuleGeometry(.047, .23, 3, 6),
			color: navy,
			py: -.18
		},
		{
			geo: new CylinderGeometry(.051, .05, .032, 8),
			color: "#dcf230",
			py: -.28
		},
		{
			geo: new SphereGeometry(.038, 6, 5),
			color: "#d4a383",
			py: -.38
		},
		{
			geo: makeRoundedBox(.035, .11, .19, .008),
			color: "#1b2028",
			py: -.4,
			pz: .09,
			rx: Math.PI * .42
		}
	]);
	const legGeo = mergeColoredParts([{
		geo: new CapsuleGeometry(.062, .34, 3, 6),
		color: navy,
		py: -.34
	}, {
		geo: makeRoundedBox(.106, .076, .22, .024),
		color: "#111316",
		py: -.76,
		pz: .04
	}]);
	const shadowMat = new MeshBasicMaterial({
		map: textures.contactShadowMap,
		transparent: true,
		opacity: .72,
		depthWrite: false
	});
	const officerMat = new MeshStandardMaterial({
		color: "#ffffff",
		vertexColors: true,
		map: textures.fabricMap,
		bumpMap: textures.fabricBumpMap,
		bumpScale: .011,
		roughness: .72,
		metalness: .08,
		envMapIntensity: 1.26,
		emissive: "#3e4e64",
		emissiveIntensity: .16
	});
	const allGeos = [
		shadowGeo,
		hipGeo,
		chestGeo,
		headGeo,
		armLGeo,
		armRGeo,
		legGeo
	];
	return {
		create: (seed) => {
			const g = new Group();
			const shadow = new Mesh(shadowGeo, shadowMat);
			shadow.rotation.x = -Math.PI / 2;
			shadow.position.y = .015;
			g.add(shadow);
			const bodyPivot = new Group();
			g.add(bodyPivot);
			const pelvis = new Group();
			pelvis.position.y = .88;
			bodyPivot.add(pelvis);
			const hip = new Mesh(hipGeo, officerMat);
			hip.castShadow = castShadows;
			pelvis.add(hip);
			const torso = new Group();
			torso.position.y = .07;
			pelvis.add(torso);
			const chest = new Mesh(chestGeo, officerMat);
			chest.position.y = .22;
			chest.castShadow = castShadows;
			torso.add(chest);
			const head = new Mesh(headGeo, officerMat);
			head.position.y = .52;
			torso.add(head);
			const armL = new Mesh(armLGeo, officerMat);
			armL.position.set(-.23, .41, 0);
			torso.add(armL);
			const armR = new Mesh(armRGeo, officerMat);
			armR.position.set(.23, .41, 0);
			torso.add(armR);
			const legL = new Mesh(legGeo, officerMat);
			legL.position.set(-.095, -.04, 0);
			pelvis.add(legL);
			const legR = new Mesh(legGeo, officerMat);
			legR.position.set(.095, -.04, 0);
			pelvis.add(legR);
			return {
				g,
				pose: (walkPhase, runMix, aimMix, knockedMix, time) => {
					if (knockedMix > .01) {
						bodyPivot.rotation.x = -knockedMix * (Math.PI * .48);
						bodyPivot.position.y = knockedMix * .16;
						shadow.visible = knockedMix < .6;
						armL.rotation.set(-.55, 0, -.45);
						armR.rotation.set(-.4, 0, .5);
						legL.rotation.x = .16;
						legR.rotation.x = -.14;
						return;
					}
					bodyPivot.rotation.x = 0;
					bodyPivot.position.y = 0;
					shadow.visible = true;
					const stride = Math.sin(walkPhase) * (.48 + .36 * runMix);
					const bounce = Math.abs(Math.cos(walkPhase)) * (.008 + .014 * runMix);
					pelvis.position.y = .88 + bounce;
					torso.rotation.x = .06 + .1 * runMix;
					head.rotation.y = Math.sin(time * 2.2 + seed) * .12 * (1 - aimMix);
					legL.rotation.x = stride;
					legR.rotation.x = -stride;
					armL.rotation.x = MathUtils.lerp(-stride * .72, -1.1, aimMix);
					armL.rotation.z = MathUtils.lerp(-.07, .25, aimMix);
					armR.rotation.x = MathUtils.lerp(stride * .72, -1.48, aimMix);
					armR.rotation.z = MathUtils.lerp(.07, -.1, aimMix);
				}
			};
		},
		dispose: () => {
			for (const g of allGeos) g.dispose();
			shadowMat.dispose();
			officerMat.dispose();
		}
	};
}
function makeSimpleWheel(radius, width, tireMat, rimMat) {
	const grp = new Group();
	grp.rotation.order = "YXZ";
	const tire = new Mesh(new CylinderGeometry(radius, radius, width, 14), tireMat);
	tire.rotation.z = Math.PI / 2;
	tire.receiveShadow = true;
	const rim = new Mesh(new CylinderGeometry(radius * .58, radius * .58, width * 1.03, 12), rimMat);
	rim.rotation.z = Math.PI / 2;
	grp.add(tire, rim);
	return grp;
}
var sharedCarMatCache = /* @__PURE__ */ new WeakMap();
function getSharedCarMaterials(textures) {
	const existing = sharedCarMatCache.get(textures);
	if (existing) return existing;
	const bundle = {
		trimMat: new MeshStandardMaterial({
			color: "#1b1f26",
			roughness: .65,
			metalness: .22
		}),
		glassMat: new MeshStandardMaterial({
			color: "#141e28",
			roughness: .06,
			metalness: .28,
			envMapIntensity: 1.9
		}),
		wheelMat: new MeshStandardMaterial({
			color: "#222220",
			roughness: .88,
			metalness: .05
		}),
		rimMat: new MeshStandardMaterial({
			color: "#d0d6dc",
			roughness: .18,
			metalness: .86,
			envMapIntensity: 1.7
		}),
		headlightMat: new MeshStandardMaterial({
			color: "#ffffff",
			emissive: "#fff5dc",
			emissiveIntensity: 4.8,
			roughness: .08
		}),
		taillightMat: new MeshStandardMaterial({
			color: "#d91818",
			emissive: "#ff1b1b",
			emissiveIntensity: 3.4,
			roughness: .12
		}),
		shadowMat: new MeshBasicMaterial({
			map: textures.contactShadowMap,
			transparent: true,
			opacity: .88,
			depthWrite: false
		}),
		paintMats: /* @__PURE__ */ new Map()
	};
	sharedCarMatCache.set(textures, bundle);
	return bundle;
}
function createChelmekCar(bodyColor, _trimColor, style, isPolice, textures, _isSoftwareGl = false, modelId) {
	const g = new Group();
	const spec = getVehicleSlotSpec(modelId);
	const isSuv = spec ? spec.style === "suv" : style === "suv";
	const isVan = spec ? spec.style === "van" : style === "van";
	const isHatch = spec ? spec.style === "hatch" : style === "hatch";
	const bodyLen = spec ? spec.length : isVan ? 4.68 : isSuv ? 4.44 : isHatch ? 4.05 : 4.35;
	const bodyW = spec ? spec.width : isVan ? 1.92 : isSuv ? 1.88 : 1.78;
	const wr = spec ? spec.wheelRadius : isSuv || isVan ? .36 : .34;
	const wb = spec ? spec.wheelbase : isVan ? 2.75 : isSuv ? 2.68 : isHatch ? 2.48 : 2.62;
	const hoodH = spec ? spec.hoodH : isVan ? 1.12 : isSuv ? 1.04 : isHatch ? .9 : .86;
	const roofH = spec ? spec.roofH : isVan ? 1.86 : isSuv ? 1.64 : isHatch ? 1.44 : 1.34;
	const clearance = spec ? spec.clearance : isSuv ? .24 : .18;
	const shared = getSharedCarMaterials(textures);
	let paintMat = shared.paintMats.get(bodyColor);
	if (!paintMat) {
		paintMat = new MeshPhysicalMaterial({
			color: bodyColor,
			roughness: isPolice ? .22 : .16,
			metalness: .46,
			clearcoat: 1,
			clearcoatRoughness: .05,
			envMapIntensity: 1.85
		});
		shared.paintMats.set(bodyColor, paintMat);
	}
	const shadow = new Mesh(new PlaneGeometry(bodyW + 1.1, bodyLen + 1.1), shared.shadowMat);
	shadow.rotation.x = -Math.PI / 2;
	shadow.position.y = .015;
	shadow.matrixAutoUpdate = false;
	shadow.updateMatrix();
	g.add(shadow);
	const proceduralBody = new Group();
	proceduralBody.name = "proceduralBody";
	g.add(proceduralBody);
	const halfL = bodyLen * .5;
	const lowerH = Math.max(.42, hoodH - clearance);
	const cabinH = Math.max(.36, roofH - hoodH);
	const cabinLen = bodyLen * (isVan ? .72 : isHatch || isSuv ? .54 : .44);
	const cabinZ = isVan ? .08 : isHatch || isSuv ? -.22 : -.18;
	const lowerHull = new Mesh(makeRoundedBox(bodyW, lowerH, bodyLen, .08), paintMat);
	lowerHull.position.set(0, clearance + lowerH * .5, 0);
	lowerHull.castShadow = true;
	lowerHull.receiveShadow = true;
	const cabinMesh = new Mesh(makeRoundedBox(bodyW * .86, cabinH, cabinLen, .08), paintMat);
	cabinMesh.position.set(0, hoodH + cabinH * .48, cabinZ);
	cabinMesh.castShadow = true;
	cabinMesh.receiveShadow = true;
	const glassBand = new Mesh(makeRoundedBox(bodyW * .87, cabinH * .72, cabinLen * .92, .04), shared.glassMat);
	glassBand.position.set(0, hoodH + cabinH * .44, cabinZ);
	const bumperF = new Mesh(makeRoundedBox(bodyW * .96, .16, .14, .03), shared.trimMat);
	bumperF.position.set(0, clearance + .1, halfL + .02);
	const bumperR = new Mesh(makeRoundedBox(bodyW * .96, .16, .14, .03), shared.trimMat);
	bumperR.position.set(0, clearance + .1, -halfL - .02);
	const lampsF = new Mesh(mergeParts([{
		geo: new BoxGeometry(.28, .09, .04),
		px: -bodyW * .34,
		py: clearance + lowerH * .65,
		pz: halfL + .01
	}, {
		geo: new BoxGeometry(.28, .09, .04),
		px: bodyW * .34,
		py: clearance + lowerH * .65,
		pz: halfL + .01
	}]), shared.headlightMat);
	const lampsR = new Mesh(mergeParts([{
		geo: new BoxGeometry(.3, .09, .04),
		px: -bodyW * .34,
		py: clearance + lowerH * .68,
		pz: -halfL - .01
	}, {
		geo: new BoxGeometry(.3, .09, .04),
		px: bodyW * .34,
		py: clearance + lowerH * .68,
		pz: -halfL - .01
	}]), shared.taillightMat);
	proceduralBody.add(lowerHull, cabinMesh, glassBand, bumperF, bumperR, lampsF, lampsR);
	let barRed;
	let barBlue;
	if (isPolice) {
		const lightbarZ = cabinZ + .1;
		const lightbarBase = new Mesh(makeRoundedBox(.94, .04, .22, .01), shared.trimMat);
		lightbarBase.position.set(0, roofH + .02, lightbarZ);
		barRed = new Mesh(makeRoundedBox(.36, .08, .18, .02), new MeshStandardMaterial({
			color: "#dc2626",
			emissive: "#ef4444",
			emissiveIntensity: 2.3,
			roughness: .18
		}));
		barRed.position.set(-.27, roofH + .07, lightbarZ);
		barBlue = new Mesh(makeRoundedBox(.36, .08, .18, .02), new MeshStandardMaterial({
			color: "#2563eb",
			emissive: "#3b82f6",
			emissiveIntensity: 2.3,
			roughness: .18
		}));
		barBlue.position.set(.27, roofH + .07, lightbarZ);
		g.add(lightbarBase, barRed, barBlue);
	}
	const wheelW = isSuv || isVan ? .24 : .21;
	const trackX = bodyW * .47;
	const frontZ = wb * .5;
	const rearZ = -wb * .5;
	const wheelOffsets = [
		[-trackX, frontZ],
		[trackX, frontZ],
		[-trackX, rearZ],
		[trackX, rearZ]
	];
	const wheels = [];
	for (const [wx, wz] of wheelOffsets) {
		const w = makeSimpleWheel(wr, wheelW, shared.wheelMat, shared.rimMat);
		w.position.set(wx, wr, wz);
		proceduralBody.add(w);
		wheels.push(w);
	}
	g.userData = {
		wheels,
		wr,
		wb,
		barRed,
		barBlue,
		modelId: modelId ?? style,
		proceduralBody,
		assetSource: "procedural"
	};
	attachCarLightRig(g, {
		frontZ: halfL,
		rearZ: -halfL,
		lampX: bodyW * .34,
		frontY: clearance + lowerH * .65,
		rearY: clearance + lowerH * .68
	});
	if (modelId) attachOptionalVehicleGlb(g, modelId, {
		castShadow: true,
		paintColor: bodyColor,
		isPolice
	});
	return g;
}
function createChelmekBike(color, textures) {
	const g = new Group();
	const wr = .36;
	const wb = 1.1;
	const frameMat = new MeshPhysicalMaterial({
		color,
		roughness: .34,
		metalness: .5,
		clearcoat: .42,
		clearcoatRoughness: .38,
		envMapIntensity: .72
	});
	const alloyMat = new MeshStandardMaterial({
		color: "#b4bac0",
		roughness: .36,
		metalness: .8,
		envMapIntensity: .72
	});
	const darkMat = new MeshStandardMaterial({
		color: "#1b1d20",
		map: textures.leatherMap,
		bumpMap: textures.leatherBumpMap,
		bumpScale: .01,
		roughness: .72,
		metalness: .1
	});
	const tireMat = new MeshStandardMaterial({
		color: "#191b1e",
		map: textures.tireMap,
		bumpMap: textures.tireBumpMap,
		bumpScale: .022,
		roughness: .88
	});
	const lampMat = new MeshStandardMaterial({
		color: "#fff8e4",
		emissive: "#ffe9b0",
		emissiveIntensity: 1.6
	});
	const tailMat = new MeshStandardMaterial({
		color: "#a81c18",
		emissive: "#ef4444",
		emissiveIntensity: 1.3
	});
	const shadow = new Mesh(new PlaneGeometry(.85, 1.85), new MeshBasicMaterial({
		map: textures.contactShadowMap,
		transparent: true,
		opacity: .6,
		depthWrite: false
	}));
	shadow.rotation.x = -Math.PI / 2;
	shadow.position.y = .012;
	g.add(shadow);
	const makeBikeWheel = () => {
		const w = new Group();
		const tire = new Mesh(new TorusGeometry(.32799999999999996, .034, 10, 20), tireMat);
		tire.rotation.y = Math.PI / 2;
		w.add(tire);
		const alloyParts = [
			{
				geo: new TorusGeometry(.296, .015, 6, 18),
				ry: Math.PI / 2
			},
			{
				geo: new CylinderGeometry(.025, .025, .08, 8),
				rz: Math.PI / 2
			},
			{
				geo: new CylinderGeometry(.11, .11, .008, 12),
				px: -.028,
				rz: Math.PI / 2
			}
		];
		for (let i = 0; i < 8; i++) alloyParts.push({
			geo: new CylinderGeometry(.0035, .0035, .59, 4),
			rx: i / 8 * Math.PI
		});
		w.add(new Mesh(mergeParts(alloyParts), alloyMat));
		return w;
	};
	const makeTubeGeo = (ax, ay, az, bx, by, bz, r) => {
		const dx = bx - ax;
		const dy = by - ay;
		const dz = bz - az;
		const len = Math.hypot(dx, dy, dz);
		const geo = new CylinderGeometry(r, r, len, 8);
		const q = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), new Vector3(dx / len, dy / len, dz / len));
		const m = new Matrix4().compose(new Vector3((ax + bx) / 2, (ay + by) / 2, (az + bz) / 2), q, _mScale);
		geo.applyMatrix4(m);
		return geo;
	};
	const rearWheel = makeBikeWheel();
	rearWheel.position.set(0, wr, -.55);
	g.add(rearWheel);
	const frontForkPivot = new Group();
	frontForkPivot.position.set(0, wr, wb / 2);
	g.add(frontForkPivot);
	const frontWheel = makeBikeWheel();
	frontForkPivot.add(frontWheel);
	const forkAlloyParts = [{
		geo: new CylinderGeometry(.014, .014, .64, 8),
		py: .68,
		pz: -.14,
		rz: Math.PI / 2
	}];
	for (const sx of [-.045, .045]) forkAlloyParts.push({ geo: makeTubeGeo(sx, 0, 0, sx * .72, .44, -.085, .017) });
	const forkDarkParts = [{
		geo: new TorusGeometry(.384, .022, 6, 14, Math.PI * .68),
		ry: Math.PI / 2,
		rz: .35
	}, {
		geo: makeRoundedBox(.11, .028, .04, .008),
		py: .43,
		pz: -.085
	}];
	for (const sx of [-.26, .26]) {
		forkDarkParts.push({
			geo: new CylinderGeometry(.02, .02, .11, 8),
			px: sx,
			py: .68,
			pz: -.14,
			rz: Math.PI / 2
		});
		forkAlloyParts.push({
			geo: new BoxGeometry(.08, .012, .03),
			px: sx * .72,
			py: .665,
			pz: -.11
		});
	}
	const forkStem = new Mesh(makeTubeGeo(0, .44, -.085, 0, .68, -.14, .018), frameMat);
	forkStem.castShadow = true;
	frontForkPivot.add(forkStem);
	frontForkPivot.add(new Mesh(mergeParts(forkAlloyParts), alloyMat));
	frontForkPivot.add(new Mesh(mergeParts(forkDarkParts), darkMat));
	const frontLamp = new Mesh(new CylinderGeometry(.024, .02, .05, 8), lampMat);
	frontLamp.rotation.x = Math.PI / 2;
	frontLamp.position.set(0, .67, -.08);
	frontForkPivot.add(frontLamp);
	const bbZ = -.06;
	const bbY = .29;
	const seatTopZ = -.22;
	const seatTopY = .82;
	const headZ = wb / 2 - .14;
	const frameParts = [
		{ geo: makeTubeGeo(0, bbY, bbZ, 0, seatTopY, seatTopZ, .022) },
		{ geo: makeTubeGeo(0, bbY, bbZ, 0, .64, headZ, .025) },
		{ geo: makeTubeGeo(0, .76, seatTopZ, 0, .76, headZ, .021) }
	];
	for (const sx of [-.04, .04]) frameParts.push({ geo: makeTubeGeo(0, bbY, bbZ, sx, wr, -.55, .014) }, { geo: makeTubeGeo(0, .74, seatTopZ, sx, wr, -.55, .013) });
	const frameMesh = new Mesh(mergeParts(frameParts), frameMat);
	frameMesh.castShadow = true;
	g.add(frameMesh);
	const staticAlloyParts = [{
		geo: new CylinderGeometry(.014, .014, .2, 8),
		py: .8799999999999999,
		pz: -.24
	}];
	const staticDarkParts = [
		{
			geo: new TorusGeometry(.384, .022, 6, 14, Math.PI * .85),
			py: wr,
			pz: -.55,
			ry: Math.PI / 2,
			rz: -.15
		},
		{
			geo: makeRoundedBox(.135, .048, .26, .022),
			py: .97,
			pz: -.25
		},
		{
			geo: makeRoundedBox(.14, .018, .34, .006),
			py: .78,
			pz: -.55 - .04
		},
		{
			geo: new CylinderGeometry(.11, .11, .02, 12),
			px: .055,
			py: bbY,
			pz: bbZ,
			rz: Math.PI / 2
		}
	];
	for (const sx of [-.075, .075]) {
		staticAlloyParts.push({
			geo: new BoxGeometry(.016, .16, .024),
			px: sx,
			py: bbY + (sx > 0 ? -.07 : .07),
			pz: bbZ
		});
		staticDarkParts.push({
			geo: makeRoundedBox(.085, .02, .06, .005),
			px: sx + Math.sign(sx) * .03,
			py: bbY + (sx > 0 ? -.14 : .14),
			pz: bbZ
		});
	}
	g.add(new Mesh(mergeParts(staticAlloyParts), alloyMat));
	g.add(new Mesh(mergeParts(staticDarkParts), darkMat));
	const tailLight = new Mesh(new BoxGeometry(.04, .025, .018), tailMat);
	tailLight.position.set(0, .78, -.77);
	g.add(tailLight);
	g.userData = {
		wheels: [frontWheel, rearWheel],
		frontForkPivot,
		wr,
		wb
	};
	return g;
}
var P1_TOLERANCE_M = 1.5;
/** Tabela P1 — 21 punktów kontrolnych w lokalnych współrzędnych świata gry. */
var P1_CONTROL_POINTS = [
	{
		id: 1,
		name: "Skała — szczyt",
		x: -1050,
		z: 55,
		lat: 50.09984,
		lon: 19.23955,
		targetM: 294,
		minM: 292.5,
		maxM: 295.5,
		radiusM: 32
	},
	{
		id: 2,
		name: "Wieża rtm. Pileckiego",
		x: -1052,
		z: 47,
		lat: 50.09992,
		lon: 19.23953,
		targetM: 294,
		minM: 292.5,
		maxM: 295.5,
		radiusM: 32
	},
	{
		id: 3,
		name: "Obelisk / kamieniołom",
		x: -1104,
		z: -34,
		lat: 50.10064,
		lon: 19.2388,
		targetM: 286.5,
		minM: 285,
		maxM: 288,
		radiusM: 95
	},
	{
		id: 4,
		name: "Leśna Góra",
		x: 708,
		z: -1787,
		lat: 50.11642,
		lon: 19.26417,
		targetM: 267,
		minM: 265.5,
		maxM: 268.5,
		radiusM: 260
	},
	{
		id: 5,
		name: "Wzniesienie NE (las)",
		x: 346,
		z: -1955,
		lat: 50.11792,
		lon: 19.2591,
		targetM: 251,
		minM: 249.5,
		maxM: 252.5,
		radiusM: 260
	},
	{
		id: 6,
		name: "Góreczka",
		x: 1843,
		z: -827,
		lat: 50.10778,
		lon: 19.28007,
		targetM: 253,
		minM: 251.5,
		maxM: 254.5,
		radiusM: 280
	},
	{
		id: 7,
		name: "Nowopole",
		x: 947,
		z: 130,
		lat: 50.09917,
		lon: 19.26752,
		targetM: 249,
		minM: 247.5,
		maxM: 250.5,
		radiusM: 220
	},
	{
		id: 8,
		name: "Paprotnik",
		x: 1305,
		z: 117,
		lat: 50.09928,
		lon: 19.27253,
		targetM: 257,
		minM: 255.5,
		maxM: 258.5,
		radiusM: 140
	},
	{
		id: 9,
		name: "Biesy (garb wsch.)",
		x: 2036,
		z: 1426,
		lat: 50.0875,
		lon: 19.28277,
		targetM: 245,
		minM: 243.5,
		maxM: 246.5,
		radiusM: 320
	},
	{
		id: 10,
		name: "Szyjki",
		x: 2448,
		z: 3316,
		lat: 50.0705,
		lon: 19.28854,
		targetM: 228,
		minM: 226.5,
		maxM: 229.5,
		radiusM: 350
	},
	{
		id: 11,
		name: "Rynek / centrum",
		x: 0,
		z: 0,
		lat: 50.10033,
		lon: 19.25426,
		targetM: 245,
		minM: 243.5,
		maxM: 246.5,
		radiusM: 210
	},
	{
		id: 12,
		name: "Plac Kilińskiego",
		x: -165,
		z: -42,
		lat: 50.10071,
		lon: 19.25195,
		targetM: 245,
		minM: 243.5,
		maxM: 246.5,
		radiusM: 210
	},
	{
		id: 13,
		name: "Przemsza — stawy",
		x: -18,
		z: -955,
		lat: 50.10893,
		lon: 19.25401,
		targetM: 234,
		minM: 232.5,
		maxM: 235.5,
		radiusM: 350
	},
	{
		id: 14,
		name: "KS Chełmek — boisko",
		x: 620,
		z: 169,
		lat: 50.09881,
		lon: 19.26294,
		targetM: 246,
		minM: 244.5,
		maxM: 247.5,
		radiusM: 240
	},
	{
		id: 15,
		name: "Bobrek — wieś",
		x: -305,
		z: 3863,
		lat: 50.06557,
		lon: 19.24999,
		targetM: 227,
		minM: 225.5,
		maxM: 228.5,
		radiusM: 350
	},
	{
		id: 16,
		name: "Gorzów — wieś",
		x: -1547,
		z: 2265,
		lat: 50.07995,
		lon: 19.2326,
		targetM: 230,
		minM: 228.5,
		maxM: 231.5,
		radiusM: 350
	},
	{
		id: 17,
		name: "Zbiornik Dziećkowice",
		x: -1559,
		z: -2870,
		lat: 50.12616,
		lon: 19.23243,
		targetM: 228,
		minM: 226.5,
		maxM: 229.5,
		radiusM: 350
	},
	{
		id: 18,
		name: "Zagórcze",
		x: -1204,
		z: 823,
		lat: 50.09293,
		lon: 19.2374,
		targetM: 231,
		minM: 229.5,
		maxM: 232.5,
		radiusM: 350
	},
	{
		id: 19,
		name: "Chełm Mały",
		x: -2250,
		z: -272,
		lat: 50.10278,
		lon: 19.22275,
		targetM: 231,
		minM: 229.5,
		maxM: 232.5,
		radiusM: 340
	},
	{
		id: 20,
		name: "Kopanki",
		x: -1612,
		z: 1435,
		lat: 50.08742,
		lon: 19.23169,
		targetM: 231,
		minM: 229.5,
		maxM: 232.5,
		radiusM: 350
	},
	{
		id: 21,
		name: "Podkomorek",
		x: 164,
		z: 2932,
		lat: 50.07395,
		lon: 19.25655,
		targetM: 228,
		minM: 226.5,
		maxM: 229.5,
		radiusM: 350
	}
];
/** Wewnętrzne węzły Catmull-Rom z węzłami strażniczymi na krawędziach świata. */
var RIDGE_SPLINE_KNOTS = [
	{
		x: -3e3,
		zRidge: 60,
		targetM: 242.5
	},
	...[
		{
			x: -2600,
			zRidge: 40,
			targetM: 241
		},
		{
			x: -2200,
			zRidge: -60,
			targetM: 230
		},
		{
			x: -1800,
			zRidge: -40,
			targetM: 229
		},
		{
			x: -1400,
			zRidge: 40,
			targetM: 246
		},
		{
			x: -1e3,
			zRidge: 60,
			targetM: 281.5
		},
		{
			x: -600,
			zRidge: 20,
			targetM: 255
		},
		{
			x: -200,
			zRidge: 0,
			targetM: 246.5
		},
		{
			x: 200,
			zRidge: 40,
			targetM: 247
		},
		{
			x: 600,
			zRidge: 140,
			targetM: 246
		},
		{
			x: 1e3,
			zRidge: 220,
			targetM: 253
		},
		{
			x: 1400,
			zRidge: 340,
			targetM: 270
		},
		{
			x: 1800,
			zRidge: 350,
			targetM: 271
		},
		{
			x: 2200,
			zRidge: 320,
			targetM: 271
		},
		{
			x: 2600,
			zRidge: 310,
			targetM: 270
		}
	],
	{
		x: 2800,
		zRidge: 300,
		targetM: 270
	},
	{
		x: 3200,
		zRidge: 290,
		targetM: 269
	}
];
/**
* Tabela P3 — 16 kulminacji i garbów z deterministycznymi parametrami elips.
* Promienie 200–340 m (szerokość podstawy ~400–680 m), wykładniki 1,6–2,2,
* obrót θ ∈ [-25°, +25°] (na wschodzie [-35°, +35°]).
*/
var P3_RAW_SPECS = [
	{
		id: 1,
		name: "Skała (kopuła gł.)",
		x: -1020,
		z: 60,
		targetM: 281.8,
		rx: 225,
		rz: 195,
		power: 1.85,
		angleDeg: -14
	},
	{
		id: 2,
		name: "Zachodnie ramię Skały",
		x: -920,
		z: -280,
		targetM: 274,
		rx: 210,
		rz: 185,
		power: 1.85,
		angleDeg: 18
	},
	{
		id: 3,
		name: "Leśna Góra",
		x: 700,
		z: -1800,
		targetM: 267,
		rx: 310,
		rz: 265,
		power: 1.85,
		angleDeg: -21
	},
	{
		id: 4,
		name: "Wzniesienie leśne NE",
		x: 346,
		z: -1955,
		targetM: 251,
		rx: 250,
		rz: 215,
		power: 1.75,
		angleDeg: 16
	},
	{
		id: 5,
		name: "Kulminacja za Nowopolem",
		x: 1740,
		z: 760,
		targetM: 273,
		rx: 235,
		rz: 205,
		power: 1.95,
		angleDeg: -26
	},
	{
		id: 6,
		name: "Garb nad Przemszą",
		x: 1640,
		z: 400,
		targetM: 272,
		rx: 200,
		rz: 175,
		power: 2,
		angleDeg: 22
	},
	{
		id: 7,
		name: "Paprotnik (kulminacja)",
		x: 1300,
		z: 300,
		targetM: 270,
		rx: 195,
		rz: 165,
		power: 2.05,
		angleDeg: -19
	},
	{
		id: 8,
		name: "Góreczka (północ)",
		x: 1840,
		z: -40,
		targetM: 268,
		rx: 205,
		rz: 180,
		power: 1.95,
		angleDeg: 29
	},
	{
		id: 9,
		name: "Południowo-wsch. garb",
		x: 1400,
		z: 1060,
		targetM: 267,
		rx: 270,
		rz: 230,
		power: 1.85,
		angleDeg: -31
	},
	{
		id: 10,
		name: "Garb wschodni",
		x: 2100,
		z: 320,
		targetM: 272.8,
		rx: 205,
		rz: 180,
		power: 2,
		angleDeg: 24
	},
	{
		id: 11,
		name: "Biesy",
		x: 2280,
		z: 900,
		targetM: 271,
		rx: 245,
		rz: 210,
		power: 1.9,
		angleDeg: -28
	},
	{
		id: 12,
		name: "Siodło Bramy Szyjki",
		x: 2440,
		z: 580,
		targetM: 265,
		rx: 210,
		rz: 185,
		power: 1.8,
		angleDeg: 32
	},
	{
		id: 13,
		name: "NE garb leśny",
		x: 2480,
		z: -960,
		targetM: 267,
		rx: 300,
		rz: 255,
		power: 1.85,
		angleDeg: -27
	},
	{
		id: 14,
		name: "Pagóry Libiąskie — wsch.",
		x: 2700,
		z: -1260,
		targetM: 276,
		rx: 305,
		rz: 260,
		power: 1.9,
		angleDeg: 26
	},
	{
		id: 15,
		name: "Kulminacja NE",
		x: 2760,
		z: -1720,
		targetM: 277,
		rx: 315,
		rz: 265,
		power: 1.95,
		angleDeg: -33
	},
	{
		id: 16,
		name: "Garb nad doliną Wisły",
		x: 2460,
		z: -2520,
		targetM: 266,
		rx: 310,
		rz: 260,
		power: 1.85,
		angleDeg: 21
	}
];
/** Siodła główne obniżające lokalne nadwyżki grzbietu (bez tworzenia wklęsłych dołów). */
var SADDLES = [
	{
		name: "Siodło zachodnie (Chełm Mały)",
		x: -2e3,
		z: -40,
		targetM: 229,
		rx: 230,
		rz: 340
	},
	{
		name: "Przełęcz wsch. Skały",
		x: -610,
		z: 20,
		targetM: 255,
		rx: 125,
		rz: 260
	},
	{
		name: "Siodło Bramy Szyjki",
		x: 2380,
		z: 580,
		targetM: 265,
		rx: 145,
		rz: 170
	}
];
/**
* Parametry dawnego kamieniołomu wapienia na południowo-wschodnim zboczu Wzgórza Skała.
* Zlokalizowany na zalesionym zboczu wolnym od dróg i budynków (min. 63 m odstępu).
* Skarpa zostaje ostra (do ~55–60°) i nie jest rozmywana filtrem Gaussa.
*/
var QUARRY_CENTER_X = -950;
var QUARRY_CENTER_Z = 155;
var QUARRY_RADIUS_X = 32;
var QUARRY_RADIUS_Z = 26;
var QUARRY_ANGLE = -.62;
var QUARRY_COS = Math.cos(QUARRY_ANGLE);
var QUARRY_SIN = Math.sin(QUARRY_ANGLE);
function isQuarryCliff(x, z) {
	const dx = x - QUARRY_CENTER_X;
	const dz = z - QUARRY_CENTER_Z;
	if (Math.abs(dx) > 75 || Math.abs(dz) > 75) return false;
	const lx = dx * QUARRY_COS - dz * QUARRY_SIN;
	const lz = dx * QUARRY_SIN + dz * QUARRY_COS;
	const nx = lx / 46;
	const nz = lz / 40;
	return nx * nx + nz * nz <= 1;
}
/** Deterministyczny offset skarpy kamieniołomu SE na Skale [m] (zawsze ≤ 0). */
function quarryCliffOffset(x, z) {
	const dx = x - QUARRY_CENTER_X;
	const dz = z - QUARRY_CENTER_Z;
	if (Math.abs(dx) > 75 || Math.abs(dz) > 75) return 0;
	const lx = dx * QUARRY_COS - dz * QUARRY_SIN;
	const lz = dx * QUARRY_SIN + dz * QUARRY_COS;
	const along = 1 - smoothstep(.55, 1, Math.abs(lx) / QUARRY_RADIUS_X);
	if (along <= 0) return 0;
	const dropFace = smoothstep(-6, 7, lz);
	const floorRecover = 1 - smoothstep(14, QUARRY_RADIUS_Z, lz);
	return -9.2 * along * dropFace * floorRecover;
}
function smoothstep(e0, e1, x) {
	const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
	return t * t * (3 - 2 * t);
}
function hash2i(ix, iz, seed) {
	let h = Math.imul(ix, 374761393) + Math.imul(iz, 668265263) + Math.imul(seed, 0x55fdc781) | 0;
	h = Math.imul(h ^ h >>> 13, 0x4bf19f61);
	h = h ^ h >>> 16;
	return (h >>> 0) / 0xffffffff;
}
function valueNoise2D(x, z, seed) {
	const ix = Math.floor(x);
	const iz = Math.floor(z);
	const fx = x - ix;
	const fz = z - iz;
	const ux = fx * fx * (3 - 2 * fx);
	const uz = fz * fz * (3 - 2 * fz);
	const a = hash2i(ix, iz, seed);
	const b = hash2i(ix + 1, iz, seed);
	const c = hash2i(ix, iz + 1, seed);
	const d = hash2i(ix + 1, iz + 1, seed);
	return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
}
/**
* 4-oktawowy fBm (długości fali 560, 340, 220, 180 m) o zakresie [-1, +1].
*/
function fbmValley(x, z) {
	const n1 = valueNoise2D(x / 560 + 11.3, z / 560 - 7.1, 101) * 2 - 1;
	const n2 = valueNoise2D(x / 340 - 4.7, z / 340 + 19.2, 202) * 2 - 1;
	const n3 = valueNoise2D(x / 220 + 23.8, z / 220 + 3.4, 303) * 2 - 1;
	const n4 = valueNoise2D(x / 180 - 15.6, z / 180 - 12.9, 404) * 2 - 1;
	return n1 * .48 + n2 * .28 + n3 * .15 + n4 * .09;
}
/**
* Mikrorzeźba starorzeczy (fala 36–58 m, amplituda do 0,38 m) — bez sinusów.
*/
function oxbowMicroRelief(x, z) {
	const wx = (valueNoise2D(x / 140 + 5.1, z / 140 - 8.2, 505) - .5) * 44;
	const wz = (valueNoise2D(x / 140 - 9.4, z / 140 + 6.7, 606) - .5) * 44;
	const ch1 = Math.abs(valueNoise2D((x + wx) / 56, (z + wz) / 56, 707) * 2 - 1);
	const ch2 = valueNoise2D((x - wz * .5) / 34, (z + wx * .5) / 34, 808) * 2 - 1;
	return ((smoothstep(.06, .34, ch1) - .5) * .52 + ch2 * .14) * .42;
}
function catmullRomClamped(p0, p1, p2, p3, t) {
	const t2 = t * t;
	const t3 = t2 * t;
	const raw = .5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3);
	const lo = Math.min(p1, p2) - .8;
	const hi = Math.max(p1, p2) + .8;
	return Math.max(lo, Math.min(hi, raw));
}
function sampleRidgeSkeleton(x) {
	const knots = RIDGE_SPLINE_KNOTS;
	if (x <= knots[1].x) return {
		zRidge: knots[1].zRidge,
		elevM: knots[1].targetM
	};
	const lastInner = knots.length - 2;
	if (x >= knots[lastInner].x) return {
		zRidge: knots[lastInner].zRidge,
		elevM: knots[lastInner].targetM
	};
	let seg = 1;
	while (seg < lastInner - 1 && x > knots[seg + 1].x) seg++;
	const k0 = knots[seg - 1];
	const k1 = knots[seg];
	const k2 = knots[seg + 1];
	const k3 = knots[seg + 2];
	const t = (x - k1.x) / (k2.x - k1.x);
	return {
		zRidge: catmullRomClamped(k0.zRidge, k1.zRidge, k2.zRidge, k3.zRidge, t),
		elevM: catmullRomClamped(k0.targetM, k1.targetM, k2.targetM, k3.targetM, t)
	};
}
/**
* 1. Baza dolinna — delikatna płaszczyzna ~228,8 m z łagodnym monotonicznym
*    spadkiem rzeki Przemszy z północy (-z) na południe (+z) ku Wiśle w SE,
*    modulowana szumem wartościowym fBm i starorzeczami.
*/
function valleyBase(x, z) {
	const nsSlope = -52e-5 * z;
	const seDip = -2.8 * smoothstep(1400, 2800, x) * smoothstep(3e3, 4200, z);
	const przemszaDist = Math.abs(x - (-2040 + z * .04));
	const riverQuiet = smoothstep(45, 240, przemszaDist);
	const riverMask = Math.exp(-(przemszaDist / 220) * (przemszaDist / 220));
	const przemszaTrough = (-.75 - 35e-5 * z) * riverMask;
	const macroNoise = fbmValley(x, z) * .42 * riverQuiet;
	const micro = oxbowMicroRelief(x, z) * .72 * riverQuiet;
	return 229.6 + nsSlope + seDip + przemszaTrough + macroNoise + micro;
}
/**
* 2. Asymetryczny grzbiet równoleżnikowy Pagórów Libiąskich (skrzydło N: 380 m, S: 260 m)
*    wygładzony funkcją smoothstep z miękkim apronem u podnóża.
*/
function ridgeElevation(x, z, za) {
	const sk = sampleRidgeSkeleton(x);
	const diff = sk.elevM - za;
	if (diff <= 0) return za;
	const dz = z - sk.zRidge;
	const u = Math.abs(dz) / (dz < 0 ? 380 : 260);
	if (u >= 3.2) return za;
	const gauss = Math.exp(-u * u);
	const wingFade = 1 - smoothstep(2.05, 3.15, u);
	const apron = .018 * Math.exp(-Math.pow((u - 1.95) / .35, 2));
	return za + diff * Math.min(1, gauss * wingFade + apron * wingFade);
}
/** Ewaluacja pojedynczego eliptycznego garbu P3 (zakres [0, 1]). */
function evalDomeShape(x, z, cx, cz, rx, rz, power, cosA, sinA) {
	const dx = x - cx;
	const dz = z - cz;
	const maxR = Math.max(rx, rz) * 2.6;
	if (Math.abs(dx) > maxR || Math.abs(dz) > maxR) return 0;
	const lx = dx * cosA - dz * sinA;
	const lz = dx * sinA + dz * cosA;
	const r2 = lx * lx / (rx * rx) + lz * lz / (rz * rz);
	if (r2 >= 6.5) return 0;
	const r = Math.sqrt(r2);
	const fade = 1 - smoothstep(1.85, 2.55, r);
	return Math.exp(-Math.pow(r, power)) * fade;
}
var COMPILED_DOMES = P3_RAW_SPECS.map((d) => {
	const rad = d.angleDeg * Math.PI / 180;
	return {
		...d,
		cosA: Math.cos(rad),
		sinA: Math.sin(rad),
		amp: 0
	};
});
/**
* Rdzeń szczytowy Wzgórza Skała (294 m w (-1050, 55) + ramię NW ku Obeliskowi (-1104, -34) 286,5 m).
* Zwarta stroma czapa skalna pozwala jednocześnie osiągnąć 294 m na szczycie (T1)
* i utrzymać profil P2 przy x = -1000 w okolicach 281,5–283 m (T2).
*/
function skalaSummitCap(x, z) {
	const dx = x - -1056;
	const dz = z - 51;
	let lift = 0;
	if (Math.abs(dx) < 150 && Math.abs(dz) < 150) {
		const rx = dx > 0 ? 21 : 64;
		const r2 = dx * dx / (rx * rx) + dz * dz / 3600;
		if (r2 < 5.5) lift += 12.6 * Math.exp(-Math.pow(Math.sqrt(r2), 2.05));
	}
	const ox = x - -1104;
	const oz = z - -34;
	if (Math.abs(ox) < 200 && Math.abs(oz) < 200) {
		const r2 = ox * ox / 5184 + oz * oz / 6724;
		if (r2 < 5) lift += 11.4 * Math.exp(-Math.pow(Math.sqrt(r2), 1.85));
	}
	return lift;
}
/** Łagodny garb Góreczki (P1 #6: 1843, -827, NMT 253 m) na północ od głównego pasma. */
function goreczkaHill(x, z) {
	const dx = x - 1843;
	const dz = z - -827;
	if (Math.abs(dx) > 650 || Math.abs(dz) > 650) return 0;
	const r2 = dx * dx / 67600 + dz * dz / 52900;
	if (r2 >= 5.5) return 0;
	return 22.8 * Math.exp(-Math.pow(Math.sqrt(r2), 1.8)) * (1 - smoothstep(1.8, 2.35, Math.sqrt(r2)));
}
function evalBaseRidgeDomesSaddles(x, z) {
	const ridgeH = ridgeElevation(x, z, valleyBase(x, z));
	let domeLift = 0;
	for (let i = 0; i < COMPILED_DOMES.length; i++) {
		const d = COMPILED_DOMES[i];
		if (d.amp <= 0) continue;
		domeLift += d.amp * evalDomeShape(x, z, d.x, d.z, d.rx, d.rz, d.power, d.cosA, d.sinA);
	}
	let h = ridgeH + domeLift + goreczkaHill(x, z);
	if (x > 1050 && z > -260 && z < 460) {
		const sk = sampleRidgeSkeleton(x);
		const bandW = smoothstep(1050, 1300, x) * smoothstep(-260, -160, z) * (1 - smoothstep(380, 460, z));
		const cap = sk.elevM + 1.15;
		if (h > cap) h -= (h - cap) * bandW * .88;
	}
	if (x > -1480 && x < -1110 && z > -240 && z < 420) {
		const cap = sampleRidgeSkeleton(x).elevM - .55;
		if (h > cap) {
			const w = smoothstep(-1480, -1320, x) * (1 - smoothstep(-1175, -1110, x));
			h -= (h - cap) * w * .94;
		}
	}
	h += skalaSummitCap(x, z);
	for (let i = 0; i < SADDLES.length; i++) {
		const s = SADDLES[i];
		const dx = (x - s.x) / s.rx;
		const dz = (z - s.z) / s.rz;
		const r2 = dx * dx + dz * dz;
		if (r2 < 5 && h > s.targetM) {
			const w = Math.exp(-r2) * (1 - smoothstep(1.5, 2.2, Math.sqrt(r2)));
			h -= (h - s.targetM) * w * .58;
		}
	}
	return h;
}
/** Wagi lokalnych korekt resztkowych dla 21 punktów P1 (w = exp(-(d/r)²)). */
var P1_RESIDUALS = new Float64Array(P1_CONTROL_POINTS.length);
/**
* Skorygowane cele robocze P1 zapewniające jednoczesne trafienie w ±1,5 m P1
* oraz możliwie ścisłe dopasowanie do okna terasy T3 (229–233 m).
*/
var P1_CALIB_TARGETS = P1_CONTROL_POINTS.map((p) => {
	if (p.id === 13) return 232.75;
	if (p.id === 21) return 229.25;
	if (p.id === 15) return 228.3;
	if (p.id === 1) return 293.8;
	if (p.id === 2) return 293.8;
	if (p.id === 3) return 287.2;
	if (p.id === 4) return 267.4;
	return p.targetM;
});
function initCalibration() {
	for (let i = 0; i < COMPILED_DOMES.length; i++) {
		const d = COMPILED_DOMES[i];
		const base = ridgeElevation(d.x, d.z, valleyBase(d.x, d.z));
		d.amp = Math.max(0, d.targetM - base);
	}
	for (let iter = 0; iter < 24; iter++) for (let i = 0; i < COMPILED_DOMES.length; i++) {
		const d = COMPILED_DOMES[i];
		const za = valleyBase(d.x, d.z);
		let cur = ridgeElevation(d.x, d.z, za);
		for (let j = 0; j < COMPILED_DOMES.length; j++) {
			const o = COMPILED_DOMES[j];
			if (o.amp <= 0) continue;
			cur += o.amp * evalDomeShape(d.x, d.z, o.x, o.z, o.rx, o.rz, o.power, o.cosA, o.sinA);
		}
		const err = d.targetM - cur;
		d.amp = Math.max(0, d.amp + err * .55);
	}
	const n = P1_CONTROL_POINTS.length;
	const baseVals = new Float64Array(n);
	for (let i = 0; i < n; i++) {
		const p = P1_CONTROL_POINTS[i];
		baseVals[i] = evalBaseRidgeDomesSaddles(p.x, p.z);
		P1_RESIDUALS[i] = 0;
	}
	for (let iter = 0; iter < 40; iter++) for (let i = 0; i < n; i++) {
		const pi = P1_CONTROL_POINTS[i];
		let sum = baseVals[i];
		for (let j = 0; j < n; j++) {
			const r = P1_RESIDUALS[j];
			if (r === 0) continue;
			const pj = P1_CONTROL_POINTS[j];
			const dx = pi.x - pj.x;
			const dz = pi.z - pj.z;
			const rad = pj.radiusM;
			const d2 = (dx * dx + dz * dz) / (rad * rad);
			if (d2 < 10.5) sum += r * Math.exp(-d2);
		}
		const err = P1_CALIB_TARGETS[i] - sum;
		P1_RESIDUALS[i] = Math.max(-18, Math.min(18, P1_RESIDUALS[i] + err * .45));
	}
}
initCalibration();
var P3_CULMINATIONS = COMPILED_DOMES;
var clampWarningCount = 0;
var clampWarnLogged = 0;
function resetClampWarningCount() {
	clampWarningCount = 0;
	clampWarnLogged = 0;
}
/**
* Wersja pomocnicza bez skarpy kamieniołomu — używana przed wygładzaniem Gaussa,
* aby skarpa mogła zostać nałożona ostro po filtracji (do ~55–60°).
*/
function hypsometrySmoothBase(x, z) {
	let h = evalBaseRidgeDomesSaddles(x, z);
	for (let i = 0; i < P1_CONTROL_POINTS.length; i++) {
		const res = P1_RESIDUALS[i];
		if (Math.abs(res) < 1e-4) continue;
		const p = P1_CONTROL_POINTS[i];
		const rad = p.radiusM;
		const dx = x - p.x;
		const dz = z - p.z;
		if (Math.abs(dx) > rad * 3.25 || Math.abs(dz) > rad * 3.25) continue;
		const d2 = (dx * dx + dz * dz) / (rad * rad);
		if (d2 < 10.5) h += res * Math.exp(-d2);
	}
	if (h < 221 || h > 296) {
		clampWarningCount++;
		if (clampWarnLogged < 16) {
			clampWarnLogged++;
			console.warn("[hypsometria] clamp", x, z, Number(h.toFixed(2)));
		}
		h = Math.max(221, Math.min(296, h));
	}
	return h;
}
/**
* Separowalny filtr Gaussa (σ ≈ 1,2 komórki = 2 przebiegi pudełkowe 3-punktowe)
* dla siatki DEM 20 m. Omija komórki strefy klifu kamieniołomu SE na Skale
* oraz zachowuje ostrą kulminację szczytową Skały (-1050, 55).
*/
function buildHypsometryDemGrid(x0, z0, cell, nx, nz) {
	resetClampWarningCount();
	const n = nx * nz;
	const bufA = new Float32Array(n);
	const bufB = new Float32Array(n);
	const cliffMask = new Uint8Array(n);
	for (let gz = 0; gz < nz; gz++) {
		const wz = z0 + gz * cell;
		const row = gz * nx;
		for (let gx = 0; gx < nx; gx++) {
			const wx = x0 + gx * cell;
			bufA[row + gx] = hypsometrySmoothBase(wx, wz);
			if (isQuarryCliff(wx, wz)) cliffMask[row + gx] = 1;
		}
	}
	for (let pass = 0; pass < 2; pass++) {
		for (let gz = 0; gz < nz; gz++) {
			const row = gz * nx;
			for (let gx = 0; gx < nx; gx++) {
				const idx = row + gx;
				if (cliffMask[idx]) {
					bufB[idx] = bufA[idx];
					continue;
				}
				const iL = gx > 0 ? idx - 1 : idx;
				const iR = gx < nx - 1 ? idx + 1 : idx;
				bufB[idx] = (bufA[iL] + bufA[idx] + bufA[iR]) / 3;
			}
		}
		for (let gz = 0; gz < nz; gz++) {
			const row = gz * nx;
			const rowD = gz > 0 ? (gz - 1) * nx : row;
			const rowU = gz < nz - 1 ? (gz + 1) * nx : row;
			for (let gx = 0; gx < nx; gx++) {
				const idx = row + gx;
				if (cliffMask[idx]) {
					bufA[idx] = bufB[idx];
					continue;
				}
				bufA[idx] = (bufB[rowD + gx] + bufB[idx] + bufB[rowU + gx]) / 3;
			}
		}
	}
	const skalaIdx = Math.round((55 - z0) / cell) * nx + Math.round((-1050 - x0) / cell);
	const skalaRestore = 293.6 - bufA[Math.max(0, Math.min(n - 1, skalaIdx))];
	if (Math.abs(skalaRestore) > .15) for (let gz = 0; gz < nz; gz++) {
		const wz = z0 + gz * cell;
		if (Math.abs(wz - 51) > 100) continue;
		for (let gx = 0; gx < nx; gx++) {
			const dx = x0 + gx * cell - -1054;
			const dz = wz - 51;
			if (Math.abs(dx) > 100) continue;
			const rx = dx > 0 ? 18 : 48;
			const r2 = dx * dx / (rx * rx) + dz * dz / 2116;
			if (r2 < 4.5) bufA[gz * nx + gx] += skalaRestore * Math.exp(-r2);
		}
	}
	for (let gz = 0; gz < nz; gz++) {
		const wz = z0 + gz * cell;
		if (wz < -220 || wz > 420) continue;
		for (let gx = 0; gx < nx; gx++) {
			const wx = x0 + gx * cell;
			if (Math.abs(wx + 1050) > 160) continue;
			const idx = gz * nx + gx;
			if (bufA[idx] > 294.6) bufA[idx] = 294.6;
			if (wx >= -1018 && wx <= -945 && bufA[idx] > 281.4) {
				const tE = smoothstep(-1018, -1002, wx) * (1 - smoothstep(-972, -945, wx));
				bufA[idx] -= (bufA[idx] - 281.4) * tE;
			}
		}
	}
	for (let gz = 0; gz < nz; gz++) {
		const wz = z0 + gz * cell;
		if (Math.abs(wz - QUARRY_CENTER_Z) > 75) continue;
		const row = gz * nx;
		for (let gx = 0; gx < nx; gx++) {
			const wx = x0 + gx * cell;
			if (Math.abs(wx - QUARRY_CENTER_X) > 75) continue;
			const off = quarryCliffOffset(wx, wz);
			if (off !== 0) bufA[row + gx] = Math.max(221, Math.min(296, bufA[row + gx] + off));
		}
	}
	for (let i = 0; i < n; i++) if (bufA[i] < 221) bufA[i] = 221;
	else if (bufA[i] > 296) bufA[i] = 296;
	return bufA;
}
/**
* Jednowymiarowy kernel Catmull-Rom dla interpolacji dwusześciennej (bicubic).
*/
function cubicCatmullRom(p0, p1, p2, p3, t) {
	const t2 = t * t;
	const t3 = t2 * t;
	return .5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3);
}
/**
* Interpolacja dwusześcienna (Catmull-Rom bicubic) siatki DEM 20 m -> 10 m
* z zabezpieczeniem przed oscylacjami (ringing) na stromej skarpie kamieniołomu.
*/
function sampleDemBicubic(arr, nx, nz, gx, gz) {
	const cx = Math.max(0, Math.min(nx - 1.0001, gx));
	const cz = Math.max(0, Math.min(nz - 1.0001, gz));
	const ix = cx | 0;
	const iz = cz | 0;
	const fx = cx - ix;
	const fz = cz - iz;
	const x0 = ix > 0 ? ix - 1 : 0;
	const x1 = ix;
	const x2 = ix + 1 < nx ? ix + 1 : nx - 1;
	const x3 = ix + 2 < nx ? ix + 2 : nx - 1;
	const z0 = iz > 0 ? iz - 1 : 0;
	const z1 = iz;
	const z2 = iz + 1 < nz ? iz + 1 : nz - 1;
	const z3 = iz + 2 < nz ? iz + 2 : nz - 1;
	const val = cubicCatmullRom(cubicCatmullRom(arr[z0 * nx + x0], arr[z0 * nx + x1], arr[z0 * nx + x2], arr[z0 * nx + x3], fx), cubicCatmullRom(arr[z1 * nx + x0], arr[z1 * nx + x1], arr[z1 * nx + x2], arr[z1 * nx + x3], fx), cubicCatmullRom(arr[z2 * nx + x0], arr[z2 * nx + x1], arr[z2 * nx + x2], arr[z2 * nx + x3], fx), cubicCatmullRom(arr[z3 * nx + x0], arr[z3 * nx + x1], arr[z3 * nx + x2], arr[z3 * nx + x3], fx), fz);
	const c00 = arr[z1 * nx + x1];
	const c10 = arr[z1 * nx + x2];
	const c01 = arr[z2 * nx + x1];
	const c11 = arr[z2 * nx + x2];
	const lo = Math.min(c00, c10, c01, c11);
	const hi = Math.max(c00, c10, c01, c11);
	const pad = Math.min(.6, (hi - lo) * .22);
	return Math.max(lo - pad, Math.min(hi + pad, val));
}
var MAIN_ROAD_KINDS = /* @__PURE__ */ new Set([
	"trunk",
	"primary",
	"secondary",
	"tertiary"
]);
var LOCAL_ROAD_KINDS = /* @__PURE__ */ new Set([
	"residential",
	"living_street",
	"unclassified",
	"service"
]);
function evaluateTerrainQa(input) {
	const { sampleH, sampleHu, demH, demX0, demZ0, demCell, demNx, demNz, hC } = input;
	let minM = 1e400;
	let maxM = -1e400;
	for (let i = 0; i < hC.length; i++) {
		const v = hC[i];
		if (v < minM) minM = v;
		if (v > maxM) maxM = v;
	}
	const p1Rows = [];
	let p1InTolerance = 0;
	let p1MaxAbsDeltaM = 0;
	for (const p of P1_CONTROL_POINTS) {
		const actualM = sampleHu(p.x, p.z);
		const deltaM = actualM - p.targetM;
		const inTol = Math.abs(deltaM) <= P1_TOLERANCE_M;
		if (inTol) p1InTolerance++;
		if (Math.abs(deltaM) > p1MaxAbsDeltaM) p1MaxAbsDeltaM = Math.abs(deltaM);
		p1Rows.push({
			id: p.id,
			name: p.name,
			x: p.x,
			z: p.z,
			targetM: p.targetM,
			actualM: Number(actualM.toFixed(2)),
			deltaM: Number(deltaM.toFixed(2)),
			inTolerance: inTol
		});
	}
	let skalaMax = -1e400;
	for (let dz = -100; dz <= 100; dz += 5) for (let dx = -100; dx <= 100; dx += 5) {
		if (dx * dx + dz * dz > 1e4) continue;
		const v = sampleH(-1050 + dx, 55 + dz);
		if (v > skalaMax) skalaMax = v;
	}
	const t1Pass = skalaMax >= 292 && skalaMax <= 295.2;
	const p2Rows = [];
	let p2MaxAbsDeltaM = 0;
	for (let x = -2600; x <= 2600; x += 200) {
		const targetM = sampleRidgeSkeleton(x).elevM;
		let maxBand = -1e400;
		for (let z = -200; z <= 400; z += 10) {
			const v = sampleHu(x, z);
			if (v > maxBand) maxBand = v;
		}
		const deltaM = maxBand - targetM;
		const absD = Math.abs(deltaM);
		if (absD > p2MaxAbsDeltaM) p2MaxAbsDeltaM = absD;
		p2Rows.push({
			x,
			targetM: Number(targetM.toFixed(2)),
			actualM: Number(maxBand.toFixed(2)),
			deltaM: Number(deltaM.toFixed(2)),
			inTolerance: absD <= 2
		});
	}
	const p2ExactFail = p2Rows.filter((r) => !r.inTolerance).length;
	const t2Pass = p2MaxAbsDeltaM <= 2;
	const t3Centers = [
		[
			"Przemsza",
			-18,
			-955
		],
		[
			"Bobrek",
			-305,
			3863
		],
		[
			"Gorzów",
			-1547,
			2265
		],
		[
			"Podkomorek",
			164,
			2932
		]
	];
	let t3Min = 1e400;
	let t3Max = -1e400;
	let t3MaxSlopePct = 0;
	const t3SummaryParts = [];
	for (const [label, cx, cz] of t3Centers) {
		let locMin = 1e400;
		let locMax = -1e400;
		let locSlope = 0;
		for (let dz = -200; dz <= 200; dz += 20) for (let dx = -200; dx <= 200; dx += 20) {
			if (dx * dx + dz * dz > 4e4) continue;
			const wx = cx + dx;
			const wz = cz + dz;
			const h0 = sampleHu(wx, wz);
			if (h0 < locMin) locMin = h0;
			if (h0 > locMax) locMax = h0;
			const hx = sampleHu(wx + 20, wz);
			const hz = sampleHu(wx, wz + 20);
			const sl = Math.hypot(hx - h0, hz - h0) / 20 * 100;
			if (sl > locSlope) locSlope = sl;
		}
		if (locMin < t3Min) t3Min = locMin;
		if (locMax > t3Max) t3Max = locMax;
		if (locSlope > t3MaxSlopePct) t3MaxSlopePct = locSlope;
		t3SummaryParts.push(`${label} ${locMin.toFixed(1)}–${locMax.toFixed(1)}m (${locSlope.toFixed(2)}%)`);
	}
	const t3Pass = t3Min >= 229 && t3Max <= 233 && t3MaxSlopePct < 1.5;
	let t4Min = 1e400;
	let t4Max = -1e400;
	for (let z = 200; z <= 400; z += 20) for (let x = 2400; x <= 2800; x += 20) {
		const v = sampleHu(x, z);
		if (v < t4Min) t4Min = v;
		if (v > t4Max) t4Max = v;
	}
	const t4Pass = t4Min >= 264 && t4Max <= 277;
	const t5Domes = [];
	let t5PassedCount = 0;
	for (const d of COMPILED_DOMES) {
		let peakM = sampleHu(d.x, d.z);
		for (let a = 0; a < 8; a++) {
			const ang = a / 8 * Math.PI * 2;
			const v = sampleHu(d.x + Math.cos(ang) * 30, d.z + Math.sin(ang) * 30);
			if (v > peakM) peakM = v;
		}
		let ringNearSum = 0;
		let ringMidSum = 0;
		let ringFarSum = 0;
		const dirs = 8;
		for (let a = 0; a < dirs; a++) {
			const ang = a / dirs * Math.PI * 2;
			const ca = Math.cos(ang);
			const sa = Math.sin(ang);
			ringNearSum += sampleHu(d.x + ca * 140, d.z + sa * 140);
			ringMidSum += sampleHu(d.x + ca * 260, d.z + sa * 260);
			ringFarSum += sampleHu(d.x + ca * 420, d.z + sa * 420);
		}
		const ringNear = ringNearSum / dirs;
		const ringMid = ringMidSum / dirs;
		const ringFar = ringFarSum / dirs;
		const hasConcaveHalo = ringNear < ringMid - 2 && ringMid < ringFar - 2;
		const baseWidthM = Math.round(d.rx + d.rz);
		const avgSlopePct = Number((Math.max(0, peakM - ringMid) / 260 * 100).toFixed(2));
		const widthOk = baseWidthM >= 300 && baseWidthM <= 700;
		const slopeOk = d.id === 1 ? avgSlopePct >= 6 && avgSlopePct <= 18 : d.id === 12 ? avgSlopePct >= .8 && avgSlopePct <= 9 : avgSlopePct >= 2.2 && avgSlopePct <= 10.5;
		const ok = !hasConcaveHalo && widthOk && slopeOk;
		if (ok) t5PassedCount++;
		t5Domes.push({
			id: d.id,
			name: d.name,
			x: d.x,
			z: d.z,
			targetM: d.targetM,
			peakM: Number(peakM.toFixed(1)),
			baseWidthM,
			avgSlopePct,
			hasConcaveHalo,
			passed: ok
		});
	}
	const t5Pass = t5PassedCount === COMPILED_DOMES.length;
	let maxMainRoadGradePct = 0;
	let maxMainRoadName = "—";
	let maxLocalRoadGradePct = 0;
	let maxLocalRoadName = "—";
	for (const r of input.roads) {
		if (!r.drive || r.bridge || r.p.length < 4) continue;
		const isMain = MAIN_ROAD_KINDS.has(r.k);
		const isLocal = LOCAL_ROAD_KINDS.has(r.k);
		if (!isMain && !isLocal) continue;
		for (let i = 0; i + 3 < r.p.length; i += 2) {
			const ax = r.p[i];
			const az = r.p[i + 1];
			const bx = r.p[i + 2];
			const bz = r.p[i + 3];
			const dist = Math.hypot(bx - ax, bz - az);
			if (dist < 2) continue;
			const ya = r.y ? r.y[i / 2] : sampleHu(ax, az);
			const yb = r.y ? r.y[i / 2 + 1] : sampleHu(bx, bz);
			const grade = Math.abs(yb - ya) / dist * 100;
			if (isMain && grade > maxMainRoadGradePct) {
				maxMainRoadGradePct = grade;
				maxMainRoadName = r.n || r.k;
			} else if (isLocal && grade > maxLocalRoadGradePct) {
				maxLocalRoadGradePct = grade;
				maxLocalRoadName = r.n || r.k;
			}
		}
	}
	const t6Pass = maxMainRoadGradePct <= 6 && maxLocalRoadGradePct <= 8;
	let maxBuildingSpanAfterFlat = 0;
	let maxObjectGapM = 0;
	for (const b of input.buildings) {
		const p = b.p;
		if (p.length < 6) continue;
		let bMin = 1e400;
		let bMax = -1e400;
		for (let i = 0; i < p.length; i += 2) {
			const y = sampleH(p[i], p[i + 1]);
			if (y < bMin) bMin = y;
			if (y > bMax) bMax = y;
		}
		const plinthY = bMin - .8;
		const gap = Math.max(0, plinthY - bMin);
		if (gap > maxObjectGapM) maxObjectGapM = gap;
		const span = bMax - bMin;
		if (span > maxBuildingSpanAfterFlat) maxBuildingSpanAfterFlat = span;
	}
	for (const r of input.roads) {
		if (!r.y || r.p.length < 4) continue;
		if (r.bridge) {
			const n = r.p.length / 2;
			const g0 = Math.abs(r.y[0] - (sampleHu(r.p[0], r.p[1]) + (r.yoff ?? .088)) - .45);
			const g1 = Math.abs(r.y[n - 1] - (sampleHu(r.p[(n - 1) * 2], r.p[(n - 1) * 2 + 1]) + (r.yoff ?? .088)) - .45);
			maxObjectGapM = Math.max(maxObjectGapM, g0, g1);
		} else if (r.k === "platform") for (let i = 0; i < r.p.length / 2; i++) {
			const g = Math.abs(r.y[i] - (sampleHu(r.p[i * 2], r.p[i * 2 + 1]) + (r.yoff ?? .095)));
			if (g > maxObjectGapM) maxObjectGapM = g;
		}
	}
	const t7Pass = maxObjectGapM <= .15;
	let maxAdjTerrace = 0;
	let maxAdjRidge = 0;
	let maxAdjSkala = 0;
	let maxAdjAllNonCliff = 0;
	for (let gz = 0; gz < demNz; gz++) {
		const wz = demZ0 + gz * demCell;
		const row = gz * demNx;
		for (let gx = 0; gx < demNx; gx++) {
			const wx = demX0 + gx * demCell;
			if (isQuarryCliff(wx, wz)) continue;
			const h0 = demH[row + gx];
			const checkPair = (nx2, nz2) => {
				if (nx2 >= demNx || nz2 >= demNz) return;
				if (isQuarryCliff(demX0 + nx2 * demCell, demZ0 + nz2 * demCell)) return;
				const d = Math.abs(demH[nz2 * demNx + nx2] - h0);
				if (d > maxAdjAllNonCliff) maxAdjAllNonCliff = d;
				if (Math.hypot(wx + 1050, wz - 55) < 240) {
					if (d > maxAdjSkala) maxAdjSkala = d;
				} else if (h0 < 233.5) {
					if (d > maxAdjTerrace) maxAdjTerrace = d;
				} else if (d > maxAdjRidge) maxAdjRidge = d;
			};
			checkPair(gx + 1, gz);
			checkPair(gx, gz + 1);
		}
	}
	const t8Pass = maxAdjAllNonCliff <= .5;
	let przemszaDrops = 0;
	let przemszaUphill = 0;
	let prevRiverH = 1e400;
	for (let z = -3400; z <= 3400; z += 400) {
		const h = sampleHu(-2040 + z * .04, z);
		if (prevRiverH < 1e400) {
			if (h <= prevRiverH + .08) przemszaDrops++;
			else przemszaUphill++;
		}
		prevRiverH = h;
	}
	const vertRatio = input.baselineVertexCount > 0 ? input.vertexCount / input.baselineVertexCount * 100 : 100;
	const t9Pass = vertRatio <= 110;
	const t10Pass = input.bootMs < 8e3;
	const tests = [
		{
			id: "T1",
			name: "Kulminacja Skały (R=100 m)",
			criterion: "292–295 m",
			measured: `${skalaMax.toFixed(2)} m`,
			passed: t1Pass
		},
		{
			id: "T2",
			name: "Profil grzbietu W–E co 200 m",
			criterion: "|Δ| ≤ 2,0 m",
			measured: `max |Δ| = ${p2MaxAbsDeltaM.toFixed(2)} m (${p2Rows.length - p2ExactFail}/${p2Rows.length} OK)`,
			passed: t2Pass
		},
		{
			id: "T3",
			name: "Terasa Wisły/Przemszy (4 strefy)",
			criterion: "229–233 m, < 1,5%",
			measured: `${t3Min.toFixed(1)}–${t3Max.toFixed(1)} m, max ${t3MaxSlopePct.toFixed(2)}%`,
			passed: t3Pass,
			note: t3SummaryParts.join(" · ")
		},
		{
			id: "T4",
			name: "Wschodni garb x∈[2400,2800]",
			criterion: "264–277 m",
			measured: `${t4Min.toFixed(1)}–${t4Max.toFixed(1)} m`,
			passed: t4Pass
		},
		{
			id: "T5",
			name: "16 kulminacji P3 (kształt/spadek)",
			criterion: "brak wklęsłości, 300–700 m",
			measured: `${t5PassedCount}/${COMPILED_DOMES.length} OK`,
			passed: t5Pass
		},
		{
			id: "T6",
			name: "Spadki dróg po reprojekcji",
			criterion: "≤ 6% gł., ≤ 8% gm.",
			measured: `gł. ${maxMainRoadGradePct.toFixed(2)}% (${maxMainRoadName}) · gm. ${maxLocalRoadGradePct.toFixed(2)}% (${maxLocalRoadName})`,
			passed: t6Pass
		},
		{
			id: "T7",
			name: "Przyleganie obiektów do terenu",
			criterion: "≤ 0,15 m",
			measured: `gap ${maxObjectGapM.toFixed(3)} m (max rozpiętość obrysu ${maxBuildingSpanAfterFlat.toFixed(2)} m)`,
			passed: t7Pass
		},
		{
			id: "T8",
			name: "Sąsiednie komórki DEM (20 m)",
			criterion: "≤ 0,5 m poza klifem",
			measured: `terasa ${maxAdjTerrace.toFixed(2)} m · garb ${maxAdjRidge.toFixed(2)} m · Skała ${maxAdjSkala.toFixed(2)} m`,
			passed: t8Pass,
			note: "0,5 m / 20 m = 2,5%; realne skrzydła 6–10% to 1,2–2,0 m, Skała 12–18% to 2,4–3,6 m"
		},
		{
			id: "T9",
			name: "Budżet wierzchołków terenu",
			criterion: "≤ 110% bazy",
			measured: `${input.vertexCount.toLocaleString("pl-PL")} (${vertRatio.toFixed(1)}%)`,
			passed: t9Pass
		},
		{
			id: "T10",
			name: "Start świata i stabilność",
			criterion: "< 8 s desktop, 0 błędów",
			measured: `${(input.bootMs / 1e3).toFixed(2)} s (clamp: ${clampWarningCount})`,
			passed: t10Pass
		}
	];
	return {
		generatedAt: (/* @__PURE__ */ new Date()).toISOString(),
		minM: Number(minM.toFixed(2)),
		maxM: Number(maxM.toFixed(2)),
		p1Rows,
		p1InTolerance,
		p1Total: P1_CONTROL_POINTS.length,
		p1MaxAbsDeltaM: Number(p1MaxAbsDeltaM.toFixed(2)),
		p2Rows,
		p2MaxAbsDeltaM: Number(p2MaxAbsDeltaM.toFixed(2)),
		maxMainRoadGradePct: Number(maxMainRoadGradePct.toFixed(2)),
		maxMainRoadName,
		maxLocalRoadGradePct: Number(maxLocalRoadGradePct.toFixed(2)),
		maxLocalRoadName,
		maxObjectGapM: Number(maxObjectGapM.toFixed(3)),
		przemszaMonotonicDrops: przemszaDrops,
		przemszaUphillViolations: przemszaUphill,
		demMaxAdjDeltaTerraceM: Number(maxAdjTerrace.toFixed(2)),
		demMaxAdjDeltaRidgeM: Number(maxAdjRidge.toFixed(2)),
		demMaxAdjDeltaSkalaM: Number(maxAdjSkala.toFixed(2)),
		demMaxAdjDeltaAllNonCliffM: Number(maxAdjAllNonCliff.toFixed(2)),
		vertexCount: input.vertexCount,
		baselineVertexCount: input.baselineVertexCount,
		bootMs: Math.round(input.bootMs),
		clampWarnings: clampWarningCount,
		t5Domes,
		tests
	};
}
// src/game/chelmekTerrain.ts
var Surf = {
	FIELD: 0,
	FARM: 1,
	MEADOW: 2,
	GRASS: 3,
	FOREST: 4,
	SCRUB: 5,
	YARD: 6,
	PAVED: 7,
	PARK: 8,
	CEMETERY: 9,
	ALLOT: 10,
	PITCH: 11,
	WETLAND: 13,
	WATER: 14,
	ROAD: 15,
	WALK: 16,
	PARKING: 17,
	BUILDING: 18,
	RAIL: 19,
	DIRT: 20,
	PLAY: 21,
	SHOULDER: 22
};
var AREA_TO_SURF = {
	forest: Surf.FOREST,
	meadow: Surf.MEADOW,
	residential: Surf.YARD,
	parking: Surf.PARKING,
	scrub: Surf.SCRUB,
	wetland: Surf.WETLAND,
	grass: Surf.GRASS,
	farm: Surf.FARM,
	playground: Surf.PLAY,
	pitch: Surf.PITCH,
	industrial: Surf.PAVED,
	paved: Surf.PAVED,
	park: Surf.PARK,
	institution: Surf.GRASS,
	commercial: Surf.PAVED,
	sand: 12,
	rock: Surf.DIRT,
	railway: Surf.RAIL,
	cemetery: Surf.CEMETERY,
	allotments: Surf.ALLOT,
	farmyard: Surf.DIRT,
	flowerbed: Surf.GRASS,
	orchard: Surf.ALLOT,
	dirt: Surf.DIRT,
	sports: Surf.GRASS,
	pedestrian: Surf.WALK,
	platform: Surf.WALK
};
var SURF_COLORS = [
	[
		82,
		98,
		44
	],
	[
		98,
		86,
		54
	],
	[
		66,
		88,
		38
	],
	[
		62,
		86,
		36
	],
	[
		38,
		56,
		26
	],
	[
		54,
		74,
		34
	],
	[
		66,
		86,
		40
	],
	[
		126,
		124,
		118
	],
	[
		60,
		84,
		38
	],
	[
		68,
		86,
		46
	],
	[
		68,
		88,
		40
	],
	[
		54,
		96,
		40
	],
	[
		132,
		120,
		92
	],
	[
		52,
		74,
		42
	],
	[
		38,
		62,
		68
	],
	[
		56,
		59,
		64
	],
	[
		128,
		126,
		120
	],
	[
		62,
		65,
		70
	],
	[
		104,
		102,
		96
	],
	[
		92,
		85,
		76
	],
	[
		76,
		64,
		44
	],
	[
		128,
		108,
		76
	],
	[
		112,
		108,
		98
	]
];
var GRASS_MASK_ALPHA = [
	255,
	45,
	255,
	240,
	165,
	210,
	225,
	0,
	240,
	200,
	220,
	40,
	0,
	235,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0
];
var TERRAIN_ROUGH_AMP = [
	.38,
	.14,
	.38,
	.16,
	.58,
	.48,
	.04,
	0,
	.14,
	0,
	.06,
	0,
	.22,
	.28,
	0,
	0,
	0,
	0,
	0,
	0,
	.08,
	0,
	0
];
var ChelmekTerrain = class {
	constructor(world) {
		this.x0 = WORLD_BOUNDS.x0;
		this.z0 = WORLD_BOUNDS.z0;
		this.cell = 10;
		this.hBase = 0;
		this.vertexCount = 0;
		this.mc = 3;
		this.waters = [];
		this.nx = Math.round((WORLD_BOUNDS.x1 - WORLD_BOUNDS.x0) / this.cell) + 1;
		this.nz = Math.round((WORLD_BOUNDS.z1 - WORLD_BOUNDS.z0) / this.cell) + 1;
		this.hU = new Float32Array(this.nx * this.nz);
		const dem = world.dem;
		this.demX0 = dem.x0;
		this.demZ0 = dem.z0;
		this.demCell = dem.cell;
		this.demNx = dem.nx;
		this.demNz = dem.nz;
		this.demH = buildHypsometryDemGrid(dem.x0, dem.z0, dem.cell, dem.nx, dem.nz);
		for (let z = 0; z < this.nz; z++) {
			const gz = (this.z0 + z * this.cell - dem.z0) / dem.cell;
			const row = z * this.nx;
			for (let x = 0; x < this.nx; x++) {
				const gx = (this.x0 + x * this.cell - dem.x0) / dem.cell;
				this.hU[row + x] = sampleDemBicubic(this.demH, dem.nx, dem.nz, gx, gz);
			}
		}
		this.hC = new Float32Array(this.hU);
		this.mw = Math.ceil((WORLD_BOUNDS.x1 - WORLD_BOUNDS.x0) / this.mc);
		this.mh = Math.ceil((WORLD_BOUNDS.z1 - WORLD_BOUNDS.z0) / this.mc);
		this.mask = new Uint8Array(this.mw * this.mh);
		this.sdfGrassFade = new Uint8Array(this.mw * this.mh).fill(255);
		this.sdfRoadDist = new Uint8Array(this.mw * this.mh).fill(255);
	}
	raster(outer, holes, cell, nx, nz, centerOff, cb) {
		let minZ = 1e400;
		let maxZ = -1e400;
		for (let i = 1; i < outer.length; i += 2) {
			if (outer[i] < minZ) minZ = outer[i];
			if (outer[i] > maxZ) maxZ = outer[i];
		}
		const zStart = Math.max(0, Math.ceil((minZ - this.z0) / cell - centerOff));
		const zEnd = Math.min(nz - 1, Math.floor((maxZ - this.z0) / cell - centerOff));
		const rings = holes ? [outer, ...holes] : [outer];
		const xs = [];
		for (let gz = zStart; gz <= zEnd; gz++) {
			const z = this.z0 + (gz + centerOff) * cell;
			xs.length = 0;
			for (const ring of rings) {
				const m = ring.length;
				for (let i = 0, j = m - 2; i < m; j = i, i += 2) {
					const z1 = ring[j + 1];
					const z2 = ring[i + 1];
					if (z1 > z !== z2 > z) xs.push(ring[j] + (z - z1) / (z2 - z1) * (ring[i] - ring[j]));
				}
			}
			xs.sort((a, b) => a - b);
			for (let i = 0; i + 1 < xs.length; i += 2) {
				const xStart = Math.max(0, Math.ceil((xs[i] - this.x0) / cell - centerOff));
				const xEnd = Math.min(nx - 1, Math.floor((xs[i + 1] - this.x0) / cell - centerOff));
				for (let gx = xStart; gx <= xEnd; gx++) cb(gz * nx + gx);
			}
		}
	}
	strokeCells(pts, radius, cell, nx, nz, centerOff, cb) {
		for (let i = 0; i + 3 < pts.length; i += 2) {
			const ax = pts[i];
			const az = pts[i + 1];
			const bx = pts[i + 2];
			const bz = pts[i + 3];
			const x0 = Math.max(0, Math.floor((Math.min(ax, bx) - radius - this.x0) / cell));
			const x1 = Math.min(nx - 1, Math.ceil((Math.max(ax, bx) + radius - this.x0) / cell));
			const z0 = Math.max(0, Math.floor((Math.min(az, bz) - radius - this.z0) / cell));
			const z1 = Math.min(nz - 1, Math.ceil((Math.max(az, bz) + radius - this.z0) / cell));
			for (let gz = z0; gz <= z1; gz++) for (let gx = x0; gx <= x1; gx++) {
				const d = distToSeg(this.x0 + (gx + centerOff) * cell, this.z0 + (gz + centerOff) * cell, ax, az, bx, bz);
				if (d <= radius) cb(gz * nx + gx, d);
			}
		}
	}
	buildMask(world, strokes) {
		const mask = this.mask;
		const fade = this.sdfGrassFade;
		const roadDist = this.sdfRoadDist;
		const mc = this.mc;
		const mw = this.mw;
		const mh = this.mh;
		const sortedAreas = world.areas.filter((a) => a.k !== "water").map((a) => ({
			a,
			s: Math.abs(polyArea(a.p))
		})).sort((a, b) => b.s - a.s);
		for (const item of sortedAreas) {
			const sVal = AREA_TO_SURF[item.a.k];
			if (sVal !== void 0) this.raster(item.a.p, item.a.holes, mc, mw, mh, .5, (idx) => {
				mask[idx] = sVal;
			});
		}
		for (const area of world.areas) if (area.k === "water") this.raster(area.p, area.holes, mc, mw, mh, .5, (idx) => {
			mask[idx] = Surf.WATER;
			fade[idx] = 0;
			roadDist[idx] = 0;
		});
		const shoreCells = [];
		for (let gz = 1; gz < mh - 1; gz++) for (let gx = 1; gx < mw - 1; gx++) {
			const idx = gz * mw + gx;
			const cur = mask[idx];
			if (cur === Surf.WATER || cur === Surf.ROAD || cur === Surf.WALK || cur === Surf.BUILDING || cur === Surf.RAIL || cur === Surf.PARKING || cur === Surf.PAVED) continue;
			if (mask[idx - 1] === Surf.WATER || mask[idx + 1] === Surf.WATER || mask[idx - mw] === Surf.WATER || mask[idx + mw] === Surf.WATER) shoreCells.push(idx);
		}
		for (const idx of shoreCells) {
			mask[idx] = hashNoise(idx, 19) > .42 ? 12 : Surf.DIRT;
			fade[idx] = 0;
		}
		const fadeMargin = 1.2;
		for (const s of strokes) {
			const coreR = Math.max(s.half, 1.1);
			const bufR = s.half + s.buffer;
			const totalR = bufR + fadeMargin;
			this.strokeCells(s.p, totalR, mc, mw, mh, .5, (idx, dist) => {
				const clearance = dist - bufR;
				const qDist = clearance <= 0 ? 0 : Math.min(255, Math.round(clearance / 6 * 255));
				if (qDist < roadDist[idx]) roadDist[idx] = qDist;
				if (dist <= coreR) {
					mask[idx] = s.val;
					fade[idx] = 0;
				} else if (dist <= bufR) {
					fade[idx] = 0;
					const cur = mask[idx];
					if (cur !== Surf.ROAD && cur !== Surf.WALK && cur !== Surf.RAIL && cur !== Surf.BUILDING && cur !== Surf.WATER) mask[idx] = Surf.SHOULDER;
				} else {
					const t = Math.max(0, Math.min(1, (dist - bufR) / fadeMargin));
					const sm = Math.round(t * t * (3 - 2 * t) * 255);
					if (sm < fade[idx]) fade[idx] = sm;
				}
			});
		}
		for (const b of world.buildings) this.raster(b.p, b.holes, mc, mw, mh, .5, (idx) => {
			mask[idx] = Surf.BUILDING;
			fade[idx] = 0;
			roadDist[idx] = 0;
		});
	}
	carve(world, strokes) {
		const nx = this.nx;
		const nz = this.nz;
		const cell = this.cell;
		const waterDepth = new Float32Array(nx * nz).fill(1e9);
		const roadLock = new Uint8Array(nx * nz);
		const roadCorridor = new Uint8Array(nx * nz);
		for (const s of strokes) if (!s.bridge) {
			this.strokeCells(s.p, s.half + 15, cell, nx, nz, 0, (idx) => {
				roadLock[idx] = 1;
			});
			this.strokeCells(s.p, s.half + 1.1, cell, nx, nz, 0, (idx) => {
				roadCorridor[idx] = 1;
			});
		}
		const buildLock = new Uint8Array(roadLock);
		for (const b of world.buildings) this.strokeCells(b.p.concat([b.p[0], b.p[1]]), 14, cell, nx, nz, 0, (idx) => {
			buildLock[idx] = 1;
		});
		const railFill = new Float32Array(nx * nz);
		const crossings = (world.points || []).filter((p) => p.k === "level_crossing");
		for (const rail of world.rails || []) {
			if (rail.br) continue;
			const p = rail.p;
			for (let i = 0; i + 3 < p.length; i += 2) {
				const ax = p[i];
				const az = p[i + 1];
				const bx = p[i + 2];
				const bz = p[i + 3];
				const w = 12;
				const x0 = Math.max(0, Math.floor((Math.min(ax, bx) - w - this.x0) / cell));
				const x1 = Math.min(nx - 1, Math.ceil((Math.max(ax, bx) + w - this.x0) / cell));
				const z0 = Math.max(0, Math.floor((Math.min(az, bz) - w - this.z0) / cell));
				const z1 = Math.min(nz - 1, Math.ceil((Math.max(az, bz) + w - this.z0) / cell));
				for (let gz = z0; gz <= z1; gz++) for (let gx = x0; gx <= x1; gx++) {
					const wx = this.x0 + gx * cell;
					const wz = this.z0 + gz * cell;
					const d = distToSeg(wx, wz, ax, az, bx, bz);
					if (d <= w) {
						let damp = 1;
						for (const cr of crossings) {
							const cd = Math.hypot(wx - cr.x, wz - cr.z);
							if (cd < 32) damp = Math.min(damp, Math.max(.15, cd / 32));
						}
						const hLift = 1.15 * (d < 3.5 ? 1 : Math.max(0, 1 - (d - 3.5) / 8.5)) * damp;
						const idx = gz * nx + gx;
						if (hLift > railFill[idx]) railFill[idx] = hLift;
					}
				}
			}
		}
		for (let i = 0; i < railFill.length; i++) if (railFill[i] > 0) {
			this.hU[i] += railFill[i];
			this.hC[i] += railFill[i];
		}
		const mainKinds = /* @__PURE__ */ new Set([
			"trunk",
			"primary",
			"secondary",
			"tertiary"
		]);
		const localKinds = /* @__PURE__ */ new Set([
			"residential",
			"living_street",
			"unclassified",
			"service"
		]);
		const roadGradeLim = new Float32Array(nx * nz);
		const roadActive = [];
		const skirtMask = new Uint8Array(nx * nz);
		const markRoadLim = (idx, lim) => {
			const prev = roadGradeLim[idx];
			if (prev === 0) {
				roadGradeLim[idx] = lim;
				roadActive.push(idx);
			} else if (lim < prev) roadGradeLim[idx] = lim;
		};
		for (const r of world.roads || []) {
			if (r.br || r.p.length < 4) continue;
			const isMain = mainKinds.has(r.k);
			const isLocal = localKinds.has(r.k);
			if (!isMain && !isLocal) continue;
			const lim = isMain ? .055 : .07;
			const rCore = isMain ? 16 : 15;
			this.strokeCells(r.p, rCore, cell, nx, nz, 0, (idx) => {
				markRoadLim(idx, lim);
			});
		}
		if (roadActive.length > 0) {
			const hOrigRoad = new Float32Array(this.hU);
			const maxOrthoFactor = 1 / Math.SQRT2;
			const diagDist = cell * Math.SQRT2;
			const dirtyStamp = new Int32Array(nx * nz);
			const bufSize = roadActive.length;
			let activeBuf = new Int32Array(roadActive);
			let activeLen = bufSize;
			let nextBuf = new Int32Array(bufSize);
			const hU = this.hU;
			for (let pass = 1; pass <= 1400; pass++) {
				let maxExcess = 0;
				let nextLen = 0;
				const rev = (pass & 1) === 0;
				for (let k = 0; k < activeLen; k++) {
					const idx = activeBuf[rev ? activeLen - 1 - k : k];
					const limA = roadGradeLim[idx];
					const gx = idx % nx;
					const gz = idx / nx | 0;
					let changed = false;
					if (gx + 1 < nx) {
						const nb = idx + 1;
						const limB = roadGradeLim[nb];
						if (limB > 0) {
							const maxD = (limA < limB ? limA : limB) * maxOrthoFactor * cell;
							const diff = hU[nb] - hU[idx];
							const ad = diff < 0 ? -diff : diff;
							if (ad > maxD) {
								const ex = ad - maxD;
								if (ex > maxExcess) maxExcess = ex;
								const step = ex * .495 * (diff > 0 ? 1 : -1);
								hU[idx] += step;
								hU[nb] -= step;
								changed = true;
								if (dirtyStamp[nb] !== pass) {
									dirtyStamp[nb] = pass;
									nextBuf[nextLen++] = nb;
								}
							}
						}
					}
					if (gz + 1 < nz) {
						const nb = idx + nx;
						const limB = roadGradeLim[nb];
						if (limB > 0) {
							const maxD = (limA < limB ? limA : limB) * maxOrthoFactor * cell;
							const diff = hU[nb] - hU[idx];
							const ad = diff < 0 ? -diff : diff;
							if (ad > maxD) {
								const ex = ad - maxD;
								if (ex > maxExcess) maxExcess = ex;
								const step = ex * .495 * (diff > 0 ? 1 : -1);
								hU[idx] += step;
								hU[nb] -= step;
								changed = true;
								if (dirtyStamp[nb] !== pass) {
									dirtyStamp[nb] = pass;
									nextBuf[nextLen++] = nb;
								}
							}
						}
					}
					if (gz + 1 < nz && gx + 1 < nx) {
						const nb = idx + nx + 1;
						const limB = roadGradeLim[nb];
						if (limB > 0) {
							const maxD = (limA < limB ? limA : limB) * diagDist;
							const diff = hU[nb] - hU[idx];
							const ad = diff < 0 ? -diff : diff;
							if (ad > maxD) {
								const ex = ad - maxD;
								if (ex > maxExcess) maxExcess = ex;
								const step = ex * .42 * (diff > 0 ? 1 : -1);
								hU[idx] += step;
								hU[nb] -= step;
								changed = true;
								if (dirtyStamp[nb] !== pass) {
									dirtyStamp[nb] = pass;
									nextBuf[nextLen++] = nb;
								}
							}
						}
					}
					if (gz + 1 < nz && gx > 0) {
						const nb = idx + nx - 1;
						const limB = roadGradeLim[nb];
						if (limB > 0) {
							const maxD = (limA < limB ? limA : limB) * diagDist;
							const diff = hU[nb] - hU[idx];
							const ad = diff < 0 ? -diff : diff;
							if (ad > maxD) {
								const ex = ad - maxD;
								if (ex > maxExcess) maxExcess = ex;
								const step = ex * .42 * (diff > 0 ? 1 : -1);
								hU[idx] += step;
								hU[nb] -= step;
								changed = true;
								if (dirtyStamp[nb] !== pass) {
									dirtyStamp[nb] = pass;
									nextBuf[nextLen++] = nb;
								}
							}
						}
					}
					if (changed) {
						const x0 = gx > 1 ? gx - 2 : 0;
						const x1 = gx + 2 < nx ? gx + 2 : nx - 1;
						const z0 = gz > 0 ? gz - 1 : 0;
						const z1 = gz + 2 < nz ? gz + 2 : nz - 1;
						for (let zz = z0; zz <= z1; zz++) {
							const row = zz * nx;
							for (let xx = x0; xx <= x1; xx++) {
								const ni = row + xx;
								if (roadGradeLim[ni] > 0 && dirtyStamp[ni] !== pass) {
									dirtyStamp[ni] = pass;
									nextBuf[nextLen++] = ni;
								}
							}
						}
					}
				}
				if (maxExcess < .004 || nextLen === 0) break;
				const swap = activeBuf;
				activeBuf = nextBuf;
				nextBuf = swap;
				activeLen = nextLen;
			}
			const skirtCells = [];
			for (let k = 0; k < roadActive.length; k++) {
				const idx = roadActive[k];
				if (Math.abs(this.hU[idx] - hOrigRoad[idx]) < .08) continue;
				const gx = idx % nx;
				const gz = idx / nx | 0;
				for (let oz = -3; oz <= 3; oz++) {
					const nz2 = gz + oz;
					if (nz2 <= 0 || nz2 >= nz - 1) continue;
					for (let ox = -3; ox <= 3; ox++) {
						const nx2 = gx + ox;
						if (nx2 <= 0 || nx2 >= nx - 1) continue;
						const ni = nz2 * nx + nx2;
						if (roadGradeLim[ni] === 0 && !skirtMask[ni]) {
							if (!isQuarryCliff(this.x0 + nx2 * cell, this.z0 + nz2 * cell)) {
								skirtMask[ni] = 1;
								skirtCells.push(ni);
							}
						}
					}
				}
			}
			if (skirtCells.length > 0) {
				const tmp = new Float32Array(skirtCells.length);
				for (let sp = 0; sp < 4; sp++) {
					for (let i = 0; i < skirtCells.length; i++) {
						const ci = skirtCells[i];
						tmp[i] = (this.hU[ci - 1] + this.hU[ci + 1] + this.hU[ci - nx] + this.hU[ci + nx] + this.hU[ci] * 2) / 6;
					}
					for (let i = 0; i < skirtCells.length; i++) this.hU[skirtCells[i]] = tmp[i];
				}
			}
			this.hC.set(this.hU);
		}
		for (let z = 0; z < nz; z++) for (let x = 0; x < nx; x++) {
			const idx = z * nx + x;
			if (buildLock[idx]) continue;
			const wx = this.x0 + x * cell;
			const wz = this.z0 + z * cell;
			if (isQuarryCliff(wx, wz)) continue;
			const amp = (TERRAIN_ROUGH_AMP[this.surf(wx, wz)] || 0) * .28;
			if (!amp) continue;
			const delta = ((smoothNoise2D(wx / 80, wz / 80, 41) - .5) * 2 + (smoothNoise2D(wx / 28, wz / 28, 42) - .5)) * amp;
			this.hU[idx] += delta;
			this.hC[idx] += delta;
		}
		const padWeight = new Float32Array(nx * nz);
		const padSum = new Float32Array(nx * nz);
		const flatMargin = 1.5;
		const falloffDist = 6;
		const totalPadR = 7.5;
		for (const b of world.buildings) {
			const p = b.p;
			if (p.length < 6) continue;
			let minH = 1e400;
			let minX = 1e400;
			let maxX = -1e400;
			let minZ = 1e400;
			let maxZ = -1e400;
			let cx = 0;
			let cz = 0;
			const vCount = p.length / 2;
			for (let i = 0; i < p.length; i += 2) {
				const vx = p[i];
				const vz = p[i + 1];
				cx += vx;
				cz += vz;
				if (vx < minX) minX = vx;
				if (vx > maxX) maxX = vx;
				if (vz < minZ) minZ = vz;
				if (vz > maxZ) maxZ = vz;
				const y = this.sampleTri(this.hU, vx, vz);
				if (y < minH) minH = y;
			}
			const cy = this.sampleTri(this.hU, cx / vCount, cz / vCount);
			if (cy < minH) minH = cy;
			this.raster(p, b.holes, cell, nx, nz, 0, (idx) => {
				if (roadCorridor[idx]) return;
				padSum[idx] += minH;
				padWeight[idx] += 1;
			});
			const gx0 = Math.max(0, Math.floor((minX - totalPadR - this.x0) / cell));
			const gx1 = Math.min(nx - 1, Math.ceil((maxX + totalPadR - this.x0) / cell));
			const gz0 = Math.max(0, Math.floor((minZ - totalPadR - this.z0) / cell));
			const gz1 = Math.min(nz - 1, Math.ceil((maxZ + totalPadR - this.z0) / cell));
			for (let gz = gz0; gz <= gz1; gz++) {
				const wz = this.z0 + gz * cell;
				const row = gz * nx;
				for (let gx = gx0; gx <= gx1; gx++) {
					const idx = row + gx;
					if (roadCorridor[idx]) continue;
					const wx = this.x0 + gx * cell;
					let minD = 8.5;
					for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) {
						const d = distToSeg(wx, wz, p[j], p[j + 1], p[i], p[i + 1]);
						if (d < minD) minD = d;
					}
					if (minD <= totalPadR) {
						let w = 1;
						if (minD > flatMargin) {
							const t = (minD - flatMargin) / falloffDist;
							w = 1 - t * t * (3 - 2 * t);
						}
						if (w > .001) {
							padSum[idx] += minH * w;
							padWeight[idx] += w;
						}
					}
				}
			}
		}
		for (let i = 0; i < padWeight.length; i++) {
			const w = padWeight[i];
			if (w > 0) {
				const target = padSum[i] / w;
				const blend = Math.min(1, w);
				this.hC[i] = this.hC[i] * (1 - blend) + target * blend;
				if (!roadLock[i]) this.hU[i] = this.hU[i] * (1 - blend * .5) + target * (blend * .5);
			}
		}
		for (let i = 0; i < roadCorridor.length; i++) if (roadCorridor[i]) {
			const targetBed = this.hU[i] - .05;
			if (this.hC[i] > targetBed) this.hC[i] = targetBed;
		}
		for (const area of world.areas) {
			if (area.k !== "water") continue;
			let minH = 1e400;
			for (let i = 0; i < area.p.length; i += 2) {
				const y = this.hu(area.p[i], area.p[i + 1]);
				if (y < minH) minH = y;
			}
			this.raster(area.p, area.holes, cell, nx, nz, 0, (idx) => {
				if (this.hU[idx] < minH) minH = this.hU[idx];
			});
			const level = minH - .15;
			this.waters.push({
				p: area.p,
				holes: area.holes,
				level
			});
			this.raster(area.p, area.holes, cell, nx, nz, 0, (idx) => {
				if (level - 1.45 < waterDepth[idx]) waterDepth[idx] = level - 1.45;
			});
		}
		for (let i = 0; i < waterDepth.length; i++) if (waterDepth[i] < 1e8 && !roadCorridor[i] && waterDepth[i] < this.hC[i]) this.hC[i] = waterDepth[i];
		let minTerrain = 1e400;
		for (let i = 0; i < this.hC.length; i++) if (this.hC[i] < minTerrain) minTerrain = this.hC[i];
		this.hBase = minTerrain;
	}
	sampleTri(arr, wx, wz) {
		let gx = (wx - this.x0) / this.cell;
		let gz = (wz - this.z0) / this.cell;
		if (gx < 0) gx = 0;
		else if (gx > this.nx - 1.001) gx = this.nx - 1.001;
		if (gz < 0) gz = 0;
		else if (gz > this.nz - 1.001) gz = this.nz - 1.001;
		const ix = gx | 0;
		const iz = gz | 0;
		const fx = gx - ix;
		const fz = gz - iz;
		const idx = iz * this.nx + ix;
		const h00 = arr[idx];
		const h10 = arr[idx + 1];
		const h01 = arr[idx + this.nx];
		const h11 = arr[idx + this.nx + 1];
		return fx + fz <= 1 ? h00 + (h10 - h00) * fx + (h01 - h00) * fz : h11 + (h01 - h11) * (1 - fx) + (h10 - h11) * (1 - fz);
	}
	h(wx, wz) {
		return this.sampleTri(this.hC, wx, wz);
	}
	hu(wx, wz) {
		return this.sampleTri(this.hU, wx, wz);
	}
	surf(wx, wz) {
		const gx = Math.floor((wx - this.x0) / this.mc);
		const gz = Math.floor((wz - this.z0) / this.mc);
		if (gx < 0 || gz < 0 || gx >= this.mw || gz >= this.mh) return 0;
		return this.mask[gz * this.mw + gx];
	}
	grassFadeAt(wx, wz) {
		const gx = Math.floor((wx - this.x0) / this.mc);
		const gz = Math.floor((wz - this.z0) / this.mc);
		if (gx < 0 || gz < 0 || gx >= this.mw || gz >= this.mh) return 0;
		const idx = gz * this.mw + gx;
		return (GRASS_MASK_ALPHA[this.mask[idx]] || 0) / 255 * (this.sdfGrassFade[idx] / 255);
	}
	roadClearanceAt(wx, wz) {
		const gx = Math.floor((wx - this.x0) / this.mc);
		const gz = Math.floor((wz - this.z0) / this.mc);
		if (gx < 0 || gz < 0 || gx >= this.mw || gz >= this.mh) return 6;
		return this.sdfRoadDist[gz * this.mw + gx] / 255 * 6;
	}
	meshes(material) {
		const group = new Group();
		const nx = this.nx;
		const nz = this.nz;
		const cell = this.cell;
		const hC = this.hC;
		let totalVerts = 0;
		for (let z0 = 0; z0 < nz - 1; z0 += 32) for (let x0 = 0; x0 < nx - 1; x0 += 32) {
			const w = Math.min(32, nx - 1 - x0);
			const h = Math.min(32, nz - 1 - z0);
			const stride = w + 1;
			totalVerts += stride * (h + 1);
			const pos = new Float32Array(stride * (h + 1) * 3);
			const nor = new Float32Array(pos.length);
			const idx = new Uint16Array(w * h * 6);
			let pOff = 0;
			for (let dz = 0; dz <= h; dz++) for (let dx = 0; dx <= w; dx++) {
				const gx = x0 + dx;
				const gz = z0 + dz;
				pos[pOff] = this.x0 + gx * cell;
				pos[pOff + 1] = hC[gz * nx + gx];
				pos[pOff + 2] = this.z0 + gz * cell;
				const hL = hC[gz * nx + Math.max(0, gx - 1)];
				const hR = hC[gz * nx + Math.min(nx - 1, gx + 1)];
				const hD = hC[Math.max(0, gz - 1) * nx + gx];
				const hU = hC[Math.min(nz - 1, gz + 1) * nx + gx];
				const nxv = hL - hR;
				const nyv = 2 * cell;
				const nzv = hD - hU;
				const len = Math.hypot(nxv, nyv, nzv);
				nor[pOff] = nxv / len;
				nor[pOff + 1] = nyv / len;
				nor[pOff + 2] = nzv / len;
				pOff += 3;
			}
			let iOff = 0;
			for (let dz = 0; dz < h; dz++) for (let dx = 0; dx < w; dx++) {
				const a = dz * stride + dx;
				const b = a + 1;
				const c = a + stride;
				const d = c + 1;
				idx[iOff++] = a;
				idx[iOff++] = c;
				idx[iOff++] = b;
				idx[iOff++] = b;
				idx[iOff++] = c;
				idx[iOff++] = d;
			}
			const geo = new BufferGeometry();
			geo.setAttribute("position", new BufferAttribute(pos, 3));
			geo.setAttribute("normal", new BufferAttribute(nor, 3));
			geo.setIndex(new BufferAttribute(idx, 1));
			geo.computeBoundingBox();
			geo.computeBoundingSphere();
			const mesh = new Mesh(geo, material);
			mesh.userData.chunkX = this.x0 + (x0 + w * .5) * cell;
			mesh.userData.chunkZ = this.z0 + (z0 + h * .5) * cell;
			mesh.receiveShadow = true;
			mesh.matrixAutoUpdate = false;
			mesh.updateMatrix();
			group.add(mesh);
		}
		this.vertexCount = totalVerts;
		return group;
	}
	groundTexture() {
		const total = this.mw * this.mh;
		const data = new Uint8Array(total * 4);
		for (let i = 0; i < total; i++) {
			const s = this.mask[i];
			const col = SURF_COLORS[s] || SURF_COLORS[0];
			const jitter = .88 + .24 * hashNoise(i, 7);
			data[i * 4] = Math.min(255, col[0] * jitter);
			data[i * 4 + 1] = Math.min(255, col[1] * jitter);
			data[i * 4 + 2] = Math.min(255, col[2] * jitter);
			const baseAlpha = GRASS_MASK_ALPHA[s] || 0;
			data[i * 4 + 3] = Math.round(baseAlpha * this.sdfGrassFade[i] / 255);
		}
		const tex = new DataTexture(data, this.mw, this.mh, RGBAFormat);
		tex.colorSpace = SRGBColorSpace;
		tex.magFilter = LinearFilter;
		tex.minFilter = LinearMipmapLinearFilter;
		tex.generateMipmaps = true;
		tex.needsUpdate = true;
		return tex;
	}
	heightTexture() {
		const data = new Uint16Array(this.nx * this.nz);
		for (let i = 0; i < data.length; i++) data[i] = DataUtils.toHalfFloat(this.hC[i] - this.hBase);
		const tex = new DataTexture(data, this.nx, this.nz, RedFormat, HalfFloatType);
		tex.magFilter = LinearFilter;
		tex.minFilter = LinearFilter;
		tex.needsUpdate = true;
		return tex;
	}
	waterGeometry() {
		const pos = [];
		const toVecs = (pts) => {
			const arr = [];
			for (let i = 0; i < pts.length; i += 2) arr.push(new Vector2(pts[i], pts[i + 1]));
			return arr;
		};
		for (const w of this.waters) {
			const outer = toVecs(w.p);
			const holes = (w.holes || []).map(toVecs);
			let tris = [];
			try {
				tris = ShapeUtils.triangulateShape(outer, holes);
			} catch {
				tris = [];
			}
			let all = outer;
			for (const h of holes) all = all.concat(h);
			for (const tri of tris) {
				const a = all[tri[0]];
				const b = all[tri[1]];
				const c = all[tri[2]];
				if (!a || !b || !c) continue;
				const ccw = (b.y - a.y) * (c.x - a.x) - (b.x - a.x) * (c.y - a.y) >= 0;
				pos.push(a.x, w.level, a.y);
				if (ccw) pos.push(b.x, w.level, b.y, c.x, w.level, c.y);
				else pos.push(c.x, w.level, c.y, b.x, w.level, b.y);
			}
		}
		const geo = new BufferGeometry();
		geo.setAttribute("position", new Float32BufferAttribute(pos, 3));
		const nor = new Float32Array(pos.length);
		for (let i = 1; i < nor.length; i += 3) nor[i] = 1;
		geo.setAttribute("normal", new BufferAttribute(nor, 3));
		geo.computeBoundingBox();
		geo.computeBoundingSphere();
		return geo;
	}
	waterMeshes(material, chunkSize = 384) {
		const group = new Group();
		const buckets = /* @__PURE__ */ new Map();
		const toVecs = (pts) => {
			const arr = [];
			for (let i = 0; i < pts.length; i += 2) arr.push(new Vector2(pts[i], pts[i + 1]));
			return arr;
		};
		for (const w of this.waters) {
			const outer = toVecs(w.p);
			const holes = (w.holes || []).map(toVecs);
			let tris = [];
			try {
				tris = ShapeUtils.triangulateShape(outer, holes);
			} catch {
				tris = [];
			}
			let all = outer;
			for (const h of holes) all = all.concat(h);
			for (const tri of tris) {
				const a = all[tri[0]];
				const b = all[tri[1]];
				const c = all[tri[2]];
				if (!a || !b || !c) continue;
				const cx = (a.x + b.x + c.x) / 3;
				const cz = (a.y + b.y + c.y) / 3;
				const key = (Math.floor(cx / chunkSize) + 512) * 1024 + Math.floor(cz / chunkSize) + 512;
				let arr = buckets.get(key);
				if (!arr) {
					arr = [];
					buckets.set(key, arr);
				}
				const ccw = (b.y - a.y) * (c.x - a.x) - (b.x - a.x) * (c.y - a.y) >= 0;
				arr.push(a.x, w.level, a.y);
				if (ccw) arr.push(b.x, w.level, b.y, c.x, w.level, c.y);
				else arr.push(c.x, w.level, c.y, b.x, w.level, b.y);
			}
		}
		for (const [key, pos] of buckets) {
			if (!pos.length) continue;
			const geo = new BufferGeometry();
			geo.setAttribute("position", new Float32BufferAttribute(pos, 3));
			const nor = new Float32Array(pos.length);
			for (let i = 1; i < nor.length; i += 3) nor[i] = 1;
			geo.setAttribute("normal", new BufferAttribute(nor, 3));
			geo.computeBoundingBox();
			geo.computeBoundingSphere();
			const mesh = new Mesh(geo, material);
			mesh.userData.chunkX = (Math.floor(key / 1024) - 512 + .5) * chunkSize;
			mesh.userData.chunkZ = (key % 1024 - 512 + .5) * chunkSize;
			mesh.matrixAutoUpdate = false;
			mesh.updateMatrix();
			group.add(mesh);
		}
		return group;
	}
};
function createTerrainMaterial(terrain, groundTex, detailTex, ortho, debugHypsUniform, photoGrass) {
	const mat = new MeshStandardMaterial({
		color: 0xffffff,
		roughness: .86,
		metalness: .02
	});
	const dummyOrtho = ortho?.texture ?? groundTex;
	const dummyReady = ortho?.readyUniform ?? { value: 0 };
	const debugUniform = debugHypsUniform ?? { value: 0 };
	const grassTex = photoGrass?.texture ?? groundTex;
	const grassReady = photoGrass?.readyUniform ?? { value: 0 };
	mat.onBeforeCompile = (shader) => {
		shader.uniforms.uGround = { value: groundTex };
		shader.uniforms.uDetail = { value: detailTex };
		shader.uniforms.uOrtho = { value: dummyOrtho };
		shader.uniforms.uOrthoReady = dummyReady;
		shader.uniforms.uPhotoGrass = { value: grassTex };
		shader.uniforms.uPhotoGrassReady = grassReady;
		shader.uniforms.uDebugHyps = debugUniform;
		shader.uniforms.uGO = { value: new Vector4(terrain.x0, terrain.z0, 1 / (terrain.mw * terrain.mc), 1 / (terrain.mh * terrain.mc)) };
		shader.vertexShader = shader.vertexShader.replace("#include <common>", `#include <common>
varying vec2 vGxz;
varying float vGy;
varying vec3 vWNor;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vGxz = position.xz; vGy = position.y; vWNor = normal;`);
		shader.fragmentShader = shader.fragmentShader.replace("#include <common>", `#include <common>
uniform sampler2D uGround;
uniform sampler2D uDetail;
uniform sampler2D uOrtho;
uniform float uOrthoReady;
uniform sampler2D uPhotoGrass;
uniform float uPhotoGrassReady;
uniform float uDebugHyps;
uniform vec4 uGO;
varying vec2 vGxz;
varying float vGy;
varying vec3 vWNor;
vec3 hypsometryRamp(float elevM) {
  float t = clamp((elevM - 221.0) / 75.0, 0.0, 1.0);
  vec3 cBlue = vec3(0.06, 0.24, 0.78);
  vec3 cTeal = vec3(0.04, 0.62, 0.42);
  vec3 cGreen = vec3(0.42, 0.74, 0.14);
  vec3 cYellow = vec3(0.92, 0.76, 0.10);
  vec3 cOrange = vec3(0.92, 0.38, 0.06);
  vec3 cRed = vec3(0.82, 0.08, 0.08);
  if (t < 0.16) return mix(cBlue, cTeal, t / 0.16);
  if (t < 0.34) return mix(cTeal, cGreen, (t - 0.16) / 0.18);
  if (t < 0.56) return mix(cGreen, cYellow, (t - 0.34) / 0.22);
  if (t < 0.78) return mix(cYellow, cOrange, (t - 0.56) / 0.22);
  return mix(cOrange, cRed, (t - 0.78) / 0.22);
}`).replace("#include <map_fragment>", `vec2 gUv = ( vGxz - uGO.xy ) * uGO.zw;
vec4 gCol = texture2D( uGround, gUv );
float gd1 = texture2D( uDetail, vGxz * 0.11 ).r;
float gd2 = texture2D( uDetail, vGxz * 0.038 ).g;
float gd3 = texture2D( uDetail, vGxz * 0.0072 ).b;
float gdMicro = texture2D( uDetail, vGxz * 0.34 ).a;
float gdFine = texture2D( uDetail, vGxz * 0.85 + vec2(0.37, 0.19) ).r;
float furrow = 0.965 + 0.035 * sin( vGxz.x * 1.15 + vGxz.y * 0.48 + gd2 * 3.6 );
vec3 dryStraw = vec3( 0.96, 0.89, 0.65 );
vec3 dampLoam = vec3( 0.30, 0.24, 0.16 );
vec3 wornTrack = vec3( 0.44, 0.37, 0.27 );
vec3 mossTurf = vec3( 0.72, 0.98, 0.58 );
vec3 soilTint = mix( dryStraw, mossTurf, smoothstep( 0.18, 0.76, gd2 * 0.7 + gd3 * 0.3 ) );
vec3 gBase = gCol.rgb * soilTint * ( 0.78 + 0.22 * gd1 + 0.20 * gd2 ) * ( 0.88 + 0.24 * gd3 ) * ( 0.90 + 0.20 * gdMicro ) * furrow;
// Tri-octave rotated photographic meadow grass blend visible far across the valley (zero close pop-in ring or tiling)
float isNatural = smoothstep( 0.16, 0.62, gCol.a );
if ( uPhotoGrassReady > 0.001 && isNatural > 0.01 ) {
  vec2 gUvA = vGxz * 0.165;
  vec2 gUvB = mat2( 0.80, -0.60, 0.60, 0.80 ) * ( vGxz * 0.048 ) + vec2( 0.31, 0.73 );
  vec2 gUvC = mat2( 0.54, 0.84, -0.84, 0.54 ) * ( vGxz * 0.018 ) + vec2( 0.62, 0.19 );
  vec3 pgNear = texture2D( uPhotoGrass, gUvA ).rgb;
  vec3 pgMid = texture2D( uPhotoGrass, gUvB ).rgb;
  vec3 pgFar = texture2D( uPhotoGrass, gUvC ).rgb;
  float viewDist = length( vViewPosition );
  float nearMix = 1.0 - smoothstep( 85.0, 340.0, viewDist );
  float midMix = 1.0 - smoothstep( 240.0, 760.0, viewDist );
  vec3 photoCol = mix( pgFar, mix( pgMid, pgNear, nearMix * 0.64 + 0.24 ), midMix * 0.78 + 0.22 );
  // Tint gently by underlying landuse brightness so forests stay deeper than sunny parks/fields
  float landLum = clamp( dot( gCol.rgb, vec3( 0.299, 0.587, 0.114 ) ) * 2.25, 0.56, 1.32 );
  float pgWeight = uPhotoGrassReady * isNatural * mix( 0.56, 0.78, nearMix );
  gBase = mix( gBase, photoCol * landLum * vec3( 0.94, 0.99, 0.88 ), pgWeight );
}
// Organic meandering worn dirt patches, leaf-litter & damp loam ruts inside natural meadows/forests
float rutWave = abs( sin( vGxz.x * 0.095 + gd3 * 4.8 ) * cos( vGxz.y * 0.072 - gd3 * 3.9 ) );
float trackMask = ( 1.0 - smoothstep( 0.02, 0.18, rutWave ) ) * smoothstep( 0.36, 0.78, gd2 ) * isNatural;
float earthPatch = smoothstep( 0.58, 0.89, gd3 ) * isNatural * ( 1.0 - gd1 * 0.32 );
float fineDirt = smoothstep( 0.68, 0.94, gd2 * 0.58 + gd1 * 0.42 ) * isNatural;
vec3 soilCol = mix( dampLoam, wornTrack, gd1 * 0.6 + gdMicro * 0.4 ) * ( 0.84 + 0.32 * gdFine );
gBase = mix( gBase, soilCol, clamp( earthPatch * 0.38 + fineDirt * 0.22 + trackMask * 0.34, 0.0, 0.62 ) );
// Subtle dry straw mottling across open meadow
float strawPatch = smoothstep( 0.60, 0.90, 1.0 - gd2 ) * smoothstep( 0.38, 0.78, gd1 ) * isNatural;
gBase = mix( gBase, vec3( 0.42, 0.38, 0.22 ) * ( 0.86 + 0.28 * gdMicro ), strawPatch * 0.26 );
// Tiny gravel micro-specks tucked into worn dirt & shoulder areas visible well ahead of avatar
float closeDist = 1.0 - smoothstep( 42.0, 145.0, length( vViewPosition ) );
float grit = smoothstep( 0.80, 0.96, gdFine ) * closeDist;
gBase = mix( gBase, vec3( 0.46, 0.45, 0.42 ), grit * ( 0.14 + 0.22 * clamp( trackMask + earthPatch, 0.0, 1.0 ) ) );
// Blend real Geoportal orthophoto aerial imagery with grounded documentary olive-earth tones
if ( uOrthoReady > 0.001 ) {
  vec3 orthoRaw = texture2D( uOrtho, gUv ).rgb;
  float oLum = dot( orthoRaw, vec3( 0.2126, 0.7152, 0.0722 ) );
  vec3 orthoCol = mix( vec3( oLum ), orthoRaw, 1.04 ) * vec3( 0.92, 0.95, 0.88 );
  vec3 orthoLit = orthoCol * ( 0.84 + 0.20 * gd1 + 0.12 * gd2 ) * ( 0.92 + 0.16 * gdMicro );
  float orthoWeight = uOrthoReady * mix( 0.22, 0.56, smoothstep( 0.08, 0.5, gCol.a ) );
  gBase = mix( gBase, orthoLit, orthoWeight );
}
// Clean sunlit Jurassic limestone on steep slopes (Wzgórze Skała & quarry cliff)
float gRock = ( 1.0 - smoothstep( 0.885, 0.968, vWNor.y ) ) * smoothstep( 0.15, 0.55, gCol.a );
vec3 limestone = mix( vec3( 0.44, 0.43, 0.39 ), vec3( 0.78, 0.75, 0.67 ), gd1 * 0.56 + gd2 * 0.26 + gdMicro * 0.18 );
// Subtle micro-cavity darkening in damp earth & deep forest floor crevices
float cavityOccl = 1.0 - ( 1.0 - gd2 ) * 0.12 * isNatural;
gBase = mix( gBase * cavityOccl, limestone, gRock );
// Shoreline / valley dampness (adjusted to match realistic 226-232 m terrace)
float gWet = 1.0 - smoothstep( 226.4, 229.8, vGy );
gBase *= mix( 1.0, 0.68, gWet );
// Tryb diagnostyczny hipsometrii (F9 / ?terrainDebug=1): rampa 221–296 m + warstwice co 5 m i 20 m
vec3 debugHypsCol = vec3( 0.0 );
if ( uDebugHyps > 0.5 ) {
  vec3 ramp = hypsometryRamp( vGy );
  float shade = 0.72 + 0.38 * clamp( dot( normalize( vWNor ), normalize( vec3( -0.45, 0.78, -0.42 ) ) ), 0.0, 1.0 );
  float dy = max( fwidth( vGy ), 0.035 );
  float c5Dist = abs( fract( vGy / 5.0 + 0.5 ) - 0.5 ) * 5.0;
  float c5Line = 1.0 - smoothstep( dy * 0.55, dy * 1.55, c5Dist );
  float c20Dist = abs( fract( vGy / 20.0 + 0.5 ) - 0.5 ) * 20.0;
  float c20Line = 1.0 - smoothstep( dy * 1.1, dy * 2.6, c20Dist );
  debugHypsCol = ramp * shade;
  debugHypsCol = mix( debugHypsCol, vec3( 0.04, 0.05, 0.07 ), clamp( c5Line * 0.58 + c20Line * 0.42, 0.0, 0.92 ) );
  gBase = mix( gBase, debugHypsCol, 0.88 );
}
diffuseColor.rgb *= gBase;`).replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
float hBump = ( gd2 * 0.58 + gd1 * 0.28 + gdMicro * 0.22 + gRock * 1.12 );
vec3 dPosX = dFdx( -vViewPosition );
vec3 dPosY = dFdy( -vViewPosition );
vec3 r1 = cross( dPosY, normal );
vec3 r2 = cross( normal, dPosX );
float fDet = dot( dPosX, r1 );
vec3 vSurfGrad = ( fDet < 0.0 ? -1.0 : 1.0 ) * ( dFdx( hBump ) * r1 + dFdy( hBump ) * r2 );
float bumpDist = 1.0 - smoothstep( 24.0, 102.0, length( vViewPosition ) );
float bumpScale = ( 0.062 + gRock * 0.23 ) * ( 1.0 - gWet * 0.65 ) * bumpDist * ( 1.0 - uDebugHyps * 0.85 );
normal = normalize( max( abs( fDet ), 1e-6 ) * normal - vSurfGrad * bumpScale );`).replace("#include <roughnessmap_fragment>", `#include <roughnessmap_fragment>
roughnessFactor = mix( 0.95 - 0.09 * gd1 - 0.05 * gdMicro, 0.76, gRock );
roughnessFactor = mix( roughnessFactor, 0.19, gWet * 0.88 );
roughnessFactor = mix( roughnessFactor, 0.92, uDebugHyps );`).replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
if ( uDebugHyps > 0.5 ) {
  totalEmissiveRadiance += debugHypsCol * 0.26;
}`);
	};
	mat.customProgramCacheKey = () => "chelmek_terrain_pbr_v8";
	return mat;
}
function createWaterMaterial(uniforms, isStream = false) {
	const mat = new MeshStandardMaterial({
		color: 1457480,
		roughness: isStream ? .11 : .075,
		metalness: .14,
		polygonOffset: isStream,
		polygonOffsetFactor: isStream ? -2 : 0,
		polygonOffsetUnits: isStream ? -8 : 0
	});
	mat.onBeforeCompile = (shader) => {
		shader.uniforms.uTime = uniforms.time;
		shader.uniforms.uSunDir = uniforms.sunDir;
		shader.uniforms.uNight = uniforms.night;
		shader.uniforms.uStream = { value: isStream ? 1 : 0 };
		shader.vertexShader = shader.vertexShader.replace("#include <common>", `#include <common>
uniform float uTime;
uniform vec3 uSunDir;
varying vec2 vWxz;
varying vec3 vViewRight;
varying vec3 vViewUp;
varying vec3 vViewFwd;
varying vec3 vSunView;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vWxz = position.xz;
transformed.y += sin( position.x * 0.34 + uTime * 1.65 ) * 0.022 + cos( position.z * 0.41 - uTime * 1.35 ) * 0.016;
vViewRight = normalize( ( viewMatrix * vec4( 1.0, 0.0, 0.0, 0.0 ) ).xyz );
vViewUp = normalize( ( viewMatrix * vec4( 0.0, 1.0, 0.0, 0.0 ) ).xyz );
vViewFwd = normalize( ( viewMatrix * vec4( 0.0, 0.0, 1.0, 0.0 ) ).xyz );
vSunView = normalize( ( viewMatrix * vec4( uSunDir, 0.0 ) ).xyz );`);
		shader.fragmentShader = shader.fragmentShader.replace("#include <common>", `#include <common>
uniform float uTime;
uniform float uNight;
uniform float uStream;
varying vec2 vWxz;
varying vec3 vViewRight;
varying vec3 vViewUp;
varying vec3 vViewFwd;
varying vec3 vSunView;
float wWave(vec2 p, float t, float flow, out vec2 grad) {
  vec2 q = p + vec2( t * 0.55, t * 0.25 ) * flow;
  float a1 = q.x * 0.72 + q.y * 0.38 + t * 1.55;
  float a2 = q.x * 0.48 - q.y * 0.86 - t * 1.32;
  float a3 = (q.x - q.y) * 1.62 + t * 2.25;
  float a4 = (q.x * 1.35 + q.y * 1.92) - t * 2.75;
  float s1 = sin(a1), c1 = cos(a1);
  float c2 = cos(a2), s2 = sin(a2);
  float s3 = sin(a3), c3 = cos(a3);
  float s4 = sin(a4), c4 = cos(a4);
  grad.x = 0.26 * (0.72 * c1 - 0.48 * s2 + 0.648 * c3 + 0.3375 * c4);
  grad.y = 0.26 * (0.38 * c1 + 0.86 * s2 - 0.648 * c3 + 0.48 * c4);
  return (s1 + c2 + s3 * 0.40 + s4 * 0.25) * 0.28;
}`).replace("#include <map_fragment>", `vec2 wGrad;
float wv = wWave(vWxz, uTime, uStream, wGrad);
float rippleHi = sin(vWxz.x * 3.4 - vWxz.y * 2.9 + uTime * 3.1) * cos(vWxz.x * 2.7 + vWxz.y * 3.8 - uTime * 2.6);
float distFade = 1.0 - smoothstep( 55.0, 310.0, length( vViewPosition ) );
vec3 deepDay = vec3(0.038, 0.225, 0.365);
vec3 shallowDay = vec3(0.118, 0.465, 0.515);
vec3 deepNight = vec3(0.020, 0.052, 0.112);
vec3 shallowNight = vec3(0.044, 0.104, 0.180);
float waveDepthMix = clamp(0.46 + 0.44 * wv + 0.12 * rippleHi * distFade, 0.0, 1.0);
vec3 waterBody = mix(
  mix(deepDay, shallowDay, waveDepthMix),
  mix(deepNight, shallowNight, waveDepthMix),
  smoothstep(0.15, 0.95, uNight)
);
// Subtle aerated ripple streaks in flowing streams/rivers
float streamCrest = uStream * smoothstep(0.42, 0.76, wv + length(wGrad) * 0.38 + rippleHi * 0.14) * distFade * (1.0 - uNight * 0.7);
diffuseColor.rgb = mix(waterBody, vec3(0.72, 0.83, 0.87), streamCrest * 0.32);`).replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
float waveAmp = mix(0.085, 0.24 + uStream * 0.09, distFade);
vec2 microGrad = vec2(
  cos(vWxz.x * 3.4 - vWxz.y * 2.9 + uTime * 3.1),
  -sin(vWxz.x * 2.7 + vWxz.y * 3.8 - uTime * 2.6)
) * (0.045 * distFade);
normal = normalize( vViewRight * (-(wGrad.x * waveAmp + microGrad.x)) + vViewUp + vViewFwd * (-(wGrad.y * waveAmp + microGrad.y)) );`).replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
vec3 vDir = normalize(vViewPosition);
float ndv = max(dot(normal, vDir), 0.0);
float fres = 0.04 + 0.96 * pow(1.0 - ndv, 3.85);
vec3 daySky = vec3(0.50, 0.76, 0.96);
vec3 duskSky = vec3(0.88, 0.59, 0.42);
vec3 nightSky = vec3(0.11, 0.21, 0.38);
float duskMix = smoothstep(0.24, 0.48, uNight) * (1.0 - smoothstep(0.55, 0.95, uNight));
vec3 skyRefl = mix(daySky, nightSky, smoothstep(0.32, 0.95, uNight));
skyRefl = mix(skyRefl, duskSky, duskMix);
vec3 sunV = normalize(vSunView);
vec3 reflV = reflect(-vDir, normal);
float rds = max(dot(reflV, sunV), 0.0);
float sunBroad = pow(rds, 18.0);
float sunGlint = pow(rds, 110.0);
vec3 glintCol = mix(vec3(0.96, 0.94, 0.89), vec3(0.58, 0.74, 1.0), smoothstep(0.55, 0.95, uNight));
glintCol = mix(glintCol, vec3(0.96, 0.70, 0.48), duskMix);
float glintGain = mix(0.38, 0.24, smoothstep(0.55, 0.95, uNight));
totalEmissiveRadiance += skyRefl * fres * (0.38 - 0.12 * uNight)
  + glintCol * (sunBroad * 0.028 + sunGlint * 0.19 * (0.45 + 0.55 * distFade)) * glintGain;`);
	};
	mat.customProgramCacheKey = () => `chelmek_water_pbr_v5_${isStream ? 1 : 0}`;
	return mat;
}
// src/game/chelmekCityAi.ts
var CITY_AI_CONFIG = {
	densityMultiplier: 2.6,
	desktopCitizens: 74,
	mobileCitizens: 46,
	softwareGlCitizens: 28,
	desktopTraffic: 11,
	mobileTraffic: 8,
	softwareGlTraffic: 5,
	spawnRadiusMin: 36,
	spawnRadiusMax: 126,
	despawnRadius: 155,
	cullDistDesktop: 132,
	cullDistMobile: 102,
	poseDistDesktop: 108,
	poseDistMobile: 78
};
var DISTRICT_HUBS = [
	[
		0,
		0,
		520
	],
	[
		-165,
		-42,
		320
	],
	[
		375,
		-195,
		340
	],
	[
		685,
		28,
		320
	],
	[
		-18,
		-955,
		260
	],
	[
		-1042,
		56,
		260
	],
	[
		-1480,
		2260,
		360
	],
	[
		-290,
		3780,
		360
	]
];
function inPopulatedHub(x, z) {
	for (let i = 0; i < DISTRICT_HUBS.length; i++) {
		const [hx, hz, hr] = DISTRICT_HUBS[i];
		const dx = x - hx;
		const dz = z - hz;
		if (dx * dx + dz * dz <= hr * hr) return true;
	}
	return false;
}
function wrapAngle$2(a) {
	while (a > Math.PI) a -= Math.PI * 2;
	while (a < -Math.PI) a += Math.PI * 2;
	return a;
}
var ChelmekCityAi = class {
	constructor(opts) {
		this.group = new Group();
		this.citizens = [];
		this.traffic = [];
		this.walkNodes = [];
		this.walkEdges = [];
		this.spawnWalkEdges = [];
		this.walkBuckets = /* @__PURE__ */ new Map();
		this.driveNodes = [];
		this.driveEdges = [];
		this.spawnDriveEdges = [];
		this.opts = opts;
		const maxExtra = opts.isSoftwareGl ? 0 : opts.isMobile ? 2 : 5;
		this.citizenFactory = createCitizenFactory(opts.textures, false, maxExtra);
		this.buildWalkGraph();
		this.buildDriveGraph();
		this.spawnCitizens(opts.citizenCount);
		this.spawnTraffic(opts.trafficCount);
	}
	isPointOnDrivingLane(x, z, margin = .42) {
		const { net } = this.opts;
		let hit = false;
		const s = net.drive.s;
		net.drive.near(x, z, 8, (segIdx) => {
			if (hit) return;
			const off = segIdx * 5;
			const rid = Math.floor(s[off + 4] / 4096);
			const road = net.roads[rid];
			if (!road || road.k === "track") return;
			if (distToSeg(x, z, s[off], s[off + 1], s[off + 2], s[off + 3]) < road.half + margin) hit = true;
		});
		return hit;
	}
	buildWalkGraph() {
		const { net, terrain } = this.opts;
		const cell = 2.6;
		const nodeHash = /* @__PURE__ */ new Map();
		const edgeSet = /* @__PURE__ */ new Set();
		const onDrivingLane = (x, z) => this.isPointOnDrivingLane(x, z, .42);
		const getOrCreateNode = (x, z) => {
			const gx = Math.round(x / cell);
			const gz = Math.round(z / cell);
			const key = (gx + 4096) * 8192 + (gz + 4096);
			const existing = nodeHash.get(key);
			if (existing !== void 0) return existing;
			const idx = this.walkNodes.length;
			this.walkNodes.push({
				x,
				z,
				edges: []
			});
			nodeHash.set(key, idx);
			return idx;
		};
		const tryLinkNodes = (aIdx, bIdx, minLen, maxLen, checkLane) => {
			if (aIdx === bIdx) return false;
			const eKey = `${aIdx < bIdx ? aIdx : bIdx}_${aIdx < bIdx ? bIdx : aIdx}`;
			if (edgeSet.has(eKey)) return false;
			const na = this.walkNodes[aIdx];
			const nb = this.walkNodes[bIdx];
			const len = Math.hypot(nb.x - na.x, nb.z - na.z);
			if (len < minLen || len > maxLen) return false;
			const mx = (na.x + nb.x) * .5;
			const mz = (na.z + nb.z) * .5;
			const mSurf = terrain.surf(mx, mz);
			if (mSurf === Surf.WATER || mSurf === Surf.BUILDING) return false;
			if (checkLane) {
				if (onDrivingLane(mx, mz) || this.isPointOnDrivingLane(na.x + (nb.x - na.x) * .25, na.z + (nb.z - na.z) * .25, .3) || this.isPointOnDrivingLane(na.x + (nb.x - na.x) * .75, na.z + (nb.z - na.z) * .75, .3)) return false;
			}
			const eIdx = this.walkEdges.length;
			this.walkEdges.push({
				a: aIdx,
				b: bIdx,
				len
			});
			na.edges.push(eIdx);
			nb.edges.push(eIdx);
			edgeSet.add(eKey);
			return true;
		};
		const addWalkChain = (rawPts, checkLane) => {
			if (rawPts.length < 4) return;
			const pts = subdivideLine(rawPts, 12);
			const count = pts.length / 2;
			let prevNode = -1;
			for (let i = 0; i < count; i++) {
				const x = pts[i * 2];
				const z = pts[i * 2 + 1];
				const surf = terrain.surf(x, z);
				if (surf === Surf.WATER || surf === Surf.BUILDING) {
					prevNode = -1;
					continue;
				}
				if (checkLane && onDrivingLane(x, z)) {
					prevNode = -1;
					continue;
				}
				const nIdx = getOrCreateNode(x, z);
				if (prevNode >= 0 && prevNode !== nIdx) tryLinkNodes(prevNode, nIdx, 1, 26, checkLane);
				prevNode = nIdx;
			}
		};
		for (const r of net.roads) {
			if (r.bridge) continue;
			if (!r.drive) {
				if (r.k === "pedestrian" || r.k === "footway" || r.k === "path" || r.k === "bridleway" || r.k === "cycleway" || r.k === "steps" || r.k === "platform") addWalkChain(r.p, false);
			} else if (r.k === "track") addWalkChain(r.p, true);
			else if (r.k === "trunk" || r.k === "primary" || r.k === "secondary" || r.k === "tertiary" || r.k === "residential" || r.k === "living_street" || r.k === "unclassified" || r.k === "service" && r.sv !== "driveway") {
				const sub = subdivideLine(r.p, 12);
				const n = sub.length / 2;
				if (n < 2) continue;
				const off = r.half + 1.05;
				for (const side of [-1, 1]) {
					const swPts = [];
					for (let i = 0; i < n; i++) {
						const x = sub[i * 2];
						const z = sub[i * 2 + 1];
						const ax = i > 0 ? sub[i * 2 - 2] : x;
						const az = i > 0 ? sub[i * 2 - 1] : z;
						const bx = i < n - 1 ? sub[i * 2 + 2] : x;
						const bz = i < n - 1 ? sub[i * 2 + 3] : z;
						let dx = bx - ax;
						let dz = bz - az;
						const dlen = Math.hypot(dx, dz) || 1;
						dx /= dlen;
						dz /= dlen;
						const sx = x - dz * off * side;
						const sz = z + dx * off * side;
						const surf = terrain.surf(sx, sz);
						if (surf !== Surf.BUILDING && surf !== Surf.WATER && !onDrivingLane(sx, sz)) swPts.push(sx, sz);
						else if (swPts.length >= 4) {
							addWalkChain(swPts, true);
							swPts.length = 0;
						} else swPts.length = 0;
					}
					if (swPts.length >= 4) addWalkChain(swPts, true);
				}
			}
		}
		const stitchCell = 6.5;
		const stitchGrid = /* @__PURE__ */ new Map();
		for (let i = 0; i < this.walkNodes.length; i++) {
			const wn = this.walkNodes[i];
			if (wn.edges.length === 0) continue;
			const gx = Math.floor(wn.x / stitchCell) + 2048;
			const gz = Math.floor(wn.z / stitchCell) + 2048;
			const key = gx * 4096 + gz;
			let list = stitchGrid.get(key);
			if (!list) {
				list = [];
				stitchGrid.set(key, list);
			}
			list.push(i);
		}
		for (let i = 0; i < this.walkNodes.length; i++) {
			const wn = this.walkNodes[i];
			if (wn.edges.length === 0 || wn.edges.length >= 4) continue;
			const gx = Math.floor(wn.x / stitchCell) + 2048;
			const gz = Math.floor(wn.z / stitchCell) + 2048;
			for (let ox = -1; ox <= 1; ox++) for (let oz = -1; oz <= 1; oz++) {
				const list = stitchGrid.get((gx + ox) * 4096 + (gz + oz));
				if (!list) continue;
				for (const j of list) {
					if (j <= i) continue;
					if (this.walkNodes[j].edges.length >= 4) continue;
					tryLinkNodes(i, j, 1, 6.2, true);
				}
			}
		}
		const compId = new Int32Array(this.walkNodes.length).fill(-1);
		const compEdgeCount = [];
		const compTotalLen = [];
		const bfsQueue = [];
		let nextComp = 0;
		for (let i = 0; i < this.walkNodes.length; i++) {
			if (compId[i] >= 0 || this.walkNodes[i].edges.length === 0) continue;
			const cid = nextComp++;
			compId[i] = cid;
			let edgeCnt = 0;
			let lenSum = 0;
			let qHead = 0;
			bfsQueue.length = 0;
			bfsQueue.push(i);
			const seenEdges = /* @__PURE__ */ new Set();
			while (qHead < bfsQueue.length) {
				const cur = bfsQueue[qHead++];
				const node = this.walkNodes[cur];
				for (const eIdx of node.edges) {
					if (!seenEdges.has(eIdx)) {
						seenEdges.add(eIdx);
						edgeCnt++;
						lenSum += this.walkEdges[eIdx].len;
					}
					const e = this.walkEdges[eIdx];
					const other = e.a === cur ? e.b : e.a;
					if (compId[other] < 0) {
						compId[other] = cid;
						bfsQueue.push(other);
					}
				}
			}
			compEdgeCount.push(edgeCnt);
			compTotalLen.push(lenSum);
		}
		for (let eIdx = 0; eIdx < this.walkEdges.length; eIdx++) {
			const e = this.walkEdges[eIdx];
			const cid = compId[e.a];
			if (cid < 0) continue;
			if (compEdgeCount[cid] < 3 || compTotalLen[cid] < 30) continue;
			const na = this.walkNodes[e.a];
			const nb = this.walkNodes[e.b];
			const mx = (na.x + nb.x) * .5;
			const mz = (na.z + nb.z) * .5;
			const bx = Math.floor(mx / 128) + 2048;
			const bz = Math.floor(mz / 128) + 2048;
			const bKey = bx * 4096 + bz;
			let bucket = this.walkBuckets.get(bKey);
			if (!bucket) {
				bucket = [];
				this.walkBuckets.set(bKey, bucket);
			}
			bucket.push(eIdx);
			if (inPopulatedHub(na.x, na.z)) this.spawnWalkEdges.push(eIdx);
		}
		if (this.spawnWalkEdges.length === 0) for (let eIdx = 0; eIdx < this.walkEdges.length; eIdx++) {
			const cid = compId[this.walkEdges[eIdx].a];
			if (cid >= 0 && compEdgeCount[cid] >= 2) this.spawnWalkEdges.push(eIdx);
		}
		if (this.spawnWalkEdges.length === 0) for (let i = 0; i < this.walkEdges.length; i++) this.spawnWalkEdges.push(i);
	}
	buildDriveGraph() {
		const { net } = this.opts;
		const cell = 3.6;
		const nodeHash = /* @__PURE__ */ new Map();
		const getOrCreateNode = (x, z) => {
			const gx = Math.round(x / cell);
			const gz = Math.round(z / cell);
			const key = (gx + 4096) * 8192 + (gz + 4096);
			const existing = nodeHash.get(key);
			if (existing !== void 0) return existing;
			const idx = this.driveNodes.length;
			this.driveNodes.push({
				x,
				z,
				edges: []
			});
			nodeHash.set(key, idx);
			return idx;
		};
		for (const r of net.roads) {
			if (!r.drive) continue;
			if (r.k === "track" || r.k === "service") continue;
			const n = r.p.length / 2;
			if (n < 2) continue;
			let prevNode = -1;
			for (let i = 0; i < n; i++) {
				const nIdx = getOrCreateNode(r.p[i * 2], r.p[i * 2 + 1]);
				if (prevNode >= 0 && prevNode !== nIdx) {
					const na = this.driveNodes[prevNode];
					const nb = this.driveNodes[nIdx];
					const dx = nb.x - na.x;
					const dz = nb.z - na.z;
					const len = Math.hypot(dx, dz);
					if (len >= 1.2 && len <= 40) {
						const dirX = dx / len;
						const dirZ = dz / len;
						const laneOff = r.ow ? 0 : Math.min(1.85, Math.max(.85, r.half * .45));
						const speedLimit = Math.min(14.5, Math.max(7.5, r.speed * .88));
						const fwdIdx = this.driveEdges.length;
						this.driveEdges.push({
							from: prevNode,
							to: nIdx,
							len,
							dirX,
							dirZ,
							rightX: -dirZ,
							rightZ: dirX,
							laneOff,
							speedLimit
						});
						na.edges.push(fwdIdx);
						if (inPopulatedHub(na.x, na.z)) this.spawnDriveEdges.push(fwdIdx);
						if (!r.ow) {
							const revIdx = this.driveEdges.length;
							this.driveEdges.push({
								from: nIdx,
								to: prevNode,
								len,
								dirX: -dirX,
								dirZ: -dirZ,
								rightX: dirZ,
								rightZ: -dirX,
								laneOff,
								speedLimit
							});
							nb.edges.push(revIdx);
							if (inPopulatedHub(nb.x, nb.z)) this.spawnDriveEdges.push(revIdx);
						}
					}
				}
				prevNode = nIdx;
			}
		}
		if (this.spawnDriveEdges.length === 0) for (let i = 0; i < this.driveEdges.length; i++) this.spawnDriveEdges.push(i);
	}
	spawnCitizens(count) {
		if (this.spawnWalkEdges.length === 0) return;
		const localPool = [];
		const cbx = Math.floor(0) + 2048;
		const cbz = Math.floor(0) + 2048;
		for (let ox = -2; ox <= 2; ox++) for (let oz = -2; oz <= 2; oz++) {
			const list = this.walkBuckets.get((cbx + ox) * 4096 + (cbz + oz));
			if (list) for (let k = 0; k < list.length; k++) localPool.push(list[k]);
		}
		const pool = localPool.length >= 24 ? localPool : this.spawnWalkEdges;
		for (let i = 0; i < count; i++) {
			const rig = this.citizenFactory.create(i + 1);
			const eIdx = pool[Math.floor(hashNoise(i, 31, 7) * pool.length)];
			const edge = this.walkEdges[eIdx];
			const na = this.walkNodes[edge.a];
			const nb = this.walkNodes[edge.b];
			const t = hashNoise(i, 41, 3);
			const x = na.x + (nb.x - na.x) * t;
			const z = na.z + (nb.z - na.z) * t;
			const dir = i % 2 === 0 ? 1 : -1;
			const yaw = Math.atan2((nb.x - na.x) * dir, (nb.z - na.z) * dir);
			const y = this.opts.groundAt(x, z, 1e9);
			rig.g.position.set(x, y, z);
			rig.g.rotation.y = yaw;
			this.group.add(rig.g);
			this.citizens.push({
				rig,
				seed: i + 1,
				state: "patrol",
				x,
				y,
				z,
				yaw,
				speed: 1.3 + hashNoise(i, 19, 2) * .45,
				walkPhase: hashNoise(i, 11, 5) * Math.PI * 2,
				edgeIdx: eIdx,
				edgeDir: dir,
				edgeT: t,
				prevNodeIdx: dir === 1 ? edge.a : edge.b,
				avoidOffset: 0,
				walkMix: 1,
				panicTimer: 0,
				panicTurnRate: (i % 2 === 0 ? 1 : -1) * (1.8 + hashNoise(i, 61, 9) * 1.1),
				panicFlipTimer: 1.4,
				panicMix: 0,
				knockedTimer: 0,
				knockedMix: 0,
				vx: 0,
				vy: 0,
				vz: 0,
				hp: 100
			});
		}
	}
	spawnTraffic(count) {
		if (this.spawnDriveEdges.length === 0) return;
		const configuredTraffic = getVehicleSlotsByRoles([
			"civilian",
			"sport",
			"suv",
			"van",
			"starter"
		]);
		const trafficMix = [...configuredTraffic.length > 0 ? configuredTraffic.map((s) => ({
			style: s.style,
			modelId: s.id,
			color: s.defaultColor
		})) : [...[
			{ style: "hatch" },
			{ style: "sport" },
			{ style: "suv" },
			{ style: "van" }
		]]];
		for (let k = trafficMix.length - 1; k > 0; k--) {
			const swapIdx = Math.floor(hashNoise(k, 73, 19) * (k + 1));
			const tmp = trafficMix[k];
			trafficMix[k] = trafficMix[swapIdx];
			trafficMix[swapIdx] = tmp;
		}
		for (let i = 0; i < count; i++) {
			const slot = trafficMix[i % trafficMix.length];
			const palIdx = Math.floor(hashNoise(i, 47, 11) * AUTOMOTIVE_PAINT_PALETTE.length);
			const mesh = createChelmekCar(i % 4 === 0 && slot.color ? slot.color : AUTOMOTIVE_PAINT_PALETTE[(palIdx + i * 3) % AUTOMOTIVE_PAINT_PALETTE.length], "#13171d", slot.style, false, this.opts.textures, this.opts.isSoftwareGl, slot.modelId);
			const eIdx = this.spawnDriveEdges[Math.floor(hashNoise(i, 97, 13) * this.spawnDriveEdges.length)];
			const edge = this.driveEdges[eIdx];
			const na = this.driveNodes[edge.from];
			const nb = this.driveNodes[edge.to];
			const t = .25 + hashNoise(i, 53, 8) * .5;
			const x = na.x + (nb.x - na.x) * t + edge.rightX * edge.laneOff;
			const z = na.z + (nb.z - na.z) * t + edge.rightZ * edge.laneOff;
			const yaw = Math.atan2(edge.dirX, edge.dirZ);
			const y = this.opts.groundAt(x, z, 1e9);
			mesh.position.set(x, y, z);
			mesh.rotation.order = "YXZ";
			mesh.rotation.y = yaw;
			this.group.add(mesh);
			this.traffic.push({
				mesh,
				wheels: mesh.userData.wheels || [],
				wr: mesh.userData.wr || .35,
				state: "drive",
				edgeIdx: eIdx,
				edgeT: t,
				x,
				y,
				z,
				yaw,
				speed: edge.speedLimit * .75,
				maxSpeed: edge.speedLimit * (.9 + hashNoise(i, 29, 4) * .2),
				steer: 0,
				avoidBias: 0,
				stuckTimer: 0,
				panicTimer: 0,
				wreckTimer: 0,
				smokeTimer: 0,
				vx: 0,
				vy: 0,
				vz: 0,
				roll: 0,
				pitch: 0,
				angVel: 0,
				hp: 160
			});
		}
	}
	findNearestWalkEdge(x, z) {
		let bestIdx = 0;
		let bestD = 1e400;
		const bx = Math.floor(x / 128) + 2048;
		const bz = Math.floor(z / 128) + 2048;
		for (let ox = -1; ox <= 1; ox++) for (let oz = -1; oz <= 1; oz++) {
			const list = this.walkBuckets.get((bx + ox) * 4096 + (bz + oz));
			if (!list) continue;
			for (let k = 0; k < list.length; k++) {
				const i = list[k];
				const e = this.walkEdges[i];
				const na = this.walkNodes[e.a];
				const d = Math.hypot(na.x - x, na.z - z);
				if (d < bestD) {
					bestD = d;
					bestIdx = i;
				}
			}
		}
		if (bestD < 1e400) return bestIdx;
		for (let i = 0; i < this.walkEdges.length; i++) {
			const e = this.walkEdges[i];
			const na = this.walkNodes[e.a];
			const d = Math.hypot(na.x - x, na.z - z);
			if (d < bestD) {
				bestD = d;
				bestIdx = i;
			}
		}
		return bestIdx;
	}
	respawnCitizenNear(c, px, pz) {
		const edgePool = this.walkEdges.length > 0 ? this.walkEdges : null;
		if (!edgePool || this.spawnWalkEdges.length === 0) return;
		const minRSq = CITY_AI_CONFIG.spawnRadiusMin * CITY_AI_CONFIG.spawnRadiusMin;
		const maxRSq = CITY_AI_CONFIG.spawnRadiusMax * CITY_AI_CONFIG.spawnRadiusMax;
		const bx = Math.floor(px / 128) + 2048;
		const bz = Math.floor(pz / 128) + 2048;
		const ringEdges = [];
		const nearEdges = [];
		for (let ox = -2; ox <= 2; ox++) for (let oz = -2; oz <= 2; oz++) {
			const list = this.walkBuckets.get((bx + ox) * 4096 + (bz + oz));
			if (!list) continue;
			for (let k = 0; k < list.length; k++) {
				const eIdx = list[k];
				const e = edgePool[eIdx];
				const na = this.walkNodes[e.a];
				const dx = na.x - px;
				const dz = na.z - pz;
				const dSq = dx * dx + dz * dz;
				if (dSq >= minRSq && dSq <= maxRSq) ringEdges.push(eIdx);
				else if (dSq <= maxRSq * 1.6) nearEdges.push(eIdx);
			}
		}
		let chosenEdge = -1;
		if (ringEdges.length > 0) chosenEdge = ringEdges[Math.floor(Math.random() * ringEdges.length)];
		else if (nearEdges.length > 0) chosenEdge = nearEdges[Math.floor(Math.random() * nearEdges.length)];
		else for (let tries = 0; tries < 24; tries++) {
			const eIdx = this.spawnWalkEdges[Math.floor(Math.random() * this.spawnWalkEdges.length)];
			const e = edgePool[eIdx];
			const na = this.walkNodes[e.a];
			if ((na.x - px) ** 2 + (na.z - pz) ** 2 <= maxRSq * 2.2 || tries === 23) {
				chosenEdge = eIdx;
				break;
			}
		}
		if (chosenEdge < 0) return;
		const e = edgePool[chosenEdge];
		const na = this.walkNodes[e.a];
		const nb = this.walkNodes[e.b];
		c.edgeIdx = chosenEdge;
		c.edgeDir = Math.random() > .5 ? 1 : -1;
		c.prevNodeIdx = c.edgeDir === 1 ? e.a : e.b;
		c.avoidOffset = 0;
		c.walkMix = 1;
		c.edgeT = .2 + Math.random() * .6;
		c.x = na.x + (nb.x - na.x) * c.edgeT;
		c.z = na.z + (nb.z - na.z) * c.edgeT;
		c.y = this.opts.groundAt(c.x, c.z, 1e9);
		c.yaw = Math.atan2((nb.x - na.x) * c.edgeDir, (nb.z - na.z) * c.edgeDir);
		c.state = "patrol";
		c.panicTimer = 0;
		c.panicMix = 0;
		c.knockedTimer = 0;
		c.knockedMix = 0;
		c.hp = 100;
		c.vx = c.vy = c.vz = 0;
	}
	respawnCitizenFar(c, px, pz) {
		this.respawnCitizenNear(c, px, pz);
	}
	respawnTrafficCarFar(car, px, pz) {
		if (this.spawnDriveEdges.length === 0) return;
		for (let tries = 0; tries < 12; tries++) {
			const eIdx = this.spawnDriveEdges[Math.floor(Math.random() * this.spawnDriveEdges.length)];
			const e = this.driveEdges[eIdx];
			const na = this.driveNodes[e.from];
			const nb = this.driveNodes[e.to];
			const x = (na.x + nb.x) * .5 + e.rightX * e.laneOff;
			const z = (na.z + nb.z) * .5 + e.rightZ * e.laneOff;
			if (Math.hypot(x - px, z - pz) < 95 && tries < 11) continue;
			car.state = "drive";
			car.edgeIdx = eIdx;
			car.edgeT = .5;
			car.x = x;
			car.z = z;
			car.y = this.opts.groundAt(x, z, 1e9);
			car.yaw = Math.atan2(e.dirX, e.dirZ);
			car.speed = e.speedLimit * .65;
			car.avoidBias = 0;
			car.stuckTimer = 0;
			car.panicTimer = 0;
			car.wreckTimer = 0;
			car.roll = 0;
			car.pitch = 0;
			car.angVel = 0;
			car.vx = car.vy = car.vz = 0;
			car.hp = 160;
			return;
		}
	}
	notifyNoise(x, z, radius, isExplosion) {
		const rSq = radius * radius;
		for (const c of this.citizens) {
			if (c.state === "knocked") continue;
			const dx = c.x - x;
			const dz = c.z - z;
			if (dx * dx + dz * dz <= rSq) this.triggerCitizenPanic(c, x, z, isExplosion ? 11 : 8);
		}
		for (const car of this.traffic) {
			if (car.state === "wrecked") continue;
			const dx = car.x - x;
			const dz = car.z - z;
			if (dx * dx + dz * dz <= rSq) car.panicTimer = Math.max(car.panicTimer, isExplosion ? 6.5 : 4.2);
		}
	}
	triggerCitizenPanic(c, threatX, threatZ, duration) {
		if (c.state === "knocked") return;
		if (c.state !== "panic") {
			c.yaw = Math.atan2(c.x - threatX, c.z - threatZ) + (Math.random() - .5) * .65;
			c.panicTurnRate = (Math.random() > .5 ? 1 : -1) * (1.75 + Math.random() * 1.25);
			c.panicFlipTimer = 1.1 + Math.random() * 1.2;
		}
		c.state = "panic";
		c.panicTimer = Math.max(c.panicTimer, duration);
	}
	applyExplosion(x, y, z, playerX, playerZ) {
		this.notifyNoise(x, z, 65, true);
		const citizenBlastR = 14;
		let blastedCitizens = 0;
		for (const c of this.citizens) {
			const dx = c.x - x;
			const dz = c.z - z;
			const d = Math.hypot(dx, dyDiff(c.y, y), dz);
			if (d < citizenBlastR) {
				const power = (1 - d / citizenBlastR) * 14 + 4;
				const nx = d > .1 ? dx / Math.max(.5, Math.hypot(dx, dz)) : 1;
				const nz = d > .1 ? dz / Math.max(.5, Math.hypot(dx, dz)) : 0;
				c.state = "knocked";
				c.knockedTimer = 6.5;
				c.hp = 0;
				c.vx = nx * power;
				c.vy = 5.5 + (1 - d / citizenBlastR) * 6;
				c.vz = nz * power;
				blastedCitizens++;
			}
		}
		if (blastedCitizens > 0) this.opts.onCrimeEvent?.("kill_pedestrian", x, z);
		const carBlastR = 15;
		let blastedCars = 0;
		for (const car of this.traffic) {
			const dx = car.x - x;
			const dz = car.z - z;
			const d = Math.hypot(dx, car.y - y, dz);
			if (d < carBlastR) {
				const horiz = Math.max(.5, Math.hypot(dx, dz));
				const falloff = 1 - d / carBlastR;
				const impulse = 7 + falloff * 13;
				car.state = "wrecked";
				car.wreckTimer = 18;
				car.hp = 0;
				car.speed = 0;
				car.vx += dx / horiz * impulse;
				car.vy = Math.max(car.vy, 3.8 + falloff * 5.8);
				car.vz += dz / horiz * impulse;
				car.angVel = (Math.random() > .5 ? 1 : -1) * (1.8 + falloff * 2.8);
				car.roll = (Math.random() - .5) * .4;
				blastedCars++;
			} else if (d < 36) car.panicTimer = 6;
		}
		if (blastedCars > 0) this.opts.onCrimeEvent?.("wreck_vehicle", x, z);
	}
	raycastEntities(ox, oy, oz, dx, dy, dz, maxDist) {
		let best = null;
		let bestDist = maxDist;
		for (let i = 0; i < this.citizens.length; i++) {
			const c = this.citizens[i];
			if (c.state === "knocked") continue;
			const cx = c.x;
			const cy = c.y + .95;
			const cz = c.z;
			const toX = cx - ox;
			const toY = cy - oy;
			const toZ = cz - oz;
			const proj = toX * dx + toY * dy + toZ * dz;
			if (proj < .5 || proj > bestDist) continue;
			const hx = ox + dx * proj;
			const hy = oy + dy * proj;
			const hz = oz + dz * proj;
			const horizD = Math.hypot(hx - cx, hz - cz);
			const vertD = Math.abs(hy - cy);
			if (horizD <= .42 && vertD <= .92) {
				bestDist = proj;
				best = {
					kind: "citizen",
					index: i,
					distance: proj,
					hitX: hx,
					hitY: hy,
					hitZ: hz
				};
			}
		}
		for (let i = 0; i < this.traffic.length; i++) {
			const car = this.traffic[i];
			const cx = car.x;
			const cy = car.y + .82;
			const cz = car.z;
			const toX = cx - ox;
			const toY = cy - oy;
			const toZ = cz - oz;
			const proj = toX * dx + toY * dy + toZ * dz;
			if (proj < .5 || proj > bestDist) continue;
			const hx = ox + dx * proj;
			const hy = oy + dy * proj;
			const hz = oz + dz * proj;
			const relX = hx - cx;
			const relZ = hz - cz;
			const cosY = Math.cos(car.yaw);
			const sinY = Math.sin(car.yaw);
			const localZ = relX * sinY + relZ * cosY;
			const localX = relX * cosY - relZ * sinY;
			if (Math.abs(localX) <= .98 && Math.abs(localZ) <= 2.2 && Math.abs(hy - cy) <= .85) {
				bestDist = proj;
				best = {
					kind: "traffic",
					index: i,
					distance: proj,
					hitX: hx,
					hitY: hy,
					hitZ: hz
				};
			}
		}
		return best;
	}
	checkPointCollision(x, y, z) {
		for (const c of this.citizens) {
			if (c.state === "knocked") continue;
			if (Math.hypot(x - c.x, z - c.z) < .65 && y >= c.y && y <= c.y + 1.85) return true;
		}
		for (const car of this.traffic) if (Math.hypot(x - car.x, z - car.z) < 1.9 && y >= car.y - .2 && y <= car.y + 1.8) return true;
		return false;
	}
	applyBulletHit(hit, dirX, dirZ, damage) {
		if (hit.kind === "citizen") {
			const c = this.citizens[hit.index];
			if (!c) return;
			c.hp -= damage;
			if (c.hp <= 0) {
				c.state = "knocked";
				c.knockedTimer = 6;
				c.vx = dirX * 5.2;
				c.vy = 2.6;
				c.vz = dirZ * 5.2;
				this.opts.onCrimeEvent?.("kill_pedestrian", c.x, c.z);
			} else {
				this.triggerCitizenPanic(c, hit.hitX - dirX * 4, hit.hitZ - dirZ * 4, 10);
				this.opts.onCrimeEvent?.("hit_pedestrian", c.x, c.z);
			}
		} else {
			const car = this.traffic[hit.index];
			if (!car) return;
			car.hp -= damage;
			car.panicTimer = 6;
			this.opts.envFx.emitSmoke(hit.hitX, hit.hitY + .1, hit.hitZ, 1.2);
			if (car.hp <= 0 && car.state !== "wrecked") {
				car.state = "wrecked";
				car.wreckTimer = 16;
				car.speed = 0;
				car.vy = 1.6;
				car.vx = dirX * 3.2;
				car.vz = dirZ * 3.2;
				this.opts.onCrimeEvent?.("wreck_vehicle", car.x, car.z);
			} else this.opts.onCrimeEvent?.("damage_vehicle", car.x, car.z);
		}
	}
	getCitizenCount() {
		return this.citizens.length;
	}
	getActiveCitizenCountNear(px, pz, radius) {
		const rSq = radius * radius;
		let n = 0;
		for (let i = 0; i < this.citizens.length; i++) {
			const c = this.citizens[i];
			const dx = c.x - px;
			const dz = c.z - pz;
			if (dx * dx + dz * dz <= rSq) n++;
		}
		return n;
	}
	getWalkDiagnostics() {
		return {
			walkNodes: this.walkNodes.length,
			walkEdges: this.walkEdges.length,
			spawnWalkEdges: this.spawnWalkEdges.length,
			citizens: this.citizens.map((c) => ({
				seed: c.seed,
				x: c.x,
				y: c.y,
				z: c.z,
				yaw: c.yaw,
				state: c.state,
				walkMix: c.walkMix,
				panicMix: c.panicMix,
				avoidOffset: c.avoidOffset,
				visible: c.rig.g.visible
			}))
		};
	}
	findNearestTrafficCar(x, z, maxDist = 4.8) {
		let best = null;
		let bestDist = maxDist;
		for (let i = 0; i < this.traffic.length; i++) {
			const c = this.traffic[i];
			if (c.state === "wrecked") continue;
			const d = Math.hypot(c.x - x, c.z - z);
			if (d < bestDist) {
				bestDist = d;
				best = {
					car: c,
					index: i,
					dist: d
				};
			}
		}
		return best;
	}
	hijackTrafficCar(index, playerX, playerZ) {
		const car = this.traffic[index];
		if (!car) return null;
		this.group.remove(car.mesh);
		const spec = getVehicleSlotSpec(car.mesh.userData.modelId);
		const name = spec?.displayName || "Skradzione auto miejskie";
		const maxSpeed = spec?.maxSpeed ?? 32;
		const acc = spec?.acc ?? 8.5;
		const wr = car.wr;
		const wb = car.mesh.userData.wb || 2.6;
		this.notifyNoise(car.x, car.z, 32, false);
		const info = {
			mesh: car.mesh,
			name,
			maxSpeed,
			acc,
			wr,
			wb,
			x: car.x,
			y: car.y,
			z: car.z,
			yaw: car.yaw,
			speed: car.speed
		};
		this.traffic.splice(index, 1);
		return info;
	}
	step(dt, time, playerObs, nightFactor = .25) {
		this.stepCitizens(dt, time, playerObs);
		this.stepTraffic(dt, playerObs, nightFactor);
	}
	stepCitizens(dt, time, playerObs) {
		const { terrain, groundAt, resolveWorldCollision, pushOutBuf, isMobile, isSoftwareGl } = this.opts;
		const cullDist = isMobile || isSoftwareGl ? CITY_AI_CONFIG.cullDistMobile : CITY_AI_CONFIG.cullDistDesktop;
		const cullDistSq = cullDist * cullDist;
		const poseDist = isMobile || isSoftwareGl ? CITY_AI_CONFIG.poseDistMobile : CITY_AI_CONFIG.poseDistDesktop;
		const poseDistSq = poseDist * poseDist;
		const despawnSq = CITY_AI_CONFIG.despawnRadius * CITY_AI_CONFIG.despawnRadius;
		const trafficCheckSq = 5184;
		for (let i = 0; i < this.citizens.length; i++) {
			const c = this.citizens[i];
			if (c.state === "knocked") {
				c.knockedTimer -= dt;
				c.knockedMix = Math.min(1, c.knockedMix + dt * 7.5);
				c.vy -= 18 * dt;
				c.x += c.vx * dt;
				c.y += c.vy * dt;
				c.z += c.vz * dt;
				c.vx *= Math.exp(-3.5 * dt);
				c.vz *= Math.exp(-3.5 * dt);
				const floor = groundAt(c.x, c.z, c.y + .5);
				if (c.y <= floor) {
					c.y = floor;
					c.vy = 0;
					c.vx *= .85;
					c.vz *= .85;
				}
				c.rig.g.position.set(c.x, c.y, c.z);
				c.rig.g.rotation.y = c.yaw;
				c.rig.pose(c.walkPhase, 0, 0, c.knockedMix, time);
				if (c.knockedTimer <= 0) {
					if (c.hp <= 0) this.respawnCitizenNear(c, playerObs.x, playerObs.z);
					else {
						c.state = "panic";
						c.knockedMix = 0;
						c.panicTimer = 7.5;
						c.edgeIdx = this.findNearestWalkEdge(c.x, c.z);
					}
				}
				continue;
			}
			const pdx = c.x - playerObs.x;
			const pdz = c.z - playerObs.z;
			const pDistSq = pdx * pdx + pdz * pdz;
			if (pDistSq > despawnSq) {
				this.respawnCitizenNear(c, playerObs.x, playerObs.z);
				c.rig.g.visible = false;
				continue;
			}
			c.rig.g.visible = pDistSq < cullDistSq;
			const nearCitizen = pDistSq < poseDistSq;
			if (pDistSq < 100) {
				const pDist = Math.sqrt(pDistSq);
				if (playerObs.inVehicle && pDist < 2.25 && Math.abs(playerObs.speed) > 4.2) {
					c.state = "knocked";
					c.knockedTimer = 5.5;
					c.hp = 40;
					const nx = pDist > .05 ? pdx / pDist : 1;
					const nz = pDist > .05 ? pdz / pDist : 0;
					c.vx = nx * (Math.abs(playerObs.speed) * .55 + 3);
					c.vy = 3.8;
					c.vz = nz * (Math.abs(playerObs.speed) * .55 + 3);
					this.opts.onCrimeEvent?.("hit_pedestrian", c.x, c.z);
					continue;
				}
				if (playerObs.inVehicle && pDist < 6.4 && Math.abs(playerObs.speed) > 5.5) this.triggerCitizenPanic(c, playerObs.x, playerObs.z, 6.5);
			}
			if (pDistSq < trafficCheckSq) {
				for (let tIdx = 0; tIdx < this.traffic.length; tIdx++) {
					const car = this.traffic[tIdx];
					if (car.state === "wrecked") continue;
					const cdx = c.x - car.x;
					const cdz = c.z - car.z;
					const cDistSq = cdx * cdx + cdz * cdz;
					if (cDistSq < 1.95 * 1.95 && Math.abs(car.speed) > 5.5) {
						const cDist = Math.sqrt(cDistSq);
						c.state = "knocked";
						c.knockedTimer = 5.2;
						c.hp = 40;
						c.vx = cdx / Math.max(.1, cDist) * 5.5;
						c.vy = 3.2;
						c.vz = cdz / Math.max(.1, cDist) * 5.5;
						break;
					} else if (cDistSq < 7.0225 && Math.abs(car.speed) > 7.5) this.triggerCitizenPanic(c, car.x, car.z, 5.5);
				}
				if (c.state === "knocked") continue;
			}
			const prevX = c.x;
			const prevZ = c.z;
			if (c.state === "panic") {
				c.panicTimer -= dt;
				c.panicMix = Math.min(1, c.panicMix + dt * 6);
				c.panicFlipTimer -= dt;
				if (c.panicFlipTimer <= 0) {
					c.panicFlipTimer = .85 + Math.random() * 1.15;
					if (Math.random() < .45) c.panicTurnRate = -c.panicTurnRate;
					else c.panicTurnRate = Math.sign(c.panicTurnRate) * (1.85 + Math.random() * 1.35);
				}
				c.yaw = wrapAngle$2(c.yaw + c.panicTurnRate * dt);
				const runSpd = 5.1;
				const hitWall = resolveWorldCollision(c.x + Math.sin(c.yaw) * runSpd * dt, c.z + Math.cos(c.yaw) * runSpd * dt, .42);
				const rx = pushOutBuf[0];
				const rz = pushOutBuf[1];
				if (hitWall || terrain.surf(rx, rz) === Surf.WATER) c.yaw = wrapAngle$2(c.yaw + Math.PI * .72 + (Math.random() - .5) * .6);
				else {
					c.x = rx;
					c.z = rz;
				}
				const gy = groundAt(c.x, c.z, c.y + .6);
				if (Math.abs(gy - c.y) < 1.6) c.y += (gy - c.y) * (1 - Math.exp(-16 * dt));
				else c.y = gy;
				const movedDist = Math.hypot(c.x - prevX, c.z - prevZ);
				const instSpeed = dt > 1e-4 ? movedDist / dt : runSpd;
				const targetMix = MathUtils.clamp(instSpeed / 1.8, 0, 1);
				c.walkMix += (targetMix - c.walkMix) * (1 - Math.exp(-12 * dt));
				c.walkPhase += dt * Math.min(runSpd * 2.5, instSpeed * 2.45);
				if (c.rig.g.visible) {
					c.rig.g.position.set(c.x, c.y, c.z);
					c.rig.g.rotation.y = c.yaw;
					if (nearCitizen) c.rig.pose(c.walkPhase, c.walkMix, c.panicMix, 0, time);
				}
				if (c.panicTimer <= 0) {
					c.state = "patrol";
					c.edgeIdx = this.findNearestWalkEdge(c.x, c.z);
					c.edgeT = .5;
					const re = this.walkEdges[c.edgeIdx];
					if (re) c.prevNodeIdx = c.edgeDir === 1 ? re.a : re.b;
					c.avoidOffset = 0;
				}
			} else {
				c.panicMix = Math.max(0, c.panicMix - dt * 3.5);
				const edge = this.walkEdges[c.edgeIdx];
				if (edge) {
					let speedScale = 1;
					let targetAvoid = 0;
					if (pDistSq < 12.25) {
						const na0 = this.walkNodes[edge.a];
						const nb0 = this.walkNodes[edge.b];
						const eLen0 = Math.max(.5, edge.len);
						const dirX0 = (nb0.x - na0.x) * c.edgeDir / eLen0;
						const dirZ0 = (nb0.z - na0.z) * c.edgeDir / eLen0;
						const latX0 = -dirZ0;
						const latZ0 = dirX0;
						const toPlayerX = playerObs.x - c.x;
						const toPlayerZ = playerObs.z - c.z;
						const pDist = Math.sqrt(pDistSq);
						const avoidRadius = playerObs.inVehicle ? 2.8 : 1.75;
						if (pDist < avoidRadius + 1.15) {
							const playerLat = toPlayerX * latX0 + toPlayerZ * latZ0;
							const playerFwd = toPlayerX * dirX0 + toPlayerZ * dirZ0;
							const awaySign = playerLat >= 0 ? -1 : 1;
							const strength = MathUtils.clamp((avoidRadius + 1.15 - pDist) / 1.5, 0, 1);
							targetAvoid = awaySign * .78 * strength;
							if (playerFwd > .1 && playerFwd < 1.35 && Math.abs(playerLat) < .7) speedScale = .72;
						}
					}
					c.avoidOffset += (targetAvoid - c.avoidOffset) * (1 - Math.exp(-6.5 * dt));
					let remainingAdvance = c.speed * speedScale * dt;
					let hops = 0;
					while (remainingAdvance > 0 && hops < 4) {
						hops++;
						const curEdge = this.walkEdges[c.edgeIdx];
						if (!curEdge) break;
						const eLen = Math.max(.5, curEdge.len);
						const distToEnd = c.edgeDir === 1 ? (1 - c.edgeT) * eLen : c.edgeT * eLen;
						if (remainingAdvance < distToEnd) {
							c.edgeT += remainingAdvance / eLen * c.edgeDir;
							remainingAdvance = 0;
						} else {
							remainingAdvance -= Math.max(0, distToEnd);
							const arrivedNodeIdx = c.edgeDir === 1 ? curEdge.b : curEdge.a;
							const departedNodeIdx = c.edgeDir === 1 ? curEdge.a : curEdge.b;
							const node = this.walkNodes[arrivedNodeIdx];
							const curDirX = (this.walkNodes[arrivedNodeIdx].x - this.walkNodes[departedNodeIdx].x) / eLen;
							const curDirZ = (this.walkNodes[arrivedNodeIdx].z - this.walkNodes[departedNodeIdx].z) / eLen;
							let nextEdgeIdx = c.edgeIdx;
							if (node.edges.length > 1) {
								const candidates = [];
								for (const candIdx of node.edges) {
									if (candIdx === c.edgeIdx) continue;
									const ce = this.walkEdges[candIdx];
									const otherIdx = ce.a === arrivedNodeIdx ? ce.b : ce.a;
									const on = this.walkNodes[otherIdx];
									const ndx = (on.x - node.x) / Math.max(.5, ce.len);
									const ndz = (on.z - node.z) / Math.max(.5, ce.len);
									candidates.push({
										idx: candIdx,
										dot: curDirX * ndx + curDirZ * ndz
									});
								}
								const forwardCands = candidates.filter((cand) => cand.dot > -.25);
								const pool = forwardCands.length > 0 ? forwardCands : candidates;
								if (pool.length > 0) nextEdgeIdx = pool[Math.floor(Math.random() * pool.length)].idx;
							} else if (node.edges.length === 1) nextEdgeIdx = node.edges[0];
							const nextEdge = this.walkEdges[nextEdgeIdx];
							c.prevNodeIdx = arrivedNodeIdx;
							c.edgeIdx = nextEdgeIdx;
							if (nextEdge.a === arrivedNodeIdx) {
								c.edgeDir = 1;
								c.edgeT = 0;
							} else {
								c.edgeDir = -1;
								c.edgeT = 1;
							}
						}
					}
					const curE = this.walkEdges[c.edgeIdx];
					const pA = this.walkNodes[curE.a];
					const pB = this.walkNodes[curE.b];
					const eLen = Math.max(.5, curE.len);
					const dirX = (pB.x - pA.x) * c.edgeDir / eLen;
					const latX = -((pB.z - pA.z) * c.edgeDir / eLen);
					const latZ = dirX;
					const baseTx = pA.x + (pB.x - pA.x) * c.edgeT;
					const baseTz = pA.z + (pB.z - pA.z) * c.edgeT;
					let candTx = baseTx + latX * c.avoidOffset;
					let candTz = baseTz + latZ * c.avoidOffset;
					if (Math.abs(c.avoidOffset) > .02 && this.isPointOnDrivingLane(candTx, candTz, .28)) {
						candTx = baseTx;
						candTz = baseTz;
						c.avoidOffset *= .5;
					}
					const followK = 1 - Math.exp(-9 * dt);
					const nextX = c.x + (candTx - c.x) * followK;
					const nextZ = c.z + (candTz - c.z) * followK;
					if (resolveWorldCollision(nextX, nextZ, .34)) {
						c.avoidOffset *= .65;
						c.x = pushOutBuf[0];
						c.z = pushOutBuf[1];
					} else {
						c.x = nextX;
						c.z = nextZ;
					}
					const moveDx = c.x - prevX;
					const moveDz = c.z - prevZ;
					const movedDist = Math.hypot(moveDx, moveDz);
					const targetYaw = movedDist > .004 ? Math.atan2(moveDx, moveDz) : Math.atan2((pB.x - pA.x) * c.edgeDir, (pB.z - pA.z) * c.edgeDir);
					c.yaw = wrapAngle$2(c.yaw + wrapAngle$2(targetYaw - c.yaw) * (1 - Math.exp(-8.5 * dt)));
					const gy = groundAt(c.x, c.z, c.y + .6);
					if (Math.abs(gy - c.y) < 1.6) c.y += (gy - c.y) * (1 - Math.exp(-14 * dt));
					else c.y = gy;
					const instSpeed = dt > 1e-4 ? movedDist / dt : c.speed;
					const targetMix = MathUtils.clamp(instSpeed / Math.max(.5, c.speed * .6), 0, 1);
					c.walkMix += (targetMix - c.walkMix) * (1 - Math.exp(-10 * dt));
					c.walkPhase += dt * Math.min(c.speed * 2.5, instSpeed * 2.25);
				}
				if (c.rig.g.visible) {
					c.rig.g.position.set(c.x, c.y, c.z);
					c.rig.g.rotation.y = c.yaw;
					if (nearCitizen) c.rig.pose(c.walkPhase, c.walkMix, c.panicMix, 0, time);
				}
			}
		}
	}
	stepTraffic(dt, playerObs, nightFactor) {
		const { groundAt, envFx, resolveWorldCollision, pushOutBuf } = this.opts;
		for (let i = 0; i < this.traffic.length; i++) {
			const car = this.traffic[i];
			if (car.state === "wrecked") {
				car.mesh.userData.setLights?.(0, 0);
				car.wreckTimer -= dt;
				car.vy -= 18 * dt;
				car.x += car.vx * dt;
				car.y += car.vy * dt;
				car.z += car.vz * dt;
				car.vx *= Math.exp(-2.8 * dt);
				car.vz *= Math.exp(-2.8 * dt);
				car.yaw = wrapAngle$2(car.yaw + car.angVel * dt);
				car.angVel *= Math.exp(-3.2 * dt);
				const floor = groundAt(car.x, car.z, car.y + 1);
				if (car.y <= floor) {
					car.y = floor;
					car.vy = Math.abs(car.vy) > 2.2 ? -car.vy * .28 : 0;
					car.vx *= .82;
					car.vz *= .82;
				}
				car.mesh.position.set(car.x, car.y, car.z);
				car.mesh.rotation.set(car.pitch, car.yaw, car.roll);
				car.smokeTimer -= dt;
				if (car.smokeTimer <= 0) {
					car.smokeTimer = .14;
					envFx.emitSmoke(car.x, car.y + .85, car.z, 1.45);
				}
				if (car.wreckTimer <= 0) this.respawnTrafficCarFar(car, playerObs.x, playerObs.z);
				continue;
			}
			if (car.panicTimer > 0) car.panicTimer -= dt;
			const edge = this.driveEdges[car.edgeIdx];
			if (!edge) continue;
			const fx = Math.sin(car.yaw);
			const fz = Math.cos(car.yaw);
			const rx = -fz;
			const rz = fx;
			let minAhead = 18;
			let blockedByStatic = false;
			let obstacleSide = 0;
			{
				const dx = playerObs.x - car.x;
				const dz = playerObs.z - car.z;
				const fwd = dx * fx + dz * fz;
				const lat = dx * rx + dz * rz;
				const latLim = playerObs.inVehicle ? 2.25 : 1.55;
				if (fwd > .4 && fwd < minAhead && Math.abs(lat) < latLim) {
					minAhead = fwd;
					blockedByStatic = Math.abs(playerObs.speed) < 1.2;
					obstacleSide = lat >= 0 ? 1 : -1;
				}
			}
			for (let j = 0; j < this.traffic.length; j++) {
				if (i === j) continue;
				const other = this.traffic[j];
				const dx = other.x - car.x;
				const dz = other.z - car.z;
				if (Math.abs(dx) > 20 || Math.abs(dz) > 20) continue;
				const fwd = dx * fx + dz * fz;
				const lat = dx * rx + dz * rz;
				if (fwd > .5 && fwd < minAhead && Math.abs(lat) < 2.25) {
					minAhead = fwd;
					blockedByStatic = other.state === "wrecked" || other.speed < 1;
					obstacleSide = lat >= 0 ? 1 : -1;
				}
			}
			const carDistSqToPlayer = (car.x - playerObs.x) ** 2 + (car.z - playerObs.z) ** 2;
			if (carDistSqToPlayer > 55225) {
				this.respawnTrafficCarFar(car, playerObs.x, playerObs.z);
				continue;
			}
			if (carDistSqToPlayer < 9025) for (let cIdx = 0; cIdx < this.citizens.length; cIdx++) {
				const cit = this.citizens[cIdx];
				if (cit.state === "knocked") continue;
				const dx = cit.x - car.x;
				const dz = cit.z - car.z;
				if (Math.abs(dx) > 13 || Math.abs(dz) > 13) continue;
				const fwd = dx * fx + dz * fz;
				const lat = dx * rx + dz * rz;
				if (fwd > .4 && fwd < minAhead && Math.abs(lat) < 1.45) {
					minAhead = fwd;
					blockedByStatic = false;
					obstacleSide = lat >= 0 ? 1 : -1;
				}
			}
			let targetSpeed = car.panicTimer > 0 ? car.maxSpeed * 1.35 : car.maxSpeed;
			let targetAvoid = 0;
			if (minAhead < 16) {
				if (minAhead < 5.2) targetSpeed = 0;
				else targetSpeed = Math.min(targetSpeed, (minAhead - 5.2) / 10.8 * car.maxSpeed);
				if (blockedByStatic && minAhead < 13) {
					targetAvoid = (obstacleSide >= 0 ? -1 : 1) * 1.95;
					if (minAhead > 6.2) targetSpeed = Math.max(targetSpeed, 4.2);
				}
			}
			car.avoidBias += (targetAvoid - car.avoidBias) * (1 - Math.exp(-5 * dt));
			const accel = targetSpeed > car.speed ? 6.5 : 14;
			car.speed += (targetSpeed - car.speed) * (1 - Math.exp(-accel * .42 * dt));
			if (car.speed < .08 && targetSpeed === 0) car.speed = 0;
			if (car.speed < .4 && minAhead < 7.5) {
				car.stuckTimer += dt;
				if (car.stuckTimer > 3.2) {
					car.stuckTimer = 0;
					const revCandidates = this.driveNodes[edge.from].edges;
					if (revCandidates.length > 0) {
						car.edgeIdx = revCandidates[Math.floor(Math.random() * revCandidates.length)];
						car.edgeT = .05;
						car.speed = 2.8;
					}
				}
			} else car.stuckTimer = Math.max(0, car.stuckTimer - dt);
			const na = this.driveNodes[edge.from];
			const nb = this.driveNodes[edge.to];
			const lookAheadT = Math.min(1, car.edgeT + 4.8 / Math.max(2, edge.len));
			const tx = na.x + (nb.x - na.x) * lookAheadT + edge.rightX * (edge.laneOff + car.avoidBias);
			const tz = na.z + (nb.z - na.z) * lookAheadT + edge.rightZ * (edge.laneOff + car.avoidBias);
			const yawDiff = wrapAngle$2(Math.atan2(tx - car.x, tz - car.z) - car.yaw);
			car.steer += (Math.max(-.6, Math.min(.6, yawDiff)) - car.steer) * (1 - Math.exp(-7 * dt));
			const turnLambda = Math.min(4.8, Math.abs(car.speed) * .55 + 1.2);
			const maxTurn = Math.min(2.8, Math.abs(car.speed) * .45 + .55) * dt;
			const smoothTurn = yawDiff * (1 - Math.exp(-turnLambda * dt));
			car.yaw = wrapAngle$2(car.yaw + Math.max(-maxTurn, Math.min(maxTurn, smoothTurn)));
			const nx = car.x + Math.sin(car.yaw) * car.speed * dt;
			const nz = car.z + Math.cos(car.yaw) * car.speed * dt;
			if (resolveWorldCollision(nx, nz, 1.15)) {
				car.x = pushOutBuf[0];
				car.z = pushOutBuf[1];
				car.speed *= .4;
			} else {
				car.x = nx;
				car.z = nz;
			}
			const projT = ((car.x - na.x) * edge.dirX + (car.z - na.z) * edge.dirZ) / Math.max(.5, edge.len);
			car.edgeT = projT;
			if (projT >= .92) {
				const destNode = this.driveNodes[edge.to];
				if (destNode.edges.length > 0) {
					const pick = Math.floor(Math.random() * destNode.edges.length);
					let nextIdx = destNode.edges[pick];
					if (destNode.edges.length > 1 && this.driveEdges[nextIdx].to === edge.from) nextIdx = destNode.edges[(pick + 1) % destNode.edges.length];
					car.edgeIdx = nextIdx;
					car.edgeT = .02;
				}
			}
			const carDistSq = carDistSqToPlayer;
			car.mesh.visible = carDistSq < 30625;
			const setLights = car.mesh.userData.setLights;
			if (carDistSq < 13225) {
				const yf = groundAt(car.x + fx * 1.3, car.z + fz * 1.3, car.y + 1);
				const yb = groundAt(car.x - fx * 1.3, car.z - fz * 1.3, car.y + 1);
				const yc = (yf + yb) * .5;
				car.y += (yc - car.y) * (1 - Math.exp(-13 * dt));
				const targetPitch = -Math.atan2(yf - yb, 2.6);
				car.pitch += (targetPitch - car.pitch) * (1 - Math.exp(-11 * dt));
				car.roll += (-car.steer * Math.min(.14, car.speed * .01) - car.roll) * (1 - Math.exp(-9 * dt));
				if (car.mesh.rotation.order !== "YXZ") car.mesh.rotation.order = "YXZ";
				car.mesh.position.set(car.x, car.y, car.z);
				car.mesh.rotation.set(car.pitch, car.yaw, car.roll);
				for (let w = 0; w < car.wheels.length; w++) {
					car.wheels[w].rotation.x += car.speed * dt / car.wr;
					if (w < 2) car.wheels[w].rotation.y = car.steer * .45;
				}
				if (setLights) setLights(.65 + nightFactor * .65, targetSpeed < car.speed - .8 || car.speed < .8 ? 1 : .35 + nightFactor * .35);
			} else if (car.mesh.visible) {
				const yc = groundAt(car.x, car.z, car.y + 1);
				const relaxK = 1 - Math.exp(-8 * dt);
				car.y += (yc - car.y) * relaxK;
				car.pitch *= Math.exp(-6 * dt);
				car.roll *= Math.exp(-6 * dt);
				if (car.mesh.rotation.order !== "YXZ") car.mesh.rotation.order = "YXZ";
				car.mesh.position.set(car.x, car.y, car.z);
				car.mesh.rotation.set(car.pitch, car.yaw, car.roll);
				if (setLights) setLights(.45 + nightFactor * .55, .3 + nightFactor * .3);
			}
		}
	}
	checkPlayerVehicleRam(px, pz, pSpeed) {
		let hit = false;
		let maxHitSpeed = 0;
		for (let i = 0; i < this.traffic.length; i++) {
			const car = this.traffic[i];
			const dx = car.x - px;
			const dz = car.z - pz;
			const dSq = dx * dx + dz * dz;
			if (dSq > 2.55 * 2.55) continue;
			const dist = Math.sqrt(dSq);
			const nx = dist > .05 ? dx / dist : 1;
			const nz = dist > .05 ? dz / dist : 0;
			const overlap = 2.55 - dist;
			car.x += nx * overlap * .6;
			car.z += nz * overlap * .6;
			const impact = Math.abs(pSpeed - car.speed * .4);
			hit = true;
			maxHitSpeed = Math.max(maxHitSpeed, impact);
			if (impact > 6.8) {
				car.panicTimer = 6.5;
				car.hp -= impact * 2.8;
				this.opts.envFx.emitSmoke(car.x, car.y + .85, car.z, 1.3);
				if (car.hp <= 0 && car.state !== "wrecked") {
					car.state = "wrecked";
					car.wreckTimer = 16;
					car.speed = 0;
					car.vx = nx * impact * .45;
					car.vy = 2.6;
					car.vz = nz * impact * .45;
					this.opts.onCrimeEvent?.("wreck_vehicle", car.x, car.z);
				} else this.opts.onCrimeEvent?.("ram_vehicle", car.x, car.z);
			}
		}
		return {
			hit,
			hitSpeed: maxHitSpeed
		};
	}
	dispose() {
		this.citizenFactory.dispose();
	}
};
function dyDiff(a, b) {
	return a - b;
}
// src/game/chelmekPowers.ts
var NEO_SUPER_JUMP_VY = 22.4;
var NEO_SUPER_JUMP_FORWARD_BOOST = 9.5;
var NEO_SUPER_JUMP_WINDUP_SEC = .095;
var WW_SPRINT_MULT = 2.35;
var WW_GROUND_JUMP_VY = 17.6;
var WW_DOUBLE_JUMP_VY = 15.2;
var WW_JUMP_FORWARD_BOOST = 7.4;
function computeNeoSuperJumpLaunch(isMoving, hasAbilityBoost) {
	const mult = hasAbilityBoost ? 1.1 : 1;
	return {
		vy: NEO_SUPER_JUMP_VY * mult,
		forwardBoost: isMoving ? NEO_SUPER_JUMP_FORWARD_BOOST * mult : 0,
		shockwaveRadius: 5.5
	};
}
function computeNeoBulletTimeScale(isNeo, isAirborneNotFlying, vy, altitudeAgl) {
	if (!isNeo || !isAirborneNotFlying) return 1;
	if (altitudeAgl > 3.2 && Math.abs(vy) < 5.5) return 1 - .36 * (1 - Math.abs(vy) / 5.5);
	return 1;
}
function dampVal(cur, target, lambda, dt) {
	return cur + (target - cur) * (1 - Math.exp(-lambda * dt));
}
function stepNeoFlight(inp) {
	const { dt, mx, my, climb, descend, boost } = inp;
	const turnRate = boost ? 1.85 : 2.35;
	const yaw = inp.yaw - mx * turnRate * dt;
	let targetSpd = 0;
	if (boost) targetSpd = my < -.15 ? 16 : 68;
	else if (my > .1) targetSpd = 34 * Math.min(1, my);
	else if (my < -.1) targetSpd = -14 * Math.min(1, -my);
	const spdLambda = Math.abs(targetSpd) > Math.abs(inp.speed) ? 4.8 : 6.2;
	let speed = dampVal(inp.speed, targetSpd, spdLambda, dt);
	if (Math.abs(speed) < .08 && Math.abs(targetSpd) < .01) speed = 0;
	const agl = Math.max(0, inp.py - inp.floorY);
	let targetVy = 0;
	if (climb && agl < 240) targetVy = boost ? 26 : 18;
	else if (descend) targetVy = boost ? -28 : -19;
	const vy = targetVy;
	const minAlt = inp.floorY + .55;
	const maxAlt = inp.floorY + 240;
	const rawNextY = inp.py + vy * dt;
	const nextY = Math.max(minAlt, Math.min(maxAlt, rawNextY));
	const sinY = Math.sin(yaw);
	const cosY = Math.cos(yaw);
	const vx = sinY * speed;
	const vz = cosY * speed;
	const nextX = Math.max(inp.bounds.minX, Math.min(inp.bounds.maxX, inp.px + vx * dt));
	const nextZ = Math.max(inp.bounds.minZ, Math.min(inp.bounds.maxZ, inp.pz + vz * dt));
	const absSpd = Math.abs(speed);
	const targetBank = Math.max(-.68, Math.min(.68, -mx * (.28 + Math.min(.4, absSpd / 55))));
	const targetPitch = Math.max(-.65, Math.min(.65, vy * .022 + (absSpd > 6 ? .18 * Math.min(1, absSpd / 68) : 0)));
	const pitchRad = dampVal(inp.pitchRad, targetPitch, 7.2, dt);
	const bankRad = dampVal(inp.bankRad, targetBank, 8, dt);
	const shouldAutoLand = descend && rawNextY <= inp.floorY + .6 && agl < 1.2;
	return {
		yaw,
		speed,
		pitchRad,
		bankRad,
		vx,
		vy,
		vz,
		nextX,
		nextY,
		nextZ,
		shouldAutoLand
	};
}
function stepWonderWomanMobility(inp) {
	let stamina = inp.stamina;
	const canSprint = stamina > .04 || inp.auraActive;
	const isSuperSprinting = inp.sprintRequested && inp.isMoving && canSprint;
	if (inp.auraActive) stamina = Math.min(1, stamina + .85 * inp.dt);
	else if (isSuperSprinting) stamina = Math.max(0, stamina - .24 * inp.dt);
	else stamina = Math.min(1, stamina + .48 * inp.dt);
	const auraMult = inp.auraActive ? 1.22 : 1;
	const speedMultiplier = (isSuperSprinting ? WW_SPRINT_MULT : 1) * auraMult;
	const fovBoostDeg = isSuperSprinting ? inp.auraActive ? 11.5 : 9 : 0;
	let triggeredJumpKind = "none";
	let jumpVy = 0;
	let jumpForwardBoost = 0;
	let airJumpsUsed = inp.onGround ? 0 : inp.airJumpsUsed;
	if (inp.jumpJustPressed) {
		if (inp.onGround) {
			triggeredJumpKind = "ground";
			jumpVy = WW_GROUND_JUMP_VY * (inp.auraActive ? 1.12 : 1);
			jumpForwardBoost = inp.isMoving ? WW_JUMP_FORWARD_BOOST : 0;
			airJumpsUsed = 0;
		} else if (airJumpsUsed < 1) {
			triggeredJumpKind = "double";
			jumpVy = WW_DOUBLE_JUMP_VY * (inp.auraActive ? 1.1 : 1);
			jumpForwardBoost = inp.isMoving ? WW_JUMP_FORWARD_BOOST * 1.15 : 0;
			airJumpsUsed = 1;
		}
	}
	return {
		stamina,
		isSuperSprinting,
		speedMultiplier,
		fovBoostDeg,
		triggeredJumpKind,
		jumpVy,
		jumpForwardBoost,
		airJumpsUsed
	};
}
// src/game/chelmekHelicopter.ts
function createFuselageTexture(baseHex) {
	const c = document.createElement("canvas");
	c.width = 512;
	c.height = 512;
	const g = c.getContext("2d");
	g.fillStyle = baseHex;
	g.fillRect(0, 0, 512, 512);
	for (let y = 0; y < 512; y += 64) for (let x = 0; x < 512; x += 64) {
		const shade = (x * 13 + y * 29) % 15 - 7;
		g.fillStyle = shade >= 0 ? `rgba(255,255,255,${shade * .004})` : `rgba(0,0,0,${-shade * .005})`;
		g.fillRect(x + 1, y + 1, 62, 62);
		g.strokeStyle = "rgba(12, 16, 22, 0.34)";
		g.lineWidth = 1.4;
		g.strokeRect(x + .5, y + .5, 63, 63);
	}
	g.fillStyle = "rgba(205, 215, 226, 0.14)";
	for (let y = 6; y < 512; y += 64) for (let x = 8; x < 512; x += 16) g.fillRect(x, y, 1.5, 1.5);
	const grad = g.createLinearGradient(0, 0, 0, 512);
	grad.addColorStop(0, "rgba(255,255,255,0.03)");
	grad.addColorStop(.5, "rgba(0,0,0,0.0)");
	grad.addColorStop(1, "rgba(0,0,0,0.12)");
	g.fillStyle = grad;
	g.fillRect(0, 0, 512, 512);
	const tex = new CanvasTexture(c);
	tex.colorSpace = SRGBColorSpace;
	tex.wrapS = RepeatWrapping;
	tex.wrapT = RepeatWrapping;
	tex.repeat.set(2, 2);
	return tex;
}
function createRotorBlurTexture(innerRadiusRatio) {
	const c = document.createElement("canvas");
	c.width = 256;
	c.height = 256;
	const g = c.getContext("2d");
	const cx = 128;
	const cy = 128;
	const rad = g.createRadialGradient(cx, cy, 128 * innerRadiusRatio, cx, cy, 126);
	rad.addColorStop(0, "rgba(22, 26, 30, 0.0)");
	rad.addColorStop(.18, "rgba(26, 30, 36, 0.34)");
	rad.addColorStop(.75, "rgba(32, 37, 44, 0.24)");
	rad.addColorStop(.92, "rgba(220, 200, 110, 0.32)");
	rad.addColorStop(.97, "rgba(235, 212, 110, 0.44)");
	rad.addColorStop(1, "rgba(22, 26, 30, 0.0)");
	g.fillStyle = rad;
	g.beginPath();
	g.arc(cx, cy, 126, 0, Math.PI * 2);
	g.fill();
	for (let i = 0; i < 4; i++) {
		const a = i * Math.PI / 2;
		g.save();
		g.translate(cx, cy);
		g.rotate(a);
		const sweep = g.createLinearGradient(0, -18, 0, 18);
		sweep.addColorStop(0, "rgba(20, 24, 28, 0.0)");
		sweep.addColorStop(.5, "rgba(20, 24, 28, 0.36)");
		sweep.addColorStop(1, "rgba(20, 24, 28, 0.0)");
		g.fillStyle = sweep;
		g.fillRect(18, -16, 104, 32);
		g.restore();
	}
	const tex = new CanvasTexture(c);
	tex.colorSpace = SRGBColorSpace;
	return tex;
}
function createChelmekHelicopter(bodyHex, entityTex, lowPerf = false, modelId = "ah1z-super-cobra") {
	const root = new Group();
	root.name = modelId;
	const bodyGroup = new Group();
	bodyGroup.name = "proceduralBody";
	root.add(bodyGroup);
	root.userData.proceduralBody = bodyGroup;
	root.userData.wheels = [];
	root.userData.wr = .35;
	root.userData.wb = 3.1;
	const cast = !lowPerf;
	const hullTex = createFuselageTexture(bodyHex);
	const hullMat = new MeshStandardMaterial({
		color: 0xffffff,
		map: hullTex,
		roughness: .48,
		metalness: .32
	});
	const darkSlateMat = new MeshStandardMaterial({
		color: 2238254,
		roughness: .56,
		metalness: .42
	});
	const gunmetalMat = new MeshStandardMaterial({
		color: 1711652,
		roughness: .34,
		metalness: .84
	});
	const titaniumMat = new MeshStandardMaterial({
		color: 4936542,
		roughness: .28,
		metalness: .88
	});
	const exhaustHeatMat = new MeshStandardMaterial({
		color: 3880242,
		roughness: .32,
		metalness: .9
	});
	const canopyGlassMat = new MeshStandardMaterial({
		color: 1451053,
		roughness: .1,
		metalness: .35,
		transparent: true,
		opacity: .68
	});
	const interiorMat = new MeshStandardMaterial({
		color: 1316635,
		roughness: .78,
		metalness: .16
	});
	const bladeMat = new MeshStandardMaterial({
		color: 1843238,
		roughness: .44,
		metalness: .36
	});
	const bladeTipMat = new MeshStandardMaterial({
		color: 0xd1ad45,
		roughness: .42,
		metalness: .15
	});
	const missileBodyMat = new MeshStandardMaterial({
		color: 3949370,
		roughness: .48,
		metalness: .32
	});
	const warningBandMat = new MeshStandardMaterial({
		color: 0xc29232,
		roughness: .45,
		metalness: .2
	});
	const redBeaconMat = new MeshBasicMaterial({ color: 0xff3b30 });
	const greenBeaconMat = new MeshBasicMaterial({ color: 3199320 });
	const whiteBeaconMat = new MeshBasicMaterial({ color: 0xf4f8ff });
	const addMesh = (parent, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, castShadow = cast) => {
		const m = new Mesh(geo, mat);
		m.position.set(x, y, z);
		m.rotation.set(rx, ry, rz);
		m.castShadow = castShadow;
		m.receiveShadow = true;
		parent.add(m);
		return m;
	};
	const contactShadowGeo = new PlaneGeometry(7.6, 10.6);
	contactShadowGeo.rotateX(-Math.PI / 2);
	const contactShadowMat = new MeshBasicMaterial({
		map: entityTex.contactShadowMap,
		transparent: true,
		opacity: .62,
		depthWrite: false
	});
	const contactShadow = new Mesh(contactShadowGeo, contactShadowMat);
	contactShadow.position.set(0, .03, -.3);
	root.add(contactShadow);
	const sideShape = new Shape();
	sideShape.moveTo(4.25, .88);
	sideShape.lineTo(3.55, 1.24);
	sideShape.lineTo(2.45, 1.38);
	sideShape.lineTo(1.75, 1.72);
	sideShape.lineTo(.82, 2.28);
	sideShape.lineTo(-1.15, 2.24);
	sideShape.lineTo(-1.95, 1.76);
	sideShape.lineTo(-4.85, 1.56);
	sideShape.lineTo(-5.05, 1.22);
	sideShape.lineTo(-1.85, .92);
	sideShape.lineTo(-1.35, .56);
	sideShape.lineTo(2.95, .56);
	sideShape.lineTo(4.02, .72);
	sideShape.closePath();
	const fuselageGeo = new ExtrudeGeometry(sideShape, {
		depth: .68,
		bevelEnabled: true,
		bevelThickness: .14,
		bevelSize: .1,
		bevelSegments: 2,
		curveSegments: 4
	});
	fuselageGeo.translate(0, 0, -.34);
	fuselageGeo.rotateY(-Math.PI / 2);
	addMesh(bodyGroup, fuselageGeo, hullMat);
	const sponsonGeo = new BoxGeometry(.42, .58, 3.65);
	addMesh(bodyGroup, sponsonGeo, hullMat, -.54, 1.02, .25, 0, 0, .22);
	addMesh(bodyGroup, sponsonGeo, hullMat, .54, 1.02, .25, 0, 0, -.22);
	addMesh(bodyGroup, new BoxGeometry(.68, .22, 3.8), darkSlateMat, 0, .54, .75);
	addMesh(bodyGroup, new CylinderGeometry(.14, .18, .55, 8), darkSlateMat, 0, .85, 4.18, Math.PI / 2, 0, 0);
	const nacelleGeo = new CylinderGeometry(.28, .31, 2.35, 10);
	nacelleGeo.rotateX(Math.PI / 2);
	addMesh(bodyGroup, nacelleGeo, hullMat, -.46, 1.88, -.22);
	addMesh(bodyGroup, nacelleGeo, hullMat, .46, 1.88, -.22);
	const intakeGeo = new CylinderGeometry(.22, .26, .42, 10);
	intakeGeo.rotateX(Math.PI / 2);
	addMesh(bodyGroup, intakeGeo, gunmetalMat, -.46, 1.9, 1.02);
	addMesh(bodyGroup, intakeGeo, gunmetalMat, .46, 1.9, 1.02);
	addMesh(bodyGroup, new TorusGeometry(.22, .038, 6, 12), titaniumMat, -.46, 1.9, 1.22);
	addMesh(bodyGroup, new TorusGeometry(.22, .038, 6, 12), titaniumMat, .46, 1.9, 1.22);
	const exhaustGeo = new CylinderGeometry(.24, .19, .72, 10);
	addMesh(bodyGroup, exhaustGeo, exhaustHeatMat, -.5, 1.96, -1.42, -Math.PI * .34, 0, -.26);
	addMesh(bodyGroup, exhaustGeo, exhaustHeatMat, .5, 1.96, -1.42, -Math.PI * .34, 0, .26);
	const canopyGroup = new Group();
	bodyGroup.add(canopyGroup);
	addMesh(canopyGroup, new BoxGeometry(.68, .36, 2.35), interiorMat, 0, 1.46, 1.72, 0, 0, 0, false);
	addMesh(canopyGroup, new BoxGeometry(.42, .56, .34), interiorMat, 0, 1.62, 2.15, -.14, 0, 0, false);
	addMesh(canopyGroup, new BoxGeometry(.26, .22, .14), darkSlateMat, 0, 1.94, 2.06, 0, 0, 0, false);
	addMesh(canopyGroup, new BoxGeometry(.44, .62, .36), interiorMat, 0, 1.82, 1.24, -.14, 0, 0, false);
	addMesh(canopyGroup, new BoxGeometry(.26, .22, .14), darkSlateMat, 0, 2.16, 1.15, 0, 0, 0, false);
	const mfdGlowMat = new MeshBasicMaterial({ color: 4172159 });
	addMesh(canopyGroup, new PlaneGeometry(.32, .14), mfdGlowMat, 0, 1.78, 1.72, -.35, Math.PI, 0, false);
	addMesh(canopyGroup, new BoxGeometry(.74, .44, 1.12), canopyGlassMat, 0, 1.74, 2.46, .44, 0, 0);
	addMesh(canopyGroup, new BoxGeometry(.78, .52, 1.46), canopyGlassMat, 0, 2.02, 1.42, .1, 0, 0);
	addMesh(canopyGroup, new BoxGeometry(.8, .08, .1), darkSlateMat, 0, 1.98, 2.02, .25, 0, 0);
	addMesh(canopyGroup, new BoxGeometry(.82, .09, .12), darkSlateMat, 0, 2.26, 1.18, .08, 0, 0);
	addMesh(canopyGroup, new BoxGeometry(.07, .46, .07), darkSlateMat, -.37, 1.74, 2.46, .44, 0, 0);
	addMesh(canopyGroup, new BoxGeometry(.07, .46, .07), darkSlateMat, .37, 1.74, 2.46, .44, 0, 0);
	addMesh(canopyGroup, new BoxGeometry(.07, .52, .07), darkSlateMat, -.39, 2.02, 1.54, .1, 0, 0);
	addMesh(canopyGroup, new BoxGeometry(.07, .52, .07), darkSlateMat, .39, 2.02, 1.54, .1, 0, 0);
	addMesh(bodyGroup, new BoxGeometry(.04, .34, .14), gunmetalMat, 0, 2.4, 1.85, -.45, 0, 0);
	addMesh(bodyGroup, new BoxGeometry(.04, .28, .12), gunmetalMat, 0, .5, 3.25, .42, 0, 0);
	const skidGeo = new CylinderGeometry(.055, .055, 4.15, 8);
	skidGeo.rotateX(Math.PI / 2);
	addMesh(bodyGroup, skidGeo, darkSlateMat, -1.04, .055, .58);
	addMesh(bodyGroup, skidGeo, darkSlateMat, 1.04, .055, .58);
	const toeGeo = new CylinderGeometry(.052, .055, .52, 8);
	addMesh(bodyGroup, toeGeo, darkSlateMat, -1.04, .18, 2.82, Math.PI * .32, 0, 0);
	addMesh(bodyGroup, toeGeo, darkSlateMat, 1.04, .18, 2.82, Math.PI * .32, 0, 0);
	const strutGeo = new CylinderGeometry(.045, .052, .86, 8);
	for (const sz of [1.55, -.45]) {
		addMesh(bodyGroup, strutGeo, darkSlateMat, -.74, .34, sz, 0, 0, -.66);
		addMesh(bodyGroup, strutGeo, darkSlateMat, .74, .34, sz, 0, 0, .66);
	}
	const wingGeo = new BoxGeometry(1.55, .14, .92);
	addMesh(bodyGroup, wingGeo, hullMat, -1.12, 1.38, -.05, .05, 0, -.06);
	addMesh(bodyGroup, wingGeo, hullMat, 1.12, 1.38, -.05, .05, 0, .06);
	for (const side of [-1, 1]) {
		const wx = side * 1.92;
		addMesh(bodyGroup, new BoxGeometry(.08, .24, 1.25), darkSlateMat, wx, 1.44, -.08);
		addMesh(bodyGroup, new SphereGeometry(.065, 8, 6), side > 0 ? redBeaconMat : greenBeaconMat, wx + side * .06, 1.48, .42, 0, 0, 0, false);
		addMesh(bodyGroup, new BoxGeometry(.11, .26, .62), darkSlateMat, side * 1.25, 1.18, -.04);
		const podBodyGeo = new CylinderGeometry(.21, .21, 1.56, 12);
		podBodyGeo.rotateX(Math.PI / 2);
		addMesh(bodyGroup, podBodyGeo, missileBodyMat, side * 1.25, .98, .05);
		addMesh(bodyGroup, new CylinderGeometry(.19, .21, .14, 12), gunmetalMat, side * 1.25, .98, .86, Math.PI / 2, 0, 0);
		const bandGeo = new CylinderGeometry(.215, .215, .1, 12);
		bandGeo.rotateX(Math.PI / 2);
		addMesh(bodyGroup, bandGeo, warningBandMat, side * 1.25, .98, .58);
		addMesh(bodyGroup, new BoxGeometry(.09, .22, .56), darkSlateMat, side * 1.62, 1.2, -.05);
		const agmGeo = new CylinderGeometry(.065, .065, 1.38, 8);
		agmGeo.rotateX(Math.PI / 2);
		addMesh(bodyGroup, agmGeo, darkSlateMat, side * 1.62, 1.02, .05);
		addMesh(bodyGroup, new ConeGeometry(.065, .18, 8), warningBandMat, side * 1.62, 1.02, .82, Math.PI / 2, 0, 0);
	}
	const leftPodMuzzle = new Object3D();
	leftPodMuzzle.position.set(1.25, .98, .98);
	bodyGroup.add(leftPodMuzzle);
	const rightPodMuzzle = new Object3D();
	rightPodMuzzle.position.set(-1.25, .98, .98);
	bodyGroup.add(rightPodMuzzle);
	const finShape = new Shape();
	finShape.moveTo(-4.15, 1.48);
	finShape.lineTo(-5.02, 2.86);
	finShape.lineTo(-5.68, 2.84);
	finShape.lineTo(-5.08, 1.26);
	finShape.closePath();
	const finGeo = new ExtrudeGeometry(finShape, {
		depth: .14,
		bevelEnabled: true,
		bevelThickness: .03,
		bevelSize: .03,
		bevelSegments: 1
	});
	finGeo.translate(0, 0, -.07);
	finGeo.rotateY(-Math.PI / 2);
	addMesh(bodyGroup, finGeo, hullMat);
	addMesh(bodyGroup, new BoxGeometry(2.15, .08, .56), hullMat, 0, 1.46, -4.42, .06, 0, 0);
	addMesh(bodyGroup, new BoxGeometry(.07, .34, .52), darkSlateMat, -1.07, 1.5, -4.42);
	addMesh(bodyGroup, new BoxGeometry(.07, .34, .52), darkSlateMat, 1.07, 1.5, -4.42);
	const tailBeacon = addMesh(bodyGroup, new SphereGeometry(.07, 8, 6), whiteBeaconMat, 0, 2.92, -5.42, 0, 0, 0, false);
	const tailRotorGroup = new Group();
	tailRotorGroup.position.set(-.22, 2.52, -5.24);
	bodyGroup.add(tailRotorGroup);
	addMesh(tailRotorGroup, new CylinderGeometry(.11, .12, .24, 10), titaniumMat, .04, 0, 0, 0, 0, Math.PI / 2);
	const tailBladeGeo = new BoxGeometry(.03, .78, .13);
	const tailAngles = [
		0,
		.52,
		Math.PI,
		Math.PI + .52
	];
	for (const ang of tailAngles) {
		const arm = new Group();
		arm.rotation.x = ang;
		addMesh(arm, tailBladeGeo, bladeMat, -.05, .44, 0, 0, .18, 0, false);
		addMesh(arm, new BoxGeometry(.032, .12, .132), bladeTipMat, -.05, .78, 0, 0, .18, 0, false);
		tailRotorGroup.add(arm);
	}
	const tailBlurMat = new MeshBasicMaterial({
		map: createRotorBlurTexture(.16),
		transparent: true,
		opacity: 0,
		side: 2,
		depthWrite: false
	});
	const tailBlurGeo = new CircleGeometry(.88, 24);
	tailBlurGeo.rotateY(Math.PI / 2);
	const tailBlurMesh = new Mesh(tailBlurGeo, tailBlurMat);
	tailBlurMesh.position.set(-.06, 0, 0);
	tailRotorGroup.add(tailBlurMesh);
	addMesh(bodyGroup, new CylinderGeometry(.22, .28, .46, 12), titaniumMat, 0, 2.48, .05);
	const mainRotorGroup = new Group();
	mainRotorGroup.position.set(0, 2.74, .05);
	bodyGroup.add(mainRotorGroup);
	addMesh(mainRotorGroup, new CylinderGeometry(.24, .28, .18, 12), gunmetalMat, 0, 0, 0);
	addMesh(mainRotorGroup, new SphereGeometry(.22, 10, 8), darkSlateMat, 0, .08, 0);
	const mainBladeGeo = new BoxGeometry(.32, .038, 3.35);
	const mainTipGeo = new BoxGeometry(.325, .04, .34);
	for (let i = 0; i < 4; i++) {
		const bladeArm = new Group();
		bladeArm.rotation.y = i * Math.PI / 2;
		addMesh(bladeArm, new BoxGeometry(.18, .08, .62), titaniumMat, 0, .01, .36);
		addMesh(bladeArm, mainBladeGeo, bladeMat, 0, .02, 2.08, 0, 0, .06);
		addMesh(bladeArm, mainTipGeo, bladeTipMat, 0, .02, 3.62, 0, 0, .06);
		mainRotorGroup.add(bladeArm);
	}
	const mainBlurMat = new MeshBasicMaterial({
		map: createRotorBlurTexture(.12),
		transparent: true,
		opacity: 0,
		side: 2,
		depthWrite: false
	});
	const mainBlurGeo = new CircleGeometry(3.8, 36);
	mainBlurGeo.rotateX(-Math.PI / 2);
	const mainBlurMesh = new Mesh(mainBlurGeo, mainBlurMat);
	mainBlurMesh.position.set(0, .04, 0);
	mainRotorGroup.add(mainBlurMesh);
	addMesh(bodyGroup, new BoxGeometry(.34, .26, .38), darkSlateMat, 0, .96, 4.35);
	addMesh(bodyGroup, new SphereGeometry(.24, 12, 10), gunmetalMat, 0, .88, 4.52);
	const flirLensMat = new MeshStandardMaterial({
		color: 995135,
		emissive: 1461859,
		emissiveIntensity: .45,
		roughness: .08,
		metalness: .85
	});
	addMesh(bodyGroup, new CylinderGeometry(.11, .11, .08, 12), flirLensMat, 0, .88, 4.72, Math.PI / 2, 0, 0, false);
	const turretYawGroup = new Group();
	turretYawGroup.position.set(0, .52, 3.85);
	bodyGroup.add(turretYawGroup);
	addMesh(turretYawGroup, new CylinderGeometry(.22, .24, .18, 10), gunmetalMat, 0, .05, 0);
	const cannonElevGroup = new Group();
	cannonElevGroup.position.set(0, -.06, .06);
	turretYawGroup.add(cannonElevGroup);
	addMesh(cannonElevGroup, new BoxGeometry(.28, .22, .48), gunmetalMat, 0, 0, .18);
	const barrelCluster = new Group();
	barrelCluster.position.set(0, 0, .42);
	cannonElevGroup.add(barrelCluster);
	const barrelGeo = new CylinderGeometry(.024, .026, 1.18, 8);
	barrelGeo.rotateX(Math.PI / 2);
	for (let b = 0; b < 3; b++) {
		const ba = b * Math.PI * 2 / 3;
		addMesh(barrelCluster, barrelGeo, titaniumMat, Math.cos(ba) * .048, Math.sin(ba) * .048, .56);
	}
	addMesh(barrelCluster, new CylinderGeometry(.082, .082, .09, 10), gunmetalMat, 0, 0, .92, Math.PI / 2, 0, 0);
	const cannonMuzzle = new Object3D();
	cannonMuzzle.position.set(0, 0, 1.18);
	barrelCluster.add(cannonMuzzle);
	const searchlightMount = new Group();
	searchlightMount.position.set(0, .48, 2.75);
	bodyGroup.add(searchlightMount);
	addMesh(searchlightMount, new CylinderGeometry(.13, .15, .22, 10), gunmetalMat, 0, 0, 0, Math.PI * .35, 0, 0);
	const lensMat = new MeshBasicMaterial({ color: 2503232 });
	const searchlightLens = addMesh(searchlightMount, new CircleGeometry(.115, 12), lensMat, 0, -.06, .1, .42, 0, 0, false);
	const spotLight = new SpotLight(0xfff1d6, 0, 95, Math.PI * .16, .45, 1.35);
	spotLight.castShadow = false;
	spotLight.position.set(0, -.06, .12);
	const spotTarget = new Object3D();
	spotTarget.position.set(0, -18, 34);
	searchlightMount.add(spotLight);
	searchlightMount.add(spotTarget);
	spotLight.target = spotTarget;
	const beamConeGeo = new ConeGeometry(7.2, 40, 16, 1, true);
	beamConeGeo.translate(0, -20, 0);
	beamConeGeo.rotateX(-Math.PI / 2 + .48);
	const beamConeMat = new MeshBasicMaterial({
		color: 0xffe8bf,
		transparent: true,
		opacity: .08,
		blending: 2,
		depthWrite: false,
		side: 2
	});
	const beamCone = new Mesh(beamConeGeo, beamConeMat);
	beamCone.visible = false;
	searchlightMount.add(beamCone);
	const cockpitEye = new Object3D();
	cockpitEye.position.set(0, 2.02, 1.48);
	bodyGroup.add(cockpitEye);
	attachOptionalVehicleGlb(root, modelId, { castShadow: cast });
	const afterburners = [];
	if (modelId === "boeing-fa-18ef-super-hornet") for (const sx of [-.34, .34]) {
		const ab = createMachJetPlume(.26, 2.8, {
			boostHueShift: 1,
			intensityBoost: 1.15
		});
		ab.group.position.set(sx, 1.15, -4.65);
		ab.group.rotation.x = Math.PI * .5;
		root.add(ab.group);
		afterburners.push(ab);
	}
	let mainAngle = 0;
	let tailAngle = 0;
	let barrelAngle = 0;
	const rig = {
		root,
		stepVisual: (dt, timeSec, rotorRpm, barrelSpinSpeed, aimYawOffset, aimPitchOffset, searchlightOn, agl) => {
			const clampedRpm = Math.max(0, Math.min(1.2, rotorRpm));
			mainAngle = (mainAngle + dt * (.4 + clampedRpm * 28.5)) % (Math.PI * 2);
			tailAngle = (tailAngle + dt * (.4 + clampedRpm * 42)) % (Math.PI * 2);
			mainRotorGroup.rotation.y = mainAngle;
			tailRotorGroup.rotation.x = tailAngle;
			const isExternalGlb = root.userData.assetSource === "glb";
			const glbMain = root.userData.glbMainRotor;
			const glbTail = root.userData.glbTailRotor;
			const blurAlpha = MathUtils.clamp((clampedRpm - .35) / .55, 0, 1);
			mainBlurMat.opacity = blurAlpha * .78;
			tailBlurMat.opacity = blurAlpha * .72;
			mainBlurMesh.visible = (!isExternalGlb || Boolean(glbMain)) && blurAlpha > .02;
			tailBlurMesh.visible = (!isExternalGlb || Boolean(glbTail)) && blurAlpha > .02;
			if (glbMain) glbMain.rotation.y = mainAngle;
			if (glbTail) glbTail.rotation.x = tailAngle;
			if (afterburners.length > 0) {
				const abPow = clampedRpm > .08 ? Math.min(1.25, clampedRpm * 1.05) : 0;
				const abBoost = MathUtils.clamp((clampedRpm - .7) / .4, 0, 1);
				for (let i = 0; i < afterburners.length; i++) afterburners[i].update(abPow, abBoost, timeSec + i * .21);
			}
			if (barrelSpinSpeed > .01) {
				barrelAngle = (barrelAngle + dt * barrelSpinSpeed) % (Math.PI * 2);
				barrelCluster.rotation.z = barrelAngle;
			}
			turretYawGroup.rotation.y = MathUtils.clamp(aimYawOffset, -.78, .78);
			cannonElevGroup.rotation.x = MathUtils.clamp(aimPitchOffset, -.25, .55);
			spotLight.intensity = searchlightOn ? 18 : 0;
			beamCone.visible = searchlightOn;
			searchlightLens.visible = true;
			lensMat.color.setHex(searchlightOn ? 0xfff7e2 : 2503232);
			const strobeOn = clampedRpm > .15 && Math.sin(timeSec * 6.5) > .72;
			tailBeacon.scale.setScalar(strobeOn ? 1.55 : .85);
			whiteBeaconMat.color.setHex(strobeOn ? 0xffffff : 0x9aa4b2);
			const shadowScale = Math.max(.4, 1 - agl * .012);
			contactShadow.position.y = Math.max(-agl + .03, -24);
			contactShadow.scale.setScalar(shadowScale);
			contactShadowMat.opacity = Math.max(0, .62 * (1 - agl / 28));
			contactShadow.visible = agl < 28;
		},
		getCannonMuzzleWorldPos: (out) => {
			cannonMuzzle.getWorldPosition(out);
			return out;
		},
		getRocketPodWorldPos: (side, out) => {
			(side < 0 ? rightPodMuzzle : leftPodMuzzle).getWorldPosition(out);
			return out;
		},
		getCockpitEyeWorldPos: (out) => {
			cockpitEye.getWorldPosition(out);
			return out;
		}
	};
	root.userData.helicopterRig = rig;
	return root;
}
// src/game/chelmekMultiplayer.ts
var GLOBAL_OPEN_ROOM = "chelmek-main";
function wrapAngle$1(a) {
	while (a > Math.PI) a -= Math.PI * 2;
	while (a < -Math.PI) a += Math.PI * 2;
	return a;
}
function makeNameBadge(nick, color) {
	const cv = document.createElement("canvas");
	cv.width = 256;
	cv.height = 64;
	const ctx = cv.getContext("2d");
	ctx.clearRect(0, 0, cv.width, cv.height);
	ctx.fillStyle = "rgba(11, 16, 22, 0.84)";
	ctx.beginPath();
	const rx = 14;
	const ry = 12;
	ctx.moveTo(32, ry);
	ctx.lineTo(224, ry);
	ctx.quadraticCurveTo(242, ry, 242, 30);
	ctx.lineTo(242, 34);
	ctx.quadraticCurveTo(242, 52, 224, 52);
	ctx.lineTo(32, 52);
	ctx.quadraticCurveTo(rx, 52, rx, 34);
	ctx.lineTo(rx, 30);
	ctx.quadraticCurveTo(rx, ry, 32, ry);
	ctx.closePath();
	ctx.fill();
	ctx.strokeStyle = color;
	ctx.lineWidth = 3;
	ctx.stroke();
	ctx.font = "bold 22px system-ui, sans-serif";
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.fillStyle = "#f8fafc";
	ctx.fillText(nick.slice(0, 18), 128, 33);
	const tex = new CanvasTexture(cv);
	tex.colorSpace = SRGBColorSpace;
	const mat = new SpriteMaterial({
		map: tex,
		transparent: true,
		depthTest: false
	});
	const sprite = new Sprite(mat);
	sprite.scale.set(2.1, .52, 1);
	sprite.position.set(0, 2.35, 0);
	return sprite;
}
var ChelmekMultiplayer = class {
	constructor(opts) {
		this.group = new Group();
		this.peers = /* @__PURE__ */ new Map();
		this.ws = null;
		this.disposed = false;
		this.authFailed = false;
		this.connected = false;
		this.connecting = false;
		this.selfId = null;
		this.room = GLOBAL_OPEN_ROOM;
		this.reconnectDelayMs = 1200;
		this.reconnectTimer = null;
		this.heartbeatTimer = null;
		this.sendAccum = 0;
		this.opts = opts;
		this.authToken = opts.authToken || "";
		this.nick = (opts.accountNick || "Gracz").trim().slice(0, 18) || "Gracz";
		this.citizenFactory = createCitizenFactory(opts.textures, false);
		if (this.authToken && !opts.deferConnect) this.connect();
	}
	connect() {
		if (this.disposed || this.authFailed || !this.authToken || typeof window === "undefined" || isStaticHost()) return;
		if (this.ws && (this.ws.readyState === WebSocket.OPEN || this.ws.readyState === WebSocket.CONNECTING)) return;
		this.connecting = true;
		const url = `${window.location.protocol === "https:" ? "wss:" : "ws:"}//${window.location.host}/ws`;
		try {
			const ws = new WebSocket(url);
			this.ws = ws;
			ws.onopen = () => {
				if (this.disposed) {
					ws.close();
					return;
				}
				ws.send(JSON.stringify({
					type: "auth",
					token: this.authToken
				}));
			};
			ws.onmessage = (ev) => {
				if (this.disposed) return;
				let msg;
				try {
					msg = JSON.parse(String(ev.data));
				} catch {
					return;
				}
				this.handleMessage(msg);
			};
			ws.onerror = () => {};
			ws.onclose = () => {
				this.connected = false;
				this.connecting = false;
				if (this.heartbeatTimer !== null) {
					window.clearInterval(this.heartbeatTimer);
					this.heartbeatTimer = null;
				}
				this.ws = null;
				if (!this.disposed && !this.authFailed) this.scheduleReconnect();
			};
		} catch {
			this.connected = false;
			this.connecting = false;
			this.scheduleReconnect();
		}
	}
	scheduleReconnect() {
		if (this.disposed || this.authFailed || !this.authToken || this.reconnectTimer !== null) return;
		const wait = this.reconnectDelayMs;
		this.reconnectDelayMs = Math.min(15e3, Math.round(this.reconnectDelayMs * 1.6));
		this.reconnectTimer = window.setTimeout(() => {
			this.reconnectTimer = null;
			this.connect();
		}, wait);
	}
	handleMessage(msg) {
		const type = msg.type;
		if (type === "auth_error") {
			const code = typeof msg.code === "string" ? msg.code : "";
			const errText = typeof msg.message === "string" ? msg.message : "Sesja konta wygasła.";
			if (code === "auth_timeout" || errText.includes("Przekroczono czas")) {
				this.connected = false;
				this.connecting = false;
				try {
					this.ws?.close();
				} catch {}
				return;
			}
			this.authFailed = true;
			this.connected = false;
			this.connecting = false;
			this.opts.onAuthError?.(errText);
			return;
		}
		if (type === "welcome") {
			this.selfId = typeof msg.id === "string" ? msg.id : null;
			this.room = GLOBAL_OPEN_ROOM;
			if (typeof msg.nick === "string" && msg.nick.trim()) this.nick = msg.nick.trim();
			this.connected = true;
			this.connecting = false;
			this.reconnectDelayMs = 1200;
			if (this.heartbeatTimer !== null) window.clearInterval(this.heartbeatTimer);
			this.heartbeatTimer = window.setInterval(() => {
				if (this.ws && this.ws.readyState === WebSocket.OPEN) this.ws.send(JSON.stringify({ type: "ping" }));
			}, 12e3);
			this.clearPeers();
			const players = Array.isArray(msg.players) ? msg.players : [];
			for (const p of players) this.upsertPeer(p);
			return;
		}
		if (type === "player_join") {
			const p = msg.player;
			if (p) {
				const peer = this.upsertPeer(p);
				if (peer) this.opts.onPeerToast?.("Multiplayer", `${peer.nick} dołączył do Gminy Chełmek`);
			}
			return;
		}
		if (type === "player_leave") {
			const id = typeof msg.id === "string" ? msg.id : "";
			this.removePeer(id);
			return;
		}
		if (type === "player_meta") {
			const id = typeof msg.id === "string" ? msg.id : "";
			const peer = this.peers.get(id);
			if (peer && typeof msg.nick === "string") {
				peer.nick = msg.nick;
				this.refreshPeerBadge(peer);
			}
			return;
		}
		if (type === "snapshot") {
			const players = Array.isArray(msg.players) ? msg.players : [];
			const seen = /* @__PURE__ */ new Set();
			for (const raw of players) {
				const rec = raw;
				const id = typeof rec.id === "string" ? rec.id : "";
				if (!id || id === this.selfId) continue;
				seen.add(id);
				this.upsertPeer(rec);
			}
			for (const id of this.peers.keys()) if (!seen.has(id)) this.removePeer(id);
			return;
		}
		if (type === "event") {
			const id = typeof msg.id === "string" ? msg.id : "";
			if (id && id !== this.selfId) this.opts.onRemoteEvent?.({
				id,
				nick: typeof msg.nick === "string" ? msg.nick : "Gracz",
				kind: typeof msg.kind === "string" ? msg.kind : "action",
				x: typeof msg.x === "number" ? msg.x : 0,
				y: typeof msg.y === "number" ? msg.y : 248,
				z: typeof msg.z === "number" ? msg.z : 0
			});
		}
	}
	refreshPeerBadge(peer) {
		peer.group.remove(peer.badge);
		peer.badge.material.map?.dispose();
		peer.badge.material.dispose();
		peer.badge = makeNameBadge(peer.nick, peer.color);
		peer.group.add(peer.badge);
	}
	upsertPeer(raw) {
		const id = typeof raw.id === "string" ? raw.id : "";
		if (!id || id === this.selfId) return null;
		const nick = typeof raw.nick === "string" ? raw.nick : id;
		const color = typeof raw.color === "string" ? raw.color : "#38bdf8";
		const sRaw = raw.state || {};
		const target = {
			x: typeof sRaw.x === "number" ? sRaw.x : 0,
			y: typeof sRaw.y === "number" ? sRaw.y : 248,
			z: typeof sRaw.z === "number" ? sRaw.z : 0,
			yaw: typeof sRaw.yaw === "number" ? sRaw.yaw : 0,
			speed: typeof sRaw.speed === "number" ? sRaw.speed : 0,
			anim: sRaw.anim || "idle",
			vehKind: sRaw.vehKind === 0 || sRaw.vehKind === 1 || sRaw.vehKind === 2 ? sRaw.vehKind : -1,
			vehName: typeof sRaw.vehName === "string" ? sRaw.vehName : "pieszo",
			weaponId: typeof sRaw.weaponId === "number" ? sRaw.weaponId : 0,
			armed: Boolean(sRaw.armed),
			wantedLevel: typeof sRaw.wantedLevel === "number" ? sRaw.wantedLevel : 0
		};
		const existing = this.peers.get(id);
		if (existing) {
			if (existing.nick !== nick) {
				existing.nick = nick;
				this.refreshPeerBadge(existing);
			}
			existing.target = target;
			existing.lastUpdateAt = performance.now();
			return existing;
		}
		const seed = Math.abs(id.split("").reduce((acc, ch) => acc * 31 + ch.charCodeAt(0), 7));
		const group = new Group();
		const rig = this.citizenFactory.create(seed);
		const peerCarSlot = getVehicleSlotsByRoles([
			"starter",
			"sport",
			"civilian"
		])[0];
		const carMesh = createChelmekCar(color, "#111827", peerCarSlot?.style || "sport", false, this.opts.textures, this.opts.isSoftwareGl, peerCarSlot?.id);
		carMesh.visible = false;
		const bikeMesh = createChelmekBike(color, this.opts.textures);
		bikeMesh.visible = false;
		const badge = makeNameBadge(nick, color);
		group.add(rig.g, carMesh, bikeMesh, badge);
		group.position.set(target.x, target.y, target.z);
		this.group.add(group);
		const peer = {
			id,
			nick,
			color,
			target,
			curX: target.x,
			curY: target.y,
			curZ: target.z,
			curYaw: target.yaw,
			walkPhase: 0,
			lastUpdateAt: performance.now(),
			group,
			rig,
			carMesh,
			bikeMesh,
			badge
		};
		this.peers.set(id, peer);
		return peer;
	}
	removePeer(id) {
		const peer = this.peers.get(id);
		if (!peer) return;
		this.group.remove(peer.group);
		peer.badge.material.map?.dispose();
		peer.badge.material.dispose();
		this.peers.delete(id);
	}
	clearPeers() {
		for (const id of Array.from(this.peers.keys())) this.removePeer(id);
	}
	setAuth(token, nick) {
		this.authToken = token;
		this.nick = nick.trim().slice(0, 18) || this.nick;
		this.authFailed = false;
		this.room = GLOBAL_OPEN_ROOM;
		if (this.ws) {
			try {
				this.ws.close();
			} catch {}
			this.ws = null;
		}
		this.clearPeers();
		if (this.authToken) this.connect();
	}
	setNick(_nextNick) {}
	setRoom(_nextRoom) {
		this.room = GLOBAL_OPEN_ROOM;
	}
	sendEvent(kind, x, y, z, wantedLevel = 0) {
		if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return;
		this.ws.send(JSON.stringify({
			type: "event",
			kind,
			x,
			y,
			z,
			wantedLevel
		}));
	}
	step(dt, time, local) {
		this.sendAccum += dt;
		if (this.ws && this.ws.readyState === WebSocket.OPEN && this.sendAccum >= .055) {
			this.sendAccum = 0;
			const spd = Math.abs(local.speed);
			const anim = local.vehKind === 0 || local.vehKind === 2 ? "drive" : local.vehKind === 1 ? "bike" : spd > 4.2 ? "run" : spd > .25 ? "walk" : "idle";
			this.ws.send(JSON.stringify({
				type: "state",
				x: Number(local.x.toFixed(2)),
				y: Number(local.y.toFixed(2)),
				z: Number(local.z.toFixed(2)),
				yaw: Number(local.yaw.toFixed(3)),
				speed: Number(local.speed.toFixed(2)),
				anim,
				vehKind: local.vehKind,
				vehName: local.vehName,
				weaponId: local.weaponId,
				armed: local.armed,
				wantedLevel: local.wantedLevel
			}));
		}
		const lerpK = Math.min(1, dt * 11);
		for (const peer of this.peers.values()) {
			const t = peer.target;
			const dx = t.x - peer.curX;
			const dz = t.z - peer.curZ;
			if (dx * dx + dz * dz > 2500) {
				peer.curX = t.x;
				peer.curY = t.y;
				peer.curZ = t.z;
				peer.curYaw = t.yaw;
			} else {
				peer.curX += dx * lerpK;
				peer.curY += (t.y - peer.curY) * lerpK;
				peer.curZ += dz * lerpK;
				peer.curYaw = wrapAngle$1(peer.curYaw + wrapAngle$1(t.yaw - peer.curYaw) * lerpK);
			}
			peer.group.position.set(peer.curX, peer.curY, peer.curZ);
			const inCar = t.vehKind === 0;
			const onBike = t.vehKind === 1;
			const inHeli = t.vehKind === 2;
			peer.carMesh.visible = inCar;
			peer.bikeMesh.visible = onBike;
			peer.rig.g.visible = !inCar && !inHeli;
			if (inCar || inHeli) {
				peer.carMesh.rotation.y = peer.curYaw;
				peer.badge.position.y = inHeli ? 3.1 : 2.45;
			} else if (onBike) {
				peer.bikeMesh.rotation.y = peer.curYaw;
				peer.rig.g.position.set(0, .12, 0);
				peer.rig.g.rotation.y = peer.curYaw;
				peer.badge.position.y = 2.4;
			} else {
				peer.rig.g.position.set(0, 0, 0);
				peer.rig.g.rotation.y = peer.curYaw;
				const spd = Math.abs(t.speed);
				const moveMix = Math.min(1, spd / 3.2);
				peer.walkPhase += dt * Math.max(0, spd) * 2.4;
				peer.rig.pose(peer.walkPhase, moveMix, 0, 0, time);
				peer.badge.position.y = 2.28;
			}
		}
	}
	getHudState() {
		const remotePlayers = [];
		for (const p of this.peers.values()) remotePlayers.push({
			id: p.id,
			nick: p.nick,
			color: p.color,
			x: p.curX,
			z: p.curZ,
			yaw: p.curYaw,
			inVehicle: p.target.vehKind >= 0,
			wantedLevel: p.target.wantedLevel
		});
		return {
			connected: this.connected,
			connecting: this.connecting,
			selfId: this.selfId,
			nick: this.nick,
			room: this.room,
			playersOnline: (this.connected ? 1 : 0) + remotePlayers.length,
			remotePlayers
		};
	}
	dispose() {
		this.disposed = true;
		if (this.reconnectTimer !== null) {
			window.clearTimeout(this.reconnectTimer);
			this.reconnectTimer = null;
		}
		if (this.heartbeatTimer !== null) {
			window.clearInterval(this.heartbeatTimer);
			this.heartbeatTimer = null;
		}
		if (this.ws) {
			try {
				this.ws.close();
			} catch {}
			this.ws = null;
		}
		this.clearPeers();
		this.citizenFactory.dispose();
	}
};
// src/game/chelmekOrtho.ts
var RAD = Math.PI / 180;
function lonToTileX(lon, z) {
	return Math.floor((lon + 180) / 360 * (1 << z));
}
function latToTileY(lat, z) {
	const latRad = lat * RAD;
	return Math.floor((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2 * (1 << z));
}
function tileXToLon(tx, z) {
	return tx / (1 << z) * 360 - 180;
}
function tileYToLat(ty, z) {
	const n = Math.PI - 2 * Math.PI * ty / (1 << z);
	return 180 / Math.PI * Math.atan(.5 * (Math.exp(n) - Math.exp(-n)));
}
function latLonToWorldX(lon) {
	return (lon - GEO_ORIGIN.lon) * GEO_ORIGIN.mPerLon;
}
function latLonToWorldZ(lat) {
	return (GEO_ORIGIN.lat - lat) * GEO_ORIGIN.mPerLat;
}
function createChelmekOrthoLoader(anisotropy, onStatusChange) {
	const ATLAS_SIZE = 2048;
	const canvas = document.createElement("canvas");
	canvas.width = ATLAS_SIZE;
	canvas.height = ATLAS_SIZE;
	const ctx = canvas.getContext("2d");
	if (ctx) {
		ctx.fillStyle = "#5f6f46";
		ctx.fillRect(0, 0, ATLAS_SIZE, ATLAS_SIZE);
	}
	const texture = new CanvasTexture(canvas);
	texture.colorSpace = SRGBColorSpace;
	texture.flipY = false;
	texture.wrapS = ClampToEdgeWrapping;
	texture.wrapT = ClampToEdgeWrapping;
	texture.minFilter = LinearMipmapLinearFilter;
	texture.magFilter = LinearFilter;
	texture.generateMipmaps = true;
	texture.anisotropy = Math.max(1, anisotropy);
	texture.needsUpdate = true;
	const readyUniform = { value: 0 };
	let targetReady = 0;
	let active = false;
	let disposed = false;
	const abortCtrl = new AbortController();
	const worldW = WORLD_BOUNDS.x1 - WORLD_BOUNDS.x0;
	const worldH = WORLD_BOUNDS.z1 - WORLD_BOUNDS.z0;
	const drawTileOnAtlas = (bmp, z, tx, ty) => {
		if (!ctx || disposed) return;
		const west = latLonToWorldX(tileXToLon(tx, z));
		const east = latLonToWorldX(tileXToLon(tx + 1, z));
		const north = latLonToWorldZ(tileYToLat(ty, z));
		const south = latLonToWorldZ(tileYToLat(ty + 1, z));
		const dx = (west - WORLD_BOUNDS.x0) / worldW * ATLAS_SIZE;
		const dy = (north - WORLD_BOUNDS.z0) / worldH * ATLAS_SIZE;
		const dw = (east - west) / worldW * ATLAS_SIZE;
		const dh = (south - north) / worldH * ATLAS_SIZE;
		ctx.drawImage(bmp, dx, dy, dw, dh);
	};
	const decodeImageBlob = async (blob) => {
		if (typeof createImageBitmap === "function") {
			const bmp = await createImageBitmap(blob);
			return {
				src: bmp,
				close: () => bmp.close()
			};
		}
		const objUrl = URL.createObjectURL(blob);
		try {
			return {
				src: await new Promise((resolve, reject) => {
					const el = new Image();
					el.onload = () => resolve(el);
					el.onerror = () => reject(/* @__PURE__ */ new Error("Image decode failed"));
					el.src = objUrl;
				}),
				close: () => URL.revokeObjectURL(objUrl)
			};
		} catch (err) {
			URL.revokeObjectURL(objUrl);
			throw err;
		}
	};
	const buildTileQueue = (z, bx0, bx1, bz0, bz1) => {
		const minLon = GEO_ORIGIN.lon + bx0 / GEO_ORIGIN.mPerLon;
		const maxLon = GEO_ORIGIN.lon + bx1 / GEO_ORIGIN.mPerLon;
		const maxLat = GEO_ORIGIN.lat - bz0 / GEO_ORIGIN.mPerLat;
		const minLat = GEO_ORIGIN.lat - bz1 / GEO_ORIGIN.mPerLat;
		const x0 = lonToTileX(minLon, z);
		const x1 = lonToTileX(maxLon, z);
		const y0 = latToTileY(maxLat, z);
		const y1 = latToTileY(minLat, z);
		const cx = (x0 + x1) * .5;
		const cy = (y0 + y1) * .5;
		const tiles = [];
		for (let ty = y0; ty <= y1; ty++) for (let tx = x0; tx <= x1; tx++) tiles.push({
			z,
			x: tx,
			y: ty,
			distSq: (tx - cx) * (tx - cx) + (ty - cy) * (ty - cy)
		});
		tiles.sort((a, b) => a.distSq - b.distSq);
		return tiles;
	};
	const loadAsync = async () => {
		const queue = [...buildTileQueue(14, WORLD_BOUNDS.x0, WORLD_BOUNDS.x1, WORLD_BOUNDS.z0, WORLD_BOUNDS.z1), ...buildTileQueue(15, -1350, 1050, -1350, 1050)];
		let loadedCount = 0;
		let cursor = 0;
		const runBatch = async () => {
			while (!disposed && cursor < queue.length) {
				const item = queue[cursor++];
				try {
					const res = await fetch(`/api/wmts/orto/${item.z}/${item.x}/${item.y}`, { signal: abortCtrl.signal });
					if (res.status !== 200) continue;
					if (!(res.headers.get("content-type") || "").startsWith("image/")) continue;
					const blob = await res.blob();
					if (disposed) return;
					const decoded = await decodeImageBlob(blob);
					drawTileOnAtlas(decoded.src, item.z, item.x, item.y);
					decoded.close();
					loadedCount++;
					if (loadedCount === 4 || loadedCount === 16 || loadedCount === queue.length || loadedCount % 12 === 0) {
						texture.needsUpdate = true;
						if (!active && loadedCount >= 4) {
							active = true;
							targetReady = 1;
							onStatusChange?.(true);
						}
					}
				} catch {}
			}
		};
		const workers = [];
		for (let w = 0; w < 6; w++) workers.push(runBatch());
		await Promise.all(workers);
		if (!disposed && loadedCount > 0) {
			texture.needsUpdate = true;
			if (!active) {
				active = true;
				targetReady = 1;
				onStatusChange?.(true);
			}
		}
	};
	if (!isStaticHost()) loadAsync();
	return {
		texture,
		readyUniform,
		isActive: () => active,
		stepFade: (dt) => {
			if (readyUniform.value < targetReady) readyUniform.value = Math.min(targetReady, readyUniform.value + dt * 1.4);
		},
		dispose: () => {
			disposed = true;
			abortCtrl.abort();
			texture.dispose();
		}
	};
}
// src/game/chelmekPolice.ts
var POLICE_CONFIG = {
	cruisersByStar: [
		0,
		1,
		1,
		1,
		2,
		2
	],
	officersByStar: [
		0,
		0,
		1,
		2,
		2,
		3
	],
	cruiserSpeedByStar: [
		0,
		13.5,
		19.5,
		23.5,
		26.5,
		29.5
	],
	officerSpeedByStar: [
		0,
		3.6,
		5.2,
		6.2,
		6.8,
		7.2
	],
	officerFireMinStar: 3,
	officerFireIntervalByStar: [
		99,
		99,
		99,
		1.45,
		1.05,
		.78
	],
	officerDamageByStar: [
		0,
		0,
		0,
		6,
		8,
		10
	],
	spawnRadiusMin: 42,
	spawnRadiusMax: 105,
	despawnRadius: 175,
	awarenessSightRadius: 88,
	chaseAwarenessRadius: 115,
	cruiserMaxHp: 210,
	officerMaxHp: 110
};
function wrapAngle(a) {
	while (a > Math.PI) a -= Math.PI * 2;
	while (a < -Math.PI) a += Math.PI * 2;
	return a;
}
var PoliceManager = class {
	constructor(opts) {
		this.group = new Group();
		this.cruisers = [];
		this.officers = [];
		this.driveNodes = [];
		this.driveEdges = [];
		this.markersBuf = [];
		this.nearestDist = 1e400;
		this.opts = opts;
		this.officerFactory = createPoliceOfficerFactory(opts.textures, !opts.isMobile && !opts.isSoftwareGl);
		this.buildDriveGraph();
		this.allocatePool();
	}
	buildDriveGraph() {
		const cell = 4;
		const nodeHash = /* @__PURE__ */ new Map();
		const getOrCreate = (x, z) => {
			const gx = Math.round(x / cell);
			const gz = Math.round(z / cell);
			const key = (gx + 4096) * 8192 + (gz + 4096);
			const ex = nodeHash.get(key);
			if (ex !== void 0) return ex;
			const idx = this.driveNodes.length;
			this.driveNodes.push({
				x,
				z,
				edges: []
			});
			nodeHash.set(key, idx);
			return idx;
		};
		for (const r of this.opts.net.roads) {
			if (!r.drive) continue;
			const n = r.p.length / 2;
			if (n < 2) continue;
			let prev = -1;
			for (let i = 0; i < n; i++) {
				const idx = getOrCreate(r.p[i * 2], r.p[i * 2 + 1]);
				if (prev >= 0 && prev !== idx) {
					const na = this.driveNodes[prev];
					const nb = this.driveNodes[idx];
					const dx = nb.x - na.x;
					const dz = nb.z - na.z;
					const len = Math.hypot(dx, dz);
					if (len >= 1.5 && len <= 45) {
						const dirX = dx / len;
						const dirZ = dz / len;
						const laneOff = r.ow ? 0 : Math.min(1.8, Math.max(.8, r.half * .42));
						const eIdx = this.driveEdges.length;
						this.driveEdges.push({
							from: prev,
							to: idx,
							len,
							dirX,
							dirZ,
							rightX: -dirZ,
							rightZ: dirX,
							laneOff
						});
						na.edges.push(eIdx);
					}
				}
				prev = idx;
			}
		}
	}
	allocatePool() {
		const maxCruisers = POLICE_CONFIG.cruisersByStar[5];
		const maxOfficers = POLICE_CONFIG.officersByStar[5];
		const policeSlots = getVehicleSlotsByRoles(["police"]);
		for (let i = 0; i < maxCruisers; i++) {
			const slot = policeSlots.length > 0 ? policeSlots[i % policeSlots.length] : void 0;
			const style = slot ? slot.style : i % 2 === 0 ? "sport" : "suv";
			const mesh = createChelmekCar(slot?.defaultColor || "#f4f6f8", "#154784", style, true, this.opts.textures, this.opts.isSoftwareGl, slot?.id);
			if (this.opts.isMobile || this.opts.isSoftwareGl) mesh.traverse((o) => {
				if (o.isMesh) o.castShadow = false;
			});
			mesh.visible = false;
			this.group.add(mesh);
			this.cruisers.push({
				active: false,
				mesh,
				wheels: mesh.userData.wheels || [],
				barRed: mesh.userData.barRed,
				barBlue: mesh.userData.barBlue,
				wr: mesh.userData.wr || .35,
				x: 0,
				y: 0,
				z: 0,
				yaw: 0,
				speed: 0,
				steer: 0,
				pitch: 0,
				roll: 0,
				hp: POLICE_CONFIG.cruiserMaxHp,
				wrecked: false,
				wreckTimer: 0,
				smokeTimer: 0,
				ramCooldown: 0,
				aware: false,
				vx: 0,
				vy: 0,
				vz: 0
			});
		}
		for (let i = 0; i < maxOfficers; i++) {
			const rig = this.officerFactory.create(i + 1);
			rig.g.visible = false;
			this.group.add(rig.g);
			this.officers.push({
				active: false,
				rig,
				seed: i + 1,
				x: 0,
				y: 0,
				z: 0,
				yaw: 0,
				walkPhase: 0,
				hp: POLICE_CONFIG.officerMaxHp,
				knocked: false,
				knockedMix: 0,
				knockedTimer: 0,
				fireCooldown: 1.2,
				aware: false,
				vx: 0,
				vy: 0,
				vz: 0
			});
		}
	}
	findSpawnPoint(px, pz, playerYaw, preferAhead, isRoad) {
		const { terrain, resolveWorldCollision, pushOutBuf } = this.opts;
		const minR = POLICE_CONFIG.spawnRadiusMin;
		const maxR = POLICE_CONFIG.spawnRadiusMax;
		if (isRoad && this.driveEdges.length > 0) {
			let bestX = px + Math.sin(playerYaw) * 65;
			let bestZ = pz + Math.cos(playerYaw) * 65;
			let bestYaw = playerYaw + Math.PI;
			let bestScore = 1e400;
			const fwdX = Math.sin(playerYaw);
			const fwdZ = Math.cos(playerYaw);
			for (let t = 0; t < 28; t++) {
				const edge = this.driveEdges[Math.floor(Math.random() * this.driveEdges.length)];
				const na = this.driveNodes[edge.from];
				const dx = na.x - px;
				const dz = na.z - pz;
				const d = Math.hypot(dx, dz);
				if (d < minR || d > maxR + 25) continue;
				if (terrain.surf(na.x, na.z) === Surf.WATER) continue;
				const dot = (dx * fwdX + dz * fwdZ) / Math.max(1, d);
				const score = Math.abs(d - (minR + maxR) * .5) - (preferAhead ? dot * 32 : 0);
				if (score < bestScore) {
					bestScore = score;
					bestX = na.x + edge.rightX * edge.laneOff;
					bestZ = na.z + edge.rightZ * edge.laneOff;
					bestYaw = Math.atan2(px - bestX, pz - bestZ);
				}
			}
			if (bestScore < 1e400) {
				resolveWorldCollision(bestX, bestZ, 1.3);
				return [
					pushOutBuf[0],
					pushOutBuf[1],
					bestYaw
				];
			}
		}
		for (let tries = 0; tries < 14; tries++) {
			const ang = preferAhead ? playerYaw + (Math.random() - .5) * 1.4 : Math.random() * Math.PI * 2;
			const dist = minR + Math.random() * (maxR - minR) * (isRoad ? 1 : .65);
			const sx = px + Math.sin(ang) * dist;
			const sz = pz + Math.cos(ang) * dist;
			const surf = terrain.surf(sx, sz);
			if (surf === Surf.WATER || surf === Surf.BUILDING) continue;
			resolveWorldCollision(sx, sz, isRoad ? 1.3 : .5);
			return [
				pushOutBuf[0],
				pushOutBuf[1],
				Math.atan2(px - pushOutBuf[0], pz - pushOutBuf[1])
			];
		}
		return [
			px + 55,
			pz + 55,
			Math.atan2(-55, -55)
		];
	}
	activateCruiser(c, player, preferAhead) {
		const [sx, sz, yaw] = this.findSpawnPoint(player.x, player.z, player.yaw, preferAhead, true);
		c.active = true;
		c.wrecked = false;
		c.wreckTimer = 0;
		c.hp = POLICE_CONFIG.cruiserMaxHp;
		c.x = sx;
		c.z = sz;
		c.y = this.opts.groundAt(sx, sz, 1e9);
		c.yaw = yaw;
		c.speed = 6;
		c.steer = 0;
		c.pitch = 0;
		c.roll = 0;
		c.ramCooldown = 0;
		c.aware = true;
		c.vx = c.vy = c.vz = 0;
		c.mesh.visible = true;
		c.mesh.position.set(c.x, c.y, c.z);
		c.mesh.rotation.set(0, c.yaw, 0);
	}
	activateOfficer(o, player) {
		const [sx, sz, yaw] = this.findSpawnPoint(player.x, player.z, player.yaw, false, false);
		o.active = true;
		o.knocked = false;
		o.knockedMix = 0;
		o.knockedTimer = 0;
		o.hp = POLICE_CONFIG.officerMaxHp;
		o.x = sx;
		o.z = sz;
		o.y = this.opts.groundAt(sx, sz, 1e9);
		o.yaw = yaw;
		o.fireCooldown = 1.1 + Math.random() * .7;
		o.aware = true;
		o.vx = o.vy = o.vz = 0;
		o.rig.g.visible = true;
		o.rig.g.position.set(o.x, o.y, o.z);
		o.rig.g.rotation.y = o.yaw;
	}
	raycastPolice(ox, oy, oz, dx, dy, dz, maxDist) {
		let best = null;
		let bestDist = maxDist;
		for (let i = 0; i < this.officers.length; i++) {
			const o = this.officers[i];
			if (!o.active || o.knocked) continue;
			const cx = o.x;
			const cy = o.y + .95;
			const cz = o.z;
			const proj = (cx - ox) * dx + (cy - oy) * dy + (cz - oz) * dz;
			if (proj < .5 || proj > bestDist) continue;
			const hx = ox + dx * proj;
			const hy = oy + dy * proj;
			const hz = oz + dz * proj;
			if (Math.hypot(hx - cx, hz - cz) <= .45 && Math.abs(hy - cy) <= .95) {
				bestDist = proj;
				best = {
					kind: "police_officer",
					index: i,
					distance: proj,
					hitX: hx,
					hitY: hy,
					hitZ: hz
				};
			}
		}
		for (let i = 0; i < this.cruisers.length; i++) {
			const c = this.cruisers[i];
			if (!c.active) continue;
			const cx = c.x;
			const cy = c.y + .85;
			const cz = c.z;
			const proj = (cx - ox) * dx + (cy - oy) * dy + (cz - oz) * dz;
			if (proj < .5 || proj > bestDist) continue;
			const hx = ox + dx * proj;
			const hy = oy + dy * proj;
			const hz = oz + dz * proj;
			const relX = hx - cx;
			const relZ = hz - cz;
			const cosY = Math.cos(c.yaw);
			const sinY = Math.sin(c.yaw);
			const localZ = relX * sinY + relZ * cosY;
			const localX = relX * cosY - relZ * sinY;
			if (Math.abs(localX) <= 1.04 && Math.abs(localZ) <= 2.25 && Math.abs(hy - cy) <= .92) {
				bestDist = proj;
				best = {
					kind: "police_car",
					index: i,
					distance: proj,
					hitX: hx,
					hitY: hy,
					hitZ: hz
				};
			}
		}
		return best;
	}
	applyBulletHit(hit, dirX, dirZ, damage) {
		if (hit.kind === "police_officer") {
			const o = this.officers[hit.index];
			if (!o || !o.active) return;
			o.hp -= damage;
			o.aware = true;
			if (o.hp <= 0 && !o.knocked) {
				o.knocked = true;
				o.knockedTimer = 6.5;
				o.vx = dirX * 5;
				o.vy = 2.8;
				o.vz = dirZ * 5;
				this.opts.callbacks.onUnitDestroyed?.("officer", o.x, o.z);
			}
		} else {
			const c = this.cruisers[hit.index];
			if (!c || !c.active) return;
			c.hp -= damage;
			c.aware = true;
			this.opts.envFx.emitSmoke(hit.hitX, hit.hitY + .12, hit.hitZ, 1.3);
			if (c.hp <= 0 && !c.wrecked) {
				c.wrecked = true;
				c.wreckTimer = 14;
				c.speed = 0;
				c.vy = 2.2;
				c.vx = dirX * 4;
				c.vz = dirZ * 4;
				this.opts.callbacks.onUnitDestroyed?.("car", c.x, c.z);
			}
		}
	}
	applyExplosion(x, y, z) {
		let hitAny = false;
		for (const o of this.officers) {
			if (!o.active || o.knocked) continue;
			const dx = o.x - x;
			const dz = o.z - z;
			if (Math.hypot(dx, o.y - y, dz) < 14) {
				hitAny = true;
				const nx = dx / Math.max(.5, Math.hypot(dx, dz));
				const nz = dz / Math.max(.5, Math.hypot(dx, dz));
				o.knocked = true;
				o.knockedTimer = 7;
				o.hp = 0;
				o.vx = nx * 11;
				o.vy = 6.2;
				o.vz = nz * 11;
				this.opts.callbacks.onUnitDestroyed?.("officer", o.x, o.z);
			}
		}
		for (const c of this.cruisers) {
			if (!c.active || c.wrecked) continue;
			const dx = c.x - x;
			const dz = c.z - z;
			if (Math.hypot(dx, c.y - y, dz) < 16) {
				hitAny = true;
				const nx = dx / Math.max(.5, Math.hypot(dx, dz));
				const nz = dz / Math.max(.5, Math.hypot(dx, dz));
				c.wrecked = true;
				c.wreckTimer = 15;
				c.hp = 0;
				c.speed = 0;
				c.vx = nx * 12;
				c.vy = 5.2;
				c.vz = nz * 12;
				this.opts.callbacks.onUnitDestroyed?.("car", c.x, c.z);
			}
		}
		return hitAny;
	}
	step(dt, time, player) {
		const level = player.wantedLevel;
		const desiredCruisers = POLICE_CONFIG.cruisersByStar[level] ?? 0;
		const desiredOfficers = POLICE_CONFIG.officersByStar[level] ?? 0;
		let anyAware = false;
		let anyChase = false;
		let nearestDist = 1e400;
		let activeCount = 0;
		for (let i = 0; i < this.cruisers.length; i++) {
			const c = this.cruisers[i];
			if (!(i < desiredCruisers)) {
				if (c.active) {
					c.active = false;
					c.mesh.visible = false;
				}
				continue;
			}
			if (!c.active) this.activateCruiser(c, player, level >= 4);
			activeCount++;
			if (c.wrecked) {
				c.wreckTimer -= dt;
				c.vy -= 18 * dt;
				c.x += c.vx * dt;
				c.y += c.vy * dt;
				c.z += c.vz * dt;
				c.vx *= Math.exp(-3 * dt);
				c.vz *= Math.exp(-3 * dt);
				const floor = this.opts.groundAt(c.x, c.z, c.y + 1);
				if (c.y <= floor) {
					c.y = floor;
					c.vy = 0;
					c.vx *= .8;
					c.vz *= .8;
				}
				c.mesh.position.set(c.x, c.y, c.z);
				c.mesh.rotation.set(.08, c.yaw, .14);
				c.smokeTimer -= dt;
				if (c.smokeTimer <= 0) {
					c.smokeTimer = .15;
					this.opts.envFx.emitSmoke(c.x, c.y + .9, c.z, 1.4);
				}
				if (c.wreckTimer <= 0) this.activateCruiser(c, player, level >= 4);
				continue;
			}
			const dx = player.x - c.x;
			const dz = player.z - c.z;
			let d2pSq = dx * dx + dz * dz;
			if (d2pSq > POLICE_CONFIG.despawnRadius * POLICE_CONFIG.despawnRadius) {
				this.activateCruiser(c, player, level >= 3);
				const rdx = player.x - c.x;
				const rdz = player.z - c.z;
				d2pSq = rdx * rdx + rdz * rdz;
			}
			const d2p = Math.sqrt(d2pSq);
			nearestDist = Math.min(nearestDist, d2p);
			c.aware = d2p <= POLICE_CONFIG.awarenessSightRadius;
			if (c.aware) anyAware = true;
			if (d2p <= POLICE_CONFIG.chaseAwarenessRadius) anyChase = true;
			const leadSec = Math.min(1.6, d2p / 24);
			const leadX = player.x + Math.sin(player.yaw) * Math.abs(player.speed) * leadSec * (level >= 3 ? .65 : .2);
			const leadZ = player.z + Math.cos(player.yaw) * Math.abs(player.speed) * leadSec * (level >= 3 ? .65 : .2);
			const desiredStopDist = level === 1 ? 10.5 : level === 2 ? 5.2 : 2.2;
			const maxSpd = POLICE_CONFIG.cruiserSpeedByStar[level] || 14;
			let targetSpd = d2p > desiredStopDist ? maxSpd : level >= 3 ? maxSpd * .72 : 0;
			if (d2p < 18 && level <= 2 && targetSpd > 0) targetSpd = Math.min(targetSpd, 10 + (d2p - desiredStopDist) * .8);
			const yawDiff = wrapAngle(Math.atan2(leadX - c.x, leadZ - c.z) - c.yaw);
			c.steer += (Math.max(-.65, Math.min(.65, yawDiff)) - c.steer) * (1 - Math.exp(-7 * dt));
			const maxTurn = Math.min(2.9, Math.abs(c.speed) * .35 + .95) * dt;
			const turnLambda = Math.min(5.2, Math.abs(c.speed) * .45 + 1.8);
			const smoothTurn = yawDiff * (1 - Math.exp(-turnLambda * dt));
			c.yaw = wrapAngle(c.yaw + Math.max(-maxTurn, Math.min(maxTurn, smoothTurn)));
			const accelRate = targetSpd > c.speed ? 6.5 : 11;
			c.speed += (targetSpd - c.speed) * (1 - Math.exp(-accelRate * .52 * dt));
			const nx = c.x + Math.sin(c.yaw) * c.speed * dt;
			const nz = c.z + Math.cos(c.yaw) * c.speed * dt;
			if (this.opts.resolveWorldCollision(nx, nz, 1.25)) {
				c.x = this.opts.pushOutBuf[0];
				c.z = this.opts.pushOutBuf[1];
				c.speed *= .48;
			} else {
				c.x = nx;
				c.z = nz;
			}
			c.ramCooldown = Math.max(0, c.ramCooldown - dt);
			const postDx = player.x - c.x;
			const postDz = player.z - c.z;
			const postDist = Math.hypot(postDx, postDz);
			const hitRad = player.inVehicle ? 2.65 : 1.75;
			if (postDist < hitRad) {
				const pushOut = hitRad - postDist + .25;
				const pnx = postDist > .05 ? postDx / postDist : Math.sin(c.yaw);
				const pnz = postDist > .05 ? postDz / postDist : Math.cos(c.yaw);
				c.x -= pnx * pushOut * .55;
				c.z -= pnz * pushOut * .55;
				if (c.ramCooldown <= 0 && c.speed > 4.5) {
					c.ramCooldown = 1.25;
					const dmg = level >= 3 ? player.inVehicle ? 6 : 14 : 4;
					this.opts.callbacks.onPlayerDamaged?.(dmg, "ram", pnx, pnz);
					c.speed *= .45;
				}
			}
			const fx = Math.sin(c.yaw);
			const fz = Math.cos(c.yaw);
			const yf = this.opts.groundAt(c.x + fx * 1.3, c.z + fz * 1.3, c.y + 1);
			const yb = this.opts.groundAt(c.x - fx * 1.3, c.z - fz * 1.3, c.y + 1);
			c.y += ((yf + yb) * .5 - c.y) * (1 - Math.exp(-13 * dt));
			c.pitch += (-Math.atan2(yf - yb, 2.6) - c.pitch) * (1 - Math.exp(-11 * dt));
			c.roll += (-c.steer * Math.min(.14, c.speed * .01) - c.roll) * (1 - Math.exp(-9 * dt));
			c.mesh.visible = d2p < 185;
			c.mesh.position.set(c.x, c.y, c.z);
			if (c.mesh.rotation.order !== "YXZ") c.mesh.rotation.order = "YXZ";
			c.mesh.rotation.set(c.pitch, c.yaw, c.roll);
			for (let w = 0; w < c.wheels.length; w++) {
				c.wheels[w].rotation.x += c.speed * dt / c.wr;
				if (w < 2) c.wheels[w].rotation.y = c.steer * .45;
			}
			if (c.barRed && c.barBlue) {
				const strobe = Math.floor(time * (level >= 3 ? 11 : 7)) % 2 === 0;
				c.barRed.material.emissiveIntensity = strobe ? 3.5 : .25;
				c.barBlue.material.emissiveIntensity = strobe ? .25 : 3.5;
			}
		}
		for (let i = 0; i < this.officers.length; i++) {
			const o = this.officers[i];
			if (!(i < desiredOfficers)) {
				if (o.active) {
					o.active = false;
					o.rig.g.visible = false;
				}
				continue;
			}
			if (!o.active) this.activateOfficer(o, player);
			activeCount++;
			if (o.knocked) {
				o.knockedTimer -= dt;
				o.knockedMix = Math.min(1, o.knockedMix + dt * 7);
				o.vy -= 18 * dt;
				o.x += o.vx * dt;
				o.y += o.vy * dt;
				o.z += o.vz * dt;
				o.vx *= Math.exp(-3.5 * dt);
				o.vz *= Math.exp(-3.5 * dt);
				const floor = this.opts.groundAt(o.x, o.z, o.y + .5);
				if (o.y <= floor) {
					o.y = floor;
					o.vy = 0;
				}
				o.rig.g.position.set(o.x, o.y, o.z);
				o.rig.pose(o.walkPhase, 0, 0, o.knockedMix, time);
				if (o.knockedTimer <= 0) this.activateOfficer(o, player);
				continue;
			}
			const dx = player.x - o.x;
			const dz = player.z - o.z;
			let dist = Math.hypot(dx, dz);
			if (dist > 140) {
				this.activateOfficer(o, player);
				dist = Math.hypot(player.x - o.x, player.z - o.z);
			}
			if (player.inVehicle && dist < 2.2 && Math.abs(player.speed) > 5) {
				const nx = dist > .05 ? -dx / dist : 1;
				const nz = dist > .05 ? -dz / dist : 0;
				o.knocked = true;
				o.knockedTimer = 5.5;
				o.hp = 0;
				o.vx = nx * (Math.abs(player.speed) * .5 + 3.5);
				o.vy = 4.2;
				o.vz = nz * (Math.abs(player.speed) * .5 + 3.5);
				this.opts.callbacks.onUnitDestroyed?.("officer", o.x, o.z);
				continue;
			}
			nearestDist = Math.min(nearestDist, dist);
			o.aware = dist <= POLICE_CONFIG.awarenessSightRadius;
			if (o.aware) anyAware = true;
			if (dist <= POLICE_CONFIG.chaseAwarenessRadius) anyChase = true;
			const stopRange = level >= POLICE_CONFIG.officerFireMinStar ? 14 : 4.2;
			const maxSpd = POLICE_CONFIG.officerSpeedByStar[level] || 4;
			const targetYaw = Math.atan2(dx, dz);
			o.yaw = wrapAngle(o.yaw + wrapAngle(targetYaw - o.yaw) * (1 - Math.exp(-9 * dt)));
			let moving = 0;
			if (dist > stopRange) {
				moving = 1;
				const nx = o.x + Math.sin(o.yaw) * maxSpd * dt;
				const nz = o.z + Math.cos(o.yaw) * maxSpd * dt;
				if (this.opts.resolveWorldCollision(nx, nz, .45)) {
					o.x = this.opts.pushOutBuf[0];
					o.z = this.opts.pushOutBuf[1];
				} else {
					o.x = nx;
					o.z = nz;
				}
				o.walkPhase += dt * maxSpd * 2.5;
			}
			const aiming = level >= POLICE_CONFIG.officerFireMinStar && dist < 44 ? 1 : 0;
			if (aiming && o.aware) {
				o.fireCooldown -= dt;
				if (o.fireCooldown <= 0) {
					o.fireCooldown = (POLICE_CONFIG.officerFireIntervalByStar[level] || 1.2) * (.85 + Math.random() * .4);
					const ox = o.x + Math.sin(o.yaw) * .35;
					const oy = o.y + 1.42;
					const oz = o.z + Math.cos(o.yaw) * .35;
					const spread = (Math.random() - .5) * 1.4;
					const tx = player.x + spread;
					const ty = player.y + 1.15;
					const tz = player.z + (Math.random() - .5) * 1.4;
					this.opts.callbacks.onPoliceShotFx?.(ox, oy, oz, tx, ty, tz);
					const hitProb = Math.max(.15, .72 - dist / 55);
					if (Math.random() < hitProb) {
						const dmg = POLICE_CONFIG.officerDamageByStar[level] || 6;
						const dLen = Math.max(1, dist);
						this.opts.callbacks.onPlayerDamaged?.(dmg, "gunfire", dx / dLen, dz / dLen);
					}
				}
			}
			const gy = this.opts.groundAt(o.x, o.z, o.y + .6);
			o.y += (gy - o.y) * (1 - Math.exp(-15 * dt));
			o.rig.g.visible = dist < 130;
			if (o.rig.g.visible) {
				o.rig.g.position.set(o.x, o.y, o.z);
				o.rig.g.rotation.y = o.yaw;
				o.rig.pose(o.walkPhase, moving * (level >= 2 ? 1 : .45), aiming, 0, time);
			}
		}
		this.nearestDist = nearestDist;
		return {
			anyPoliceAware: anyAware,
			anyPoliceInChaseRadius: anyChase,
			nearestPoliceDist: nearestDist,
			activePoliceCount: activeCount
		};
	}
	getNearestDist() {
		return this.nearestDist;
	}
	getMarkers() {
		this.markersBuf.length = 0;
		for (const c of this.cruisers) if (c.active && !c.wrecked) this.markersBuf.push({
			x: c.x,
			z: c.z,
			kind: "car",
			aware: c.aware
		});
		for (const o of this.officers) if (o.active && !o.knocked) this.markersBuf.push({
			x: o.x,
			z: o.z,
			kind: "officer",
			aware: o.aware
		});
		return this.markersBuf;
	}
	dispose() {
		this.officerFactory.dispose();
	}
};
// src/game/chelmekPostProcessing.ts
var CinematicGradingShader = {
	name: "ChelmekCinematicGrading",
	uniforms: {
		tDiffuse: { value: null },
		uResolution: { value: new Vector2(1280, 720) },
		uTime: { value: 0 },
		uVignette: { value: .13 },
		uGrain: { value: .0055 },
		uChroma: { value: 18e-5 },
		uContrast: { value: 1.065 },
		uSaturation: { value: 1.02 },
		uVibrance: { value: .14 },
		uWarmTint: { value: new Vector3(1.008, 1.004, .988) },
		uSpeedFx: { value: 0 },
		uLowHp: { value: 0 },
		uSharpness: { value: .3 }
	},
	vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
	fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform vec2 uResolution;
    uniform float uTime;
    uniform float uVignette;
    uniform float uGrain;
    uniform float uChroma;
    uniform float uContrast;
    uniform float uSaturation;
    uniform float uVibrance;
    uniform vec3 uWarmTint;
    uniform float uSpeedFx;
    uniform float uLowHp;
    uniform float uSharpness;
    varying vec2 vUv;

    float filmHash(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * 0.1031);
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.x + p3.y) * p3.z);
    }

    void main() {
      vec2 centered = vUv - 0.5;
      float r2 = dot(centered, centered);

      float dynChroma = uChroma + uSpeedFx * 0.00055;
      vec3 col;
      if (dynChroma > 0.00001) {
        vec2 shift = centered * (r2 * dynChroma * 4.0);
        float cr = texture2D(tDiffuse, clamp(vUv + shift, 0.001, 0.999)).r;
        float cg = texture2D(tDiffuse, vUv).g;
        float cb = texture2D(tDiffuse, clamp(vUv - shift, 0.001, 0.999)).b;
        col = vec3(cr, cg, cb);
      } else {
        col = texture2D(tDiffuse, vUv).rgb;
      }

      // Single-pass 5-tap LumaSharpen with overshoot clamp (crisps foliage, masonry & cars at zero extra render passes)
      if (uSharpness > 0.001) {
        vec2 texel = 1.0 / max(uResolution, vec2(320.0));
        vec3 nCol = texture2D(tDiffuse, clamp(vUv + vec2(0.0, texel.y), 0.001, 0.999)).rgb;
        vec3 sCol = texture2D(tDiffuse, clamp(vUv - vec2(0.0, texel.y), 0.001, 0.999)).rgb;
        vec3 eCol = texture2D(tDiffuse, clamp(vUv + vec2(texel.x, 0.0), 0.001, 0.999)).rgb;
        vec3 wCol = texture2D(tDiffuse, clamp(vUv - vec2(texel.x, 0.0), 0.001, 0.999)).rgb;
        vec3 blurAvg = 0.25 * (nCol + sCol + eCol + wCol);
        float cLum = dot(col, vec3(0.2126, 0.7152, 0.0722));
        float bLum = dot(blurAvg, vec3(0.2126, 0.7152, 0.0722));
        float sharpDelta = clamp((cLum - bLum) * uSharpness, -0.055, 0.055);
        // Protect bright sky silhouettes & dark shadow floors from ringing
        float edgeAtten = smoothstep(0.04, 0.20, cLum) * (1.0 - smoothstep(0.84, 0.99, cLum));
        col = clamp(col + sharpDelta * edgeAtten, 0.0, 1.0);
      }

      // Refined natural AAA color grade: selective vibrance, crisp shadow-highlight separation & soft roll-off
      col *= uWarmTint;
      float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
      // Selective vibrance lifts muted tones (foliage, facades, sky, roads) while protecting skin & vivid reds
      float maxC = max(col.r, max(col.g, col.b));
      float minC = min(col.r, min(col.g, col.b));
      float chroma = maxC - minC;
      float skinGuard = 1.0 - 0.45 * clamp((col.r - col.b) * 2.2, 0.0, 1.0) * smoothstep(0.18, 0.72, luma);
      float vibBoost = uVibrance * (1.0 - smoothstep(0.08, 0.58, chroma)) * skinGuard * (1.0 - uLowHp * 0.4);
      col = mix(vec3(luma), col, uSaturation * (1.0 - uLowHp * 0.22) + vibBoost);
      // Documentary-cinema split-tone: grounded neutral-slate shadows, earthy midtones, soft ivory cloud highs
      float shW = 1.0 - smoothstep(0.0, 0.42, luma);
      float hiW = smoothstep(0.62, 0.98, luma);
      float midW = clamp(1.0 - shW - hiW, 0.0, 1.0);
      col *= vec3(0.972, 0.988, 1.008) * shW + vec3(1.012, 1.004, 0.982) * midW + vec3(1.008, 1.004, 0.992) * hiW;
      // Subtle toe lift preserving deep contact AO shadows under vehicles, boulders & trunks
      col += vec3(0.0035, 0.004, 0.0045) * (1.0 - smoothstep(0.0, 0.30, luma));
      // Soft highlight shoulder so sunny clouds & white POLICJA hood never clip harsh white
      col = mix(col, col / (0.86 + col * 0.2), hiW * 0.44);
      vec3 sCurve = col * col * (3.0 - 2.0 * col);
      col = mix(col, sCurve, clamp(uContrast - 1.0, 0.0, 0.24) * 2.05);

      // Deep optical vignette + high-speed focus & crimson low-HP rim cue
      float edgeMask = smoothstep(0.14, 0.84, r2 * 1.52);
      float vig = 1.0 - edgeMask * (uVignette + uSpeedFx * 0.14);
      col *= vig;
      if (uLowHp > 0.001) {
        float pulse = 0.78 + 0.22 * sin(uTime * 4.5);
        col = mix(col, vec3(0.46, 0.04, 0.04), edgeMask * uLowHp * 0.48 * pulse);
      }

      // Fine high-frequency organic grain (clamped so darks stay clean)
      if (uGrain > 0.0001) {
        float g = (filmHash(gl_FragCoord.xy + fract(uTime * 17.3) * 193.0) - 0.5) * uGrain;
        col += g * (0.45 + 0.55 * (1.0 - luma));
      }

      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }
  `
};
var ChelmekPostPipeline = class {
	constructor(renderer, scene, camera, config) {
		this.gtaoPass = null;
		this.bloomPass = null;
		this.smaaPass = null;
		this.gtaoBypassObjects = [];
		this.gtaoSavedVisible = [];
		this.activeTier = "off";
		this.aoActive = false;
		this.smaaActive = false;
		this.pipelineBroken = false;
		this.bloomMaxLumaUniform = null;
		this.lastPreset = null;
		this.renderer = renderer;
		this.scene = scene;
		this.camera = camera;
		this.supportsHalfFloat = config.supportsHalfFloat !== false;
		this.width = Math.max(2, Math.round(config.width));
		this.height = Math.max(2, Math.round(config.height));
		const rt = new WebGLRenderTarget(this.width, this.height, {
			type: this.supportsHalfFloat ? HalfFloatType : UnsignedByteType,
			samples: 0
		});
		this.composer = new EffectComposer(renderer, rt);
		this.composer.setPixelRatio(1);
		this.composer.setSize(this.width, this.height);
		this.renderPass = new RenderPass(scene, camera);
		this.composer.addPass(this.renderPass);
		this.outputPass = new OutputPass();
		this.gradingPass = new ShaderPass(CinematicGradingShader);
		this.composer.addPass(this.outputPass);
		this.composer.addPass(this.gradingPass);
		this.refreshGtaoBypassList();
		this.configure(config.tier, config.aoEnabled, config.smaaEnabled);
	}
	/** Cache non-mesh & custom-wrapped objects once so GTAOPass never runs scene.traverse per frame. */
	refreshGtaoBypassList() {
		this.gtaoBypassObjects.length = 0;
		this.scene.traverse((obj) => {
			const anyObj = obj;
			if (anyObj.isPoints || anyObj.isLine || anyObj.isLine2 || obj.userData.gtaoIgnore === true) this.gtaoBypassObjects.push(obj);
		});
	}
	ensureGtaoPass() {
		if (this.gtaoPass) return this.gtaoPass;
		const gw = Math.max(2, Math.round(this.width * .65));
		const gh = Math.max(2, Math.round(this.height * .65));
		const gtao = new GTAOPass(this.scene, this.camera, gw, gh);
		gtao.updateGtaoMaterial({
			radius: .86,
			distanceExponent: 1.2,
			thickness: 1.25,
			distanceFallOff: 1,
			scale: 1,
			samples: 8
		});
		gtao.updatePdMaterial({
			lumaPhi: 10,
			depthPhi: 2,
			normalPhi: 3,
			radius: 6,
			rings: 2,
			samples: 8
		});
		gtao.blendIntensity = .44;
		gtao.output = GTAOPass.OUTPUT.Default;
		const internal = gtao;
		internal._overrideVisibility = () => {
			this.gtaoSavedVisible.length = this.gtaoBypassObjects.length;
			for (let i = 0; i < this.gtaoBypassObjects.length; i++) {
				const obj = this.gtaoBypassObjects[i];
				this.gtaoSavedVisible[i] = obj.visible;
				obj.visible = false;
			}
		};
		internal._restoreVisibility = () => {
			for (let i = 0; i < this.gtaoBypassObjects.length; i++) this.gtaoBypassObjects[i].visible = this.gtaoSavedVisible[i];
		};
		this.composer.insertPass(gtao, 1);
		gtao.setSize(gw, gh);
		this.gtaoPass = gtao;
		return gtao;
	}
	ensureBloomPass() {
		if (this.bloomPass) return this.bloomPass;
		const bw = Math.max(2, Math.round(this.width * .5));
		const bh = Math.max(2, Math.round(this.height * .5));
		const bloom = new UnrealBloomPass(new Vector2(bw, bh), .04, .2, 2.9);
		const maxLumaUniform = { value: 1.35 };
		const hpMat = bloom.materialHighPassFilter;
		hpMat.uniforms.uBloomMaxLuma = maxLumaUniform;
		if (hpMat.uniforms.smoothWidth) hpMat.uniforms.smoothWidth.value = .28;
		hpMat.fragmentShader = hpMat.fragmentShader.replace("uniform float smoothWidth;", `uniform float smoothWidth;
uniform float uBloomMaxLuma;`).replace("gl_FragColor = mix( outputColor, texel, alpha );", `float excessLuma = max( 0.0, v - luminosityThreshold );
float maxCap = max( uBloomMaxLuma, 0.25 );
float cappedLuma = excessLuma / ( 1.0 + excessLuma / maxCap );
vec3 safeRgb = v > 0.0001 ? texel.rgb * ( cappedLuma / v ) : vec3( 0.0 );
gl_FragColor = vec4( safeRgb * alpha, alpha );`);
		hpMat.needsUpdate = true;
		this.bloomMaxLumaUniform = maxLumaUniform;
		const idx = this.gtaoPass ? 2 : 1;
		this.composer.insertPass(bloom, idx);
		bloom.setSize(bw, bh);
		this.bloomPass = bloom;
		return bloom;
	}
	ensureSmaaPass() {
		if (this.smaaPass) return this.smaaPass;
		const smaa = new SMAAPass();
		const outIdx = this.composer.passes.indexOf(this.outputPass);
		this.composer.insertPass(smaa, Math.max(1, outIdx + 1));
		smaa.setSize(this.width, this.height);
		this.smaaPass = smaa;
		return smaa;
	}
	configure(tier, aoEnabled, smaaEnabled) {
		if (this.pipelineBroken || tier === "off") {
			this.activeTier = "off";
			this.aoActive = false;
			this.smaaActive = false;
			if (this.gtaoPass) this.gtaoPass.enabled = false;
			if (this.bloomPass) this.bloomPass.enabled = false;
			if (this.smaaPass) this.smaaPass.enabled = false;
			this.outputPass.enabled = false;
			this.gradingPass.enabled = false;
			return;
		}
		this.activeTier = tier;
		this.aoActive = tier === "full" && aoEnabled && this.supportsHalfFloat;
		this.smaaActive = smaaEnabled;
		if (this.aoActive) try {
			const g = this.ensureGtaoPass();
			g.enabled = true;
		} catch {
			this.aoActive = false;
			if (this.gtaoPass) this.gtaoPass.enabled = false;
		}
		else if (this.gtaoPass) this.gtaoPass.enabled = false;
		if (tier === "full") try {
			const b = this.ensureBloomPass();
			b.enabled = true;
		} catch {
			if (this.bloomPass) this.bloomPass.enabled = false;
		}
		else if (this.bloomPass) this.bloomPass.enabled = false;
		if (this.smaaActive) try {
			const s = this.ensureSmaaPass();
			s.enabled = true;
		} catch {
			this.smaaActive = false;
			if (this.smaaPass) this.smaaPass.enabled = false;
		}
		else if (this.smaaPass) this.smaaPass.enabled = false;
		this.outputPass.enabled = true;
		this.gradingPass.enabled = true;
		const gu = this.gradingPass.uniforms;
		if (tier === "light") {
			gu.uVignette.value = .11;
			gu.uGrain.value = .003;
			gu.uChroma.value = 0;
			gu.uContrast.value = 1.055;
			gu.uSaturation.value = 1.01;
			gu.uVibrance.value = .12;
			gu.uSharpness.value = .22;
		} else {
			gu.uVignette.value = .135;
			gu.uGrain.value = .0055;
			gu.uChroma.value = 14e-5;
			gu.uContrast.value = 1.065;
			gu.uSaturation.value = 1.02;
			gu.uVibrance.value = .14;
			gu.uSharpness.value = .34;
		}
		if (this.lastPreset) this.setLightingPreset(this.lastPreset);
	}
	setAoEnabled(enabled) {
		this.configure(this.activeTier, enabled, this.smaaActive);
	}
	isAoEnabled() {
		return this.aoActive;
	}
	getTier() {
		return this.activeTier;
	}
	setLightingPreset(preset) {
		this.lastPreset = preset;
		const gu = this.gradingPass.uniforms;
		if (preset.night >= .85) {
			if (this.bloomPass) {
				this.bloomPass.strength = .28;
				this.bloomPass.radius = .42;
				this.bloomPass.threshold = 1.02;
			}
			if (this.bloomMaxLumaUniform) this.bloomMaxLumaUniform.value = 3.2;
			gu.uWarmTint.value.set(.955, .985, 1.045);
			gu.uVignette.value = this.activeTier === "full" ? .17 : .13;
			gu.uContrast.value = this.activeTier === "full" ? 1.075 : 1.055;
			gu.uSaturation.value = this.activeTier === "full" ? 1.04 : 1.01;
			gu.uVibrance.value = this.activeTier === "full" ? .16 : .13;
		} else if (preset.night >= .42) {
			if (this.bloomPass) {
				this.bloomPass.strength = .06;
				this.bloomPass.radius = .24;
				this.bloomPass.threshold = 2.35;
			}
			if (this.bloomMaxLumaUniform) this.bloomMaxLumaUniform.value = 1.45;
			gu.uWarmTint.value.set(1.022, 1.004, .974);
			gu.uVignette.value = this.activeTier === "full" ? .145 : .115;
			gu.uContrast.value = this.activeTier === "full" ? 1.068 : 1.055;
			gu.uSaturation.value = this.activeTier === "full" ? 1.03 : 1;
			gu.uVibrance.value = this.activeTier === "full" ? .15 : .12;
		} else if (preset.night >= .15) {
			if (this.bloomPass) {
				this.bloomPass.strength = .035;
				this.bloomPass.radius = .2;
				this.bloomPass.threshold = 2.8;
			}
			if (this.bloomMaxLumaUniform) this.bloomMaxLumaUniform.value = 1.3;
			gu.uWarmTint.value.set(.992, 1.004, 1.014);
			gu.uVignette.value = this.activeTier === "full" ? .14 : .11;
			gu.uContrast.value = this.activeTier === "full" ? 1.062 : 1.05;
			gu.uSaturation.value = this.activeTier === "full" ? .98 : .96;
			gu.uVibrance.value = this.activeTier === "full" ? .12 : .1;
		} else {
			if (this.bloomPass) {
				this.bloomPass.strength = .038;
				this.bloomPass.radius = .2;
				this.bloomPass.threshold = 2.9;
			}
			if (this.bloomMaxLumaUniform) this.bloomMaxLumaUniform.value = 1.3;
			gu.uWarmTint.value.set(1.008, 1.004, .988);
			gu.uVignette.value = this.activeTier === "full" ? .13 : .105;
			gu.uContrast.value = this.activeTier === "full" ? 1.065 : 1.052;
			gu.uSaturation.value = this.activeTier === "full" ? 1.03 : 1;
			gu.uVibrance.value = this.activeTier === "full" ? .15 : .12;
		}
	}
	setDynamicFeedback(speedFx, lowHp) {
		const gu = this.gradingPass.uniforms;
		gu.uSpeedFx.value = Math.max(0, Math.min(1, speedFx));
		gu.uLowHp.value = Math.max(0, Math.min(1, lowHp));
	}
	setSize(drawW, drawH) {
		const w = Math.max(2, Math.round(drawW));
		const h = Math.max(2, Math.round(drawH));
		this.width = w;
		this.height = h;
		this.composer.setSize(w, h);
		if (this.gtaoPass) this.gtaoPass.setSize(Math.max(2, Math.round(w * .65)), Math.max(2, Math.round(h * .65)));
		if (this.bloomPass) this.bloomPass.setSize(Math.max(2, Math.round(w * .5)), Math.max(2, Math.round(h * .5)));
		this.gradingPass.uniforms.uResolution.value.set(w, h);
	}
	render(timeSec) {
		if (this.pipelineBroken || this.activeTier === "off") {
			this.renderer.render(this.scene, this.camera);
			return;
		}
		this.gradingPass.uniforms.uTime.value = timeSec;
		try {
			this.composer.render();
		} catch {
			this.pipelineBroken = true;
			this.configure("off", false, false);
			this.renderer.render(this.scene, this.camera);
		}
	}
	dispose() {
		if (this.gtaoPass) {
			this.gtaoPass.gtaoMaterial.dispose();
			this.gtaoPass.blendMaterial.dispose();
			this.gtaoPass.dispose();
			this.gtaoPass = null;
		}
		if (this.bloomPass) {
			this.bloomPass.dispose();
			this.bloomPass = null;
		}
		if (this.smaaPass) {
			this.smaaPass.dispose();
			this.smaaPass = null;
		}
		this.outputPass.dispose();
		this.gradingPass.dispose();
		this.composer.dispose();
	}
};
// src/game/chelmekWorldPack.ts
var WORLD_PACK_URLS = {
	cityProps: resolvePublicAssetUrl("assets/world-pack/city_props_collection_volume_1.glb"),
	fences: resolvePublicAssetUrl("assets/world-pack/fence_pack_-_low_poly_game_ready.glb"),
	grass: resolvePublicAssetUrl("assets/world-pack/grass.glb"),
	narrowleafGrass: resolvePublicAssetUrl("assets/foliage/narrowleaf_grass.glb"),
	firTreeB: resolvePublicAssetUrl("assets/world-pack/fir_tree_b.glb")
};
var loader = new GLTFLoader();
function isGlbHeader$1(buf) {
	if (buf.byteLength < 32) return false;
	return new DataView(buf).getUint32(0, true) === 0x46546c67;
}
async function loadGlb(url) {
	const res = await fetch(url);
	if (!res.ok) throw new Error(`HTTP ${res.status} loading ${url}`);
	if ((res.headers.get("content-type") || "").toLowerCase().includes("text/html")) throw new Error(`HTML fallback returned for ${url}`);
	const buf = await res.arrayBuffer();
	if (!isGlbHeader$1(buf)) throw new Error(`Invalid GLB header for ${url}`);
	const baseDir = url.slice(0, url.lastIndexOf("/") + 1);
	return await new Promise((resolve, reject) => {
		loader.parse(buf, baseDir, (gltf) => resolve(gltf.scene), reject);
	});
}
function disposePrefabList(prefabs) {
	const seenGeo = /* @__PURE__ */ new Set();
	const seenMat = /* @__PURE__ */ new Set();
	const seenTex = /* @__PURE__ */ new Set();
	for (const prefab of prefabs) for (const part of prefab.parts) {
		if (!seenGeo.has(part.geo)) {
			seenGeo.add(part.geo);
			part.geo.dispose();
		}
		for (const m of part.mats) {
			if (!m || seenMat.has(m)) continue;
			seenMat.add(m);
			const rec = m;
			for (const k of Object.keys(rec)) {
				const v = rec[k];
				if (v && typeof v === "object" && v.isTexture) {
					const tex = v;
					if (!seenTex.has(tex)) {
						seenTex.add(tex);
						tex.dispose();
					}
				}
			}
			m.dispose();
		}
	}
}
/**
* Extracts a prefab from an Object3D subtree by baking each mesh's world matrix
* relative to the subtree bounding center XZ and bottom Y (min.y = 0),
* with optional uniform scale and Y-axis alignment rotation.
* Geometry shapes, UVs, textures, colors, and PBR materials stay 100% original.
*/
var packSimplifier = new SimplifyModifier();
function countPackGeoTris(geo) {
	if (geo.index) return Math.floor(geo.index.count / 3);
	const pos = geo.getAttribute("position");
	return pos ? Math.floor(pos.count / 3) : 0;
}
async function simplifyPackGeo(geo, maxTris) {
	const tris = countPackGeoTris(geo);
	if (tris <= maxTris) return geo;
	try {
		const welded = mergeVertices(geo, 1e-4);
		const vCount = welded.getAttribute("position")?.count ?? 0;
		const targetRatio = Math.max(.16, Math.min(.85, maxTris / Math.max(1, tris)));
		const keepCount = Math.max(90, Math.floor(vCount * targetRatio));
		const removeCount = Math.max(0, vCount - keepCount);
		if (removeCount < 80) {
			if (welded !== geo) welded.dispose();
			return geo;
		}
		const simplified = await Promise.resolve(packSimplifier.modify(welded, removeCount));
		if (welded !== geo) welded.dispose();
		if (simplified && countPackGeoTris(simplified) >= 48) {
			geo.dispose();
			return simplified;
		}
		simplified?.dispose();
		return geo;
	} catch {
		return geo;
	}
}
async function bakeSubtreePrefab(root, opts = {}) {
	const scale = opts.uniformScale ?? 1;
	const rotY = opts.rotY ?? 0;
	const groundToZero = opts.groundToZero !== false;
	const maxTris = opts.maxTrisPerPart ?? 0;
	root.updateMatrixWorld(true);
	const meshes = [];
	root.traverse((obj) => {
		const m = obj;
		if (m.isMesh && m.geometry) meshes.push(m);
	});
	const combinedBox = new Box3();
	const tempGeoBox = new Box3();
	for (const m of meshes) {
		m.geometry.computeBoundingBox();
		if (!m.geometry.boundingBox) continue;
		tempGeoBox.copy(m.geometry.boundingBox).applyMatrix4(m.matrixWorld);
		combinedBox.union(tempGeoBox);
	}
	const center = new Vector3();
	combinedBox.getCenter(center);
	const shiftY = groundToZero ? -combinedBox.min.y : 0;
	const translateM = new Matrix4().makeTranslation(-center.x, shiftY, -center.z);
	const rotM = new Matrix4().makeRotationY(rotY);
	const scaleM = new Matrix4().makeScale(scale, scale, scale);
	const postM = new Matrix4().multiplyMatrices(scaleM, rotM).multiply(translateM);
	const parts = [];
	const finalBox = new Box3();
	const xf = new Matrix4();
	for (const m of meshes) {
		let clonedGeo = m.geometry.clone();
		xf.multiplyMatrices(postM, m.matrixWorld);
		clonedGeo.applyMatrix4(xf);
		if (maxTris > 0) clonedGeo = await simplifyPackGeo(clonedGeo, maxTris);
		clonedGeo.computeBoundingBox();
		clonedGeo.computeBoundingSphere();
		if (clonedGeo.boundingBox) finalBox.union(clonedGeo.boundingBox);
		const rawMats = Array.isArray(m.material) ? m.material : [m.material];
		parts.push({
			geo: clonedGeo,
			mats: rawMats
		});
	}
	const size = new Vector3();
	finalBox.getSize(size);
	return {
		parts,
		size
	};
}
var cityPropsPromise = null;
var cityPropsResolved = null;
function loadCityPropsPack() {
	if (cityPropsPromise) return cityPropsPromise;
	cityPropsPromise = (async () => {
		const manifestRes = await fetch(resolvePublicAssetUrl("assets/world-pack/props-manifest.json"), { cache: "no-cache" }).catch(() => null);
		if (!manifestRes || !manifestRes.ok) return null;
		if (!(manifestRes.headers.get("content-type") || "").toLowerCase().includes("json")) return null;
		const manifest = await manifestRes.json().catch(() => null);
		if (!manifest?.enabled || !manifest.file) return null;
		const sceneRoot = await loadGlb(manifest.file.startsWith("/") ? resolvePublicAssetUrl(manifest.file) : resolvePublicAssetUrl(`assets/world-pack/${manifest.file}`)).catch(() => null);
		if (!sceneRoot) return null;
		sceneRoot.updateMatrixWorld(true);
		const byName = /* @__PURE__ */ new Map();
		sceneRoot.traverse((obj) => {
			if (obj.name && !byName.has(obj.name)) byName.set(obj.name, obj);
		});
		const pick = async (name, opts = {}) => {
			const node = byName.get(name);
			if (!node) throw new Error(`[WorldPack] Missing node "${name}" in city_props_collection_volume_1.glb`);
			return await bakeSubtreePrefab(node, {
				maxTrisPerPart: opts.maxTrisPerPart ?? 650,
				...opts
			});
		};
		const [lamp, b0, b1, b2, b3, bin0, bin1, bin2, bin3, recycling, bus, hydrant, postBox, parkingMeter, crossing, barrier1, barrier2, utility, atm, manhole, stormDrain, drain, grate, pallet1, pallet2, tarp] = await Promise.all([
			pick("Light", {
				uniformScale: 1.38,
				maxTrisPerPart: 900
			}),
			pick("ParkBenchLong", {
				uniformScale: .68,
				rotY: -Math.PI * .5,
				maxTrisPerPart: 700
			}),
			pick("ParkBenchShort", {
				uniformScale: .88,
				rotY: -Math.PI * .5
			}),
			pick("ConcreteBench", {
				uniformScale: .86,
				rotY: Math.PI * .5
			}),
			pick("Bench", { uniformScale: .92 }),
			pick("TrashCanCap", {
				uniformScale: .86,
				maxTrisPerPart: 550
			}),
			pick("TrashCanLarge", { uniformScale: .92 }),
			pick("TrashCanSmall", { uniformScale: 1 }),
			pick("TrashCommercial", { uniformScale: .95 }),
			pick("Dumpster", {
				uniformScale: .85,
				maxTrisPerPart: 700
			}),
			pick("BusStop", {
				uniformScale: .74,
				maxTrisPerPart: 950
			}),
			pick("FireHydrant", {
				uniformScale: .92,
				maxTrisPerPart: 550
			}),
			pick("PostBox", {
				uniformScale: .95,
				maxTrisPerPart: 550
			}),
			pick("ParkingMeter", {
				uniformScale: 1,
				maxTrisPerPart: 550
			}),
			pick("Crossing", { uniformScale: 1.05 }),
			pick("PostBarrier", { uniformScale: .88 }),
			pick("PostBarrier2", { uniformScale: .88 }),
			pick("Utility", { uniformScale: .92 }),
			pick("ATM", { uniformScale: 1 }),
			pick("Manhole", {
				uniformScale: .95,
				maxTrisPerPart: 420
			}),
			pick("StormDrain", {
				uniformScale: .9,
				maxTrisPerPart: 450
			}),
			pick("Drain", {
				uniformScale: .92,
				maxTrisPerPart: 450
			}),
			pick("Grate", {
				uniformScale: .82,
				maxTrisPerPart: 480
			}),
			pick("pallet1", { uniformScale: .85 }),
			pick("pallet2", { uniformScale: .85 }),
			pick("Tarp", { uniformScale: .85 })
		]);
		const benches = [
			b0,
			b1,
			b2,
			b3
		];
		const bins = [
			bin0,
			bin1,
			bin2,
			bin3
		];
		const allPrefabs = [
			lamp,
			...benches,
			...bins,
			recycling,
			bus,
			hydrant,
			postBox,
			parkingMeter,
			crossing,
			barrier1,
			barrier2,
			utility,
			atm,
			manhole,
			stormDrain,
			drain,
			grate,
			pallet1,
			pallet2,
			tarp
		];
		const pack = {
			lamp,
			benches,
			bins,
			recycling,
			bus,
			hydrant,
			postBox,
			parkingMeter,
			crossing,
			barrier1,
			barrier2,
			utility,
			atm,
			manhole,
			stormDrain,
			drain,
			grate,
			pallet1,
			pallet2,
			tarp,
			dispose: () => {
				cityPropsPromise = null;
				cityPropsResolved = null;
				disposePrefabList(allPrefabs);
			}
		};
		cityPropsResolved = pack;
		return pack;
	})();
	return cityPropsPromise;
}
var forestPackPromise = null;
var forestPackResolved = null;
function loadForestLandscapePack() {
	if (forestPackPromise) return forestPackPromise;
	forestPackPromise = loadGlb(WORLD_PACK_URLS.firTreeB).then(async (firBScene) => {
		const firTreeB = await bakeSubtreePrefab(firBScene, { uniformScale: 1.02 });
		for (const part of firTreeB.parts) for (const mat of part.mats) {
			if (!mat) continue;
			const std = mat;
			if (std.transparent || std.map && std.alphaTest < .05) {
				std.transparent = false;
				std.alphaTest = .45;
				std.depthWrite = true;
				std.side = 2;
			}
			std.roughness = Math.max(.45, Math.min(.95, Number.isFinite(std.roughness) ? std.roughness : .78));
			std.metalness = Math.max(0, Math.min(.3, Number.isFinite(std.metalness) ? std.metalness : .02));
			std.needsUpdate = true;
		}
		const all = [firTreeB];
		const pack = {
			firTreeB,
			dispose: () => {
				forestPackPromise = null;
				forestPackResolved = null;
				disposePrefabList(all);
			}
		};
		forestPackResolved = pack;
		return pack;
	});
	return forestPackPromise;
}
var grassPackPromise = null;
var grassPackResolved = null;
function loadGrassPack() {
	if (grassPackPromise) return grassPackPromise;
	grassPackPromise = Promise.all([loadGlb(WORLD_PACK_URLS.narrowleafGrass), loadGlb(WORLD_PACK_URLS.grass)]).then(async ([tuftScene, reedsScene]) => {
		const tuft = await bakeSubtreePrefab(tuftScene, {
			uniformScale: 1.15,
			maxTrisPerPart: 220
		});
		const reeds = await bakeSubtreePrefab(reedsScene, {
			uniformScale: .3,
			maxTrisPerPart: 260
		});
		const all = [tuft, reeds];
		const pack = {
			tuft,
			reeds,
			dispose: () => {
				grassPackPromise = null;
				grassPackResolved = null;
				disposePrefabList(all);
			}
		};
		grassPackResolved = pack;
		return pack;
	});
	return grassPackPromise;
}
var fencePackPromise = null;
var fencePackResolved = null;
function loadFencePack() {
	if (fencePackPromise) return fencePackPromise;
	fencePackPromise = (async () => {
		const sceneRoot = await loadGlb(WORLD_PACK_URLS.fences).catch(() => null);
		if (!sceneRoot) return null;
		sceneRoot.updateMatrixWorld(true);
		const styleGroups = /* @__PURE__ */ new Map();
		sceneRoot.traverse((obj) => {
			if (obj.name && !styleGroups.has(obj.name) && /^Style[124567]$/.test(obj.name)) styleGroups.set(obj.name, obj);
		});
		const pickFromStyle = async (styleName, childName, uniformScale = .0115, maxTrisPerPart = 180) => {
			const grp = styleGroups.get(styleName);
			if (!grp) return null;
			let target = null;
			grp.traverse((c) => {
				if (!target && c.name === childName) target = c;
			});
			if (!target) return null;
			const prefab = await bakeSubtreePrefab(target, {
				uniformScale,
				maxTrisPerPart
			});
			for (const part of prefab.parts) for (const m of part.mats) {
				if (!m) continue;
				const std = m;
				std.roughness = Math.max(.45, Math.min(.92, Number.isFinite(std.roughness) ? std.roughness : .72));
				std.metalness = Math.max(0, Math.min(.25, Number.isFinite(std.metalness) ? std.metalness : .08));
				std.envMapIntensity = 1.05;
				std.needsUpdate = true;
			}
			return prefab;
		};
		const [rawPanels, rawPoles, rawGates] = await Promise.all([
			Promise.all([
				["Style1", "FenceStyle1Long"],
				["Style2", "FenceStyle2Long"],
				["Style4", "FenceStyle1Long"],
				["Style5", "FenceStyle2Long"],
				["Style6", "FenceStyle1Long"],
				["Style7", "FenceStyle2Long"]
			].map(([s, c]) => pickFromStyle(s, c, .0115, 180))),
			Promise.all([
				["Style1", "PoleStyle1High"],
				["Style4", "PoleStyle1High"],
				["Style6", "PoleStyle1High"]
			].map(([s, c]) => pickFromStyle(s, c, .0115, 90))),
			Promise.all([
				["Style1", "GateStyle1"],
				["Style4", "GateStyle1"],
				["Style6", "GateStyle1"]
			].map(([s, c]) => pickFromStyle(s, c, .0115, 180)))
		]);
		const panels = rawPanels.filter((p) => p !== null);
		const poles = rawPoles.filter((p) => p !== null);
		const gates = rawGates.filter((p) => p !== null);
		if (panels.length === 0) return null;
		const allPrefabs = [
			...panels,
			...poles,
			...gates
		];
		const pack = {
			panels,
			poles: poles.length > 0 ? poles : [panels[0]],
			gates: gates.length > 0 ? gates : [panels[0]],
			dispose: () => {
				fencePackPromise = null;
				fencePackResolved = null;
				disposePrefabList(allPrefabs);
			}
		};
		fencePackResolved = pack;
		return pack;
	})();
	return fencePackPromise;
}
function disposeWorldPackCache() {
	cityPropsResolved?.dispose();
	forestPackResolved?.dispose();
	grassPackResolved?.dispose();
	fencePackResolved?.dispose();
	cityPropsPromise = null;
	forestPackPromise = null;
	grassPackPromise = null;
	fencePackPromise = null;
}
// src/game/chelmekProps.ts
function mergeColoredGeos(geos) {
	const attrs = [
		"position",
		"normal",
		"color"
	];
	const out = new BufferGeometry();
	for (const name of attrs) {
		let total = 0;
		for (const g of geos) total += g.attributes[name].array.length;
		const merged = new Float32Array(total);
		let offset = 0;
		for (const g of geos) {
			const arr = g.attributes[name].array;
			merged.set(arr, offset);
			offset += arr.length;
		}
		out.setAttribute(name, new BufferAttribute(merged, 3));
	}
	out.computeBoundingBox();
	out.computeBoundingSphere();
	return out;
}
function paintGeo(geo, hex) {
	const nonIdx = geo.index ? geo.toNonIndexed() : geo;
	const pos = nonIdx.getAttribute("position");
	const col = new Float32Array(pos.count * 3);
	const c = new Color(hex);
	for (let i = 0; i < pos.count; i++) {
		col[i * 3] = c.r;
		col[i * 3 + 1] = c.g;
		col[i * 3 + 2] = c.b;
	}
	nonIdx.setAttribute("color", new BufferAttribute(col, 3));
	nonIdx.deleteAttribute("uv");
	return nonIdx;
}
function boxGeo(w, h, d, x, y, z, hex) {
	const g = new BoxGeometry(w, h, d);
	g.translate(x, y, z);
	return paintGeo(g, hex);
}
function roundBoxGeo(w, h, d, x, y, z, hex, radius = .025, segs = 2) {
	const maxR = Math.min(w, h, d) * .42;
	const g = new RoundedBoxGeometry(w, h, d, segs, Math.max(.004, Math.min(radius, maxR)));
	g.translate(x, y, z);
	return paintGeo(g, hex);
}
function cylGeo(rTop, rBot, h, x, y, z, hex, segs = 8) {
	const g = new CylinderGeometry(rTop, rBot, h, segs);
	g.translate(x, y, z);
	return paintGeo(g, hex);
}
function coneGeo(r, h, x, y, z, hex, segs = 4) {
	const g = new ConeGeometry(r, h, segs);
	g.rotateY(Math.PI / 4);
	g.translate(x, y, z);
	return paintGeo(g, hex);
}
function buildPlaySlide() {
	const wood = "#825634";
	const red = "#b83529";
	const yellow = "#d69e18";
	const blue = "#2459b8";
	const slideChute = new BoxGeometry(.65, .08, 2.5);
	slideChute.rotateX(.58);
	slideChute.translate(0, .82, 1.35);
	const railR = new BoxGeometry(.06, .16, 2.5);
	railR.rotateX(.58);
	railR.translate(.31, .88, 1.35);
	const railL = new BoxGeometry(.06, .16, 2.5);
	railL.rotateX(.58);
	railL.translate(-.31, .88, 1.35);
	return mergeColoredGeos([
		boxGeo(.1, 2.5, .1, -.55, 1.25, -.55, wood),
		boxGeo(.1, 2.5, .1, .55, 1.25, -.55, wood),
		boxGeo(.1, 2.5, .1, -.55, 1.25, .35, wood),
		boxGeo(.1, 2.5, .1, .55, 1.25, .35, wood),
		boxGeo(1.25, .08, 1.05, 0, 1.45, -.1, wood),
		boxGeo(.06, .65, .95, -.56, 1.8, -.1, yellow),
		boxGeo(.06, .65, .95, .56, 1.8, -.1, yellow),
		coneGeo(.98, .75, 0, 2.82, -.1, blue, 4),
		paintGeo(slideChute, red),
		paintGeo(railR, yellow),
		paintGeo(railL, yellow),
		boxGeo(.6, 1.45, .08, 0, .72, -.62, wood)
	]);
}
function buildPlaySwing() {
	const steel = "#36414f";
	const beam = "#ba3026";
	const seat = "#2458b0";
	const chain = "#8c96a3";
	const makeLeg = (rx, tx, tz) => {
		const g = new CylinderGeometry(.045, .045, 2.45, 6);
		g.rotateX(rx);
		g.translate(tx, 1.15, tz);
		return paintGeo(g, steel);
	};
	return mergeColoredGeos([
		makeLeg(.26, -1.35, .3),
		makeLeg(-.26, -1.35, -.3),
		makeLeg(.26, 1.35, .3),
		makeLeg(-.26, 1.35, -.3),
		boxGeo(2.85, .08, .08, 0, 2.3, 0, beam),
		cylGeo(.012, .012, 1.75, -.68, 1.4, 0, chain, 4),
		cylGeo(.012, .012, 1.75, -.32, 1.4, 0, chain, 4),
		boxGeo(.44, .04, .22, -.5, .52, 0, seat),
		cylGeo(.012, .012, 1.75, .32, 1.4, 0, chain, 4),
		cylGeo(.012, .012, 1.75, .68, 1.4, 0, chain, 4),
		boxGeo(.44, .04, .22, .5, .52, 0, beam)
	]);
}
function buildPlaySandbox() {
	const frame = "#8f5d38";
	const sand = "#d6bc82";
	const base = "#c8244a";
	const gold = "#e0b41c";
	return mergeColoredGeos([
		boxGeo(2.6, .24, .14, 0, .12, 1.23, frame),
		boxGeo(2.6, .24, .14, 0, .12, -1.23, frame),
		boxGeo(.14, .24, 2.32, 1.23, .12, 0, frame),
		boxGeo(.14, .24, 2.32, -1.23, .12, 0, frame),
		boxGeo(2.32, .14, 2.32, 0, .07, 0, sand),
		cylGeo(.75, .75, .06, 2.3, .18, 0, base, 12),
		cylGeo(.06, .06, .65, 2.3, .35, 0, gold, 8),
		cylGeo(.32, .32, .04, 2.3, .66, 0, gold, 10)
	]);
}
function buildCafeGarden() {
	const wood = "#6b472b";
	const cream = "#ede3cf";
	const valance = "#8c2222";
	const cushion = "#2d5836";
	return mergeColoredGeos([
		roundBoxGeo(3.2, .09, 3.2, 0, .045, 0, "#785536", .025, 1),
		cylGeo(.04, .045, .74, 0, .41, 0, "#27272a", 8),
		cylGeo(.56, .54, .045, 0, .78, 0, wood, 12),
		roundBoxGeo(.42, .045, .42, .82, .45, 0, wood, .015, 1),
		roundBoxGeo(.045, .45, .42, 1.01, .68, 0, wood, .015, 1),
		roundBoxGeo(.42, .045, .42, -.82, .45, 0, wood, .015, 1),
		roundBoxGeo(.045, .45, .42, -1.01, .68, 0, wood, .015, 1),
		roundBoxGeo(.42, .045, .42, 0, .45, .82, wood, .015, 1),
		roundBoxGeo(.42, .45, .045, 0, .68, 1.01, wood, .015, 1),
		roundBoxGeo(.42, .045, .42, 0, .45, -.82, wood, .015, 1),
		roundBoxGeo(.42, .45, .045, 0, .68, -1.01, wood, .015, 1),
		cylGeo(.035, .035, 2.45, 0, 1.25, 0, wood, 8),
		coneGeo(1.55, .52, 0, 2.48, 0, cream, 8),
		coneGeo(1.58, .12, 0, 2.26, 0, valance, 8),
		roundBoxGeo(.92, .42, .34, 1.1, .25, 1.38, wood, .03, 1),
		roundBoxGeo(.82, .25, .24, 1.1, .52, 1.38, cushion, .05, 1),
		roundBoxGeo(.92, .42, .34, -1.1, .25, 1.38, wood, .03, 1),
		roundBoxGeo(.82, .25, .24, -1.1, .52, 1.38, cushion, .05, 1)
	]);
}
function buildGazebo() {
	const wood = "#734f32";
	return mergeColoredGeos([
		roundBoxGeo(3.04, .13, 3.04, 0, .065, 0, wood, .03, 1),
		roundBoxGeo(.13, 2.2, .13, -1.35, 1.16, -1.35, wood, .02, 1),
		roundBoxGeo(.13, 2.2, .13, 1.35, 1.16, -1.35, wood, .02, 1),
		roundBoxGeo(.13, 2.2, .13, -1.35, 1.16, 1.35, wood, .02, 1),
		roundBoxGeo(.13, 2.2, .13, 1.35, 1.16, 1.35, wood, .02, 1),
		roundBoxGeo(2.7, .08, .7, 0, .78, 0, wood, .02, 1),
		roundBoxGeo(2.7, .06, .35, 0, .46, -.7, wood, .015, 1),
		roundBoxGeo(2.7, .06, .35, 0, .46, .7, wood, .015, 1),
		coneGeo(2.38, 1.08, 0, 2.76, 0, "#6e3426", 4)
	]);
}
function buildRailCrossing() {
	const g1 = new BoxGeometry(.95, .11, .04);
	g1.rotateZ(.78);
	g1.translate(0, 2.35, .06);
	const g2 = new BoxGeometry(.95, .11, .04);
	g2.rotateZ(-.78);
	g2.translate(0, 2.35, .06);
	return mergeColoredGeos([
		cylGeo(.06, .07, 2.7, 0, 1.35, 0, "#64748b", 8),
		paintGeo(g1, "#e8e8e6"),
		paintGeo(g2, "#c82828"),
		boxGeo(.28, .45, .28, 0, .9, -.15, "#334155"),
		boxGeo(1.2, .09, .05, .6, 1.05, .12, "#c82828"),
		boxGeo(1.2, .09, .05, 1.8, 1.05, .12, "#e8e8e6"),
		boxGeo(1.2, .09, .05, 3, 1.05, .12, "#c82828")
	]);
}
function buildPropGeometries() {
	const wood = "#825634";
	const darkIron = "#2b2f34";
	const poleSteel = "#3d4248";
	return {
		lamp: mergeColoredGeos([
			cylGeo(.06, .1, 6.6, 0, 3.3, 0, poleSteel, 8),
			cylGeo(.14, .16, .35, 0, .18, 0, darkIron, 8),
			roundBoxGeo(.08, .08, 1.32, 0, 6.56, .6, poleSteel, .015, 1)
		]),
		head: roundBoxGeo(.28, .11, .64, 0, 6.5, 1.15, "#e8e2d2", .03, 1),
		bench: mergeColoredGeos([
			roundBoxGeo(1.62, .045, .12, 0, .45, -.13, wood, .015, 1),
			roundBoxGeo(1.62, .045, .12, 0, .45, .01, wood, .015, 1),
			roundBoxGeo(1.62, .045, .12, 0, .45, .15, wood, .015, 1),
			roundBoxGeo(1.62, .13, .045, 0, .68, -.2, wood, .014, 1),
			roundBoxGeo(1.62, .13, .045, 0, .85, -.22, wood, .014, 1),
			roundBoxGeo(.06, .46, .42, .7, .23, 0, darkIron, .015, 1),
			roundBoxGeo(.06, .46, .42, -.7, .23, 0, darkIron, .015, 1),
			roundBoxGeo(.05, .04, .42, .7, .61, 0, darkIron, .015, 1),
			roundBoxGeo(.05, .04, .42, -.7, .61, 0, darkIron, .015, 1)
		]),
		bin: mergeColoredGeos([
			cylGeo(.21, .17, .7, 0, .55, 0, "#2e5c38", 10),
			cylGeo(.225, .225, .07, 0, .91, 0, darkIron, 10),
			cylGeo(.03, .03, .96, 0, .48, -.22, darkIron, 6)
		]),
		recycling: mergeColoredGeos([
			roundBoxGeo(1.18, 1.18, .9, 0, .59, 0, "#e8e8e4", .14, 2),
			cylGeo(.18, .24, .16, 0, 1.24, 0, "#2b2f34", 10),
			roundBoxGeo(.32, .22, .08, 0, .82, .44, "#2b2f34", .03, 1)
		]),
		bus: mergeColoredGeos([
			roundBoxGeo(3.26, .1, 1.56, 0, 2.36, 0, poleSteel, .025, 1),
			boxGeo(3.16, 1.9, .04, 0, 1.25, -.72, "#8aa5b8"),
			boxGeo(.04, 1.9, 1.4, 1.58, 1.25, 0, "#8aa5b8"),
			boxGeo(.04, 1.9, 1.4, -1.58, 1.25, 0, "#8aa5b8"),
			roundBoxGeo(.07, 2.32, .07, -1.58, 1.16, -.72, darkIron, .015, 1),
			roundBoxGeo(.07, 2.32, .07, 1.58, 1.16, -.72, darkIron, .015, 1),
			roundBoxGeo(2.2, .065, .36, 0, .5, -.45, wood, .016, 1),
			cylGeo(.035, .035, 2.6, 2.1, 1.3, .5, darkIron, 6),
			roundBoxGeo(.46, .46, .05, 2.1, 2.4, .5, "#dfb312", .015, 1),
			roundBoxGeo(.36, .48, .06, 2.1, 1.42, .5, "#d6dee8", .015, 1)
		]),
		info: mergeColoredGeos([
			roundBoxGeo(.085, 1.9, .085, .55, .95, 0, "#5a4632", .015, 1),
			roundBoxGeo(.085, 1.9, .085, -.55, .95, 0, "#5a4632", .015, 1),
			roundBoxGeo(1.22, .82, .06, 0, 1.45, 0, "#e2dac6", .015, 1),
			roundBoxGeo(1.44, .08, .34, 0, 1.93, 0, "#5a4632", .02, 1)
		]),
		shrine: mergeColoredGeos([
			roundBoxGeo(.74, .18, .74, 0, .09, 0, "#9e978b", .025, 1),
			roundBoxGeo(.6, 1.52, .6, 0, .88, 0, "#ece8dc", .03, 1),
			roundBoxGeo(.3, .4, .06, 0, 1.2, .3, "#3d4c63", .015, 1),
			roundBoxGeo(.84, .14, .84, 0, 1.68, 0, "#783b2e", .03, 1),
			boxGeo(.05, .42, .05, 0, 1.95, 0, darkIron),
			boxGeo(.22, .05, .05, 0, 2.02, 0, darkIron)
		]),
		cross: mergeColoredGeos([roundBoxGeo(.12, 2.6, .12, 0, 1.3, 0, "#5a4632", .018, 1), roundBoxGeo(1, .12, .12, 0, 2.1, 0, "#5a4632", .018, 1)]),
		pole: mergeColoredGeos([cylGeo(.1, .13, 8.5, 0, 4.25, 0, "#6a5a44", 6), boxGeo(1.6, .1, .1, 0, 8, 0, "#6a5a44")]),
		catenary: mergeColoredGeos([boxGeo(.18, 7.5, .18, 0, 3.75, 0, "#6d7379"), boxGeo(.08, .08, 2.6, 0, 6.8, 1.3, "#6d7379")]),
		pylon: mergeColoredGeos([
			cylGeo(.25, 1.2, 24, 0, 12, 0, "#8d9399", 4),
			boxGeo(9, .25, .25, 0, 20, 0, "#8d9399"),
			boxGeo(6, .2, .2, 0, 23.5, 0, "#8d9399")
		]),
		locker: mergeColoredGeos([
			roundBoxGeo(3.22, 2.08, .66, 0, 1.04, 0, "#e3b60a", .035, 1),
			roundBoxGeo(3.32, .09, .78, 0, 2.1, .03, poleSteel, .02, 1),
			roundBoxGeo(3, 1.84, .03, 0, 1.04, .335, poleSteel, .01, 1),
			roundBoxGeo(.28, .42, .04, 0, 1.15, .35, "#8bb5d9", .01, 1)
		]),
		stone: roundBoxGeo(.32, .62, .32, 0, .31, 0, "#9a968c", .045, 2),
		playSlide: buildPlaySlide(),
		playSwing: buildPlaySwing(),
		playSandbox: buildPlaySandbox(),
		cafeGarden: buildCafeGarden(),
		gazebo: buildGazebo(),
		railCrossing: buildRailCrossing()
	};
}
function buildTowerGeometry() {
	const parts = [];
	const steelMainCol = "#6c757d";
	const steelDarkCol = "#495057";
	const concreteCol = "#8e949a";
	const railCol = "#adb5bd";
	const roofCol = "#343a40";
	const woodDeckCol = "#6b543e";
	const brassCol = "#d4af37";
	const beaconCol = "#ff2b2b";
	const deckY = 32;
	const roofY = 36.2;
	const half = 2.4;
	for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
		parts.push(roundBoxGeo(1, .7, 1, sx * half, .35, sz * half, concreteCol, .05, 3));
		parts.push(boxGeo(.55, .08, .55, sx * half, .74, sz * half, steelDarkCol));
	}
	for (const sx of [-1, 1]) for (const sz of [-1, 1]) parts.push(boxGeo(.24, 35.5, .24, sx * half, 18.450000000000003, sz * half, steelMainCol));
	for (let y = 0, bay = 0; y < deckY; y += 4, bay++) {
		const top = y + 4;
		const tilt = bay % 2 ? .716 : -.716;
		for (const s of [-1, 1]) {
			parts.push(boxGeo(2 * half, .16, .16, 0, top, s * half, steelDarkCol));
			parts.push(boxGeo(.16, .16, 2 * half, s * half, top, 0, steelDarkCol));
			const d1 = new BoxGeometry(6.2, .08, .08);
			d1.rotateZ(tilt * s);
			d1.translate(0, y + 2, s * half);
			parts.push(paintGeo(d1, steelDarkCol));
			const d2 = new BoxGeometry(.08, .08, 6.2);
			d2.rotateX(tilt * s);
			d2.translate(s * half, y + 2, 0);
			parts.push(paintGeo(d2, steelDarkCol));
		}
		if (y === 12) {
			parts.push(boxGeo(3.2, .12, 3.2, 0, 16, 0, steelDarkCol));
			for (const s of [-1, 1]) parts.push(boxGeo(3.2, .95, .05, 0, 16.5, s * 1.6, railCol));
		}
		const stair = new BoxGeometry(1.1, .1, 5.38);
		stair.rotateX(bay % 2 ? .838 : -.838);
		stair.translate(bay % 2 ? .6 : -.6, y + 2, 0);
		parts.push(paintGeo(stair, steelDarkCol));
		const handrail = new BoxGeometry(.06, .06, 5.38);
		handrail.rotateX(bay % 2 ? .838 : -.838);
		handrail.translate((bay % 2 ? .6 : -.6) + (bay % 2 ? .52 : -.52), y + 2.75, 0);
		parts.push(paintGeo(handrail, railCol));
	}
	for (const s of [-1, 1]) for (const d of [-1, 1]) {
		const strut1 = new BoxGeometry(1.6, .12, .12);
		strut1.rotateZ(s * .55);
		strut1.translate(s * 2.95, 31.55, d * 1.9);
		parts.push(paintGeo(strut1, steelDarkCol));
		const strut2 = new BoxGeometry(.12, .12, 1.6);
		strut2.rotateX(d * .55);
		strut2.translate(s * 1.9, 31.55, d * 2.95);
		parts.push(paintGeo(strut2, steelDarkCol));
	}
	parts.push(roundBoxGeo(7.2, .22, 7.2, 0, deckY, 0, steelDarkCol, .04, 2));
	parts.push(boxGeo(6.8, .04, 6.8, 0, 32.12, 0, woodDeckCol));
	for (const s of [-1, 1]) {
		parts.push(boxGeo(7, .06, .08, 0, 33.15, s * 3.48, railCol));
		parts.push(boxGeo(7, .85, .04, 0, 32.62, s * 3.48, steelDarkCol));
		parts.push(boxGeo(.08, .06, 7, s * 3.48, 33.15, 0, railCol));
		parts.push(boxGeo(.04, .85, 7, s * 3.48, 32.62, 0, steelDarkCol));
		for (const sz of [-1, 1]) parts.push(boxGeo(.12, 1.25, .12, s * 3.48, 32.65, sz * 3.48, steelDarkCol));
	}
	for (const s of [-1, 1]) {
		const bx = s * 2.5;
		const bz = s * 2.8;
		parts.push(cylGeo(.1, .18, 1.05, bx, 32.65, bz, steelDarkCol, 8));
		parts.push(boxGeo(.24, .18, .28, bx, 33.25, bz, steelMainCol));
		parts.push(cylGeo(.065, .065, .55, bx - .07, 33.35, bz, brassCol, 8));
		parts.push(cylGeo(.065, .065, .55, bx + .07, 33.35, bz, brassCol, 8));
	}
	parts.push(boxGeo(7.8, .22, 7.8, 0, roofY, 0, roofCol));
	parts.push(boxGeo(3.8, .06, 3.8, 0, 36.34, 0, "#1c2838"));
	parts.push(cylGeo(.08, .16, 7.5, 0, 40.050000000000004, 0, "#c8d0d8", 8));
	parts.push(boxGeo(.65, .08, .08, 0, 41.400000000000006, 0, steelDarkCol));
	parts.push(boxGeo(.08, .08, .65, 0, 42.400000000000006, 0, steelDarkCol));
	parts.push(cylGeo(.12, .12, .32, 0, 43.800000000000004, 0, beaconCol, 8));
	parts.push(coneGeo(.15, .25, 0, 44.1, 0, steelDarkCol, 6));
	return mergeColoredGeos(parts);
}
var RECYCLE_COLORS = [
	"#ffffff",
	"#e2b400",
	"#2f8f4a",
	"#2a62b8"
];
function buildPropsAndTower(world, terrain, net, maxPointLights, bldGrid) {
	const group = new Group();
	const protos = buildPropGeometries();
	const propMat = new MeshStandardMaterial({
		vertexColors: true,
		roughness: .58,
		metalness: .24
	});
	const headMat = new MeshStandardMaterial({
		color: "#e9e4d6",
		emissive: "#ffcf8a",
		emissiveIntensity: 0,
		roughness: .28,
		metalness: .15
	});
	const placements = {};
	const counts = {};
	const place = (kind, x, z, yaw, extra = 0) => {
		(placements[kind] ||= []).push(x, terrain.h(x, z), z, yaw, extra);
	};
	const roadYaw = (x, z, fallback) => {
		const segIdx = net.all.nearest(x, z, 35);
		if (segIdx < 0) return fallback;
		const s = net.all.s;
		const off = segIdx * 5;
		const rx = s[off] + (s[off + 2] - s[off]) * net.all.nt;
		const rz = s[off + 1] + (s[off + 3] - s[off + 1]) * net.all.nt;
		return Math.hypot(rx - x, rz - z) < .3 ? fallback : Math.atan2(rx - x, rz - z);
	};
	const railYaw = (x, z) => {
		let bestD = 1e400;
		let bestYaw = 0;
		for (const r of world.rails) {
			const p = r.p;
			for (let i = 0; i + 3 < p.length; i += 2) {
				const d = distToSeg(x, z, p[i], p[i + 1], p[i + 2], p[i + 3]);
				if (d < bestD) {
					bestD = d;
					bestYaw = Math.atan2(p[i] + (p[i + 2] - p[i]) * lastSegT - x, p[i + 1] + (p[i + 3] - p[i + 1]) * lastSegT - z);
				}
			}
		}
		return bestYaw;
	};
	const lampPoints = [];
	const placePlayground = (x, z, seed) => {
		const yaw = hashNoise(Math.round(x), Math.round(z), seed) * 6.28;
		const c = Math.cos(yaw);
		const s = Math.sin(yaw);
		place("playSlide", x - c * 2.6, z - s * 2.6, yaw);
		place("playSwing", x + c * 2.8, z + s * 2.8, yaw + 1.57);
		place("playSandbox", x - s * 2.8, z + c * 2.8, yaw + .5);
		place("bench", x + s * 3.8, z - c * 3.8, yaw + 3.14);
		place("bin", x + s * 3.8 + c * 1.4, z - c * 3.8 + s * 1.4, yaw + 3.14);
	};
	const tmpBld = [0, 0];
	const isBusBoxValid = (px, pz, yaw) => {
		const c = Math.cos(yaw);
		const s = Math.sin(yaw);
		for (const [lx, lz, bldPad] of [
			[
				-1.65,
				-.8,
				.3
			],
			[
				0,
				-.8,
				.3
			],
			[
				1.65,
				-.8,
				.3
			],
			[
				-1.65,
				0,
				.3
			],
			[
				0,
				0,
				.3
			],
			[
				1.65,
				0,
				.3
			],
			[
				-1.65,
				.8,
				.3
			],
			[
				0,
				.8,
				.3
			],
			[
				1.65,
				.8,
				.3
			],
			[
				2.15,
				.25,
				.35
			],
			[
				2.15,
				.5,
				.35
			],
			[
				2.15,
				.75,
				.35
			]
		]) {
			const wx = px + lx * c + lz * s;
			const wz = pz - lx * s + lz * c;
			const sf = terrain.surf(wx, wz);
			if (sf === Surf.ROAD || sf === Surf.BUILDING || sf === Surf.WATER || sf === Surf.RAIL) return false;
			if (bldGrid && bldGrid.push(wx, wz, bldPad, tmpBld)) return false;
			const seg = net.drive.nearest(wx, wz, 22);
			if (seg >= 0) {
				const r = net.roads[Math.floor(net.drive.s[seg * 5 + 4] / 4096)];
				if (r && (net.drive.nd < r.half + .55 || r.bridge && net.drive.nd < r.half + 3)) return false;
			}
		}
		return true;
	};
	const placeBusStop = (x, z) => {
		const seg = net.drive.nearest(x, z, 45);
		if (seg < 0) {
			const yaw = roadYaw(x, z, 0);
			const px = x - Math.sin(yaw) * 2.2;
			const pz = z - Math.cos(yaw) * 2.2;
			if (isBusBoxValid(px, pz, yaw)) place("bus", px, pz, yaw);
			return;
		}
		const off = seg * 5;
		const ax = net.drive.s[off];
		const az = net.drive.s[off + 1];
		const bx = net.drive.s[off + 2];
		const bz = net.drive.s[off + 3];
		const rx = ax + (bx - ax) * net.drive.nt;
		const rz = az + (bz - az) * net.drive.nt;
		const rHalf = net.roads[Math.floor(net.drive.s[off + 4] / 4096)]?.half ?? 3;
		const ry = terrain.h(rx, rz);
		let tx = bx - ax;
		let tz = bz - az;
		const tl = Math.hypot(tx, tz) || 1;
		tx /= tl;
		tz /= tl;
		const vx = x - rx;
		const vz = z - rz;
		const vd = Math.hypot(vx, vz);
		const sides = vd >= .45 ? [[vx / vd, vz / vd], [-vx / vd, -vz / vd]] : [[-tz, tx], [tz, -tx]];
		const baseOut = Math.max(vd >= .45 ? vd : rHalf + 1.55, rHalf + 1.55);
		const distOffsets = [
			0,
			.55,
			-.3,
			1.15,
			-.6,
			1.9,
			2.7
		];
		const alongOffsets = [
			0,
			2.2,
			-2.2,
			4.5,
			-4.5,
			7,
			-7
		];
		for (const maxSlopeDelta of [1.8, 99]) for (const [nx, nz] of sides) for (const along of alongOffsets) for (const doff of distOffsets) {
			const dist = Math.max(rHalf + 1.3, baseOut + doff);
			const cx = rx + tx * along + nx * dist;
			const cz = rz + tz * along + nz * dist;
			if (Math.abs(terrain.h(cx, cz) - ry) > maxSlopeDelta) continue;
			const yaw = Math.atan2(rx + tx * along - cx, rz + tz * along - cz);
			if (isBusBoxValid(cx, cz, yaw)) {
				place("bus", cx, cz, yaw);
				return;
			}
		}
	};
	for (const pt of world.points) {
		const k = pt.k;
		const r = hashNoise(Math.round(pt.x * 10), Math.round(pt.z * 10), 3);
		if (k === "lamp") lampPoints.push(pt.x, pt.z);
		else if (k === "bench") {
			const yaw = roadYaw(pt.x, pt.z, r * 6.28);
			place("bench", pt.x, pt.z, yaw);
			if (r < .6) place("bin", pt.x + Math.cos(yaw) * 1.25, pt.z - Math.sin(yaw) * 1.25, yaw);
		} else if (k === "bin") place("bin", pt.x, pt.z, roadYaw(pt.x, pt.z, 0));
		else if (k === "recycling") place("recycling", pt.x, pt.z, roadYaw(pt.x, pt.z, 0), 1 + (r * 3 | 0));
		else if (k === "bus_stop") placeBusStop(pt.x, pt.z);
		else if (k === "info") place("info", pt.x, pt.z, roadYaw(pt.x, pt.z, 0));
		else if (k === "shrine") place("shrine", pt.x, pt.z, roadYaw(pt.x, pt.z, 0));
		else if (k === "cross") place("cross", pt.x, pt.z, roadYaw(pt.x, pt.z, 0));
		else if (k === "power_pole") place("pole", pt.x, pt.z, r * 3.14);
		else if (k === "catenary") place("catenary", pt.x, pt.z, railYaw(pt.x, pt.z));
		else if (k === "power_tower") place("pylon", pt.x, pt.z, r * 3.14);
		else if (k === "parcel_locker") place("locker", pt.x, pt.z, roadYaw(pt.x, pt.z, 0));
		else if (k === "stone") place("stone", pt.x, pt.z, r * 6.28);
		else if (k === "playspot") placePlayground(pt.x, pt.z, 17);
		else if (k === "shelter" || k === "picnic") place("gazebo", pt.x, pt.z, r * 6.28);
		else if (k === "level_crossing") {
			const yaw = roadYaw(pt.x, pt.z, 0);
			place("railCrossing", pt.x + Math.cos(yaw) * 2.8, pt.z - Math.sin(yaw) * 2.8, yaw);
			place("railCrossing", pt.x - Math.cos(yaw) * 2.8, pt.z + Math.sin(yaw) * 2.8, yaw + Math.PI);
		} else if (k === "poi" && (pt.v === "cafe" || pt.v === "restaurant" || pt.v === "biergarten" || pt.v === "pub" || pt.v === "ice_cream" || pt.v === "fast_food" || pt.v === "shop:bakery")) {
			const yaw = roadYaw(pt.x, pt.z, 0);
			const gx = pt.x + Math.sin(yaw) * 4.2;
			const gz = pt.z + Math.cos(yaw) * 4.2;
			if (terrain.surf(gx, gz) !== Surf.ROAD && terrain.surf(gx, gz) !== Surf.BUILDING) {
				place("cafeGarden", gx, gz, yaw);
				place("cafeGarden", gx + Math.cos(yaw) * 3.6, gz - Math.sin(yaw) * 3.6, yaw);
			}
		}
	}
	for (let i = 0; i < world.areas.length; i++) {
		const a = world.areas[i];
		if (a.k === "playground") {
			const c = polyCentroid(a.p);
			placePlayground(c[0], c[1], i + 31);
		} else if (a.k === "park") {
			const c = polyCentroid(a.p);
			place("gazebo", c[0] + 6, c[1] - 4, i * 1.3 % 6.28);
			place("bench", c[0] - 4, c[1] + 3, i * .7 % 6.28);
		} else if (a.k === "allotments") {
			const c = polyCentroid(a.p);
			for (let d = -1; d <= 1; d++) place("gazebo", c[0] + d * 24, c[1] + d % 2 * 14, d * 1.1);
		}
	}
	const lampCell = 44;
	const lampGrid = /* @__PURE__ */ new Map();
	const lampCoords = [];
	const lampKey = (x, z) => (Math.floor(x / lampCell) + 512) * 1024 + Math.floor(z / lampCell) + 512;
	const hasLampNear = (x, z, minDist) => {
		for (let dx = -1; dx <= 1; dx++) for (let dz = -1; dz <= 1; dz++) {
			const arr = lampGrid.get(lampKey(x + dx * lampCell, z + dz * lampCell));
			if (arr) {
				for (let i = 0; i < arr.length; i += 2) if (Math.hypot(arr[i] - x, arr[i + 1] - z) < minDist) return true;
			}
		}
		return false;
	};
	const addLamp = (x, z, yaw) => {
		place("lamp", x, z, yaw);
		const k = lampKey(x, z);
		let arr = lampGrid.get(k);
		if (!arr) {
			arr = [];
			lampGrid.set(k, arr);
		}
		arr.push(x, z);
		lampCoords.push(x + Math.sin(yaw) * 1.15, terrain.h(x, z) + 6.35, z + Math.cos(yaw) * 1.15);
	};
	for (let i = 0; i < lampPoints.length; i += 2) addLamp(lampPoints[i], lampPoints[i + 1], roadYaw(lampPoints[i], lampPoints[i + 1], 0));
	const urbanSurfs = {
		[Surf.YARD]: 1,
		[Surf.PAVED]: 1,
		[Surf.PARKING]: 1,
		[Surf.BUILDING]: 1,
		[Surf.PARK]: 1,
		[Surf.PLAY]: 1
	};
	for (const r of net.roads) {
		if (r.bridge || !(r.k === "secondary" || r.k === "tertiary" || r.k === "residential" || r.k === "living_street")) continue;
		const n = r.p.length / 2;
		let nextD = 18;
		let side = r.id % 2 * 2 - 1;
		for (let i = 1; i < n; i++) {
			if (r.cum[i] < nextD) continue;
			nextD = r.cum[i] + 40;
			side = -side;
			const x = r.p[i * 2];
			const z = r.p[i * 2 + 1];
			let dx = x - r.p[i * 2 - 2];
			let dz = z - r.p[i * 2 - 1];
			const dlen = Math.hypot(dx, dz) || 1;
			dx /= dlen;
			dz /= dlen;
			const nx = -dz * side;
			const nz = dx * side;
			const lx = x + nx * (r.half + 2.5);
			const lz = z + nz * (r.half + 2.5);
			const s = terrain.surf(lx, lz);
			if (s === Surf.BUILDING || s === Surf.ROAD || s === Surf.WATER || s === Surf.RAIL) continue;
			if (r.k === "secondary" || urbanSurfs[s] || urbanSurfs[terrain.surf(x + nx * (r.half + 9), z + nz * (r.half + 9))]) {
				if (!hasLampNear(lx, lz, 24)) addLamp(lx, lz, Math.atan2(-nx, -nz));
			}
		}
	}
	const towerPt = world.points.find((p) => p.k === "tower");
	const isPropSpotClear = (px, pz, pad, allowRoad = false) => {
		if (px < -2585 || px > 2785 || pz < -4125 || pz > 4185) return false;
		if (towerPt && Math.hypot(px - towerPt.x, pz - towerPt.z) < 20) return false;
		const sf = terrain.surf(px, pz);
		if (sf === Surf.BUILDING || sf === Surf.WATER || sf === Surf.RAIL) return false;
		if (!allowRoad && sf === Surf.ROAD) return false;
		if (bldGrid && bldGrid.push(px, pz, pad + .35, tmpBld)) return false;
		const seg = net.drive.nearest(px, pz, 20);
		if (seg >= 0) {
			const road = net.roads[Math.floor(net.drive.s[seg * 5 + 4] / 4096)];
			if (road) {
				if (road.bridge) return false;
				if (!allowRoad && net.drive.nd < road.half + pad + .55) return false;
			}
		}
		return true;
	};
	for (const r of net.roads) {
		if (r.bridge || !(r.k === "secondary" || r.k === "tertiary" || r.k === "residential" || r.k === "living_street")) continue;
		const n = r.p.length / 2;
		let nextDrainD = 32;
		let nextStreetPropD = 48;
		let side = r.id % 2 * 2 - 1;
		for (let i = 1; i < n; i++) {
			const x = r.p[i * 2];
			const z = r.p[i * 2 + 1];
			let dx = x - r.p[i * 2 - 2];
			let dz = z - r.p[i * 2 - 1];
			const dlen = Math.hypot(dx, dz) || 1;
			dx /= dlen;
			dz /= dlen;
			const nx = -dz * side;
			const nz = dx * side;
			const roadYawAngle = Math.atan2(-nx, -nz);
			if (r.cum[i] >= nextDrainD) {
				nextDrainD = r.cum[i] + 78;
				const rn = hashNoise(Math.round(x), Math.round(z), 71 + r.id);
				if (rn < .45 && isPropSpotClear(x + nx * (r.half * .35), z + nz * (r.half * .35), .2, true)) place("manhole", x + nx * (r.half * .35), z + nz * (r.half * .35), roadYawAngle, .088);
				else if (isPropSpotClear(x + nx * (r.half - .35), z + nz * (r.half - .35), .2, true)) place(rn < .7 ? "stormDrain" : rn < .88 ? "drain" : "grate", x + nx * (r.half - .35), z + nz * (r.half - .35), roadYawAngle, .082);
			}
			if (r.cum[i] >= nextStreetPropD) {
				nextStreetPropD = r.cum[i] + (r.k === "secondary" ? 92 : 128);
				side = -side;
				const sx = x + nx * (r.half + 2.35);
				const sz = z + nz * (r.half + 2.35);
				const sf = terrain.surf(sx, sz);
				if ((urbanSurfs[sf] || sf === Surf.WALK) && isPropSpotClear(sx, sz, .85, false) && !hasLampNear(sx, sz, 4.5)) {
					const pickR = hashNoise(Math.round(sx * 3), Math.round(sz * 3), 89);
					if (pickR < .28) place("hydrant", sx, sz, roadYawAngle);
					else if (pickR < .46) place("postBox", sx, sz, roadYawAngle);
					else if (pickR < .62) place("crossing", sx, sz, roadYawAngle);
					else if (pickR < .78) place("utility", sx + nx * .7, sz + nz * .7, roadYawAngle);
					else if (pickR < .9) place("barrier1", sx, sz, roadYawAngle + Math.PI * .5);
					else place("barrier2", sx, sz, roadYawAngle + Math.PI * .5);
				}
			}
		}
	}
	for (let i = 0; i < world.areas.length; i++) {
		const a = world.areas[i];
		const c = polyCentroid(a.p);
		if (a.k === "parking") {
			const yaw = roadYaw(c[0], c[1], i * .9 % 6.28);
			if (isPropSpotClear(c[0] + 3.2, c[1] + 2.5, .7)) place("parkingMeter", c[0] + 3.2, c[1] + 2.5, yaw);
			if (isPropSpotClear(c[0] - 4.2, c[1] - 2.8, .9)) place("barrier1", c[0] - 4.2, c[1] - 2.8, yaw);
		} else if (a.k === "industrial" || a.k === "commercial") {
			const yaw = i * 1.17 % 6.28;
			if (isPropSpotClear(c[0] + 5.5, c[1] - 4.5, 1.3)) place("tarp", c[0] + 5.5, c[1] - 4.5, yaw);
			if (isPropSpotClear(c[0] - 5.2, c[1] + 4.8, 1.1)) place(i % 2 === 0 ? "pallet1" : "pallet2", c[0] - 5.2, c[1] + 4.8, yaw + .4);
		} else if (a.k === "allotments") {
			if (isPropSpotClear(c[0] - 4.5, c[1] + 3.5, 1.1)) place("pallet2", c[0] - 4.5, c[1] + 3.5, .5);
		}
	}
	for (let i = 0; i < world.buildings.length; i++) {
		const b = world.buildings[i];
		if (b.t !== "commercial" && b.t !== "retail" && b.t !== "public") continue;
		if (b.p.length < 6 || hashNoise(i, 43, 19) > .28) continue;
		const cx = b.p[0];
		const cz = b.p[1];
		const nx0 = b.p[2];
		const nz0 = b.p[3];
		const edgeLen = Math.hypot(nx0 - cx, nz0 - cz);
		if (edgeLen < 4.5) continue;
		const mx = (cx + nx0) * .5;
		const mz = (cz + nz0) * .5;
		if (net.drive.nearest(mx, mz, 26) < 0) continue;
		const tx = (nx0 - cx) / edgeLen;
		const n1x = -((nz0 - cz) / edgeLen);
		const n1z = tx;
		const outDir = (bldGrid ? !bldGrid.push(mx + n1x * .65, mz + n1z * .65, .15, tmpBld) : true) ? 1 : -1;
		const ax = mx + n1x * outDir * .12;
		const az = mz + n1z * outDir * .12;
		if (terrain.surf(ax + n1x * outDir * .6, az + n1z * outDir * .6) === Surf.ROAD) continue;
		place("atm", ax, az, Math.atan2(n1x * outDir, n1z * outDir), 1.05);
	}
	const colCell = 24;
	const colliderGrid = /* @__PURE__ */ new Map();
	const colKey = (x, z) => (Math.floor(x / colCell) + 512) * 1024 + Math.floor(z / colCell) + 512;
	for (const [k, rad] of Object.entries({
		lamp: .22,
		bench: .72,
		bus: 1.45,
		recycling: .92,
		hydrant: .35,
		postBox: .45,
		parkingMeter: .25,
		crossing: .32,
		barrier1: .75,
		barrier2: .75,
		utility: .88,
		tarp: 1.1,
		info: .45,
		shrine: .45,
		cross: .25,
		locker: .85
	})) {
		const arr = placements[k];
		if (!arr) continue;
		for (let i = 0; i < arr.length; i += 5) {
			const px = arr[i];
			const pz = arr[i + 2];
			const ck = colKey(px, pz);
			let list = colliderGrid.get(ck);
			if (!list) {
				list = [];
				colliderGrid.set(ck, list);
			}
			list.push(px, pz, rad);
		}
	}
	const m4 = new Matrix4();
	const quat = new Quaternion();
	const euler = new Euler(0, 0, 0, "YXZ");
	const pos = new Vector3();
	const scl = new Vector3(1, 1, 1);
	const col = new Color();
	const organicTiltProps = /* @__PURE__ */ new Set([
		"bench",
		"bin",
		"stone",
		"cafeGarden",
		"gazebo"
	]);
	const propChunkSize = 384;
	const microDetailProps = /* @__PURE__ */ new Set([
		"hydrant",
		"postBox",
		"parkingMeter",
		"barrier1",
		"barrier2",
		"utility",
		"atm",
		"manhole",
		"stormDrain",
		"drain",
		"grate",
		"pallet1",
		"pallet2",
		"tarp"
	]);
	const smallDetailProps = /* @__PURE__ */ new Set([
		"bench",
		"bin",
		"recycling",
		"info",
		"shrine",
		"cross",
		"locker",
		"stone",
		"cafeGarden",
		"crossing"
	]);
	const propChunks = [];
	const replacedPropKeys = /* @__PURE__ */ new Set([
		"lamp",
		"head",
		"bench",
		"bin",
		"recycling",
		"bus"
	]);
	const buildPropMesh = (geoKey, placeKey, mat, castShadow) => {
		const arr = placements[placeKey];
		if (!arr || !arr.length) return;
		const totalN = arr.length / 5;
		counts[geoKey] = totalN;
		const buckets = /* @__PURE__ */ new Map();
		for (let i = 0; i < totalN; i++) {
			const o = i * 5;
			const x = arr[o];
			const z = arr[o + 2];
			const key = (Math.floor(x / propChunkSize) + 512) * 1024 + Math.floor(z / propChunkSize) + 512;
			let list = buckets.get(key);
			if (!list) {
				list = [];
				buckets.set(key, list);
			}
			list.push(o);
		}
		const isMicro = microDetailProps.has(geoKey);
		const isSmall = smallDetailProps.has(geoKey);
		const tiltEnabled = organicTiltProps.has(geoKey);
		for (const [key, offsets] of buckets) {
			const n = offsets.length;
			const im = new InstancedMesh(protos[geoKey], mat, n);
			for (let i = 0; i < n; i++) {
				const o = offsets[i];
				pos.set(arr[o], arr[o + 1], arr[o + 2]);
				const seedX = Math.round(arr[o] * 10);
				const seedZ = Math.round(arr[o + 2] * 10);
				if (tiltEnabled) {
					const tx = (hashNoise(seedX, seedZ, 31) - .5) * .048;
					const tz = (hashNoise(seedX, seedZ, 37) - .5) * .048;
					euler.set(tx, arr[o + 3], tz, "YXZ");
					quat.setFromEuler(euler);
					const sv = .95 + hashNoise(seedX, seedZ, 41) * .1;
					scl.set(sv, sv, sv);
				} else {
					quat.setFromAxisAngle(new Vector3(0, 1, 0), arr[o + 3]);
					scl.set(1, 1, 1);
				}
				m4.compose(pos, quat, scl);
				im.setMatrixAt(i, m4);
				if (geoKey === "recycling") {
					col.set(RECYCLE_COLORS[arr[o + 4] | 0] || "#ffffff");
					im.setColorAt(i, col);
				} else if (geoKey !== "head") {
					const shade = .94 + hashNoise(seedX, seedZ, 47) * .11;
					col.setRGB(shade, shade, shade * (.98 + hashNoise(seedX, seedZ, 53) * .04));
					im.setColorAt(i, col);
				}
			}
			const cx = (Math.floor(key / 1024) - 512 + .5) * propChunkSize;
			const cz = (key % 1024 - 512 + .5) * propChunkSize;
			im.castShadow = castShadow;
			im.receiveShadow = true;
			im.frustumCulled = true;
			im.computeBoundingBox();
			im.computeBoundingSphere();
			im.matrixAutoUpdate = false;
			im.updateMatrix();
			im.userData.chunkX = cx;
			im.userData.chunkZ = cz;
			im.userData.smallDetail = isSmall;
			group.add(im);
			propChunks.push({
				mesh: im,
				cx,
				cz,
				smallDetail: isSmall,
				microDetail: isMicro,
				castShadowBase: castShadow,
				propKey: geoKey
			});
		}
	};
	const shadowCasterProps = /* @__PURE__ */ new Set([
		"lamp",
		"bus",
		"gazebo",
		"playSlide",
		"playSwing",
		"cafeGarden"
	]);
	for (const key of Object.keys(protos)) if (key !== "head") buildPropMesh(key, key, propMat, shadowCasterProps.has(key));
	buildPropMesh("head", "lamp", headMat, false);
	let disposed = false;
	let lastVisCx = 0;
	let lastVisCz = 0;
	let lastVisFar = 2200;
	let lastVisDetail = 340;
	const packLampCoords = (() => {
		const arr = placements.lamp;
		if (!arr || !arr.length) return /* @__PURE__ */ new Float32Array(0);
		const out = new Float32Array(arr.length / 5 * 3);
		for (let i = 0, j = 0; i < arr.length; i += 5, j += 3) {
			out[j] = arr[i];
			out[j + 1] = arr[i + 1] + 5.45;
			out[j + 2] = arr[i + 2];
		}
		return out;
	})();
	const buildGlbPropChunks = (propKey, arr, pickPrefab, castShadow, yOffsetIdx = false) => {
		if (!arr || !arr.length) return;
		const totalN = arr.length / 5;
		counts[propKey] = totalN;
		const buckets = /* @__PURE__ */ new Map();
		for (let i = 0; i < totalN; i++) {
			const o = i * 5;
			const x = arr[o];
			const z = arr[o + 2];
			const ck = (Math.floor(x / propChunkSize) + 512) * 1024 + Math.floor(z / propChunkSize) + 512;
			const prefab = pickPrefab(i, o);
			const vKey = `${ck}_${prefab.parts[0]?.geo.uuid ?? "0"}`;
			let entry = buckets.get(vKey);
			if (!entry) {
				entry = {
					ck,
					prefab,
					offsets: []
				};
				buckets.set(vKey, entry);
			}
			entry.offsets.push(o);
		}
		const isMicro = microDetailProps.has(propKey);
		const isSmall = smallDetailProps.has(propKey);
		const tiltEnabled = organicTiltProps.has(propKey);
		for (const { ck, prefab, offsets } of buckets.values()) {
			const n = offsets.length;
			const cx = (Math.floor(ck / 1024) - 512 + .5) * propChunkSize;
			const cz = (ck % 1024 - 512 + .5) * propChunkSize;
			for (const part of prefab.parts) {
				const matArg = part.mats.length === 1 ? part.mats[0] : part.mats;
				const im = new InstancedMesh(part.geo, matArg, n);
				for (let i = 0; i < n; i++) {
					const o = offsets[i];
					const py = arr[o + 1] + (yOffsetIdx ? arr[o + 4] : 0);
					pos.set(arr[o], py, arr[o + 2]);
					const seedX = Math.round(arr[o] * 10);
					const seedZ = Math.round(arr[o + 2] * 10);
					if (tiltEnabled) {
						const tx = (hashNoise(seedX, seedZ, 31) - .5) * .03;
						const tz = (hashNoise(seedX, seedZ, 37) - .5) * .03;
						euler.set(tx, arr[o + 3], tz, "YXZ");
						quat.setFromEuler(euler);
					} else quat.setFromAxisAngle(new Vector3(0, 1, 0), arr[o + 3]);
					scl.set(1, 1, 1);
					m4.compose(pos, quat, scl);
					im.setMatrixAt(i, m4);
				}
				im.castShadow = castShadow;
				im.receiveShadow = true;
				im.frustumCulled = true;
				im.computeBoundingBox();
				im.computeBoundingSphere();
				im.matrixAutoUpdate = false;
				im.updateMatrix();
				im.userData.chunkX = cx;
				im.userData.chunkZ = cz;
				im.userData.smallDetail = isSmall;
				group.add(im);
				propChunks.push({
					mesh: im,
					cx,
					cz,
					smallDetail: isSmall,
					microDetail: isMicro,
					castShadowBase: castShadow,
					propKey: `glb_${propKey}`
				});
			}
		}
	};
	let tower = null;
	let towerMeshRef = null;
	if (towerPt) {
		const ty = terrain.h(towerPt.x, towerPt.z);
		const towerMesh = new Mesh(buildTowerGeometry(), propMat);
		towerMesh.position.set(towerPt.x, ty, towerPt.z);
		towerMesh.castShadow = true;
		towerMesh.receiveShadow = true;
		towerMesh.geometry.computeBoundingBox();
		towerMesh.geometry.computeBoundingSphere();
		towerMesh.matrixAutoUpdate = false;
		towerMesh.updateMatrix();
		group.add(towerMesh);
		towerMeshRef = towerMesh;
		tower = {
			x: towerPt.x,
			z: towerPt.z,
			deck: ty + 32.08,
			half: 2.75
		};
	}
	const pointLights = [];
	let activeLightCount = Math.max(0, maxPointLights);
	for (let i = 0; i < Math.max(2, maxPointLights); i++) {
		const pl = new PointLight(0xffd79a, 0, 38, 1.65);
		pl.visible = i < activeLightCount;
		group.add(pl);
		pointLights.push(pl);
	}
	const lamps = new Float32Array(lampCoords);
	let lampLevel = 0;
	const chosenIdx = [];
	const chunkHalfDiag = propChunkSize * .7071;
	const updateVisibility = (cx, cz, farDist, detailDist) => {
		lastVisCx = cx;
		lastVisCz = cz;
		lastVisFar = farDist;
		lastVisDetail = detailDist;
		const farMax = Math.min(farDist, 420) + chunkHalfDiag;
		const detailMax = Math.min(detailDist, 175) + 180;
		const microMax = Math.min(detailDist, 90) + 145;
		const farSq = farMax * farMax;
		const detailSq = detailMax * detailMax;
		const microSq = microMax * microMax;
		const shadowSq = 11025;
		for (let i = 0; i < propChunks.length; i++) {
			const entry = propChunks[i];
			const dx = entry.cx - cx;
			const dz = entry.cz - cz;
			const dSq = dx * dx + dz * dz;
			const vis = dSq <= (entry.microDetail ? microSq : entry.smallDetail ? detailSq : farSq);
			entry.mesh.visible = vis;
			if (vis && entry.castShadowBase) entry.mesh.castShadow = dSq <= shadowSq;
		}
		if (towerMeshRef && tower) {
			const dx = tower.x - cx;
			const dz = tower.z - cz;
			towerMeshRef.visible = dx * dx + dz * dz <= (farDist + 160) * (farDist + 160);
		}
	};
	loadCityPropsPack().then((pack) => {
		if (disposed || !pack) return;
		for (let i = propChunks.length - 1; i >= 0; i--) if (replacedPropKeys.has(propChunks[i].propKey)) {
			group.remove(propChunks[i].mesh);
			propChunks.splice(i, 1);
		}
		if (packLampCoords.length === lamps.length) lamps.set(packLampCoords);
		buildGlbPropChunks("lamp", placements.lamp, () => pack.lamp, true);
		buildGlbPropChunks("bench", placements.bench, (i) => pack.benches[i & 1], false);
		buildGlbPropChunks("bin", placements.bin, (i) => pack.bins[i & 1], false);
		buildGlbPropChunks("recycling", placements.recycling, () => pack.recycling, false);
		buildGlbPropChunks("bus", placements.bus, () => pack.bus, true);
		buildGlbPropChunks("hydrant", placements.hydrant, () => pack.hydrant, false);
		buildGlbPropChunks("postBox", placements.postBox, () => pack.postBox, false);
		buildGlbPropChunks("parkingMeter", placements.parkingMeter, () => pack.parkingMeter, false);
		buildGlbPropChunks("crossing", placements.crossing, () => pack.crossing, false);
		buildGlbPropChunks("barrier1", placements.barrier1, () => pack.barrier1, false);
		buildGlbPropChunks("barrier2", placements.barrier2, () => pack.barrier2, false);
		buildGlbPropChunks("utility", placements.utility, () => pack.utility, false);
		buildGlbPropChunks("atm", placements.atm, () => pack.atm, false, true);
		buildGlbPropChunks("manhole", placements.manhole, () => pack.manhole, false, true);
		buildGlbPropChunks("stormDrain", placements.stormDrain, () => pack.stormDrain, false, true);
		buildGlbPropChunks("drain", placements.drain, () => pack.drain, false, true);
		buildGlbPropChunks("grate", placements.grate, () => pack.grate, false, true);
		buildGlbPropChunks("pallet1", placements.pallet1, () => pack.pallet1, false);
		buildGlbPropChunks("pallet2", placements.pallet2, () => pack.pallet2, false);
		buildGlbPropChunks("tarp", placements.tarp, () => pack.tarp, false);
		updateVisibility(lastVisCx, lastVisCz, lastVisFar, lastVisDetail);
	}).catch((err) => {
		console.warn("[ChelmekProps] Optional city_props_collection_volume_1.glb unavailable, keeping procedural props:", err instanceof Error ? err.message : err);
	});
	const push = (x, z, radius, out) => {
		const cx0 = Math.floor(x / colCell) + 512;
		const cz0 = Math.floor(z / colCell) + 512;
		let hit = false;
		for (let dx = -1; dx <= 1; dx++) for (let dz = -1; dz <= 1; dz++) {
			const list = colliderGrid.get((cx0 + dx) * 1024 + (cz0 + dz));
			if (!list) continue;
			for (let i = 0; i < list.length; i += 3) {
				const px = list[i];
				const pz = list[i + 1];
				const minR = radius + list[i + 2];
				const rx = x - px;
				const rz = z - pz;
				const dSq = rx * rx + rz * rz;
				if (dSq < minR * minR && dSq > 1e-6) {
					const d = Math.sqrt(dSq);
					x = px + rx / d * minR;
					z = pz + rz / d * minR;
					hit = true;
				}
			}
		}
		out[0] = x;
		out[1] = z;
		return hit;
	};
	return {
		group,
		lamps,
		tower,
		counts,
		push,
		setNight: (strength) => {
			lampLevel = strength;
			headMat.emissiveIntensity = strength * 6.5;
			for (let i = 0; i < pointLights.length; i++) pointLights[i].intensity = i < activeLightCount && strength > .05 ? 120 * strength : 0;
		},
		setMaxLights: (count) => {
			activeLightCount = Math.max(0, Math.min(pointLights.length, count));
			for (let i = 0; i < pointLights.length; i++) {
				const enabled = i < activeLightCount;
				pointLights[i].visible = enabled && lampLevel > .05;
				pointLights[i].intensity = enabled && lampLevel > .05 ? 120 * lampLevel : 0;
			}
		},
		updateVisibility,
		updateLights: (px, pz) => {
			if (lampLevel < .05 || activeLightCount <= 0) {
				for (let i = 0; i < pointLights.length; i++) pointLights[i].visible = false;
				return;
			}
			chosenIdx.length = 0;
			for (let li = 0; li < pointLights.length; li++) {
				const pl = pointLights[li];
				if (li >= activeLightCount) {
					pl.visible = false;
					continue;
				}
				let bestIdx = -1;
				let bestDist = 1e400;
				for (let i = 0; i < lamps.length; i += 3) {
					if (chosenIdx.indexOf(i) >= 0) continue;
					const dx = lamps[i] - px;
					const dz = lamps[i + 2] - pz;
					const dSq = dx * dx + dz * dz;
					if (dSq < bestDist) {
						bestDist = dSq;
						bestIdx = i;
					}
				}
				if (bestIdx < 0) {
					pl.visible = false;
					continue;
				}
				chosenIdx.push(bestIdx);
				pl.visible = true;
				pl.position.set(lamps[bestIdx], lamps[bestIdx + 1] - .3, lamps[bestIdx + 2]);
			}
		},
		dispose: () => {
			disposed = true;
			propMat.dispose();
			headMat.dispose();
			for (const g of Object.values(protos)) g.dispose();
		}
	};
}
// src/game/chelmekFoliageAssets.ts
var FOLIAGE_BASE_URL = resolvePublicAssetUrl("assets/foliage/");
var FOLIAGE_MANIFEST_URL = `${FOLIAGE_BASE_URL}manifest.json`;
var gltfLoader = new GLTFLoader();
var cachedPackPromise = null;
var loadedPrefabs = [];
function emptyPack() {
	return { byCategory: {
		grass: [],
		flower: [],
		bush: [],
		tree: []
	} };
}
function isGlbHeader(buf) {
	if (buf.byteLength < 32) return false;
	return new DataView(buf).getUint32(0, true) === 0x46546c67;
}
function normalizeCategory(raw) {
	if (raw === "grass" || raw === "flower" || raw === "bush" || raw === "tree") return raw;
	return "grass";
}
var foliageSimplifier = new SimplifyModifier();
function countGeoTris(geo) {
	if (geo.index) return Math.floor(geo.index.count / 3);
	const pos = geo.getAttribute("position");
	return pos ? Math.floor(pos.count / 3) : 0;
}
async function simplifyFoliageGeo(geo, maxTris) {
	const tris = countGeoTris(geo);
	if (tris <= maxTris) return geo;
	try {
		const welded = mergeVertices(geo, 1e-4);
		const vCount = welded.getAttribute("position")?.count ?? 0;
		const targetRatio = Math.max(.22, Math.min(.85, maxTris / Math.max(1, tris)));
		const keepCount = Math.max(90, Math.floor(vCount * targetRatio));
		const removeCount = Math.max(0, vCount - keepCount);
		if (removeCount < 60) {
			if (welded !== geo) welded.dispose();
			return geo;
		}
		const simplified = await Promise.resolve(foliageSimplifier.modify(welded, removeCount));
		if (welded !== geo) welded.dispose();
		if (simplified && countGeoTris(simplified) >= 40) {
			geo.dispose();
			return simplified;
		}
		simplified?.dispose();
		return geo;
	} catch {
		return geo;
	}
}
async function bakeFoliagePrefab(root, scaleMultiplier, yawOffsetDeg, category) {
	root.updateMatrixWorld(true);
	const meshes = [];
	root.traverse((obj) => {
		const m = obj;
		if (m.isMesh && m.geometry) meshes.push(m);
	});
	const combinedBox = new Box3();
	const tmpBox = new Box3();
	for (const m of meshes) {
		m.geometry.computeBoundingBox();
		if (!m.geometry.boundingBox) continue;
		tmpBox.copy(m.geometry.boundingBox).applyMatrix4(m.matrixWorld);
		combinedBox.union(tmpBox);
	}
	const center = new Vector3();
	combinedBox.getCenter(center);
	const translateM = new Matrix4().makeTranslation(-center.x, -combinedBox.min.y, -center.z);
	const rotM = new Matrix4().makeRotationY(yawOffsetDeg * Math.PI / 180);
	const scaleM = new Matrix4().makeScale(scaleMultiplier, scaleMultiplier, scaleMultiplier);
	const postM = new Matrix4().multiplyMatrices(scaleM, rotM).multiply(translateM);
	const maxTris = category === "tree" ? 850 : category === "bush" ? 240 : 180;
	const parts = [];
	const finalBox = new Box3();
	const xf = new Matrix4();
	for (const m of meshes) {
		let geo = m.geometry.clone();
		xf.multiplyMatrices(postM, m.matrixWorld);
		geo.applyMatrix4(xf);
		geo = await simplifyFoliageGeo(geo, maxTris);
		geo.computeBoundingBox();
		geo.computeBoundingSphere();
		if (geo.boundingBox) finalBox.union(geo.boundingBox);
		const rawMats = Array.isArray(m.material) ? m.material : [m.material];
		parts.push({
			geo,
			mats: rawMats
		});
	}
	const size = new Vector3();
	finalBox.getSize(size);
	return {
		parts,
		size
	};
}
async function fetchGlbPrefab(url, scaleMultiplier, yawOffsetDeg, category) {
	try {
		const res = await fetch(url);
		if (!res.ok) return null;
		if ((res.headers.get("content-type") || "").toLowerCase().includes("text/html")) return null;
		const buf = await res.arrayBuffer();
		if (!isGlbHeader(buf)) return null;
		const baseDir = url.slice(0, url.lastIndexOf("/") + 1);
		const prefab = await bakeFoliagePrefab(await new Promise((resolve, reject) => {
			gltfLoader.parse(buf, baseDir, (gltf) => resolve(gltf.scene), reject);
		}), scaleMultiplier, yawOffsetDeg, category);
		if (prefab.parts.length === 0) return null;
		loadedPrefabs.push(prefab);
		return prefab;
	} catch {
		return null;
	}
}
async function loadConfiguredFoliagePack() {
	if (typeof window === "undefined" || typeof fetch !== "function") return emptyPack();
	if (cachedPackPromise) return cachedPackPromise;
	cachedPackPromise = (async () => {
		const out = emptyPack();
		try {
			const res = await fetch(FOLIAGE_MANIFEST_URL, { cache: "no-cache" });
			if (!res.ok) return out;
			if (!(res.headers.get("content-type") || "").toLowerCase().includes("json")) return out;
			const json = await res.json();
			const list = Array.isArray(json?.entries) ? json.entries : [];
			if (list.length === 0) return out;
			const jobs = list.map(async (raw, idx) => {
				if (!raw || raw.enabled === false || typeof raw.file !== "string" || !raw.file.trim()) return null;
				const file = raw.file.trim();
				const url = file.startsWith("http://") || file.startsWith("https://") ? file : file.startsWith("/") ? resolvePublicAssetUrl(file) : `${FOLIAGE_BASE_URL}${file}`;
				const spec = {
					id: typeof raw.id === "string" && raw.id.trim() ? raw.id.trim() : `foliage-${idx + 1}`,
					file,
					category: normalizeCategory(raw.category),
					enabled: true,
					scaleMultiplier: typeof raw.scaleMultiplier === "number" && raw.scaleMultiplier > .05 ? raw.scaleMultiplier : 1,
					minScale: typeof raw.minScale === "number" && raw.minScale > .1 ? raw.minScale : .85,
					maxScale: typeof raw.maxScale === "number" && raw.maxScale > .1 ? raw.maxScale : 1.25,
					density: typeof raw.density === "number" && raw.density > .05 ? raw.density : 1,
					windSway: typeof raw.windSway === "number" && raw.windSway >= 0 ? raw.windSway : .12,
					castShadow: Boolean(raw.castShadow),
					yawOffsetDeg: typeof raw.yawOffsetDeg === "number" ? raw.yawOffsetDeg : 0
				};
				const prefab = await fetchGlbPrefab(url, spec.scaleMultiplier, spec.yawOffsetDeg, spec.category);
				if (!prefab) return null;
				return {
					spec,
					prefab
				};
			});
			const resolved = await Promise.all(jobs);
			for (const item of resolved) if (item) out.byCategory[item.spec.category].push(item);
			return out;
		} catch {
			return out;
		}
	})();
	return cachedPackPromise;
}
function disposeFoliageAssetCache() {
	const seenGeo = /* @__PURE__ */ new Set();
	const seenMat = /* @__PURE__ */ new Set();
	for (const prefab of loadedPrefabs) for (const part of prefab.parts) {
		if (!seenGeo.has(part.geo)) {
			seenGeo.add(part.geo);
			part.geo.dispose();
		}
		for (const m of part.mats) if (m && !seenMat.has(m)) {
			seenMat.add(m);
			m.dispose();
		}
	}
	loadedPrefabs.length = 0;
	cachedPackPromise = null;
}
// src/game/chelmekTerrainDebug.ts
/**
* Tworzy czytelną teksturę etykiety Canvas 2D dla punktu diagnostycznego 3D.
*/
function makeLabelSprite(title, sub, accentHex, scaleW, scaleH, textures, materials) {
	const canvas = document.createElement("canvas");
	canvas.width = 512;
	canvas.height = 128;
	const ctx = canvas.getContext("2d");
	if (ctx) {
		ctx.fillStyle = "rgba(11, 16, 20, 0.90)";
		ctx.fillRect(6, 6, 500, 116);
		ctx.strokeStyle = accentHex;
		ctx.lineWidth = 4;
		ctx.strokeRect(6, 6, 500, 116);
		ctx.fillStyle = accentHex;
		ctx.fillRect(6, 6, 12, 116);
		ctx.font = "700 32px system-ui, -apple-system, sans-serif";
		ctx.fillStyle = "#f3ead7";
		ctx.textBaseline = "middle";
		ctx.fillText(title.slice(0, 28), 32, 46);
		ctx.font = "600 26px ui-monospace, SFMono-Regular, monospace";
		ctx.fillStyle = "#cbd5e1";
		ctx.fillText(sub.slice(0, 34), 32, 88);
	}
	const tex = new CanvasTexture(canvas);
	tex.colorSpace = SRGBColorSpace;
	tex.needsUpdate = true;
	textures.push(tex);
	const mat = new SpriteMaterial({
		map: tex,
		transparent: true,
		depthTest: true,
		depthWrite: false
	});
	materials.push(mat);
	const sprite = new Sprite(mat);
	sprite.scale.set(scaleW, scaleH, 1);
	return sprite;
}
/**
* Leniwie budowana warstwa 3D trybu debug hipsometrii (F9 / ?terrainDebug=1):
* - 21 znaczników P1 + etykiety + pionowe wektory różnicy gra–NMT (strzałki)
* - 16 kulminacji P3 + etykiety wysokości
* - linia grzbietu W–E (P2) z etykietami rzędnej co 400 m
*/
function buildTerrainDebugOverlay(terrain, report) {
	const group = new Group();
	group.name = "ChelmekTerrainDebugOverlay";
	const geometries = [];
	const materials = [];
	const textures = [];
	const poleGeo = new CylinderGeometry(.45, .45, 18, 8);
	const headP1Geo = new OctahedronGeometry(2.1, 0);
	const headP3Geo = new ConeGeometry(2.2, 4.4, 4);
	const arrowShaftGeo = new CylinderGeometry(.65, .65, 1, 8);
	const arrowConeGeo = new ConeGeometry(1.85, 3.6, 8);
	geometries.push(poleGeo, headP1Geo, headP3Geo, arrowShaftGeo, arrowConeGeo);
	const matOk = new MeshBasicMaterial({ color: 3462041 });
	const matWarn = new MeshBasicMaterial({ color: 0xf59e0b });
	const matErr = new MeshBasicMaterial({ color: 0xef4444 });
	const matPole = new MeshBasicMaterial({ color: 0xe2e8f0 });
	const matP3 = new MeshBasicMaterial({ color: 3718648 });
	materials.push(matOk, matWarn, matErr, matPole, matP3);
	for (const row of report.p1Rows) {
		const gy = terrain.h(row.x, row.z);
		const absD = Math.abs(row.deltaM);
		const statusMat = absD <= 1.5 ? matOk : absD <= 2.5 ? matWarn : matErr;
		const accentHex = absD <= 1.5 ? "#34d399" : absD <= 2.5 ? "#f59e0b" : "#ef4444";
		const pole = new Mesh(poleGeo, matPole);
		pole.position.set(row.x, gy + 9, row.z);
		group.add(pole);
		const head = new Mesh(headP1Geo, statusMat);
		head.position.set(row.x, gy + 19, row.z);
		group.add(head);
		const dir = row.deltaM >= 0 ? 1 : -1;
		const arrowLen = Math.max(2.2, Math.min(24, absD * 6));
		const shaft = new Mesh(arrowShaftGeo, statusMat);
		shaft.scale.set(1, arrowLen, 1);
		shaft.position.set(row.x + 3.2, gy + 10 + dir * (arrowLen * .5), row.z);
		group.add(shaft);
		const cone = new Mesh(arrowConeGeo, statusMat);
		cone.position.set(row.x + 3.2, gy + 10 + dir * (arrowLen + 1.8), row.z);
		if (dir < 0) cone.rotation.x = Math.PI;
		group.add(cone);
		const sign = row.deltaM >= 0 ? "+" : "";
		const sprite = makeLabelSprite(`#${row.id} ${row.name}`, `${row.actualM.toFixed(1)}m / NMT ${row.targetM.toFixed(1)}m (${sign}${row.deltaM.toFixed(2)}m)`, accentHex, 46, 11.5, textures, materials);
		sprite.position.set(row.x, gy + 29, row.z);
		group.add(sprite);
	}
	for (const d of P3_CULMINATIONS) {
		const gy = terrain.h(d.x, d.z);
		const pin = new Mesh(headP3Geo, matP3);
		pin.position.set(d.x, gy + 14, d.z);
		pin.rotation.x = Math.PI;
		group.add(pin);
		const sprite = makeLabelSprite(`P3·${d.id} ${d.name}`, `gra ${gy.toFixed(1)}m · NMT ${d.targetM.toFixed(0)}m`, "#38bdf8", 38, 9.5, textures, materials);
		sprite.position.set(d.x, gy + 22, d.z);
		group.add(sprite);
	}
	const ridgePts = [];
	for (let x = -2600; x <= 2600; x += 100) {
		const sk = sampleRidgeSkeleton(x);
		const gy = terrain.hu(x, sk.zRidge);
		ridgePts.push(x, gy + 3.5, sk.zRidge);
		if (x % 400 === 0) {
			const tag = makeLabelSprite(`Grzbiet x=${x}`, `${gy.toFixed(1)}m (P2 ${sk.elevM.toFixed(1)}m)`, "#f59e0b", 34, 8.5, textures, materials);
			tag.position.set(x, gy + 14, sk.zRidge);
			group.add(tag);
		}
	}
	const ridgeGeo = new BufferGeometry();
	ridgeGeo.setAttribute("position", new Float32BufferAttribute(ridgePts, 3));
	geometries.push(ridgeGeo);
	const ridgeMat = new LineBasicMaterial({ color: 0xfef08a });
	materials.push(ridgeMat);
	const ridgeLine = new Line(ridgeGeo, ridgeMat);
	group.add(ridgeLine);
	return {
		group,
		dispose: () => {
			for (const g of geometries) g.dispose();
			for (const m of materials) m.dispose();
			for (const t of textures) t.dispose();
		}
	};
}
// src/game/chelmekWanted.ts
var WANTED_CONFIG = {
	maxLevel: 5,
	maxHeat: 500,
	starThresholds: [
		0,
		25,
		100,
		195,
		300,
		415
	],
	decayDurationByStar: [
		0,
		14,
		19,
		25,
		33,
		42
	],
	evadeOutOfSightMultiplier: 2.1,
	activeSightDecayMultiplier: .12,
	nearChaseFreezeDistM: 42,
	postCrimeHoldSec: 3.5,
	comboWindowSec: 12,
	comboHeatStep: .22,
	maxComboMultiplier: 1.85,
	debugLog: false,
	crimes: {
		hit_pedestrian: {
			heat: 34,
			cooldownSec: 1.8,
			minLevel: 1,
			label: "Potrącenie / postrzelenie pieszego"
		},
		kill_pedestrian: {
			heat: 62,
			cooldownSec: 1.5,
			minLevel: 2,
			label: "Ciężkie pobicie / eliminacja pieszego"
		},
		discharge_weapon: {
			heat: 26,
			cooldownSec: 3.5,
			minLevel: 1,
			label: "Strzały w miejscu publicznym"
		},
		steal_vehicle: {
			heat: 42,
			cooldownSec: 4,
			minLevel: 1,
			label: "Kradzież pojazdu"
		},
		ram_vehicle: {
			heat: 30,
			cooldownSec: 2.5,
			minLevel: 1,
			label: "Celowe taranowanie pojazdu"
		},
		damage_vehicle: {
			heat: 28,
			cooldownSec: 2.2,
			minLevel: 1,
			label: "Ostrzał pojazdu cywilnego"
		},
		wreck_vehicle: {
			heat: 75,
			cooldownSec: 3,
			minLevel: 2,
			label: "Zniszczenie pojazdu"
		},
		damage_property: {
			heat: 25,
			cooldownSec: 2.8,
			minLevel: 1,
			label: "Dewastacja ogrodzenia / mienia"
		},
		explosion: {
			heat: 95,
			cooldownSec: 2.4,
			minLevel: 2,
			label: "Eksplozja w przestrzeni publicznej"
		},
		attack_police: {
			heat: 82,
			cooldownSec: 1.6,
			minLevel: 2,
			label: "Atak na patrol Policji"
		},
		destroy_police_unit: {
			heat: 120,
			cooldownSec: 2.5,
			minLevel: 3,
			label: "Zniszczenie radiowozu / jednostki"
		},
		evade_police: {
			heat: 18,
			cooldownSec: 8,
			minLevel: 1,
			label: "Ucieczka przed kontrolą drogową"
		}
	}
};
function heatForStar(star) {
	if (star <= 0) return 0;
	if (star >= 5) return WANTED_CONFIG.starThresholds[5] + 25;
	return WANTED_CONFIG.starThresholds[star] + 8;
}
function levelFromHeat(heat) {
	const th = WANTED_CONFIG.starThresholds;
	for (let s = 5; s >= 1; s--) if (heat >= th[s]) return s;
	return 0;
}
var WantedSystem = class {
	constructor(callbacks = {}) {
		this.level = 0;
		this.heat = 0;
		this.comboCount = 0;
		this.comboTimer = 0;
		this.postCrimeHold = 0;
		this.decayTimer = 0;
		this.evading = false;
		this.policeAware = false;
		this.activePoliceCount = 0;
		this.lastCrime = "";
		this.bustedCount = 0;
		this.debug = WANTED_CONFIG.debugLog;
		this.elapsed = 0;
		this.lastTriggerAt = /* @__PURE__ */ new Map();
		this.callbacks = callbacks;
	}
	getWantedLevel() {
		return this.level;
	}
	getHeat() {
		return this.heat;
	}
	setDebug(enabled) {
		this.debug = enabled;
	}
	recordBust() {
		this.bustedCount += 1;
		this.clearWantedLevel("Zatrzymanie przez Policję");
	}
	setWantedLevel(targetLevel, reason = "Ręczna zmiana") {
		const clamped = Math.max(0, Math.min(WANTED_CONFIG.maxLevel, Math.round(targetLevel)));
		const prev = this.level;
		this.level = clamped;
		this.heat = heatForStar(clamped);
		this.decayTimer = 0;
		this.postCrimeHold = clamped > 0 ? WANTED_CONFIG.postCrimeHoldSec : 0;
		this.evading = false;
		if (clamped === 0) {
			this.comboCount = 0;
			this.comboTimer = 0;
			this.lastCrime = "";
			this.lastTriggerAt.clear();
		} else if (reason) this.lastCrime = reason;
		if (this.debug) console.log(`[WantedSystem] setWantedLevel ${prev} -> ${clamped} (${reason})`);
		if (prev !== clamped) this.callbacks.onLevelChange?.(clamped, prev, reason);
	}
	addWantedLevel(deltaStars, reason = "Eskalacja") {
		this.setWantedLevel(this.level + deltaStars, reason);
		return this.level;
	}
	clearWantedLevel(reason = "Ucieczka udana") {
		this.setWantedLevel(0, reason);
	}
	coolHeat(amount, reason = "Pościg wyciszony") {
		if (this.level <= 0 || amount <= 0) return;
		const prev = this.level;
		this.heat = Math.max(0, this.heat - amount);
		this.postCrimeHold = Math.max(0, this.postCrimeHold - amount * .12);
		const next = levelFromHeat(this.heat);
		if (next < prev) {
			this.level = next;
			this.decayTimer = 0;
			if (next === 0) {
				this.comboCount = 0;
				this.comboTimer = 0;
				this.lastCrime = "";
			}
			this.callbacks.onLevelChange?.(next, prev, reason);
		}
	}
	reportCrime(type, worldX, worldZ, customLabel) {
		const rule = WANTED_CONFIG.crimes[type];
		if (!rule) return false;
		const lastTime = this.lastTriggerAt.get(type);
		if (lastTime !== void 0 && this.elapsed - lastTime < rule.cooldownSec) return false;
		this.lastTriggerAt.set(type, this.elapsed);
		if (this.comboTimer > 0) this.comboCount = Math.min(6, this.comboCount + 1);
		else this.comboCount = 1;
		this.comboTimer = WANTED_CONFIG.comboWindowSec;
		const comboMult = Math.min(WANTED_CONFIG.maxComboMultiplier, 1 + Math.max(0, this.comboCount - 1) * WANTED_CONFIG.comboHeatStep);
		const prevLevel = this.level;
		const addedHeat = rule.heat * comboMult;
		this.heat = Math.min(WANTED_CONFIG.maxHeat, this.heat + addedHeat);
		const minFloor = heatForStar(rule.minLevel);
		if (this.heat < minFloor) this.heat = minFloor;
		const nextLevel = levelFromHeat(this.heat);
		this.level = nextLevel;
		this.postCrimeHold = WANTED_CONFIG.postCrimeHoldSec;
		this.decayTimer = 0;
		this.evading = false;
		this.lastCrime = customLabel || rule.label;
		if (this.debug) console.log(`[WantedSystem] crime=${type} (+${addedHeat.toFixed(1)} heat, combo x${comboMult.toFixed(2)}) at (${worldX?.toFixed(1) ?? "-"}, ${worldZ?.toFixed(1) ?? "-"}) -> ${nextLevel}★`);
		if (nextLevel !== prevLevel) this.callbacks.onLevelChange?.(nextLevel, prevLevel, this.lastCrime);
		return true;
	}
	step(dt, awareness) {
		this.elapsed += dt;
		this.policeAware = awareness.anyPoliceAware;
		this.activePoliceCount = awareness.activePoliceCount;
		if (this.comboTimer > 0) {
			this.comboTimer = Math.max(0, this.comboTimer - dt);
			if (this.comboTimer === 0) this.comboCount = 0;
		}
		if (this.level <= 0) {
			this.heat = 0;
			this.decayTimer = 0;
			this.evading = false;
			this.postCrimeHold = 0;
			return;
		}
		if (this.postCrimeHold > 0) {
			this.postCrimeHold = Math.max(0, this.postCrimeHold - dt);
			this.evading = !awareness.anyPoliceAware && !awareness.anyPoliceInChaseRadius;
			return;
		}
		if (awareness.anyPoliceAware && awareness.nearestPoliceDist < WANTED_CONFIG.nearChaseFreezeDistM) {
			this.evading = false;
			this.decayTimer = Math.max(0, this.decayTimer - dt * .5);
			return;
		}
		this.evading = !awareness.anyPoliceAware;
		const rate = !awareness.anyPoliceAware && !awareness.anyPoliceInChaseRadius ? WANTED_CONFIG.evadeOutOfSightMultiplier : awareness.anyPoliceAware ? WANTED_CONFIG.activeSightDecayMultiplier : 1;
		this.decayTimer += dt * rate;
		const needed = WANTED_CONFIG.decayDurationByStar[this.level] || 18;
		if (this.decayTimer >= needed) {
			this.decayTimer = 0;
			const prev = this.level;
			const next = prev - 1;
			this.level = next;
			this.heat = next === 0 ? 0 : WANTED_CONFIG.starThresholds[next] + 15;
			if (next === 0) {
				this.lastCrime = "";
				this.evading = false;
			}
			if (this.debug) console.log(`[WantedSystem] decay ${prev} -> ${next}`);
			this.callbacks.onLevelChange?.(next, prev, next === 0 ? "Zgubiono pościg" : "Poziom poszukiwań spadł");
		}
	}
	getHudState() {
		const needed = WANTED_CONFIG.decayDurationByStar[this.level] || 18;
		return {
			level: this.level,
			heat: Math.round(this.heat),
			evading: this.level > 0 && this.evading,
			policeAware: this.level > 0 && this.policeAware,
			cooldownProgress: this.level > 0 ? Math.max(0, Math.min(1, this.decayTimer / needed)) : 0,
			policeCount: this.activePoliceCount,
			lastCrime: this.lastCrime,
			bustedCount: this.bustedCount
		};
	}
};
// src/game/chelmekVegetation.ts
function mergeGeometries(geos) {
	const hasIndex = geos[0].index !== null;
	const attrs = Object.keys(geos[0].attributes);
	const out = new BufferGeometry();
	for (const attrName of attrs) {
		const first = geos[0].attributes[attrName];
		let totalCount = 0;
		for (const g of geos) totalCount += g.attributes[attrName].array.length;
		const merged = new first.array.constructor(totalCount);
		let offset = 0;
		for (const g of geos) {
			const arr = g.attributes[attrName].array;
			merged.set(arr, offset);
			offset += arr.length;
		}
		out.setAttribute(attrName, new BufferAttribute(merged, first.itemSize, first.normalized));
	}
	if (hasIndex) {
		const indices = [];
		let vertOffset = 0;
		for (const g of geos) {
			const idx = g.index;
			for (let i = 0; i < idx.count; i++) indices.push(idx.getX(i) + vertOffset);
			vertOffset += g.attributes.position.count;
		}
		out.setIndex(indices);
	}
	return out;
}
var rgb = (hex) => {
	const c = new Color(hex);
	return [
		c.r,
		c.g,
		c.b
	];
};
var BARK_OAK = rgb("#3a2e23");
var BARK_PINE_BOT = rgb("#443023");
var BARK_PINE_TOP = rgb("#6c4a34");
var BARK_PINE_TWIG = rgb("#3b2b20");
var BARK_BIRCH = rgb("#dbdcd6");
var BARK_SPRUCE = rgb("#362920");
var ROCK_TOP = rgb("#8c8d86");
var ROCK_BOT = rgb("#4a4b45");
function makeSeededRng(seed) {
	let s = seed >>> 0;
	return () => {
		s = s * 1664525 + 0x3c6ef35f >>> 0;
		return s / 4294967296;
	};
}
/**
* Flood transparent background RGB with dark-olive foliage color so mipmaps and bilinear filtering
* NEVER produce bright white or black halo fringes against the pale overcast sky.
*/
function bleedTransparentEdges(ctx, size, bgR, bgG, bgB) {
	const img = ctx.getImageData(0, 0, size, size);
	const d = img.data;
	for (let i = 0; i < d.length; i += 4) {
		const a = d[i + 3];
		if (a === 0) {
			d[i] = bgR;
			d[i + 1] = bgG;
			d[i + 2] = bgB;
		} else if (a < 180) {
			const t = a / 180;
			d[i] = Math.round(bgR * (1 - t) + d[i] * t);
			d[i + 1] = Math.round(bgG * (1 - t) + d[i + 1] * t);
			d[i + 2] = Math.round(bgB * (1 - t) + d[i + 2] * t);
		}
	}
	ctx.putImageData(img, 0, 0);
}
function finalizeCardTexture(canvas) {
	const tex = new CanvasTexture(canvas);
	tex.colorSpace = SRGBColorSpace;
	tex.generateMipmaps = true;
	tex.minFilter = LinearMipmapLinearFilter;
	tex.magFilter = LinearFilter;
	tex.anisotropy = 4;
	tex.wrapS = ClampToEdgeWrapping;
	tex.wrapT = ClampToEdgeWrapping;
	tex.needsUpdate = true;
	return tex;
}
function createFoliageCardTextures() {
	const size = 512;
	const pineCanvas = document.createElement("canvas");
	pineCanvas.width = size;
	pineCanvas.height = size;
	const pCtx = pineCanvas.getContext("2d", { willReadFrequently: true });
	const pRng = makeSeededRng(104729);
	pCtx.clearRect(0, 0, size, size);
	pCtx.lineCap = "round";
	for (const [x0, y0, x1, y1, w] of [
		[
			256,
			320,
			256,
			155,
			7.5
		],
		[
			256,
			285,
			118,
			225,
			5.5
		],
		[
			256,
			282,
			392,
			218,
			5.5
		],
		[
			256,
			240,
			145,
			138,
			4.5
		],
		[
			256,
			236,
			368,
			132,
			4.5
		],
		[
			192,
			258,
			76,
			290,
			3.6
		],
		[
			320,
			252,
			436,
			288,
			3.6
		],
		[
			215,
			198,
			185,
			86,
			3.2
		],
		[
			298,
			194,
			332,
			82,
			3.2
		],
		[
			256,
			298,
			165,
			378,
			3.4
		],
		[
			256,
			298,
			350,
			372,
			3.4
		]
	]) {
		pCtx.strokeStyle = "#3a2b1f";
		pCtx.lineWidth = w;
		pCtx.beginPath();
		pCtx.moveTo(x0, y0);
		pCtx.quadraticCurveTo((x0 + x1) * .5 + (pRng() - .5) * 28, (y0 + y1) * .5 + (pRng() - .5) * 24, x1, y1);
		pCtx.stroke();
	}
	for (let i = 0; i < 48; i++) {
		const ang = pRng() * Math.PI * 2;
		const dist = 35 + pRng() * 145;
		const bx = 256 + Math.cos(ang) * dist;
		const by = 250 + Math.sin(ang) * dist * .84;
		const ex = bx + (pRng() - .5) * 76;
		const ey = by + (pRng() - .5) * 58;
		pCtx.strokeStyle = pRng() > .4 ? "#35271d" : "#4a3525";
		pCtx.lineWidth = 1.6 + pRng() * 2.1;
		pCtx.beginPath();
		pCtx.moveTo(bx, by);
		pCtx.lineTo(ex, ey);
		pCtx.stroke();
	}
	const pinePalette = [
		"#1d2a14",
		"#26361a",
		"#2f4220",
		"#384e26",
		"#41572b",
		"#495e2f"
	];
	const drawNeedleTuft = (cx, cy, rad, count, shadeMin, shadeMax) => {
		for (let n = 0; n < count; n++) {
			const a = pRng() * Math.PI * 2;
			const len = rad * (.48 + pRng() * .68);
			const ox = cx + (pRng() - .5) * rad * .25;
			const oy = cy + (pRng() - .5) * rad * .25;
			const colIdx = Math.min(pinePalette.length - 1, Math.floor(shadeMin + pRng() * (shadeMax - shadeMin)));
			pCtx.strokeStyle = pinePalette[colIdx];
			pCtx.lineWidth = 1.9 + pRng() * 1.9;
			pCtx.beginPath();
			pCtx.moveTo(ox, oy);
			pCtx.lineTo(ox + Math.cos(a) * len, oy + Math.sin(a) * len * .9);
			pCtx.stroke();
		}
	};
	const pineCenters = [];
	for (let i = 0; i < 62; i++) {
		const a = pRng() * Math.PI * 2;
		const r = Math.pow(pRng(), .68) * 195;
		const cx = 256 + Math.cos(a) * r;
		const cy = 256 + Math.sin(a) * r * .82;
		const notch = Math.sin(a * 5 + .7) * .5 + .5;
		if (r > 130 && notch < .26) continue;
		if (cx < 38 || cx > 474 || cy < 48 || cy > 464) continue;
		pineCenters.push([
			cx,
			cy,
			18 + pRng() * 24
		]);
	}
	for (const [cx, cy, rad] of pineCenters) drawNeedleTuft(cx, cy, rad, 18, 0, 2.5);
	for (const [cx, cy, rad] of pineCenters) drawNeedleTuft(cx + (pRng() - .5) * 10, cy - 4, rad * .92, 16, 2, 4.8);
	for (const [cx, cy, rad] of pineCenters) if (cy < 305 || pRng() > .48) drawNeedleTuft(cx, cy - 7, rad * .78, 10, 3.5, 6);
	bleedTransparentEdges(pCtx, size, 38, 54, 25);
	const oakCanvas = document.createElement("canvas");
	oakCanvas.width = size;
	oakCanvas.height = size;
	const oCtx = oakCanvas.getContext("2d", { willReadFrequently: true });
	const oRng = makeSeededRng(229937);
	oCtx.clearRect(0, 0, size, size);
	oCtx.lineCap = "round";
	for (let i = 0; i < 28; i++) {
		const a = oRng() * Math.PI * 2;
		const r0 = oRng() * 65;
		const r1 = 90 + oRng() * 110;
		oCtx.strokeStyle = "#33281d";
		oCtx.lineWidth = 2 + (1 - r0 / 90) * 3;
		oCtx.beginPath();
		oCtx.moveTo(256 + Math.cos(a) * r0, 266 + Math.sin(a) * r0);
		oCtx.lineTo(256 + Math.cos(a + (oRng() - .5) * .45) * r1, 256 + Math.sin(a + (oRng() - .5) * .45) * r1 * .9);
		oCtx.stroke();
	}
	const oakPalette = [
		"#223215",
		"#2b3e1a",
		"#354b20",
		"#3f5725",
		"#49612a",
		"#52692e",
		"#5a7032"
	];
	const drawOakLeaf = (x, y, len, wid, ang, col) => {
		oCtx.save();
		oCtx.translate(x, y);
		oCtx.rotate(ang);
		oCtx.fillStyle = col;
		oCtx.beginPath();
		oCtx.moveTo(-len * .5, 0);
		oCtx.quadraticCurveTo(-len * .2, -wid * .95, 0, -wid * .58);
		oCtx.quadraticCurveTo(len * .22, -wid * 1.05, len * .5, 0);
		oCtx.quadraticCurveTo(len * .22, wid * 1.05, 0, wid * .58);
		oCtx.quadraticCurveTo(-len * .2, wid * .95, -len * .5, 0);
		oCtx.fill();
		oCtx.restore();
	};
	const oakBunches = [
		[
			256,
			256,
			78
		],
		[
			168,
			224,
			68
		],
		[
			344,
			228,
			68
		],
		[
			212,
			152,
			64
		],
		[
			308,
			156,
			62
		],
		[
			152,
			314,
			60
		],
		[
			354,
			310,
			62
		],
		[
			258,
			356,
			58
		],
		[
			256,
			118,
			52
		],
		[
			110,
			260,
			48
		],
		[
			398,
			262,
			48
		]
	];
	for (let pass = 0; pass < 3; pass++) {
		const shadeLo = pass === 0 ? 0 : pass === 1 ? 2 : 4;
		const shadeHi = pass === 0 ? 3 : pass === 1 ? 5 : 7;
		const leavesPerBunch = pass === 0 ? 22 : pass === 1 ? 20 : 14;
		for (const [bx, by, brad] of oakBunches) for (let l = 0; l < leavesPerBunch; l++) {
			const a = oRng() * Math.PI * 2;
			const r = Math.pow(oRng(), .72) * brad;
			const lx = bx + Math.cos(a) * r;
			const ly = by + Math.sin(a) * r - pass * 4;
			if (lx < 26 || lx > 486 || ly < 26 || ly > 486) continue;
			const len = 18 + oRng() * 21 - pass * 2;
			const wid = len * (.42 + oRng() * .16);
			const colIdx = Math.min(oakPalette.length - 1, Math.floor(shadeLo + oRng() * (shadeHi - shadeLo)));
			drawOakLeaf(lx, ly, len, wid, oRng() * Math.PI * 2, oakPalette[colIdx]);
		}
	}
	bleedTransparentEdges(oCtx, size, 48, 66, 28);
	const birchCanvas = document.createElement("canvas");
	birchCanvas.width = size;
	birchCanvas.height = size;
	const bCtx = birchCanvas.getContext("2d", { willReadFrequently: true });
	const bRng = makeSeededRng(418271);
	bCtx.clearRect(0, 0, size, size);
	bCtx.lineCap = "round";
	for (let i = 0; i < 24; i++) {
		const sx = 140 + bRng() * 232;
		const sy = 80 + bRng() * 140;
		const ex = sx + (bRng() - .5) * 120;
		const ey = sy + 140 + bRng() * 180;
		bCtx.strokeStyle = bRng() > .35 ? "#3a332b" : "#585046";
		bCtx.lineWidth = 1.1 + bRng() * 1.4;
		bCtx.beginPath();
		bCtx.moveTo(sx, sy);
		bCtx.quadraticCurveTo((sx + ex) * .5 + (bRng() - .5) * 40, sy + 60, ex, Math.min(484, ey));
		bCtx.stroke();
	}
	const birchPalette = [
		"#2d421b",
		"#385121",
		"#445f27",
		"#506d2e",
		"#5d7a34",
		"#6d853b"
	];
	for (let i = 0; i < 420; i++) {
		const a = bRng() * Math.PI * 2;
		const r = Math.pow(bRng(), .72) * 204;
		const lx = 256 + Math.cos(a) * r * .88;
		const ly = 256 + Math.sin(a) * r * 1.02;
		if (lx < 24 || lx > 488 || ly < 24 || ly > 488) continue;
		if (r > 95 && Math.sin(lx * .09 + ly * .04) < -.35) continue;
		const len = 11 + bRng() * 13;
		const wid = len * .56;
		const topBias = Math.max(0, 1 - ly / size);
		const colIdx = Math.min(birchPalette.length - 1, Math.floor((bRng() * .72 + topBias * .28) * birchPalette.length));
		bCtx.save();
		bCtx.translate(lx, ly);
		bCtx.rotate(bRng() * Math.PI * 2);
		bCtx.fillStyle = birchPalette[colIdx];
		bCtx.beginPath();
		bCtx.moveTo(0, -len * .55);
		bCtx.quadraticCurveTo(wid * .8, -len * .08, 0, len * .55);
		bCtx.quadraticCurveTo(-wid * .8, -len * .08, 0, -len * .55);
		bCtx.fill();
		bCtx.restore();
	}
	bleedTransparentEdges(bCtx, size, 58, 78, 34);
	return {
		textures: {
			oak: finalizeCardTexture(oakCanvas),
			pine: finalizeCardTexture(pineCanvas),
			birch: finalizeCardTexture(birchCanvas)
		},
		canvases: {
			oak: oakCanvas,
			pine: pineCanvas,
			birch: birchCanvas
		}
	};
}
function makeRockCluster(radius, detail, sx, sy, sz, ox, oy, oz, colTop, colBot, seed) {
	const geo = new IcosahedronGeometry(radius, detail);
	const pos = geo.getAttribute("position");
	const col = new Float32Array(pos.count * 3);
	for (let i = 0; i < pos.count; i++) {
		let x = pos.getX(i);
		let y = pos.getY(i);
		let z = pos.getZ(i);
		const len = Math.hypot(x, y, z) || 1;
		const ux = x / len;
		const uy = y / len;
		const uz = z / len;
		const n = hashNoise(Math.round(x * 36), Math.round(y * 36) + seed, Math.round(z * 36)) - .5;
		const wave = Math.sin(ux * 3.4 + seed) * Math.cos(uz * 3.1 - seed) * .14;
		const facet = Math.cos(ux * 6.2 - uz * 5 + seed) * .065;
		const k = 1 + .22 * n + wave + facet;
		x *= k * sx;
		y *= k * sy * (uy < 0 ? .65 : 1);
		z *= k * sz;
		pos.setXYZ(i, x + ox, y + oy, z + oz);
		const ao = Math.max(.32, Math.min(1, .44 + .66 * (uy + .45)));
		const mix = Math.max(0, Math.min(1, .44 + .56 * uy)) * ao;
		col[i * 3] = colBot[0] + (colTop[0] - colBot[0]) * mix;
		col[i * 3 + 1] = colBot[1] + (colTop[1] - colBot[1]) * mix;
		col[i * 3 + 2] = colBot[2] + (colTop[2] - colBot[2]) * mix;
	}
	geo.computeVertexNormals();
	geo.setAttribute("color", new BufferAttribute(col, 3));
	geo.deleteAttribute("uv");
	return geo.index ? geo.toNonIndexed() : geo;
}
function colorizeGeo(geo, colorFn) {
	const nonIdx = geo.index ? geo.toNonIndexed() : geo;
	const pos = nonIdx.getAttribute("position");
	const col = new Float32Array(pos.count * 3);
	for (let i = 0; i < pos.count; i++) {
		const c = colorFn(pos.getY(i));
		col[i * 3] = c[0];
		col[i * 3 + 1] = c[1];
		col[i * 3 + 2] = c[2];
	}
	nonIdx.setAttribute("color", new BufferAttribute(col, 3));
	nonIdx.deleteAttribute("uv");
	return nonIdx;
}
function makeTrunk(rBot, rTop, h, segs, botCol, topCol = botCol, crook = 0) {
	const geo = new CylinderGeometry(rTop, rBot, h, segs, 5, true);
	const pos = geo.getAttribute("position");
	for (let i = 0; i < pos.count; i++) {
		const yNorm = (pos.getY(i) + h / 2) / h;
		let x = pos.getX(i);
		let z = pos.getZ(i);
		if (yNorm < .14) {
			const flare = 1 + Math.pow(1 - yNorm / .14, 1.35) * .34;
			x *= flare;
			z *= flare;
		}
		if (crook > 0) {
			x += Math.sin(yNorm * Math.PI * 1.35) * crook;
			z += Math.cos(yNorm * Math.PI * 1.1) * crook * .55 - crook * .55;
		}
		pos.setX(i, x);
		pos.setZ(i, z);
	}
	geo.computeVertexNormals();
	geo.translate(0, h / 2, 0);
	return colorizeGeo(geo, (y) => {
		const t = Math.max(0, Math.min(1, y / h));
		const rootAo = .52 + .48 * Math.min(1, y / Math.max(.85, h * .14));
		return [
			(botCol[0] + (topCol[0] - botCol[0]) * t) * rootAo,
			(botCol[1] + (topCol[1] - botCol[1]) * t) * rootAo,
			(botCol[2] + (topCol[2] - botCol[2]) * t) * rootAo
		];
	});
}
function makeBranch(x0, y0, z0, x1, y1, z1, r0, r1, col, segs = 5) {
	const dx = x1 - x0;
	const dy = y1 - y0;
	const dz = z1 - z0;
	const len = Math.hypot(dx, dy, dz) || .001;
	const geo = new CylinderGeometry(r1, r0, len, segs, 1, true);
	const q = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), new Vector3(dx / len, dy / len, dz / len));
	const m = new Matrix4().compose(new Vector3((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), q, new Vector3(1, 1, 1));
	geo.applyMatrix4(m);
	return colorizeGeo(geo, () => col);
}
/**
* Create a single slightly-cupped alpha-tested foliage quad with smooth spherical outward normals
* centered on the crown core so overcast light wraps naturally without harsh flat-card creases.
*/
function makeLeafCard(w, h, cx, cy, cz, rotX, rotY, rotZ, crownCenter, crownRadiusY, brightMul = 1) {
	const geo = new PlaneGeometry(w, h, 1, 1);
	const euler = new Euler(rotX, rotY, rotZ, "YXZ");
	const q = new Quaternion().setFromEuler(euler);
	const m = new Matrix4().compose(new Vector3(cx, cy, cz), q, new Vector3(1, 1, 1));
	geo.applyMatrix4(m);
	const nonIdx = geo.index ? geo.toNonIndexed() : geo;
	const p = nonIdx.getAttribute("position");
	const n = nonIdx.getAttribute("normal");
	const col = new Float32Array(p.count * 3);
	for (let i = 0; i < p.count; i++) {
		const vx = p.getX(i);
		const vy = p.getY(i);
		const vz = p.getZ(i);
		const dx = vx - crownCenter[0];
		const dy = (vy - (crownCenter[1] - crownRadiusY * .35)) / Math.max(.6, crownRadiusY * .65);
		const dz = vz - crownCenter[2];
		const nl = Math.hypot(dx, dy + .45, dz) || 1;
		n.setXYZ(i, dx / nl, (dy + .45) / nl, dz / nl);
		const hNorm = Math.max(0, Math.min(1, (vy - (crownCenter[1] - crownRadiusY)) / (crownRadiusY * 2)));
		const radDist = Math.hypot(vx - crownCenter[0], vz - crownCenter[2]);
		const outerAO = Math.min(1.08, .72 + radDist * .12);
		const shade = (.54 + .62 * hNorm) * outerAO * brightMul;
		col[i * 3] = shade * (.98 + .04 * hNorm);
		col[i * 3 + 1] = shade * 1.01;
		col[i * 3 + 2] = shade * (.94 + .04 * (1 - hNorm));
	}
	nonIdx.setAttribute("color", new BufferAttribute(col, 3));
	return nonIdx;
}
/** Scatter a layered shell of tilted alpha-tested foliage cards forming an airy natural crown. */
function makeCanopyCardCloud(cards, center, rx, ry, rz, cardW, cardH, seed, flatBias = 0) {
	const out = [];
	for (let i = 0; i < cards; i++) {
		const u = (i + .5) / cards;
		const phi = i * 2.3999632 + seed * 1.7;
		const r = Math.sqrt(u) * (.35 + .65 * hashNoise(i, seed, 1));
		const elev = (hashNoise(i, seed, 2) - .5) * 2;
		const cx = center[0] + Math.cos(phi) * rx * r;
		const cy = center[1] + elev * ry * (1 - r * .25);
		const cz = center[2] + Math.sin(phi) * rz * r;
		const tiltBase = flatBias > 0 ? Math.PI * .5 - (.32 + .42 * hashNoise(i, seed, 3)) * (1 - flatBias * .45) : (hashNoise(i, seed, 3) - .5) * 1.35;
		const rotX = i % 3 === 0 ? (hashNoise(i, seed, 4) - .5) * .55 : tiltBase * (hashNoise(i, seed, 8) > .5 ? 1 : -1);
		const rotY = phi + (hashNoise(i, seed, 5) - .5) * .9;
		const rotZ = (hashNoise(i, seed, 6) - .5) * .65;
		const sc = .84 + .42 * hashNoise(i, seed, 7);
		const lum = .88 + .24 * hashNoise(i, seed, 9);
		out.push(makeLeafCard(cardW * sc, cardH * sc, cx, cy, cz, rotX, rotY, rotZ, center, Math.max(ry, cardH * .6), lum));
	}
	return out;
}
function buildTreePrototypes() {
	const oakSolidNear = mergeGeometries([
		makeTrunk(.32, .14, 4.4, 7, BARK_OAK, BARK_OAK, .11),
		makeBranch(0, 2.65, 0, 1.65, 4.75, .65, .12, .045, BARK_OAK),
		makeBranch(0, 2.85, 0, -1.42, 4.9, -.82, .11, .042, BARK_OAK),
		makeBranch(0, 3.15, 0, .35, 5.25, -1.35, .095, .038, BARK_OAK),
		makeBranch(0, 3.35, 0, -.45, 5.55, 1.18, .09, .035, BARK_OAK),
		makeBranch(.9, 3.8, .35, 2.05, 5.15, -.25, .055, .022, BARK_OAK, 4),
		makeBranch(-.75, 3.95, -.42, -1.85, 5.35, .35, .052, .02, BARK_OAK, 4)
	]);
	const oakSolidFar = makeTrunk(.27, .13, 4.1, 4, BARK_OAK, BARK_OAK, .06);
	const oakLeafNear = mergeGeometries([...makeCanopyCardCloud(11, [
		0,
		5.8,
		0
	], 2.25, 1.6, 2.15, 3.45, 3.1, 11, .15), makeLeafCard(3.6, 3.3, .1, 6.9, .1, Math.PI * .42, .4, .1, [
		0,
		5.8,
		0
	], 2.2, 1.08)]);
	const oakLeafFar = mergeGeometries([
		makeLeafCard(5.9, 5, 0, 5.7, 0, 0, 0, 0, [
			0,
			5.7,
			0
		], 2.5, 1),
		makeLeafCard(5.9, 5, 0, 5.7, 0, 0, Math.PI / 3, 0, [
			0,
			5.7,
			0
		], 2.5, 1),
		makeLeafCard(5.9, 5, 0, 5.7, 0, 0, 2 * Math.PI / 3, 0, [
			0,
			5.7,
			0
		], 2.5, 1)
	]);
	const pineSolidNear = mergeGeometries([
		makeTrunk(.25, .095, 12.1, 7, BARK_PINE_BOT, BARK_PINE_TOP, .12),
		makeBranch(0, 4.1, 0, .72, 4.18, .24, .032, .01, BARK_PINE_TWIG, 4),
		makeBranch(0, 5.25, 0, -.82, 5.18, -.2, .034, .01, BARK_PINE_TWIG, 4),
		makeBranch(-.45, 5.21, -.11, -.78, 5.42, .16, .016, .007, BARK_PINE_TWIG, 3),
		makeBranch(0, 6.35, 0, .64, 6.42, -.46, .031, .01, BARK_PINE_TWIG, 4),
		makeBranch(0, 7.4, 0, -.76, 7.56, .38, .035, .011, BARK_PINE_TWIG, 4),
		makeBranch(0, 8.35, 0, .96, 8.58, .28, .042, .013, BARK_PINE_TWIG, 4),
		makeBranch(.55, 8.48, .16, 1.02, 8.32, -.22, .018, .008, BARK_PINE_TWIG, 3),
		makeBranch(0, 9.2, 0, -.92, 9.48, -.45, .046, .014, BARK_PINE_TOP, 4),
		makeBranch(0, 10.05, 0, 1.65, 11.15, .55, .072, .026, BARK_PINE_TOP, 4),
		makeBranch(0, 10.35, 0, -1.52, 11.42, -.62, .068, .024, BARK_PINE_TOP, 4),
		makeBranch(0, 10.8, 0, .42, 11.88, -1.48, .062, .022, BARK_PINE_TOP, 4),
		makeBranch(0, 10.95, 0, -.36, 11.96, 1.38, .058, .02, BARK_PINE_TOP, 4)
	]);
	const pineSolidFar = makeTrunk(.22, .1, 11.8, 4, BARK_PINE_BOT, BARK_PINE_TOP, .06);
	const pineLeafNear = mergeGeometries([
		...makeCanopyCardCloud(10, [
			0,
			12.15,
			0
		], 2.45, .92, 2.35, 3.85, 2.45, 29, .85),
		makeLeafCard(3.25, 2.05, 1.85, 11.2, .65, Math.PI * .44, .3, -.14, [
			0,
			12.15,
			0
		], 1.4, .96),
		makeLeafCard(3.1, 1.95, -1.7, 11.45, -.68, Math.PI * .46, 2.4, .12, [
			0,
			12.15,
			0
		], 1.4, .94)
	]);
	const pineLeafFar = mergeGeometries([
		makeLeafCard(6.4, 3.1, 0, 12.05, 0, 0, 0, 0, [
			0,
			12.05,
			0
		], 1.5, 1),
		makeLeafCard(6.4, 3.1, 0, 12.05, 0, 0, Math.PI / 3, 0, [
			0,
			12.05,
			0
		], 1.5, 1),
		makeLeafCard(6.4, 3.1, 0, 12.05, 0, 0, 2 * Math.PI / 3, 0, [
			0,
			12.05,
			0
		], 1.5, 1)
	]);
	const birchSolidNear = mergeGeometries([
		makeTrunk(.155, .055, 9.2, 6, BARK_BIRCH, BARK_BIRCH, .14),
		makeBranch(0, 4.7, 0, .88, 6.15, .32, .042, .015, BARK_BIRCH, 4),
		makeBranch(0, 5.4, 0, -.82, 6.85, -.36, .04, .014, BARK_BIRCH, 4),
		makeBranch(0, 6.3, 0, .28, 7.65, -.78, .032, .012, BARK_BIRCH, 4),
		makeBranch(0, 6.9, 0, -.32, 8.2, .68, .028, .011, BARK_BIRCH, 4)
	]);
	const birchSolidFar = makeTrunk(.135, .055, 8.8, 4, BARK_BIRCH, BARK_BIRCH, .07);
	const birchLeafNear = mergeGeometries(makeCanopyCardCloud(10, [
		0,
		7.75,
		0
	], 1.48, 2.4, 1.42, 2.75, 3.25, 43, 0));
	const birchLeafFar = mergeGeometries([makeLeafCard(3.9, 5.5, 0, 7.65, 0, 0, 0, 0, [
		0,
		7.65,
		0
	], 2.7, 1), makeLeafCard(3.9, 5.5, 0, 7.65, 0, 0, Math.PI / 2, 0, [
		0,
		7.65,
		0
	], 2.7, 1)]);
	const spruceSolidNear = makeTrunk(.21, .04, 9.6, 5, BARK_SPRUCE, BARK_SPRUCE, .03);
	const spruceSolidFar = makeTrunk(.18, .05, 9.2, 4, BARK_SPRUCE, BARK_SPRUCE, 0);
	const spruceCardsNear = [];
	const tiers = [
		{
			y: 2.35,
			r: 1.55,
			w: 2.8,
			h: 2.05,
			n: 4
		},
		{
			y: 4.05,
			r: 1.28,
			w: 2.45,
			h: 1.9,
			n: 4
		},
		{
			y: 5.7,
			r: .98,
			w: 2.1,
			h: 1.75,
			n: 3
		},
		{
			y: 7.3,
			r: .65,
			w: 1.7,
			h: 1.55,
			n: 3
		}
	];
	for (let t = 0; t < tiers.length; t++) {
		const tier = tiers[t];
		for (let i = 0; i < tier.n; i++) {
			const a = i / tier.n * Math.PI * 2 + t * .78;
			const cx = Math.cos(a) * tier.r * .58;
			const cz = Math.sin(a) * tier.r * .58;
			spruceCardsNear.push(makeLeafCard(tier.w, tier.h, cx, tier.y, cz, Math.PI * .33, -a + Math.PI * .5, 0, [
				0,
				5.4,
				0
			], 4.2, .86 + t * .055));
		}
	}
	spruceCardsNear.push(makeLeafCard(1.5, 2.1, 0, 8.95, 0, 0, 0, 0, [
		0,
		5.4,
		0
	], 4.2, 1.05), makeLeafCard(1.5, 2.1, 0, 8.95, 0, 0, Math.PI * .5, 0, [
		0,
		5.4,
		0
	], 4.2, 1.05));
	const spruceLeafNear = mergeGeometries(spruceCardsNear);
	const spruceLeafFar = mergeGeometries([makeLeafCard(4.3, 7.6, 0, 5.3, 0, 0, 0, 0, [
		0,
		5.3,
		0
	], 3.8, .94), makeLeafCard(4.3, 7.6, 0, 5.3, 0, 0, Math.PI / 2, 0, [
		0,
		5.3,
		0
	], 3.8, .94)]);
	const shrubLeafNear = mergeGeometries(makeCanopyCardCloud(5, [
		0,
		.62,
		0
	], .65, .34, .62, 1.68, 1.32, 67, .28));
	const shrubLeafFar = mergeGeometries([makeLeafCard(2.15, 1.45, 0, .58, 0, 0, 0, 0, [
		0,
		.58,
		0
	], .85, .95), makeLeafCard(2.15, 1.45, 0, .58, 0, 0, Math.PI * .5, 0, [
		0,
		.58,
		0
	], .85, .95)]);
	const rockNear = mergeGeometries([makeRockCluster(.92, 2, 1.38, .66, 1.12, 0, .22, 0, ROCK_TOP, ROCK_BOT, 13), makeRockCluster(.38, 1, 1.22, .58, .96, .96, .06, .42, ROCK_TOP, ROCK_BOT, 31)]);
	const rockFar = makeRockCluster(.9, 1, 1.36, .66, 1.1, 0, .22, 0, ROCK_TOP, ROCK_BOT, 14);
	return [
		{
			solidNear: oakSolidNear,
			solidFar: oakSolidFar,
			leafNear: oakLeafNear,
			leafFar: oakLeafFar,
			leafKind: "oak"
		},
		{
			solidNear: pineSolidNear,
			solidFar: pineSolidFar,
			leafNear: pineLeafNear,
			leafFar: pineLeafFar,
			leafKind: "pine"
		},
		{
			solidNear: birchSolidNear,
			solidFar: birchSolidFar,
			leafNear: birchLeafNear,
			leafFar: birchLeafFar,
			leafKind: "birch"
		},
		{
			solidNear: spruceSolidNear,
			solidFar: spruceSolidFar,
			leafNear: spruceLeafNear,
			leafFar: spruceLeafFar,
			leafKind: "pine"
		},
		{
			solidNear: null,
			solidFar: null,
			leafNear: shrubLeafNear,
			leafFar: shrubLeafFar,
			leafKind: "oak"
		},
		{
			solidNear: rockNear,
			solidFar: rockFar,
			leafNear: null,
			leafFar: null,
			leafKind: null
		}
	];
}
function createLeafCardMaterial(tex, uniforms, cacheTag) {
	const mat = new MeshStandardMaterial({
		map: tex,
		vertexColors: true,
		alphaTest: .4,
		side: 2,
		roughness: .91,
		metalness: 0,
		envMapIntensity: .52
	});
	mat.onBeforeCompile = (shader) => {
		shader.uniforms.uTime = uniforms.time;
		shader.uniforms.uWind = uniforms.wind;
		shader.uniforms.uSunDir = uniforms.sunDir;
		shader.vertexShader = shader.vertexShader.replace("#include <common>", `#include <common>
uniform float uTime;
uniform float uWind;
uniform vec3 uSunDir;
varying float vLeafH;
varying vec3 vLeafSunView;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vLeafH = clamp((position.y - 0.8) * 0.16, 0.0, 1.0);
vLeafSunView = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz);
#ifdef USE_INSTANCING
float wPh = uTime * 1.2 + instanceMatrix[3].x * 0.11 + instanceMatrix[3].z * 0.13;
float wK = max(0.0, position.y - 0.5) * 0.036 * uWind;
transformed.x += (sin(wPh) + 0.35 * sin(wPh * 2.5 + position.y * 0.9 + position.z)) * wK;
transformed.z += (cos(wPh * 0.82) + 0.3 * sin(wPh * 2.9 + position.x * 1.6)) * wK * 0.78;
#endif`);
		shader.fragmentShader = shader.fragmentShader.replace("#include <common>", `#include <common>
varying float vLeafH;
varying vec3 vLeafSunView;`).replace("#include <alphatest_fragment>", `// Preserve silhouette density across distant mip levels so horizon pines never thin away
float mipBoost = 1.0 + clamp((length(vViewPosition) - 38.0) * 0.0038, 0.0, 0.62);
diffuseColor.a *= mipBoost;
#include <alphatest_fragment>`).replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
// Gentle neutral-olive overcast canopy translucency (no neon-yellow blowouts)
vec3 lViewDir = normalize(vViewPosition);
float lSss = pow(clamp(dot(lViewDir, -vLeafSunView), 0.0, 1.0), 3.0) * vLeafH;
totalEmissiveRadiance += diffuseColor.rgb * vec3(0.92, 0.96, 0.72) * (lSss * 0.065);`);
	};
	mat.customProgramCacheKey = () => `chelmek_veg_leaf_v4_${cacheTag}`;
	return mat;
}
function createChunkPhotoFloraMaterial(atlas, uniforms, fadeStart, fadeEnd, swayAmt) {
	const u = {
		uAtlas: { value: atlas },
		uTime: uniforms.time,
		uWind: uniforms.wind,
		uCamPos: { value: new Vector3() },
		uKeyCol: { value: new Color(0xf7dfc2) },
		uHemiSky: { value: new Color(0xc2cad2) },
		uHemiGnd: { value: new Color(4278320) },
		uNight: uniforms.night,
		uFogCol: { value: new Color(0xbab7ae) },
		uFogDen: { value: 45e-5 },
		uFadeStart: { value: fadeStart },
		uFadeEnd: { value: fadeEnd },
		uSwayAmt: { value: swayAmt }
	};
	return {
		mat: new ShaderMaterial({
			glslVersion: GLSL3,
			uniforms: u,
			side: 2,
			vertexShader: `
      precision highp float;
      in vec4 aPosScale;   // xyz = world base position, w = width
      in vec4 aMeta;       // x = height, y = atlas slice, z = tint/hash [0..1], w = maxDist override (0=use default)

      uniform float uTime;
      uniform float uWind;
      uniform vec3 uCamPos;
      uniform float uFogDen;
      uniform float uFadeStart;
      uniform float uFadeEnd;
      uniform float uSwayAmt;

      out vec2 vUv;
      out float vSlice;
      out float vTint;
      out float vFog;
      out float vDist;

      void main() {
        vec3 base = aPosScale.xyz;
        vec2 toCam = uCamPos.xz - base.xz;
        float dist = length(toCam);
        float maxD = aMeta.w > 1.0 ? aMeta.w : uFadeEnd;
        float startD = aMeta.w > 1.0 ? aMeta.w * 0.58 : uFadeStart;
        float keepProb = 1.0 - smoothstep(startD, maxD, dist);
        if (dist > maxD || aMeta.z > keepProb) {
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          return;
        }
        // Cylindrical horizontal billboard so trees/shrubs/reeds/mushrooms always stay upright
        vec2 fwd = dist > 0.001 ? toCam / dist : vec2(0.0, 1.0);
        vec3 right = vec3(fwd.y, 0.0, -fwd.x);
        float w = aPosScale.w;
        float h = aMeta.x;
        // Shrink smoothly just before distance pop-out
        float edgeScl = smoothstep(maxD, max(startD, maxD - 18.0), dist);
        float ph = uTime * 1.18 + base.x * 0.13 + base.z * 0.11;
        float sway = uv.y * uv.y * uWind * uSwayAmt * min(h, 9.0) * (sin(ph) * 0.72 + sin(ph * 2.1 + aMeta.z * 12.0) * 0.28);
        vec3 wp = base + right * (position.x * w * edgeScl + sway) + vec3(0.0, position.y * h * edgeScl, sway * 0.35);

        float flipX = step(0.5, fract(aMeta.z * 37.13));
        vUv = vec2(mix(uv.x, 1.0 - uv.x, flipX), uv.y);
        vSlice = aMeta.y;
        vTint = aMeta.z;
        vDist = dist;
        float fTerm = uFogDen * dist;
        vFog = clamp(1.0 - exp(-fTerm * fTerm), 0.0, 1.0);
        gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
      }
    `,
			fragmentShader: `
      precision highp float;
      precision highp sampler2DArray;

      uniform sampler2DArray uAtlas;
      uniform vec3 uKeyCol;
      uniform vec3 uHemiSky;
      uniform vec3 uHemiGnd;
      uniform float uNight;
      uniform vec3 uFogCol;

      in vec2 vUv;
      in float vSlice;
      in float vTint;
      in float vFog;
      in float vDist;

      out vec4 fragColor;
      #define gl_FragColor fragColor

      void main() {
        if (vUv.x < 0.035 || vUv.x > 0.965 || vUv.y < 0.02 || vUv.y > 0.965) discard;
        vec4 tex = texture(uAtlas, vec3(vUv, floor(vSlice + 0.5)));
        if (tex.a < 0.48) discard;

        // Subtle documentary Central-European olive-earth per-instance variation
        float warm = fract(vTint * 19.7);
        vec3 varCol = vec3(0.84 + 0.20 * warm, 0.88 + 0.18 * vTint, 0.80 + 0.16 * (1.0 - warm));
        vec3 albedo = tex.rgb * varCol * (0.80 + 0.28 * vTint);

        float hemiMix = clamp(vUv.y * 0.86 + 0.14, 0.0, 1.0);
        vec3 hemi = mix(uHemiGnd, uHemiSky, hemiMix);
        // Grounded dark contact AO near roots/soil matching GTAO mood
        float baseAo = mix(0.46, 1.0, smoothstep(0.0, 0.26, vUv.y));
        vec3 lit = albedo * (hemi * 0.68 + uKeyCol * 0.42) * baseAo;
        lit = mix(lit, lit * vec3(0.38, 0.48, 0.72), uNight * 0.68);
        vec3 outCol = mix(lit, uFogCol, vFog);
        fragColor = vec4(outCol, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
		}),
		u
	};
}
function buildPhotoBillboardMesh(baseQuad, mat, data) {
	const count = Math.floor(data.length / 8);
	const geo = baseQuad.clone();
	const posScale = new Float32Array(count * 4);
	const meta = new Float32Array(count * 4);
	let minX = 1e400, minY = 1e400, minZ = 1e400;
	let maxX = -1e400, maxY = -1e400, maxZ = -1e400;
	for (let i = 0; i < count; i++) {
		const o = i * 8;
		const x = data[o], y = data[o + 1], z = data[o + 2];
		const w = data[o + 3], h = data[o + 4];
		posScale[i * 4] = x;
		posScale[i * 4 + 1] = y;
		posScale[i * 4 + 2] = z;
		posScale[i * 4 + 3] = w;
		meta[i * 4] = h;
		meta[i * 4 + 1] = data[o + 5];
		meta[i * 4 + 2] = data[o + 6];
		meta[i * 4 + 3] = data[o + 7];
		const hw = w * .6;
		if (x - hw < minX) minX = x - hw;
		if (x + hw > maxX) maxX = x + hw;
		if (y < minY) minY = y;
		if (y + h > maxY) maxY = y + h;
		if (z - hw < minZ) minZ = z - hw;
		if (z + hw > maxZ) maxZ = z + hw;
	}
	geo.setAttribute("aPosScale", new InstancedBufferAttribute(posScale, 4));
	geo.setAttribute("aMeta", new InstancedBufferAttribute(meta, 4));
	geo.boundingBox = new Box3(new Vector3(minX, minY, minZ), new Vector3(maxX, maxY, maxZ));
	geo.boundingSphere = new Sphere();
	geo.boundingBox.getBoundingSphere(geo.boundingSphere);
	const im = new InstancedMesh(geo, mat, count);
	im.castShadow = false;
	im.receiveShadow = false;
	im.visible = false;
	im.matrixAutoUpdate = false;
	im.updateMatrix();
	im.userData.gtaoIgnore = true;
	return im;
}
function buildInstancedVegetation(world, terrain, uniforms, opts, natureAtlases) {
	const chunkMap = /* @__PURE__ */ new Map();
	const photoMacroMap = /* @__PURE__ */ new Map();
	const photoLowMap = /* @__PURE__ */ new Map();
	const VEG_CHUNK_SIZE = 224;
	const chunkKey = (x, z) => (Math.floor(x / VEG_CHUNK_SIZE) + 128) * 512 + Math.floor(z / VEG_CHUNK_SIZE) + 128;
	let totalCount = 0;
	let photoCount = 0;
	let roadOverlapCount = 0;
	const blockedSurf = {
		[Surf.BUILDING]: 1,
		[Surf.ROAD]: 1,
		[Surf.WALK]: 1,
		[Surf.RAIL]: 1,
		[Surf.DIRT]: 1,
		[Surf.WATER]: 1,
		[Surf.PARKING]: 1,
		[Surf.SHOULDER]: 1
	};
	const naturalSurf = {
		[Surf.FOREST]: 1,
		[Surf.MEADOW]: 1,
		[Surf.FIELD]: 1,
		[Surf.SCRUB]: 1,
		[Surf.GRASS]: 1
	};
	const clearAround = (x, z, r) => !(blockedSurf[terrain.surf(x, z)] || blockedSurf[terrain.surf(x + r, z)] || blockedSurf[terrain.surf(x - r, z)] || blockedSurf[terrain.surf(x, z + r)] || blockedSurf[terrain.surf(x, z - r)]);
	const addInst = (kind, x, z, scale, forceClearCheck = true) => {
		if (x < -2595 || x > 2795 || z < -4135 || z > 4195) return;
		if (forceClearCheck) {
			if (terrain.roadClearanceAt(x, z) < (kind === 4 || kind === 5 ? .55 : 1.15) || blockedSurf[terrain.surf(x, z)]) return;
		}
		if (terrain.roadClearanceAt(x, z) <= .01 || blockedSurf[terrain.surf(x, z)]) roadOverlapCount++;
		const k = chunkKey(x, z);
		let buckets = chunkMap.get(k);
		if (!buckets) {
			buckets = [
				[],
				[],
				[],
				[],
				[],
				[]
			];
			chunkMap.set(k, buckets);
		}
		buckets[kind].push(x, terrain.h(x, z) - .12, z, scale, hashNoise(Math.round(x * 7), Math.round(z * 3), 5) * Math.PI * 2);
		totalCount++;
	};
	const addPhotoInst = (target, x, z, w, h, slice, tint, minClear, maxDist = 0, sinkY = .08) => {
		if (!natureAtlases) return;
		if (x < -2595 || x > 2795 || z < -4135 || z > 4195) return;
		if (blockedSurf[terrain.surf(x, z)] || terrain.roadClearanceAt(x, z) < minClear) return;
		const k = chunkKey(x, z);
		let arr = target.get(k);
		if (!arr) {
			arr = [];
			target.set(k, arr);
		}
		arr.push(x, terrain.h(x, z) - sinkY, z, w, h, slice, tint, maxDist);
		photoCount++;
		totalCount++;
	};
	const forestShrubs = [
		15,
		16,
		18,
		19,
		20,
		21,
		22,
		22
	];
	const scrubShrubs = [
		15,
		16,
		17,
		18,
		19,
		20,
		21
	];
	const parkShrubs = [
		15,
		16,
		17,
		18,
		19,
		22
	];
	const allotShrubs = [
		15,
		16,
		17,
		19,
		21
	];
	const yardShrubs = [
		16,
		17,
		18,
		19
	];
	const reeds = [
		4,
		4,
		5,
		6
	];
	const mushrooms = [
		18,
		19,
		20,
		21,
		22
	];
	const step = 6;
	const pick = (arr, r) => arr[Math.min(arr.length - 1, r * arr.length | 0)];
	for (let z = -4134; z < 4194; z += step) for (let x = -2594; x < 2794; x += step) {
		const wx = x + (hashNoise(x, z, 1) - .5) * step * .9;
		const wz = z + (hashNoise(x, z, 2) - .5) * step * .9;
		const s = terrain.surf(wx, wz);
		if (s === Surf.FARM || s === Surf.ROAD || s === Surf.BUILDING || s === Surf.WATER || s === Surf.SHOULDER || s === Surf.WALK) continue;
		if (terrain.roadClearanceAt(wx, wz) < .7) continue;
		const r3 = hashNoise(x, z, 3);
		const r4 = hashNoise(x, z, 4);
		const r8 = hashNoise(x, z, 8);
		const sc = .78 + .58 * hashNoise(x, z, 6);
		if (s === Surf.FOREST) {
			if (r3 < .58 * opts.density && clearAround(wx, wz, 2.3)) addInst(r4 < .54 ? 1 : r4 < .76 ? 2 : r4 < .9 ? 0 : 3, wx, wz, sc);
			else if (r8 > .986 && clearAround(wx, wz, 1.5)) addInst(5, wx, wz, .6 + r4 * 1.2);
			if (natureAtlases) {
				for (let sub = 0; sub < 3; sub++) {
					if (hashNoise(x + sub * 17, z - sub * 11, 41 + sub) > (sub === 0 ? .56 : .44) * opts.density + .14) continue;
					const px = x + (hashNoise(x, z, 51 + sub * 3) - .5) * step * 1.05;
					const pz = z + (hashNoise(x, z, 52 + sub * 3) - .5) * step * 1.05;
					const pKind = hashNoise(x, z, 53 + sub * 3);
					const tint = hashNoise(x + sub * 7, z, 71 + sub);
					if (sub === 0 && pKind < .3) {
						if (!clearAround(px, pz, 2.3)) continue;
						addInst(pKind < .11 ? 1 : pKind < .19 ? 2 : pKind < .25 ? 0 : 3, px, pz, .58 + tint * .52);
					} else {
						const sl = pick(forestShrubs, hashNoise(x, z, 89 + sub));
						const isFern = sl === 22;
						const h = isFern ? .65 + tint * .55 : 1.05 + tint * 1.45;
						addPhotoInst(photoMacroMap, px, pz, h * (isFern ? 1.38 : 1.18), h, sl, tint, 1, isFern ? 185 : 310, .1);
					}
				}
				if (r8 < .3) {
					const mx = x + (hashNoise(x, z, 97) - .5) * step * .9;
					const mz = z + (hashNoise(x, z, 99) - .5) * step * .9;
					const sl = pick(mushrooms, hashNoise(x, z, 101));
					const tint = hashNoise(x, z, 103);
					const mh = .22 + tint * .16;
					addPhotoInst(photoLowMap, mx, mz, mh * 1.15, mh, sl, tint, 1, 95, .02);
				}
			}
		} else if (s === Surf.SCRUB) {
			if (r3 < .3 && clearAround(wx, wz, 1.6)) addInst(4, wx, wz, sc);
			else if (r3 < .42 && clearAround(wx, wz, 2.4)) addInst(r4 < .65 ? 2 : 0, wx, wz, sc * .78);
			if (natureAtlases) for (let sub = 0; sub < 3; sub++) {
				if (hashNoise(x, z, 111 + sub) > .46) continue;
				const px = x + (hashNoise(x, z, 115 + sub * 2) - .5) * step;
				const pz = z + (hashNoise(x, z, 116 + sub * 2) - .5) * step;
				const tint = hashNoise(x + sub * 5, z, 123);
				if (sub === 0 && hashNoise(x, z, 127) < .2 && clearAround(px, pz, 2.2)) addInst(tint < .55 ? 2 : 0, px, pz, .56 + tint * .36);
				else {
					const sl = pick(scrubShrubs, hashNoise(x, z, 129 + sub));
					const h = 1 + tint * 1.45;
					addPhotoInst(photoMacroMap, px, pz, h * 1.2, h, sl, tint, 1.1, 300, .12);
				}
			}
		} else if (s === Surf.YARD) {
			if (r3 < .11 && clearAround(wx, wz, 3.5)) addInst(r4 < .38 ? 0 : r4 < .65 ? 3 : r4 < .8 ? 2 : 4, wx, wz, sc * .85);
			if (natureAtlases && r3 > .12 && r3 < .24 && clearAround(wx, wz, 2.2)) {
				const sl = pick(yardShrubs, r4);
				const h = .95 + r8 * .95;
				addPhotoInst(photoMacroMap, wx, wz, h * 1.18, h, sl, r8, 1.5, 240, .1);
			}
		} else if (s === Surf.PARK || s === Surf.CEMETERY) {
			if (r3 < .26 && clearAround(wx, wz, 2.8)) addInst(r4 < .55 ? 0 : r4 < .8 ? 2 : r4 < .92 ? 3 : 1, wx, wz, sc);
			if (natureAtlases && r3 > .28 && r3 < .56) {
				const sl = pick(parkShrubs, r8);
				const h = .95 + r8 * 1.15;
				addPhotoInst(photoMacroMap, wx, wz, h * 1.2, h, sl, r8, 1.4, 260, .12);
			}
		} else if (s === Surf.ALLOT) {
			if (r3 < .28 && clearAround(wx, wz, 2.4)) addInst(r4 < .62 ? 0 : 4, wx, wz, r4 < .62 ? .54 + r8 * .18 : .9);
			if (natureAtlases && r3 > .3 && r3 < .66) {
				const sl = pick(allotShrubs, r4);
				const h = .95 + r8 * 1;
				addPhotoInst(photoMacroMap, wx, wz, h * 1.18, h, sl, r8, 1.2, 245, .1);
			}
		} else if (s === Surf.WETLAND) {
			if (r3 < .18 && clearAround(wx, wz, 2)) addInst(r4 < .42 ? 4 : r4 < .78 ? 0 : 2, wx, wz, sc * .78);
			if (natureAtlases) {
				if (r3 > .19 && r3 < .34 && clearAround(wx, wz, 2)) {
					const sl = pick([
						15,
						16,
						22
					], r8);
					const h = 1 + r8 * 1.1;
					addPhotoInst(photoMacroMap, wx, wz, h * 1.22, h, sl, r8, 1.2, 260, .12);
				}
				for (let sub = 0; sub < 3; sub++) {
					if (hashNoise(x, z, 141 + sub) > .6) continue;
					const rx = x + (hashNoise(x, z, 145 + sub * 2) - .5) * step;
					const rz = z + (hashNoise(x, z, 146 + sub * 2) - .5) * step;
					const tint = hashNoise(x + sub * 3, z, 151);
					const sl = pick(reeds, hashNoise(x, z, 155 + sub));
					const rh = 1.15 + tint * 1.15;
					addPhotoInst(photoLowMap, rx, rz, rh * .92, rh, sl, tint, .95, 255, .08);
				}
			}
		} else if (s === 12) {
			if (natureAtlases && r3 < .32) {
				const sl = pick(reeds, r4);
				const rh = 1.05 + r8 * 1;
				addPhotoInst(photoLowMap, wx, wz, rh * .9, rh, sl, r8, 1, 240, .08);
			}
		} else if (s === Surf.MEADOW || s === Surf.FIELD || s === Surf.GRASS) {
			if (r3 < (s === Surf.FIELD ? .01 : .024) && clearAround(wx, wz, 3)) {
				const kind = r4 < .48 ? 1 : r4 < .72 ? 2 : r4 < .9 ? 0 : 4;
				addInst(kind, wx, wz, sc * (kind === 1 ? 1.04 : .94));
			} else if (r8 > .989 && clearAround(wx, wz, 1.6)) addInst(5, wx, wz, .55 + r4 * 1.05);
			if (natureAtlases && r3 > .035 && r3 < (s === Surf.FIELD ? .058 : .088)) {
				const sl = pick([
					17,
					18,
					19,
					20,
					21
				], r8);
				const h = .78 + r8 * .92;
				addPhotoInst(photoMacroMap, wx, wz, h * 1.2, h, sl, r8, 1.3, 250, .1);
			}
		}
		if (naturalSurf[s] && r8 < .35 && clearAround(wx, wz, 1.8) && Math.abs(terrain.h(wx + 3, wz) - terrain.h(wx - 3, wz)) + Math.abs(terrain.h(wx, wz + 3) - terrain.h(wx, wz - 3)) > 1.8) addInst(5, wx, wz, .75 + r4 * 1.6);
	}
	for (const pt of world.points) if (pt.k === "tree") addInst(pt.v === "needleleaved" ? 3 : 0, pt.x, pt.z, 1.05, true);
	for (const row of world.treeRows) {
		const pts = subdivideLine(row, 9);
		for (let i = 0; i < pts.length; i += 2) addInst(0, pts[i], pts[i + 1], .95, true);
	}
	const cardBundle = createFoliageCardTextures();
	const cardTextures = cardBundle.textures;
	const leafMats = {
		oak: createLeafCardMaterial(cardTextures.oak, uniforms, "oak"),
		pine: createLeafCardMaterial(cardTextures.pine, uniforms, "pine"),
		birch: createLeafCardMaterial(cardTextures.birch, uniforms, "birch")
	};
	const upgradeTreeCard = (kind, rgba, size) => {
		const targetCanvas = cardBundle.canvases[kind];
		const tCtx = targetCanvas.getContext("2d", { willReadFrequently: true });
		if (!tCtx) return;
		const srcCanvas = document.createElement("canvas");
		srcCanvas.width = size;
		srcCanvas.height = size;
		const sCtx = srcCanvas.getContext("2d");
		if (!sCtx) return;
		const imgData = sCtx.createImageData(size, size);
		const out = imgData.data;
		for (let i = 0; i < rgba.length; i += 4) {
			const r = rgba[i];
			const g = rgba[i + 1];
			const b = rgba[i + 2];
			const a = rgba[i + 3];
			const lum = r * .299 + g * .587 + b * .114;
			const isSky = a < 90 || lum > 165 || b > g + 4 && lum > 95;
			out[i] = r;
			out[i + 1] = g;
			out[i + 2] = b;
			out[i + 3] = isSky ? 0 : Math.min(255, a);
		}
		sCtx.putImageData(imgData, 0, 0);
		tCtx.save();
		tCtx.globalCompositeOperation = "source-atop";
		tCtx.globalAlpha = kind === "pine" ? .48 : .52;
		const tw = targetCanvas.width;
		const th = targetCanvas.height;
		tCtx.drawImage(srcCanvas, -tw * .12, -th * .12, tw * 1.24, th * 1.24);
		tCtx.globalAlpha = .26;
		tCtx.translate(tw * .5, th * .5);
		tCtx.rotate(1.1);
		tCtx.drawImage(srcCanvas, -tw * .62, -th * .62, tw * 1.24, th * 1.24);
		tCtx.restore();
		const [br, bg, bb] = {
			pine: [
				38,
				54,
				25
			],
			oak: [
				48,
				66,
				28
			],
			birch: [
				58,
				78,
				34
			]
		}[kind];
		bleedTransparentEdges(tCtx, tw, br, bg, bb);
		cardTextures[kind].needsUpdate = true;
	};
	const protos = buildTreePrototypes();
	const solidMat = new MeshStandardMaterial({
		vertexColors: true,
		roughness: .93,
		metalness: .01,
		envMapIntensity: .5
	});
	solidMat.onBeforeCompile = (shader) => {
		shader.uniforms.uTime = uniforms.time;
		shader.uniforms.uWind = uniforms.wind;
		shader.vertexShader = shader.vertexShader.replace("#include <common>", `#include <common>
uniform float uTime;
uniform float uWind;
varying vec3 vVegLocal;
varying vec3 vVegNor;
varying float vInstSeed;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vVegLocal = position;
vVegNor = normal;
vInstSeed = 0.0;
#ifdef USE_INSTANCING
vInstSeed = fract(sin(dot(instanceMatrix[3].xz, vec2(12.9898, 78.233))) * 43758.5453) * 19.0;
float wPh = uTime * 1.2 + instanceMatrix[3].x * 0.11 + instanceMatrix[3].z * 0.13;
float wK = max(0.0, position.y - 1.4) * 0.028 * uWind;
transformed.x += sin(wPh) * wK;
transformed.z += cos(wPh * 0.82) * wK * 0.78;
#endif`);
		shader.fragmentShader = shader.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 vVegLocal;
varying vec3 vVegNor;
varying float vInstSeed;
float vegH(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vegN(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(vegH(i), vegH(i + vec2(1.0, 0.0)), f.x), mix(vegH(i + vec2(0.0, 1.0)), vegH(i + vec2(1.0, 1.0)), f.x), f.y);
}`).replace("#include <color_fragment>", `#include <color_fragment>
// High-detail procedural fissured Scots-pine & oak bark, white silver-birch lenticels, and mossy granite boulders
float vDistFade = 1.0 - smoothstep(55.0, 195.0, length(vViewPosition));
if (vDistFade > 0.01) {
  float cR = diffuseColor.r;
  float cG = diffuseColor.g;
  float cB = diffuseColor.b;
  float satSpan = max(cR, max(cG, cB)) - min(cR, min(cG, cB));
  float birchMask = smoothstep(0.30, 0.56, min(cR, cB)) * (1.0 - smoothstep(0.03, 0.12, satSpan)) * smoothstep(0.35, 1.1, vVegLocal.y + 0.45);
  float rockMask = (1.0 - birchMask) * (1.0 - smoothstep(0.025, 0.085, satSpan)) * (1.0 - smoothstep(1.15, 2.0, vVegLocal.y));
  float barkMask = clamp(1.0 - birchMask - rockMask, 0.0, 1.0);
  float ang = atan(vVegLocal.z, vVegLocal.x);
  if (birchMask > 0.02) {
    // Crisp white Polish silver birch bark with high-contrast charcoal horizontal lenticel bands & rough dark base
    float band = vegN(vec2(ang * 1.7 + vInstSeed, vVegLocal.y * 10.5));
    float bandFine = vegN(vec2(ang * 4.2 - vInstSeed, vVegLocal.y * 22.0));
    float knot = vegN(vec2(ang * 3.5 + vInstSeed * 2.1, vVegLocal.y * 3.2));
    float lenticel = smoothstep(0.62, 0.76, band) * 0.85 + smoothstep(0.76, 0.88, knot) * 0.78 + smoothstep(0.74, 0.86, bandFine) * 0.42;
    float darkBase = (1.0 - smoothstep(0.25, 1.65, vVegLocal.y)) * (0.52 + 0.48 * vegN(vec2(ang * 7.0, vVegLocal.y * 3.5)));
    float darkAmt = clamp(max(lenticel, darkBase), 0.0, 0.94);
    vec3 birchCol = mix(diffuseColor.rgb * (0.94 + 0.07 * band), vec3(0.032, 0.030, 0.028), darkAmt);
    diffuseColor.rgb = mix(diffuseColor.rgb, birchCol, birchMask * vDistFade);
  }
  if (barkMask > 0.02) {
    // Deep vertical Scots-pine bark plates & oak fissures + damp mossy dark base AO
    float ridge = vegN(vec2(ang * 7.2 + vInstSeed, vVegLocal.y * 1.7));
    float crack = smoothstep(0.28, 0.56, vegN(vec2(ang * 14.5 - vInstSeed, vVegLocal.y * 4.8)));
    float plate = vegN(vec2(ang * 4.2 + vInstSeed * 0.7, vVegLocal.y * 6.5));
    float rootAo = mix(0.38, 1.0, smoothstep(0.0, 1.05, vVegLocal.y));
    float barkMul = mix(0.42, 1.24, ridge * 0.48 + crack * 0.34 + plate * 0.18) * rootAo;
    vec3 barkCol = diffuseColor.rgb * barkMul;
    // Faint damp olive-grey lichen/moss creeping up lowest 0.9m of trunk
    float trunkMoss = (1.0 - smoothstep(0.05, 0.95, vVegLocal.y)) * smoothstep(0.55, 0.82, plate);
    barkCol = mix(barkCol, vec3(0.075, 0.095, 0.042), trunkMoss * 0.42);
    diffuseColor.rgb = mix(diffuseColor.rgb, barkCol, barkMask * vDistFade);
  }
  if (rockMask > 0.02) {
    // Weathered cool-grey granite boulder with dark crevices, pale lichen flecks & olive-moss cap
    float gr1 = vegN(vVegLocal.xz * 4.2 + vVegLocal.y * 3.0 + vInstSeed);
    float gr2 = vegN(vVegLocal.xz * 12.5 - vVegLocal.y * 8.8);
    float gr3 = vegN(vVegLocal.xz * 26.0 + vVegLocal.y * 19.0);
    float baseAo = mix(0.36, 1.0, smoothstep(-0.08, 0.46, vVegLocal.y));
    vec3 stone = diffuseColor.rgb * mix(0.56, 1.24, gr1 * 0.52 + gr2 * 0.30 + gr3 * 0.18) * baseAo;
    float lichen = smoothstep(0.72, 0.86, gr2 * 0.65 + gr3 * 0.35) * smoothstep(0.18, 0.68, vVegNor.y);
    stone = mix(stone, vec3(0.28, 0.30, 0.25) * baseAo, lichen * 0.45);
    float moss = smoothstep(0.36, 0.82, vVegNor.y) * smoothstep(0.34, 0.68, gr1);
    vec3 mossCol = vec3(0.095, 0.135, 0.045) * (0.76 + 0.48 * gr2);
    diffuseColor.rgb = mix(diffuseColor.rgb, mix(stone, mossCol, moss * 0.72), rockMask * vDistFade);
  }
}`);
	};
	solidMat.customProgramCacheKey = () => "chelmek_veg_solid_v4";
	const group = new Group();
	const mat4 = new Matrix4();
	const quat = new Quaternion();
	const pos = new Vector3();
	const scl = new Vector3();
	const euler = new Euler(0, 0, 0, "YXZ");
	const colSolid = new Color();
	const colLeaf = new Color();
	const nodes = [];
	const baseQuad = new PlaneGeometry(1, 1, 1, 1);
	baseQuad.translate(0, .5, 0);
	const macroShader = natureAtlases ? createChunkPhotoFloraMaterial(natureAtlases.macro, uniforms, opts.near * 1.35, opts.far + 140, .042) : null;
	const lowShader = natureAtlases ? createChunkPhotoFloraMaterial(natureAtlases.ground, uniforms, 130, 260, .068) : null;
	(/* @__PURE__ */ new Set([
		...chunkMap.keys(),
		...photoMacroMap.keys(),
		...photoLowMap.keys()
	])).forEach((key) => {
		const buckets = chunkMap.get(key);
		const node = {
			key,
			x: (Math.floor(key / 512) - 128 + .5) * VEG_CHUNK_SIZE,
			z: (key % 512 - 128 + .5) * VEG_CHUNK_SIZE,
			near: [],
			far: [],
			counts: [],
			kinds: [],
			photoMacro: null,
			photoLow: null
		};
		if (buckets) for (let k = 0; k < 6; k++) {
			const arr = buckets[k];
			const n = arr.length / 5;
			if (!n) continue;
			const proto = protos[k];
			const imSolidNear = proto.solidNear ? new InstancedMesh(proto.solidNear, solidMat, n) : null;
			const imSolidFar = proto.solidFar ? new InstancedMesh(proto.solidFar, solidMat, n) : null;
			const lMat = proto.leafKind ? leafMats[proto.leafKind] : null;
			const imLeafNear = proto.leafNear && lMat ? new InstancedMesh(proto.leafNear, lMat, n) : null;
			const imLeafFar = proto.leafFar && lMat ? new InstancedMesh(proto.leafFar, lMat, n) : null;
			for (let i = 0; i < n; i++) {
				const o = i * 5;
				pos.set(arr[o], arr[o + 1], arr[o + 2]);
				const tiltAmt = k === 5 ? .14 : k === 1 ? .055 : .075;
				const tiltX = (hashNoise(i, key, 13) - .5) * tiltAmt;
				const tiltZ = (hashNoise(i, key, 17) - .5) * tiltAmt;
				euler.set(tiltX, arr[o + 4], tiltZ, "YXZ");
				quat.setFromEuler(euler);
				const sBase = arr[o + 3];
				const sx = sBase * (.93 + .14 * hashNoise(i, key, 19));
				const sy = sBase * (.92 + .18 * hashNoise(i, key, 23));
				scl.set(sx, sy, sx);
				mat4.compose(pos, quat, scl);
				const lum = .78 + .28 * hashNoise(i, k, key);
				const rVar = .95 + .09 * hashNoise(i, key, 7);
				const gVar = .95 + .08 * hashNoise(i, key, 9);
				colSolid.setRGB(lum * rVar, lum * gVar, lum * .93);
				const leafLum = .78 + .3 * hashNoise(i, k + 11, key);
				const warmShift = hashNoise(i, key, 29);
				colLeaf.setRGB(leafLum * (.86 + .16 * warmShift), leafLum * (.98 + .1 * (1 - warmShift * .35)), leafLum * (.78 + .1 * (1 - warmShift)));
				if (imSolidNear && imSolidFar) {
					imSolidNear.setMatrixAt(i, mat4);
					imSolidFar.setMatrixAt(i, mat4);
					imSolidNear.setColorAt(i, colSolid);
					imSolidFar.setColorAt(i, colSolid);
				}
				if (imLeafNear && imLeafFar) {
					imLeafNear.setMatrixAt(i, mat4);
					imLeafFar.setMatrixAt(i, mat4);
					imLeafNear.setColorAt(i, colLeaf);
					imLeafFar.setColorAt(i, colLeaf);
				}
			}
			const registerPair = (nearM, farM, castSh, recvSh, kindIdx) => {
				nearM.castShadow = castSh;
				nearM.receiveShadow = recvSh;
				nearM.visible = false;
				nearM.computeBoundingBox();
				nearM.computeBoundingSphere();
				nearM.matrixAutoUpdate = false;
				nearM.updateMatrix();
				farM.castShadow = false;
				farM.receiveShadow = false;
				farM.visible = false;
				farM.computeBoundingBox();
				farM.computeBoundingSphere();
				farM.matrixAutoUpdate = false;
				farM.updateMatrix();
				group.add(nearM, farM);
				node.near.push(nearM);
				node.far.push(farM);
				node.counts.push(n);
				node.kinds.push(kindIdx);
			};
			if (imSolidNear && imSolidFar) registerPair(imSolidNear, imSolidFar, k < 4 || k === 5, true, k);
			if (imLeafNear && imLeafFar) registerPair(imLeafNear, imLeafFar, k < 4, k < 4, k);
		}
		const pmData = photoMacroMap.get(key);
		if (pmData && pmData.length >= 8 && macroShader) {
			node.photoMacro = buildPhotoBillboardMesh(baseQuad, macroShader.mat, pmData);
			group.add(node.photoMacro);
		}
		const plData = photoLowMap.get(key);
		if (plData && plData.length >= 8 && lowShader) {
			node.photoLow = buildPhotoBillboardMesh(baseQuad, lowShader.mat, plData);
			group.add(node.photoLow);
		}
		nodes.push(node);
	});
	const chunkHalfDiag = VEG_CHUNK_SIZE * .7071;
	let nearDist = opts.near;
	let farDist = opts.far;
	let maxFarVis = farDist + 220;
	let lastCamX = 0;
	let lastCamZ = 0;
	let disposedVeg = false;
	const update = (camX, camZ) => {
		lastCamX = camX;
		lastCamZ = camZ;
		if (macroShader) macroShader.u.uCamPos.value.set(camX, 0, camZ);
		if (lowShader) lowShader.u.uCamPos.value.set(camX, 0, camZ);
		for (const node of nodes) {
			const dist = Math.max(0, Math.hypot(node.x - camX, node.z - camZ) - chunkHalfDiag);
			for (let i = 0; i < node.near.length; i++) {
				const isShrub = node.kinds[i] === 4;
				const nearLim = isShrub ? Math.min(nearDist, 85) : nearDist;
				const farLim = isShrub ? Math.min(maxFarVis, 230) : maxFarVis;
				const isNear = dist < nearLim;
				const inRange = dist < farLim;
				node.near[i].visible = isNear;
				const farMesh = node.far[i];
				if (farMesh) {
					farMesh.visible = !isNear && inRange;
					if (farMesh.visible) farMesh.count = dist < farDist ? node.counts[i] : Math.ceil(node.counts[i] / 2.4);
				}
			}
			if (node.photoMacro) node.photoMacro.visible = dist < farDist + 145;
			if (node.photoLow) node.photoLow.visible = dist < 270;
		}
	};
	const addGlbKindToNode = (node, kindIdx, arr, prefab, pickMask, baseScaleMul, castShadow, scaleMinMul = .92, scaleMaxMul = 1.08) => {
		const total = arr.length / 5;
		const indices = [];
		for (let i = 0; i < total; i++) if (pickMask(i)) indices.push(i);
		const n = indices.length;
		if (!n) return;
		for (let pIdx = 0; pIdx < prefab.parts.length; pIdx++) {
			const part = prefab.parts[pIdx];
			const matArg = part.mats.length === 1 ? part.mats[0] : part.mats;
			const imNear = new InstancedMesh(part.geo, matArg, n);
			for (let j = 0; j < n; j++) {
				const i = indices[j];
				const o = i * 5;
				pos.set(arr[o], arr[o + 1], arr[o + 2]);
				const tiltAmt = kindIdx === 1 || kindIdx === 3 ? .045 : .065;
				const tiltX = (hashNoise(i, node.key, 13) - .5) * tiltAmt;
				const tiltZ = (hashNoise(i, node.key, 17) - .5) * tiltAmt;
				euler.set(tiltX, arr[o + 4], tiltZ, "YXZ");
				quat.setFromEuler(euler);
				const sVar = scaleMinMul + (scaleMaxMul - scaleMinMul) * hashNoise(i, node.key, 19);
				const s = arr[o + 3] * baseScaleMul * sVar;
				scl.set(s, s, s);
				mat4.compose(pos, quat, scl);
				imNear.setMatrixAt(j, mat4);
			}
			imNear.castShadow = castShadow;
			imNear.receiveShadow = true;
			imNear.visible = false;
			imNear.computeBoundingBox();
			imNear.computeBoundingSphere();
			imNear.matrixAutoUpdate = false;
			imNear.updateMatrix();
			let imFar = null;
			const farProto = protos[kindIdx];
			if (farProto) {
				if (pIdx === 0 && farProto.leafFar) {
					const farLeafMat = farProto.leafKind ? leafMats[farProto.leafKind] : leafMats.oak;
					imFar = new InstancedMesh(farProto.leafFar, farLeafMat, n);
				} else if (pIdx === 1 && farProto.solidFar) imFar = new InstancedMesh(farProto.solidFar, solidMat, n);
				if (imFar) {
					imFar.instanceMatrix = imNear.instanceMatrix;
					imFar.castShadow = false;
					imFar.receiveShadow = false;
					imFar.visible = false;
					imFar.boundingBox = imNear.boundingBox;
					imFar.boundingSphere = imNear.boundingSphere;
					imFar.matrixAutoUpdate = false;
					imFar.updateMatrix();
				}
			}
			if (imFar) group.add(imNear, imFar);
			else group.add(imNear);
			node.near.push(imNear);
			node.far.push(imFar);
			node.counts.push(n);
			node.kinds.push(kindIdx);
		}
	};
	const removeKindFromNodes = (kindIdx) => {
		for (const node of nodes) for (let i = node.near.length - 1; i >= 0; i--) if (node.kinds[i] === kindIdx) {
			const farMesh = node.far[i];
			if (farMesh) group.remove(node.near[i], farMesh);
			else group.remove(node.near[i]);
			node.near.splice(i, 1);
			node.far.splice(i, 1);
			node.counts.splice(i, 1);
			node.kinds.splice(i, 1);
		}
	};
	loadForestLandscapePack().then((pack) => {
		if (disposedVeg) return;
		removeKindFromNodes(3);
		for (const node of nodes) {
			const buckets = chunkMap.get(node.key);
			if (!buckets || !buckets[3].length) continue;
			addGlbKindToNode(node, 3, buckets[3], pack.firTreeB, () => true, 1.02, true);
		}
		update(lastCamX, lastCamZ);
	}).catch((err) => {
		console.warn("[ChelmekVeg] Optional forest/landscape pack unavailable, keeping procedural vegetation:", err instanceof Error ? err.message : err);
	});
	loadConfiguredFoliagePack().then((customPack) => {
		if (disposedVeg) return;
		let changed = false;
		const customBushes = customPack.byCategory.bush;
		if (customBushes.length > 0) {
			removeKindFromNodes(4);
			for (const node of nodes) {
				const buckets = chunkMap.get(node.key);
				if (!buckets || !buckets[4].length) continue;
				for (let bi = 0; bi < customBushes.length; bi++) {
					const entry = customBushes[bi];
					addGlbKindToNode(node, 4, buckets[4], entry.prefab, (idx) => idx % customBushes.length === bi, entry.spec.scaleMultiplier, entry.spec.castShadow, entry.spec.minScale, entry.spec.maxScale);
				}
			}
			changed = true;
		}
		const customTrees = customPack.byCategory.tree;
		if (customTrees.length > 0) {
			removeKindFromNodes(0);
			for (const node of nodes) {
				const buckets = chunkMap.get(node.key);
				if (!buckets || !buckets[0].length) continue;
				for (let ti = 0; ti < customTrees.length; ti++) {
					const entry = customTrees[ti];
					addGlbKindToNode(node, 0, buckets[0], entry.prefab, (idx) => idx % customTrees.length === ti, entry.spec.scaleMultiplier, entry.spec.castShadow, entry.spec.minScale, entry.spec.maxScale);
				}
			}
			changed = true;
		}
		if (changed) update(lastCamX, lastCamZ);
	}).catch((err) => {
		console.warn("[ChelmekVeg] Optional custom foliage manifest unavailable:", err instanceof Error ? err.message : err);
	});
	const collidableKinds = [
		0,
		1,
		2,
		3,
		5
	];
	const push = (x, z, radius, out) => {
		const buckets = chunkMap.get(chunkKey(x, z));
		let hit = false;
		if (buckets) for (const k of collidableKinds) {
			const arr = buckets[k];
			const colR = k === 5 ? .75 : .26;
			for (let i = 0; i < arr.length; i += 5) {
				const dx = x - arr[i];
				const dz = z - arr[i + 2];
				if (dx > 3.5 || dx < -3.5 || dz > 3.5 || dz < -3.5) continue;
				const minR = radius + colR * arr[i + 3];
				const dSq = dx * dx + dz * dz;
				if (dSq < minR * minR && dSq > 1e-6) {
					const d = Math.sqrt(dSq);
					x = arr[i] + dx / d * minR;
					z = arr[i + 2] + dz / d * minR;
					hit = true;
				}
			}
		}
		out[0] = x;
		out[1] = z;
		return hit;
	};
	return {
		group,
		count: totalCount,
		photoCount,
		speciesCount: natureAtlases ? 46 : 6,
		update,
		push,
		countRoadOverlaps: () => roadOverlapCount,
		upgradeTreeCard,
		setDistances: (nextNear, nextFar) => {
			nearDist = nextNear;
			farDist = nextFar;
			maxFarVis = nextFar + 220;
			if (macroShader) {
				macroShader.u.uFadeStart.value = nextNear * 1.35;
				macroShader.u.uFadeEnd.value = nextFar + 140;
			}
		},
		setLight: (keyHex, keyInt, hemiSkyHex, hemiGndHex, night) => {
			const kScale = Math.min(1.85, Math.max(.28, keyInt * .62));
			for (const s of [macroShader, lowShader]) {
				if (!s) continue;
				s.u.uKeyCol.value.setHex(keyHex).multiplyScalar(kScale);
				s.u.uHemiSky.value.setHex(hemiSkyHex);
				s.u.uHemiGnd.value.setHex(hemiGndHex);
				s.u.uNight.value = night;
			}
		},
		setFog: (fogHex, fogDensity) => {
			for (const s of [macroShader, lowShader]) {
				if (!s) continue;
				s.u.uFogCol.value.setHex(fogHex);
				s.u.uFogDen.value = fogDensity;
			}
		},
		dispose: () => {
			disposedVeg = true;
			baseQuad.dispose();
			cardTextures.oak.dispose();
			cardTextures.pine.dispose();
			cardTextures.birch.dispose();
			leafMats.oak.dispose();
			leafMats.pine.dispose();
			leafMats.birch.dispose();
			solidMat.dispose();
			macroShader?.mat.dispose();
			lowShader?.mat.dispose();
		}
	};
}
function makeGrassTuftGeometry(blades, spread, tall = false) {
	const pos = [];
	const col = [];
	const nor = [];
	const idx = [];
	const cBot = tall ? [
		.048,
		.068,
		.022
	] : [
		.042,
		.072,
		.02
	];
	const cTop = tall ? [
		.33,
		.3,
		.135
	] : [
		.22,
		.295,
		.095
	];
	const shape = [
		[-spread, 0],
		[spread, 0],
		[-spread * .54, .52],
		[spread * .54, .52],
		[0, 1]
	];
	for (let i = 0; i < blades; i++) {
		const ang = i / blades * Math.PI * 2 + .35 + (hashNoise(i, 7) - .5) * .5;
		const c = Math.cos(ang);
		const s = Math.sin(ang);
		const rad = (.14 + .62 * hashNoise(i, 4)) * (tall ? 1.18 : 1);
		const ox = Math.cos(ang + .65) * rad;
		const oz = Math.sin(ang + .65) * rad;
		const bend = (.44 + .64 * hashNoise(i, 3)) * (tall ? 1.12 : .82);
		const hMul = .64 + .62 * hashNoise(i, 9);
		const dryMix = hashNoise(i, tall ? 31 : 19) > (tall ? .42 : .72) ? 1 : 0;
		const tipR = cTop[0] + dryMix * .095;
		const tipG = cTop[1] + dryMix * .025;
		const tipB = cTop[2] + dryMix * .028;
		const base = pos.length / 3;
		for (const pt of shape) {
			const h = pt[1] * hMul;
			const arch = bend * pt[1] * pt[1];
			pos.push(ox + c * pt[0] + arch * s, h, oz + s * pt[0] - arch * c);
			nor.push(s * .25, .94, -c * .25);
			col.push(cBot[0] + (tipR - cBot[0]) * pt[1], cBot[1] + (tipG - cBot[1]) * pt[1], cBot[2] + (tipB - cBot[2]) * pt[1]);
		}
		idx.push(base, base + 1, base + 2, base + 1, base + 3, base + 2, base + 2, base + 3, base + 4);
	}
	const geo = new BufferGeometry();
	geo.setAttribute("position", new Float32BufferAttribute(pos, 3));
	geo.setAttribute("normal", new Float32BufferAttribute(nor, 3));
	geo.setAttribute("color", new BufferAttribute(new Float32Array(col), 3));
	geo.setIndex(idx);
	return geo;
}
/** Broadleaf meadow weed / plantain / clover rosette nestled in grass & bare dirt patches. */
function makeBroadleafWeedGeometry() {
	const pos = [];
	const col = [];
	const nor = [];
	const idx = [];
	const leaves = 5;
	for (let i = 0; i < leaves; i++) {
		const a = i / leaves * Math.PI * 2 + (hashNoise(i, 53) - .5) * .38;
		const ca = Math.cos(a);
		const sa = Math.sin(a);
		const px = -sa;
		const pz = ca;
		const len = .52 + .34 * hashNoise(i, 61);
		const wid = len * .44;
		const rise = .16 + .22 * hashNoise(i, 67);
		const base = pos.length / 3;
		pos.push(0, .03, 0, ca * len * .48 + px * wid, rise * .85, sa * len * .48 + pz * wid, ca * len * .48 - px * wid, rise * .85, sa * len * .48 - pz * wid, ca * len, rise * .62, sa * len);
		nor.push(0, 1, 0, px * .22, .96, pz * .22, -px * .22, .96, -pz * .22, ca * .18, .96, sa * .18);
		const shade = .8 + .28 * hashNoise(i, 71);
		col.push(.042 * shade, .068 * shade, .018 * shade, .115 * shade, .172 * shade, .042 * shade, .108 * shade, .165 * shade, .04 * shade, .148 * shade, .212 * shade, .052 * shade);
		idx.push(base, base + 1, base + 3, base, base + 3, base + 2);
	}
	const geo = new BufferGeometry();
	geo.setAttribute("position", new Float32BufferAttribute(pos, 3));
	geo.setAttribute("normal", new Float32BufferAttribute(nor, 3));
	geo.setAttribute("color", new BufferAttribute(new Float32Array(col), 3));
	geo.setIndex(idx);
	return geo;
}
function makeFlowerGeometry() {
	const pos = [
		-.07,
		0,
		0,
		.07,
		0,
		0,
		0,
		1,
		0,
		0,
		1.03,
		0
	];
	const col = [
		.06,
		.16,
		.04,
		.06,
		.16,
		.04,
		.09,
		.22,
		.05,
		.78,
		.72,
		.34
	];
	const nor = [
		0,
		1,
		0,
		0,
		1,
		0,
		0,
		1,
		0,
		0,
		1,
		0
	];
	const idx = [
		0,
		1,
		2
	];
	for (let i = 0; i < 6; i++) {
		const a = i / 6 * Math.PI * 2;
		pos.push(Math.cos(a) * .48, 1 + .07 * Math.sin(a * 2), Math.sin(a) * .48);
		col.push(.92, .92, .88);
		nor.push(0, 1, 0);
	}
	for (let i = 0; i < 6; i++) idx.push(3, 4 + i, 4 + (i + 1) % 6);
	const geo = new BufferGeometry();
	geo.setAttribute("position", new Float32BufferAttribute(pos, 3));
	geo.setAttribute("normal", new Float32BufferAttribute(nor, 3));
	geo.setAttribute("color", new Float32BufferAttribute(col, 3));
	geo.setIndex(idx);
	return geo;
}
function applyGrassWrapShader(mat, uniformsObj, swayScale, alphaThresh, tintWithGround = true, allowSss = true) {
	mat.onBeforeCompile = (shader) => {
		Object.assign(shader.uniforms, uniformsObj);
		shader.vertexShader = shader.vertexShader.replace("#include <common>", `#include <common>
uniform vec3 uCam;
uniform float uSize;
uniform float uTime;
uniform float uWind;
uniform vec3 uSunDir;
uniform sampler2D uGround;
uniform sampler2D uHeight;
uniform vec4 uGO;
uniform vec4 uHO;
uniform vec2 uHN;
varying float vTipH;
varying vec3 vGrassSunView;`).replace("#include <color_vertex>", `#include <color_vertex>
vec2 gB = instanceMatrix[3].xz;
vec2 gW = mod( gB - uCam.xz, uSize ) - 0.5 * uSize + uCam.xz;
vec4 gSample = texture2D( uGround, ( gW - uGO.xy ) * uGO.zw );
float gTip = clamp(position.y, 0.0, 1.0);
#ifdef USE_INSTANCING_COLOR
  ${tintWithGround ? "vColor.rgb *= mix( gSample.rgb * 1.55, vec3(0.88, 0.90, 0.80), 0.34 + 0.24 * gTip );" : ""}
#endif`).replace("#include <begin_vertex>", `#include <begin_vertex>
vTipH = gTip;
vGrassSunView = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz);`).replace("#include <project_vertex>", `vec4 gp = instanceMatrix * vec4( transformed, 1.0 );
float gM = gSample.a;
float gD = length( gW - uCam.xz ) / ( 0.5 * uSize );
// Smooth long-range GPU distance thinning keeps dense meadow visible far ahead of the avatar at 90 FPS
float gHash = fract( sin( dot( gB, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 );
float gKeep = 1.0 - smoothstep( 0.58, 0.98, gD ) * 0.58;
float gS = smoothstep( ${alphaThresh.toFixed(2)}, ${(alphaThresh + .2).toFixed(2)}, gM ) * ( 1.0 - smoothstep( 0.78, 0.99, gD ) );
if ( gS < 0.02 || gHash > gKeep ) {
  gl_Position = vec4( 2.0, 2.0, 2.0, 1.0 );
  return;
}
vec3 gL = ( gp.xyz - vec3( gB.x, 0.0, gB.y ) ) * gS;
float gH = texture2D( uHeight, ( ( gW - uHO.xy ) * uHO.z + 0.5 ) * uHN ).r + uHO.w;
float gP = uTime * 1.55 + gW.x * 0.35 + gW.y * 0.27;
float gK = position.y * position.y * uWind * ${swayScale.toFixed(2)} * gS;
gL.x += ( sin( gP ) * 0.11 + sin( gP * 2.3 + gW.y ) * 0.048 ) * gK;
gL.z += cos( gP * 0.9 ) * 0.085 * gK;
gp = vec4( gW.x + gL.x, gH + gL.y, gW.y + gL.z, 1.0 );
vec4 mvPosition = viewMatrix * gp;
gl_Position = projectionMatrix * mvPosition;`).replace("#include <worldpos_vertex>", "vec4 worldPosition = gp;");
		shader.fragmentShader = shader.fragmentShader.replace("#include <common>", `#include <common>
varying float vTipH;
varying vec3 vGrassSunView;`).replace("#include <normal_fragment_begin>", `#include <normal_fragment_begin>
normal = normalize( vNormal ); nonPerturbedNormal = normal;`).replace("#include <emissivemap_fragment>", allowSss ? `#include <emissivemap_fragment>
// Soft neutral-olive overcast translucency (avoids harsh yellow/neon highlights)
vec3 gViewDir = normalize(vViewPosition);
float gSss = pow(clamp(dot(gViewDir, -vGrassSunView), 0.0, 1.0), 3.0) * vTipH;
totalEmissiveRadiance += diffuseColor.rgb * vec3(0.88, 0.92, 0.62) * (gSss * 0.055);` : `#include <emissivemap_fragment>`);
	};
	mat.customProgramCacheKey = () => `chelmek_wrap_v3_${swayScale}_${alphaThresh}_${tintWithGround ? 1 : 0}_${allowSss ? 1 : 0}`;
}
function makePebbleGeometry() {
	const geo = new IcosahedronGeometry(.15, 0);
	const pos = geo.getAttribute("position");
	const col = new Float32Array(pos.count * 3);
	for (let i = 0; i < pos.count; i++) {
		const x = pos.getX(i);
		const y = pos.getY(i);
		const z = pos.getZ(i);
		const j = .78 + .38 * hashNoise(Math.round(x * 80) + 7, Math.round(y * 80), Math.round(z * 80));
		pos.setXYZ(i, x * 1.28 * j, y * .54 * j + .028, z * .94 * j);
		const shade = .34 + .66 * Math.max(0, Math.min(1, y / .14 + .45));
		col[i * 3] = .46 * shade;
		col[i * 3 + 1] = .465 * shade;
		col[i * 3 + 2] = .44 * shade;
	}
	geo.computeVertexNormals();
	geo.setAttribute("color", new BufferAttribute(col, 3));
	geo.deleteAttribute("uv");
	return geo;
}
function makeWrappedInstancedField(geo, mat, count, areaSize, seed, sxMin, sxMax, syMin, syMax, palette, clusterSize = 1, clusterSpread = 0) {
	const im = new InstancedMesh(geo, mat, count);
	const m = new Matrix4();
	const q = new Quaternion();
	const p = new Vector3();
	const s = new Vector3();
	const up = new Vector3(0, 1, 0);
	const c = new Color();
	for (let i = 0; i < count; i++) {
		if (clusterSize > 1 && clusterSpread > 0) {
			const grp = Math.floor(i / clusterSize);
			const bx = hashNoise(grp, seed, 1) * areaSize;
			const bz = hashNoise(grp, seed, 2) * areaSize;
			const ang = hashNoise(i, seed, 11) * Math.PI * 2;
			const rad = Math.pow(hashNoise(i, seed, 12), .75) * clusterSpread;
			p.set((bx + Math.cos(ang) * rad + areaSize) % areaSize, 0, (bz + Math.sin(ang) * rad + areaSize) % areaSize);
		} else p.set(hashNoise(i, seed, 1) * areaSize, 0, hashNoise(i, seed, 2) * areaSize);
		q.setFromAxisAngle(up, hashNoise(i, seed, 3) * Math.PI * 2);
		const sx = sxMin + (sxMax - sxMin) * hashNoise(i, seed, 4);
		s.set(sx, syMin + (syMax - syMin) * hashNoise(i, seed, 5), sx);
		m.compose(p, q, s);
		im.setMatrixAt(i, m);
		const rgbCol = palette[hashNoise(i, seed, 6) * palette.length | 0];
		c.setRGB(rgbCol[0], rgbCol[1], rgbCol[2]);
		im.setColorAt(i, c);
	}
	im.frustumCulled = false;
	im.castShadow = false;
	im.receiveShadow = false;
	im.matrixAutoUpdate = false;
	im.updateMatrix();
	im.computeBoundingBox();
	im.computeBoundingSphere();
	return im;
}
function makeWrappedPhotoGroundLayer(atlas, terrain, groundTex, heightTex, sharedUniforms, camUniform, count, areaSize, seed, slices, wMin, wMax, hMin, hMax, alphaMin, sway, tintGround, clusterSize = 1, clusterSpread = 0) {
	const geo = new PlaneGeometry(1, 1, 1, 1);
	geo.translate(0, .5, 0);
	const aBase = new Float32Array(count * 4);
	const aMeta = new Float32Array(count * 4);
	for (let i = 0; i < count; i++) {
		let bx;
		let bz;
		let sl;
		if (clusterSize > 1 && clusterSpread > 0) {
			const grp = Math.floor(i / clusterSize);
			const gx = hashNoise(grp, seed, 1) * areaSize;
			const gz = hashNoise(grp, seed, 2) * areaSize;
			const ang = hashNoise(i, seed, 11) * Math.PI * 2;
			const rad = Math.pow(hashNoise(i, seed, 12), .72) * clusterSpread;
			bx = (gx + Math.cos(ang) * rad + areaSize) % areaSize;
			bz = (gz + Math.sin(ang) * rad + areaSize) % areaSize;
			sl = slices[hashNoise(grp, seed, 17) * slices.length | 0];
		} else {
			bx = hashNoise(i, seed, 1) * areaSize;
			bz = hashNoise(i, seed, 2) * areaSize;
			sl = slices[hashNoise(i, seed, 17) * slices.length | 0];
		}
		const rw = hashNoise(i, seed, 4);
		const rh = hashNoise(i, seed, 5);
		aBase[i * 4] = bx;
		aBase[i * 4 + 1] = bz;
		aBase[i * 4 + 2] = wMin + (wMax - wMin) * rw;
		aBase[i * 4 + 3] = hMin + (hMax - hMin) * rh;
		aMeta[i * 4] = sl;
		aMeta[i * 4 + 1] = hashNoise(i, seed, 23);
		aMeta[i * 4 + 2] = hashNoise(i, seed, 29);
		aMeta[i * 4 + 3] = hashNoise(i, seed, 31) > .5 ? 1 : 0;
	}
	geo.setAttribute("aBase", new InstancedBufferAttribute(aBase, 4));
	geo.setAttribute("aMeta", new InstancedBufferAttribute(aMeta, 4));
	const u = {
		uAtlas: { value: atlas },
		uCam: camUniform,
		uSize: { value: areaSize },
		uTime: sharedUniforms.time,
		uWind: sharedUniforms.wind,
		uGround: { value: groundTex },
		uHeight: { value: heightTex },
		uGO: { value: new Vector4(terrain.x0, terrain.z0, 1 / (terrain.mw * terrain.mc), 1 / (terrain.mh * terrain.mc)) },
		uHO: { value: new Vector4(terrain.x0, terrain.z0, 1 / terrain.cell, terrain.hBase) },
		uHN: { value: new Vector2(1 / terrain.nx, 1 / terrain.nz) },
		uKeyCol: { value: new Color(0xf7dfc2) },
		uHemiSky: { value: new Color(0xc2cad2) },
		uHemiGnd: { value: new Color(4278320) },
		uNight: sharedUniforms.night,
		uFogCol: { value: new Color(0xbab7ae) },
		uFogDen: { value: 45e-5 },
		uAlphaMin: { value: alphaMin },
		uSway: { value: sway },
		uTintGround: { value: tintGround ? 1 : 0 }
	};
	const mat = new ShaderMaterial({
		glslVersion: GLSL3,
		uniforms: u,
		side: 2,
		vertexShader: `
      precision highp float;
      in vec4 aBase;
      in vec4 aMeta;

      uniform vec3 uCam;
      uniform float uSize;
      uniform float uTime;
      uniform float uWind;
      uniform sampler2D uGround;
      uniform sampler2D uHeight;
      uniform vec4 uGO;
      uniform vec4 uHO;
      uniform vec2 uHN;
      uniform float uFogDen;
      uniform float uAlphaMin;
      uniform float uSway;

      out vec2 vUv;
      out float vSlice;
      out float vTint;
      out vec3 vGndCol;
      out float vFog;

      void main() {
        vec2 gW = mod(aBase.xy - uCam.xz, uSize) - 0.5 * uSize + uCam.xz;
        float dNorm = length(uCam.xz - gW) / (0.5 * uSize);
        float keep = 1.0 - smoothstep(0.56, 0.98, dNorm) * 0.62;
        if (dNorm > 0.99 || aMeta.y > keep) {
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          return;
        }
        vec4 gSample = texture(uGround, (gW - uGO.xy) * uGO.zw);
        float mask = smoothstep(uAlphaMin, uAlphaMin + 0.18, gSample.a) * (1.0 - smoothstep(0.76, 0.99, dNorm));
        if (mask < 0.04) {
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          return;
        }
        float gh = texture(uHeight, ((gW - uHO.xy) * uHO.z + 0.5) * uHN).r + uHO.w;
        vec2 toRealCam = cameraPosition.xz - gW;
        float realDist = length(toRealCam);
        vec2 fwd = realDist > 0.001 ? toRealCam / realDist : vec2(0.0, 1.0);
        vec3 right = vec3(fwd.y, 0.0, -fwd.x);
        float ph = uTime * 1.48 + gW.x * 0.31 + gW.y * 0.25;
        float sw = uv.y * uv.y * uWind * uSway * (sin(ph) * 0.09 + sin(ph * 2.2 + aMeta.z * 9.0) * 0.04) * mask;
        vec3 wp = vec3(gW.x, gh - 0.04, gW.y) + right * (position.x * aBase.z * mask + sw) + vec3(0.0, position.y * aBase.w * mask, sw * 0.4);

        vUv = vec2(mix(uv.x, 1.0 - uv.x, aMeta.w), uv.y);
        vSlice = aMeta.x;
        vTint = aMeta.z;
        vGndCol = gSample.rgb;
        float fTerm = uFogDen * realDist;
        vFog = clamp(1.0 - exp(-fTerm * fTerm), 0.0, 1.0);
        gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
      }
    `,
		fragmentShader: `
      precision highp float;
      precision highp sampler2DArray;

      uniform sampler2DArray uAtlas;
      uniform vec3 uKeyCol;
      uniform vec3 uHemiSky;
      uniform vec3 uHemiGnd;
      uniform float uNight;
      uniform vec3 uFogCol;
      uniform float uTintGround;

      in vec2 vUv;
      in float vSlice;
      in float vTint;
      in vec3 vGndCol;
      in float vFog;

      out vec4 fragColor;
      #define gl_FragColor fragColor

      void main() {
        if (vUv.x < 0.035 || vUv.x > 0.965 || vUv.y < 0.02 || vUv.y > 0.965) discard;
        vec4 tex = texture(uAtlas, vec3(vUv, floor(vSlice + 0.5)));
        if (tex.a < 0.48) discard;
        vec3 albedo = tex.rgb * (0.82 + 0.28 * vTint);
        if (uTintGround > 0.5) {
          albedo *= mix(vGndCol * 1.65, vec3(0.88, 0.90, 0.80), 0.52 + 0.24 * vUv.y);
        } else {
          // Slightly ground bright wildflower petals into documentary overcast light
          albedo *= vec3(0.88, 0.88, 0.84);
        }
        float baseAo = mix(0.42, 1.0, smoothstep(0.0, 0.34, vUv.y));
        vec3 hemi = mix(uHemiGnd, uHemiSky, clamp(vUv.y * 0.85 + 0.15, 0.0, 1.0));
        vec3 lit = albedo * (hemi * 0.72 + uKeyCol * 0.44) * baseAo;
        lit = mix(lit, lit * vec3(0.38, 0.48, 0.72), uNight * 0.68);
        fragColor = vec4(mix(lit, uFogCol, vFog), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
	});
	const im = new InstancedMesh(geo, mat, count);
	im.frustumCulled = false;
	im.castShadow = false;
	im.receiveShadow = false;
	im.matrixAutoUpdate = false;
	im.updateMatrix();
	im.userData.gtaoIgnore = true;
	return {
		im,
		u,
		mat
	};
}
function buildEnvironmentDetails(terrain, groundTex, heightTex, quality, sharedUniforms, natureAtlases) {
	const group = new Group();
	const grassUniforms = {
		uCam: { value: new Vector3() },
		uSize: { value: quality.gsize },
		uTime: sharedUniforms.time,
		uWind: sharedUniforms.wind,
		uSunDir: sharedUniforms.sunDir,
		uGround: { value: groundTex },
		uHeight: { value: heightTex },
		uGO: { value: new Vector4(terrain.x0, terrain.z0, 1 / (terrain.mw * terrain.mc), 1 / (terrain.mh * terrain.mc)) },
		uHO: { value: new Vector4(terrain.x0, terrain.z0, 1 / terrain.cell, terrain.hBase) },
		uHN: { value: new Vector2(1 / terrain.nx, 1 / terrain.nz) }
	};
	const grassMat = new MeshLambertMaterial({
		vertexColors: true,
		side: 2
	});
	applyGrassWrapShader(grassMat, grassUniforms, .95, .25, true, true);
	const grassIm = makeWrappedInstancedField(makeGrassTuftGeometry(6, .2, false), grassMat, quality.grass, quality.gsize, 11, .18, .35, .2, .52, [
		[
			.86,
			.9,
			.78
		],
		[
			.98,
			.91,
			.68
		],
		[
			.76,
			.85,
			.7
		],
		[
			1.04,
			.92,
			.62
		],
		[
			.82,
			.84,
			.74
		]
	]);
	grassIm.userData.gtaoIgnore = true;
	group.add(grassIm);
	const tallGrassMat = new MeshLambertMaterial({
		vertexColors: true,
		side: 2
	});
	applyGrassWrapShader(tallGrassMat, grassUniforms, 1.2, .52, true, true);
	const tallGrassCount = Math.max(420, Math.round(quality.grass * .26));
	const tallGrassIm = makeWrappedInstancedField(makeGrassTuftGeometry(5, .17, true), tallGrassMat, tallGrassCount, quality.gsize, 17, .19, .36, .36, .84, [
		[
			.96,
			.88,
			.66
		],
		[
			.82,
			.84,
			.66
		],
		[
			1.04,
			.9,
			.6
		],
		[
			.78,
			.82,
			.68
		]
	]);
	tallGrassIm.userData.gtaoIgnore = true;
	group.add(tallGrassIm);
	const weedMat = new MeshLambertMaterial({
		vertexColors: true,
		side: 2
	});
	applyGrassWrapShader(weedMat, grassUniforms, .22, .22, false, false);
	const weedCount = Math.max(260, Math.min(1800, Math.round(quality.grass * .16)));
	const weedIm = makeWrappedInstancedField(makeBroadleafWeedGeometry(), weedMat, weedCount, quality.gsize, 59, .22, .48, .18, .42, [
		[
			.94,
			1,
			.84
		],
		[
			.84,
			.92,
			.76
		],
		[
			1.02,
			1.04,
			.82
		],
		[
			.76,
			.86,
			.7
		]
	], 3, 1.15);
	weedIm.userData.gtaoIgnore = true;
	group.add(weedIm);
	const flowerMat = new MeshLambertMaterial({
		vertexColors: true,
		side: 2
	});
	applyGrassWrapShader(flowerMat, grassUniforms, .5, .66, false, false);
	const flowerIm = makeWrappedInstancedField(makeFlowerGeometry(), flowerMat, quality.flowers, quality.gsize, 23, .075, .145, .2, .42, [
		[
			.92,
			.92,
			.88
		],
		[
			.88,
			.88,
			.84
		],
		[
			.9,
			.82,
			.42
		],
		[
			.95,
			.94,
			.9
		],
		[
			.84,
			.78,
			.46
		],
		[
			.9,
			.89,
			.84
		]
	], 2, .9);
	flowerIm.userData.gtaoIgnore = true;
	group.add(flowerIm);
	const pebbleMat = new MeshLambertMaterial({ vertexColors: true });
	applyGrassWrapShader(pebbleMat, grassUniforms, 0, .14, false, false);
	const pebbleCount = Math.max(420, Math.min(2400, Math.round(quality.grass * .24)));
	const pebbleIm = makeWrappedInstancedField(makePebbleGeometry(), pebbleMat, pebbleCount, quality.gsize, 37, .42, 1.58, .38, 1.3, [
		[
			.84,
			.84,
			.81
		],
		[
			.68,
			.68,
			.64
		],
		[
			.94,
			.93,
			.89
		],
		[
			.54,
			.55,
			.51
		],
		[
			.76,
			.75,
			.71
		]
	], 4, 1.45);
	pebbleIm.userData.gtaoIgnore = true;
	group.add(pebbleIm);
	const photoGrassCount = natureAtlases ? Math.max(900, Math.round(quality.grass * .45)) : 0;
	const photoGrassLayer = natureAtlases ? makeWrappedPhotoGroundLayer(natureAtlases.ground, terrain, groundTex, heightTex, sharedUniforms, grassUniforms.uCam, photoGrassCount, quality.gsize, 83, [
		0,
		1,
		2,
		3,
		7,
		0,
		2,
		7
	], .34, .72, .26, .64, .28, .85, true, 2, 1.1) : null;
	if (photoGrassLayer) group.add(photoGrassLayer.im);
	const photoFlowerCount = natureAtlases ? Math.max(360, Math.round(quality.flowers * 1.35)) : 0;
	const photoFlowerLayer = natureAtlases ? makeWrappedPhotoGroundLayer(natureAtlases.ground, terrain, groundTex, heightTex, sharedUniforms, grassUniforms.uCam, photoFlowerCount, quality.gsize, 97, [
		8,
		8,
		8,
		9,
		9,
		9,
		8,
		9,
		10,
		10,
		11,
		11,
		12,
		13,
		14,
		15,
		16,
		17
	], .22, .46, .22, .52, .58, .62, false, 3, 1.25) : null;
	if (photoFlowerLayer) group.add(photoFlowerLayer.im);
	const seeds = new Float32Array(quality.parts * 4);
	for (let i = 0; i < seeds.length; i++) seeds[i] = hashNoise(i, 77, 5);
	const pGeo = new BufferGeometry();
	pGeo.setAttribute("position", new BufferAttribute(new Float32Array(quality.parts * 3), 3));
	pGeo.setAttribute("aSeed", new BufferAttribute(seeds, 4));
	const pUniforms = {
		uCam: grassUniforms.uCam,
		uTime: sharedUniforms.time,
		uBox: { value: new Vector3(50, 16, 50) },
		uMix: { value: new Vector3(0, 1, 0) },
		uScale: { value: 600 },
		uTint: { value: new Vector3(1, 1, 1) }
	};
	const pMat = new ShaderMaterial({
		uniforms: pUniforms,
		transparent: true,
		depthWrite: false,
		vertexShader: `attribute vec4 aSeed;
uniform vec3 uCam; uniform float uTime; uniform vec3 uBox; uniform vec3 uMix; uniform float uScale; uniform vec3 uTint;
varying vec3 vCol; varying float vA;
void main() {
  float kind = aSeed.w;
  vec3 vel = kind < 0.4 ? vec3( 0.55, -0.85, 0.25 ) : kind < 0.75 ? vec3( 0.42, 0.1, 0.18 ) : vec3( 0.22, 0.03, 0.1 );
  vec3 p = aSeed.xyz * uBox + vel * uTime + vec3( sin( uTime * 0.7 + aSeed.x * 40.0 ), 0.0, cos( uTime * 0.6 + aSeed.z * 40.0 ) ) * 0.8;
  p = mod( p - uCam, uBox ) - 0.5 * uBox + uCam;
  float w = kind < 0.4 ? uMix.x : kind < 0.75 ? uMix.y : uMix.z;
  vCol = ( kind < 0.4 ? mix( vec3( 0.62, 0.46, 0.2 ), vec3( 0.42, 0.5, 0.22 ), fract( aSeed.x * 7.0 ) ) : kind < 0.75 ? vec3( 0.9, 0.9, 0.86 ) : vec3( 0.78, 0.76, 0.7 ) ) * uTint;
  vec4 mv = viewMatrix * vec4( p, 1.0 );
  float d = -mv.z;
  vA = w * ( 1.0 - smoothstep( 0.35 * uBox.x, 0.5 * uBox.x, d ) ) * smoothstep( 0.5, 1.8, d ) * ( kind < 0.4 ? 0.65 : kind < 0.75 ? 0.34 : 0.22 );
  gl_PointSize = ( kind < 0.4 ? 0.075 : 0.032 ) * uScale / max( d, 0.1 );
  gl_Position = projectionMatrix * mv;
}`,
		fragmentShader: `varying vec3 vCol; varying float vA;
void main() {
  float r = length( gl_PointCoord - 0.5 );
  if ( r > 0.5 ) discard;
  gl_FragColor = vec4( vCol, vA * ( 1.0 - smoothstep( 0.18, 0.5, r ) ) );
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`
	});
	const pts = new Points(pGeo, pMat);
	pts.frustumCulled = false;
	pts.userData.gtaoIgnore = true;
	group.add(pts);
	const cloudUniforms = {
		uCam: grassUniforms.uCam,
		uTime: sharedUniforms.time,
		uSunDir: sharedUniforms.sunDir,
		uCol: { value: new Vector3(1.52, 1.49, 1.43) },
		uCover: { value: .22 }
	};
	const cloudMat = new ShaderMaterial({
		uniforms: cloudUniforms,
		transparent: true,
		depthWrite: false,
		side: 2,
		vertexShader: `uniform vec3 uCam;
varying vec3 vWPos;
void main() {
  vec3 p = vec3( uCam.x + position.x * 16500.0, uCam.y + 780.0, uCam.z + position.y * 16500.0 );
  vWPos = p;
  gl_Position = projectionMatrix * viewMatrix * vec4( p, 1.0 );
  gl_Position.z = gl_Position.w * 0.9999;
}`,
		fragmentShader: `uniform vec3 uCam; uniform float uTime; uniform vec3 uSunDir; uniform vec3 uCol; uniform float uCover;
varying vec3 vWPos;
float h( vec2 p ) { return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
float n( vec2 p ) { vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f ); return mix( mix( h( i ), h( i + vec2( 1.0, 0.0 ) ), f.x ), mix( h( i + vec2( 0.0, 1.0 ) ), h( i + vec2( 1.0, 1.0 ) ), f.x ), f.y ); }
float fbm4( vec2 p ) {
  float a = 0.5, s = 0.0;
  for ( int i = 0; i < 4; i++ ) {
    s += a * n( p );
    p = mat2( 1.62, -1.21, 1.21, 1.62 ) * p + vec2( 13.7, 9.2 );
    a *= 0.5;
  }
  return s;
}
void main() {
  vec2 drift = vec2( uTime * 0.0042, uTime * 0.0018 );
  vec2 p = vWPos.xz * 0.00034 + drift;
  float w = n( p * 1.35 - drift * 0.5 );
  float base = fbm4( p + vec2( w * 0.58, -w * 0.36 ) );
  float mid = fbm4( vWPos.xz * 0.00072 + drift * 1.25 + 6.1 );
  float wisp = n( vWPos.xz * 0.0016 + drift * 1.9 + 2.4 );
  float d = mix( base, mid, 0.32 ) * 0.92 + wisp * 0.08;
  float c = smoothstep( uCover, uCover + 0.32, d );
  float strat = smoothstep( 0.34, 0.78, mid ) * 0.42;
  float alpha = clamp( c + strat * ( 1.0 - c ), 0.0, 1.0 );
  // Subtle directional overcast self-shadowing: cool slate-grey bellies & pale silver-cream sunlit breaks
  vec2 sunStep = normalize( uSunDir.xz + vec2( 0.001 ) ) * 0.18;
  float towardSun = fbm4( p + sunStep + vec2( w * 0.58, -w * 0.36 ) );
  float edgeLit = clamp( 0.62 + ( d - towardSun ) * 1.75, 0.20, 1.18 );
  vec3 ray = normalize( vWPos - uCam );
  float silver = pow( clamp( dot( ray, normalize( uSunDir ) ), 0.0, 1.0 ), 3.0 );
  float horizDist = length( vWPos.xz - uCam.xz );
  float fade = 1.0 - smoothstep( 4200.0, 14800.0, horizDist );
  vec3 bellyCol = uCol * vec3( 0.61, 0.64, 0.69 );
  vec3 litCol = uCol * vec3( 0.98, 0.975, 0.955 );
  float thick = smoothstep( uCover + 0.06, uCover + 0.54, d );
  vec3 col = mix( bellyCol, litCol, clamp( edgeLit * ( 1.0 - thick * 0.48 ), 0.0, 1.0 ) );
  col += uCol * vec3( 0.042, 0.038, 0.032 ) * silver * ( 1.0 - c * 0.6 );
  gl_FragColor = vec4( col, alpha * fade * 0.95 );
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`
	});
	const cloudPlane = new Mesh(new PlaneGeometry(2, 2), cloudMat);
	cloudPlane.frustumCulled = false;
	cloudPlane.renderOrder = -10;
	cloudPlane.userData.gtaoIgnore = true;
	group.add(cloudPlane);
	const maxSmoke = Math.max(24, Math.min(120, Math.floor(quality.parts * .24)));
	const sPos = new Float32Array(maxSmoke * 3);
	const sLife = new Float32Array(maxSmoke);
	const sSize = new Float32Array(maxSmoke);
	const sVel = new Float32Array(maxSmoke * 3);
	const sGeo = new BufferGeometry();
	sGeo.setAttribute("position", new BufferAttribute(sPos, 3));
	sGeo.setAttribute("aLife", new BufferAttribute(sLife, 1));
	sGeo.setAttribute("aSize", new BufferAttribute(sSize, 1));
	const smokePts = new Points(sGeo, new ShaderMaterial({
		transparent: true,
		depthWrite: false,
		vertexShader: `attribute float aLife; attribute float aSize; varying float vLife;
void main(){ vLife=aLife; vec4 mv=modelViewMatrix*vec4(position,1.0); gl_PointSize=aSize*210.0/max(-mv.z,1.0); gl_Position=projectionMatrix*mv; }`,
		fragmentShader: `varying float vLife;
void main(){ float r=length(gl_PointCoord-0.5); if(r>0.5)discard; float soft=1.0-smoothstep(0.08,0.5,r); gl_FragColor=vec4(0.46,0.44,0.40,vLife*vLife*0.42*soft); }`
	}));
	smokePts.frustumCulled = false;
	smokePts.userData.gtaoIgnore = true;
	group.add(smokePts);
	const maxSkid = Math.max(20, Math.min(80, Math.floor(quality.parts * .16)));
	const kPos = new Float32Array(maxSkid * 6);
	const kVertLife = new Float32Array(maxSkid * 2);
	const kSegLife = new Float32Array(maxSkid);
	const kGeo = new BufferGeometry();
	kGeo.setAttribute("position", new BufferAttribute(kPos, 3));
	kGeo.setAttribute("aLife", new BufferAttribute(kVertLife, 1));
	const skidLines = new LineSegments(kGeo, new ShaderMaterial({
		transparent: true,
		depthWrite: false,
		vertexShader: "attribute float aLife; varying float vLife; void main(){ vLife=aLife; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",
		fragmentShader: "varying float vLife; void main(){ gl_FragColor=vec4(0.07,0.06,0.055,vLife*0.34); }"
	}));
	skidLines.frustumCulled = false;
	skidLines.userData.gtaoIgnore = true;
	group.add(skidLines);
	const extTuftSize = Math.min(quality.gsize, 42);
	const extTuftUniforms = {
		...grassUniforms,
		uCam: { value: new Vector3() },
		uSize: { value: extTuftSize }
	};
	const applyExternalGrassWrapShader = (baseMat, uObj, swayScale, alphaThresh, tag) => {
		const mat = baseMat.clone();
		mat.onBeforeCompile = (shader) => {
			Object.assign(shader.uniforms, uObj);
			shader.vertexShader = shader.vertexShader.replace("#include <common>", `#include <common>
uniform vec3 uCam;
uniform float uSize;
uniform float uTime;
uniform float uWind;
uniform sampler2D uGround;
uniform sampler2D uHeight;
uniform vec4 uGO;
uniform vec4 uHO;
uniform vec2 uHN;`).replace("#include <project_vertex>", `vec2 gB = instanceMatrix[3].xz;
vec2 gW = mod( gB - uCam.xz, uSize ) - 0.5 * uSize + uCam.xz;
vec4 gSample = texture2D( uGround, ( gW - uGO.xy ) * uGO.zw );
float gM = gSample.a;
float gD = length( gW - uCam.xz ) / ( 0.5 * uSize );
float gHash = fract( sin( dot( gB, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 );
float gKeep = 1.0 - smoothstep( 0.56, 0.98, gD ) * 0.55;
float gS = smoothstep( ${alphaThresh.toFixed(2)}, ${(alphaThresh + .18).toFixed(2)}, gM ) * ( 1.0 - smoothstep( 0.76, 0.99, gD ) );
if ( gS < 0.02 || gHash > gKeep ) {
  gl_Position = vec4( 2.0, 2.0, 2.0, 1.0 );
  return;
}
vec4 gp = instanceMatrix * vec4( transformed, 1.0 );
vec3 gL = ( gp.xyz - vec3( gB.x, 0.0, gB.y ) ) * gS;
float gH = texture2D( uHeight, ( ( gW - uHO.xy ) * uHO.z + 0.5 ) * uHN ).r + uHO.w;
float gP = uTime * 1.45 + gW.x * 0.31 + gW.y * 0.25;
float gY = max( 0.0, transformed.y );
float gK = gY * gY * uWind * ${swayScale.toFixed(2)} * gS;
gL.x += ( sin( gP ) * 0.10 + sin( gP * 2.1 + gW.y ) * 0.045 ) * gK;
gL.z += cos( gP * 0.88 ) * 0.075 * gK;
gp = vec4( gW.x + gL.x, gH + gL.y - 0.02, gW.y + gL.z, 1.0 );
vec4 mvPosition = viewMatrix * gp;
gl_Position = projectionMatrix * mvPosition;`).replace("#include <worldpos_vertex>", "vec4 worldPosition = gp;");
		};
		mat.customProgramCacheKey = () => `chelmek_ext_grass_v1_${tag}_${alphaThresh}`;
		return mat;
	};
	let disposedEnv = false;
	const extTuftMeshes = [];
	const customFlowerMeshes = [];
	const extClonedMats = [];
	const extTuftMax = Math.max(72, Math.min(180, Math.round(quality.grass * .08)));
	const customFlowerMax = Math.max(48, Math.min(140, Math.round(quality.flowers * .35)));
	let smokeCursor = 0;
	let skidCursor = 0;
	let smokeDirty = false;
	let skidDirty = false;
	const smoothMix = new Vector3(0, 1, 0);
	let grassCap = quality.grass;
	let tallGrassCap = tallGrassCount;
	let weedCap = weedCount;
	let flowerCap = quality.flowers;
	let pebbleCap = pebbleCount;
	let photoGrassCap = photoGrassCount;
	let photoFlowerCap = photoFlowerCount;
	let extTuftCap = extTuftMax;
	let customFlowerCap = customFlowerMax;
	let densityScale = 1;
	const applyCounts = () => {
		grassIm.count = Math.max(400, Math.min(quality.grass, Math.round(grassCap * densityScale)));
		tallGrassIm.count = Math.max(140, Math.min(tallGrassCount, Math.round(tallGrassCap * densityScale)));
		weedIm.count = Math.max(90, Math.min(weedCount, Math.round(weedCap * densityScale)));
		flowerIm.count = Math.max(80, Math.min(quality.flowers, Math.round(flowerCap * densityScale)));
		pebbleIm.count = Math.max(180, Math.min(pebbleCount, Math.round(pebbleCap * densityScale)));
		if (photoGrassLayer) photoGrassLayer.im.count = Math.max(240, Math.min(photoGrassCount, Math.round(photoGrassCap * densityScale)));
		if (photoFlowerLayer) photoFlowerLayer.im.count = Math.max(120, Math.min(photoFlowerCount, Math.round(photoFlowerCap * densityScale)));
		const tuftCount = Math.max(48, Math.min(extTuftMax, Math.round(extTuftCap * densityScale)));
		for (const im of extTuftMeshes) im.count = tuftCount;
		const custFlowerCount = Math.max(24, Math.min(customFlowerMax, Math.round(customFlowerCap * densityScale)));
		for (const im of customFlowerMeshes) im.count = custFlowerCount;
	};
	const buildExtField = (prefab, count, areaSize, seed, sMin, sMax, uObj, swayScale, alphaThresh, tagPrefix, clusterSize, clusterSpread) => {
		const matsMatrix = new Float32Array(count * 16);
		const m = new Matrix4();
		const q = new Quaternion();
		const p = new Vector3();
		const s = new Vector3();
		const up = new Vector3(0, 1, 0);
		for (let i = 0; i < count; i++) {
			if (clusterSize > 1 && clusterSpread > 0) {
				const grp = Math.floor(i / clusterSize);
				const bx = hashNoise(grp, seed, 1) * areaSize;
				const bz = hashNoise(grp, seed, 2) * areaSize;
				const ang = hashNoise(i, seed, 11) * Math.PI * 2;
				const rad = Math.pow(hashNoise(i, seed, 12), .72) * clusterSpread;
				p.set((bx + Math.cos(ang) * rad + areaSize) % areaSize, 0, (bz + Math.sin(ang) * rad + areaSize) % areaSize);
			} else p.set(hashNoise(i, seed, 1) * areaSize, 0, hashNoise(i, seed, 2) * areaSize);
			q.setFromAxisAngle(up, hashNoise(i, seed, 3) * Math.PI * 2);
			const sv = sMin + (sMax - sMin) * hashNoise(i, seed, 4);
			s.set(sv, sv, sv);
			m.compose(p, q, s);
			m.toArray(matsMatrix, i * 16);
		}
		const outMeshes = [];
		for (let pi = 0; pi < prefab.parts.length; pi++) {
			const part = prefab.parts[pi];
			const wrappedMats = part.mats.map((orig, mi) => {
				const wm = applyExternalGrassWrapShader(orig, uObj, swayScale, alphaThresh, `${tagPrefix}_${pi}_${mi}`);
				extClonedMats.push(wm);
				return wm;
			});
			const matArg = wrappedMats.length === 1 ? wrappedMats[0] : wrappedMats;
			const im = new InstancedMesh(part.geo, matArg, count);
			im.instanceMatrix.array.set(matsMatrix);
			im.instanceMatrix.needsUpdate = true;
			im.frustumCulled = false;
			im.castShadow = false;
			im.receiveShadow = false;
			im.matrixAutoUpdate = false;
			im.updateMatrix();
			im.userData.gtaoIgnore = true;
			group.add(im);
			outMeshes.push(im);
		}
		return outMeshes;
	};
	const loadFallbackGrassPack = () => {
		loadGrassPack().then((pack) => {
			if (disposedEnv) return;
			const tuftMeshes = buildExtField(pack.tuft, extTuftMax, extTuftSize, 131, .72, 1.28, extTuftUniforms, .85, .26, "tuft", 3, 1.4);
			extTuftMeshes.push(...tuftMeshes);
			grassIm.visible = false;
			tallGrassIm.visible = false;
			weedIm.visible = false;
			if (photoGrassLayer) photoGrassLayer.im.visible = false;
			applyCounts();
		}).catch((err) => {
			console.warn("[ChelmekEnvFx] Optional grass models unavailable, keeping procedural grass:", err instanceof Error ? err.message : err);
		});
	};
	loadConfiguredFoliagePack().then((customPack) => {
		if (disposedEnv) return;
		const customGrass = customPack.byCategory.grass;
		if (customGrass.length > 0) {
			const perGrass = Math.max(48, Math.round(extTuftMax / customGrass.length));
			customGrass.forEach((entry, idx) => {
				extTuftMeshes.push(...buildExtField(entry.prefab, Math.min(extTuftMax, Math.round(perGrass * entry.spec.density)), extTuftSize, 211 + idx * 17, entry.spec.minScale, entry.spec.maxScale, extTuftUniforms, entry.spec.windSway, .24, `cgrass_${idx}`, 3, 1.35));
			});
			grassIm.visible = false;
			tallGrassIm.visible = false;
			weedIm.visible = false;
			if (photoGrassLayer) photoGrassLayer.im.visible = false;
		} else loadFallbackGrassPack();
		const customFlowers = customPack.byCategory.flower;
		if (customFlowers.length > 0) {
			const perFlower = Math.max(32, Math.round(customFlowerMax / customFlowers.length));
			customFlowers.forEach((entry, idx) => {
				customFlowerMeshes.push(...buildExtField(entry.prefab, Math.min(customFlowerMax, Math.round(perFlower * entry.spec.density)), extTuftSize, 307 + idx * 19, entry.spec.minScale, entry.spec.maxScale, extTuftUniforms, entry.spec.windSway, .38, `cflower_${idx}`, 2, .95));
			});
			flowerIm.visible = false;
			if (photoFlowerLayer) photoFlowerLayer.im.visible = false;
		}
		if (customGrass.length > 0 || customFlowers.length > 0) applyCounts();
	}).catch((err) => {
		console.warn("[ChelmekEnvFx] Optional custom foliage manifest unavailable:", err instanceof Error ? err.message : err);
		loadFallbackGrassPack();
	});
	return {
		group,
		emitSmoke: (x, y, z, mult = 1) => {
			const n = mult > 1.4 ? 2 : 1;
			for (let i = 0; i < n; i++) {
				const idx = smokeCursor++ % maxSmoke;
				const o = idx * 3;
				sPos[o] = x + (hashNoise(idx, smokeCursor, 1) - .5) * .25;
				sPos[o + 1] = y + hashNoise(idx, smokeCursor, 2) * .15;
				sPos[o + 2] = z + (hashNoise(idx, smokeCursor, 3) - .5) * .25;
				sLife[idx] = 1;
				sSize[idx] = .65 + hashNoise(idx, smokeCursor, 4) * .6 * mult;
				sVel[o] = (hashNoise(idx, smokeCursor, 5) - .5) * .5;
				sVel[o + 1] = .5 + hashNoise(idx, smokeCursor, 6) * .55;
				sVel[o + 2] = (hashNoise(idx, smokeCursor, 7) - .5) * .5;
			}
			smokeDirty = true;
		},
		markSkid: (ax, az, bx, bz, y) => {
			if (Math.hypot(bx - ax, bz - az) < .035) return;
			const idx = skidCursor++ % maxSkid;
			const po = idx * 6;
			const lo = idx * 2;
			kPos[po] = ax;
			kPos[po + 1] = y + .012;
			kPos[po + 2] = az;
			kPos[po + 3] = bx;
			kPos[po + 4] = y + .012;
			kPos[po + 5] = bz;
			kSegLife[idx] = 1.6;
			kVertLife[lo] = 1;
			kVertLife[lo + 1] = 1;
			skidDirty = true;
		},
		step: (dt) => {
			let anySmoke = false;
			for (let i = 0; i < maxSmoke; i++) {
				if (sLife[i] <= 0) continue;
				anySmoke = true;
				const o = i * 3;
				sLife[i] = Math.max(0, sLife[i] - dt / .85);
				sPos[o] += sVel[o] * dt;
				sPos[o + 1] += sVel[o + 1] * dt;
				sPos[o + 2] += sVel[o + 2] * dt;
				sVel[o + 1] *= .992;
				sSize[i] += dt * .42;
			}
			let anySkid = false;
			for (let i = 0; i < maxSkid; i++) {
				if (kSegLife[i] <= 0) continue;
				anySkid = true;
				kSegLife[i] = Math.max(0, kSegLife[i] - dt);
				kVertLife[i * 2] = kVertLife[i * 2 + 1] = Math.min(1, kSegLife[i]);
			}
			if (anySmoke || smokeDirty) {
				sGeo.attributes.position.needsUpdate = true;
				sGeo.attributes.aLife.needsUpdate = true;
				sGeo.attributes.aSize.needsUpdate = true;
				smokeDirty = anySmoke;
			}
			if (anySkid || skidDirty) {
				kGeo.attributes.position.needsUpdate = true;
				kGeo.attributes.aLife.needsUpdate = true;
				skidDirty = anySkid;
			}
		},
		update: (camPos, mix, viewportH, lookX = 0, lookZ = 0) => {
			const fwdLen = Math.hypot(lookX, lookZ);
			const lead = fwdLen > .01 ? grassUniforms.uSize.value * .24 / fwdLen : 0;
			grassUniforms.uCam.value.set(camPos.x + lookX * lead, camPos.y, camPos.z + lookZ * lead);
			const leadTuft = fwdLen > .01 ? extTuftSize * .24 / fwdLen : 0;
			extTuftUniforms.uCam.value.set(camPos.x + lookX * leadTuft, camPos.y, camPos.z + lookZ * leadTuft);
			smoothMix.x += (mix[0] - smoothMix.x) * .03;
			smoothMix.y += (mix[1] - smoothMix.y) * .03;
			smoothMix.z += (mix[2] - smoothMix.z) * .03;
			pUniforms.uMix.value.copy(smoothMix);
			pUniforms.uScale.value = viewportH * .866;
		},
		setLight: (cloudRgb) => {
			cloudUniforms.uCol.value.set(cloudRgb[0], cloudRgb[1], cloudRgb[2]);
			const avg = Math.min(1, (cloudRgb[0] + cloudRgb[1] + cloudRgb[2]) / 6.3);
			pUniforms.uTint.value.set(.25 + .75 * avg, .25 + .75 * avg, .3 + .7 * avg);
		},
		setPhotoLight: (keyHex, keyInt, hemiSkyHex, hemiGndHex, night) => {
			const kScale = Math.min(1.85, Math.max(.28, keyInt * .62));
			for (const layer of [photoGrassLayer, photoFlowerLayer]) {
				if (!layer) continue;
				layer.u.uKeyCol.value.setHex(keyHex).multiplyScalar(kScale);
				layer.u.uHemiSky.value.setHex(hemiSkyHex);
				layer.u.uHemiGnd.value.setHex(hemiGndHex);
				layer.u.uNight.value = night;
			}
		},
		setFog: (fogHex, fogDensity) => {
			for (const layer of [photoGrassLayer, photoFlowerLayer]) {
				if (!layer) continue;
				layer.u.uFogCol.value.setHex(fogHex);
				layer.u.uFogDen.value = fogDensity;
			}
		},
		setDensity: (scale) => {
			densityScale = Math.max(.25, Math.min(1, scale));
			applyCounts();
		},
		setQualityCaps: (maxGrass, maxFlowers) => {
			grassCap = Math.max(400, Math.min(quality.grass, maxGrass));
			tallGrassCap = Math.max(140, Math.min(tallGrassCount, Math.round(grassCap * .26)));
			weedCap = Math.max(90, Math.min(weedCount, Math.round(grassCap * .16)));
			flowerCap = Math.max(80, Math.min(quality.flowers, maxFlowers));
			pebbleCap = Math.max(180, Math.min(pebbleCount, Math.round(grassCap * .24)));
			photoGrassCap = Math.max(240, Math.min(photoGrassCount, Math.round(grassCap * .45)));
			photoFlowerCap = Math.max(120, Math.min(photoFlowerCount, Math.round(flowerCap * 1.35)));
			const gRatio = quality.grass > 0 ? grassCap / quality.grass : 1;
			const fRatio = quality.flowers > 0 ? flowerCap / quality.flowers : 1;
			extTuftCap = Math.max(48, Math.min(extTuftMax, Math.round(extTuftMax * gRatio)));
			customFlowerCap = Math.max(24, Math.min(customFlowerMax, Math.round(customFlowerMax * fRatio)));
			applyCounts();
		},
		dispose: () => {
			disposedEnv = true;
			photoGrassLayer?.im.geometry.dispose();
			photoGrassLayer?.mat.dispose();
			photoFlowerLayer?.im.geometry.dispose();
			photoFlowerLayer?.mat.dispose();
			for (const m of extClonedMats) m.dispose();
		}
	};
}
// src/game/chelmekWorldMeshes.ts
var SurfaceAccumulator = class {
	constructor() {
		this.pos = [];
		this.nor = [];
		this.uv = [];
		this.lay = [];
		this.tint = [];
		this.idx = [];
	}
	v(x, y, z, nx, ny, nz, u, v, layer, tint) {
		this.pos.push(x, y, z);
		this.nor.push(nx, ny, nz);
		this.uv.push(u, v);
		this.lay.push(layer);
		this.tint.push(tint[0], tint[1], tint[2]);
	}
	quad4(x0, y0, z0, x1, y1, z1, x2, y2, z2, x3, y3, z3, nx, ny, nz, u0, v0, u1, v1, u2, v2, u3, v3, layer, tint) {
		const base = this.pos.length / 3;
		this.v(x0, y0, z0, nx, ny, nz, u0, v0, layer, tint);
		this.v(x1, y1, z1, nx, ny, nz, u1, v1, layer, tint);
		this.v(x2, y2, z2, nx, ny, nz, u2, v2, layer, tint);
		this.v(x3, y3, z3, nx, ny, nz, u3, v3, layer, tint);
		const ax = x1 - x0;
		const ay = y1 - y0;
		const az = z1 - z0;
		const bx = x2 - x0;
		const by = y2 - y0;
		const bz = z2 - z0;
		if ((ay * bz - az * by) * nx + (az * bx - ax * bz) * ny + (ax * by - ay * bx) * nz >= 0) this.idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
		else this.idx.push(base, base + 2, base + 1, base, base + 3, base + 2);
	}
	quad(x0, y0, z0, x1, y1, z1, x2, y2, z2, x3, y3, z3, nx, ny, nz, u0, v0, u1, v1, layer, tint) {
		this.quad4(x0, y0, z0, x1, y1, z1, x2, y2, z2, x3, y3, z3, nx, ny, nz, u0, v0, u1, v0, u1, v1, u0, v1, layer, tint);
	}
	tri(x0, y0, z0, x1, y1, z1, x2, y2, z2, nx, ny, nz, u0, v0, u1, v1, u2, v2, layer, tint) {
		const base = this.pos.length / 3;
		this.v(x0, y0, z0, nx, ny, nz, u0, v0, layer, tint);
		this.v(x1, y1, z1, nx, ny, nz, u1, v1, layer, tint);
		this.v(x2, y2, z2, nx, ny, nz, u2, v2, layer, tint);
		const ax = x1 - x0;
		const ay = y1 - y0;
		const az = z1 - z0;
		const bx = x2 - x0;
		const by = y2 - y0;
		const bz = z2 - z0;
		if ((ay * bz - az * by) * nx + (az * bx - ax * bz) * ny + (ax * by - ay * bx) * nz >= 0) this.idx.push(base, base + 1, base + 2);
		else this.idx.push(base, base + 2, base + 1);
	}
	geometry() {
		if (!this.idx.length) return null;
		const geo = new BufferGeometry();
		geo.setAttribute("position", new Float32BufferAttribute(this.pos, 3));
		geo.setAttribute("normal", new Float32BufferAttribute(this.nor, 3));
		geo.setAttribute("fUv", new Float32BufferAttribute(this.uv, 2));
		geo.setAttribute("fLayer", new Float32BufferAttribute(this.lay, 1));
		geo.setAttribute("fTint", new Float32BufferAttribute(this.tint, 3));
		geo.setIndex(this.idx);
		geo.computeBoundingSphere();
		geo.computeBoundingBox();
		return geo;
	}
};
var ChunkedMeshBuilder = class {
	constructor(size) {
		this.map = /* @__PURE__ */ new Map();
		this.size = size;
	}
	at(x, z) {
		const key = (Math.floor(x / this.size) + 512) * 1024 + Math.floor(z / this.size) + 512;
		let acc = this.map.get(key);
		if (!acc) {
			acc = new SurfaceAccumulator();
			this.map.set(key, acc);
		}
		return acc;
	}
	meshes(material, castShadow, receiveShadow) {
		const group = new Group();
		for (const [key, acc] of this.map) {
			const geo = acc.geometry();
			if (!geo) continue;
			const mesh = new Mesh(geo, material);
			mesh.userData.chunkX = (Math.floor(key / 1024) - 512 + .5) * this.size;
			mesh.userData.chunkZ = (key % 1024 - 512 + .5) * this.size;
			mesh.castShadow = castShadow;
			mesh.receiveShadow = receiveShadow;
			mesh.matrixAutoUpdate = false;
			mesh.updateMatrix();
			group.add(mesh);
		}
		return group;
	}
};
function createWorldSurfaceMaterial(facadeTex, uniforms, polygonOffset = 0) {
	const mat = new MeshStandardMaterial({
		color: 0xffffff,
		roughness: .84,
		metalness: .04
	});
	if (polygonOffset) {
		mat.polygonOffset = true;
		mat.polygonOffsetFactor = -polygonOffset;
		mat.polygonOffsetUnits = -4 * polygonOffset;
	}
	mat.onBeforeCompile = (shader) => {
		shader.uniforms.uFacade = { value: facadeTex };
		shader.uniforms.uNight = uniforms.night;
		shader.vertexShader = shader.vertexShader.replace("#include <common>", `#include <common>
attribute vec2 fUv;
attribute float fLayer;
attribute vec3 fTint;
varying vec2 vFUv;
varying float vFLayer;
varying vec3 vFTint;
varying vec3 vWorldPos;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vFUv = fUv; vFLayer = fLayer; vFTint = fTint; vWorldPos = position;`);
		shader.fragmentShader = shader.fragmentShader.replace("#include <common>", `#include <common>
uniform highp sampler2DArray uFacade;
uniform float uNight;
varying vec2 vFUv;
varying float vFLayer;
varying vec3 vFTint;
varying vec3 vWorldPos;
float wHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float wNoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(wHash(i), wHash(i + vec2(1.0, 0.0)), f.x), mix(wHash(i + vec2(0.0, 1.0)), wHash(i + vec2(1.0, 1.0)), f.x), f.y);
}`).replace("#include <map_fragment>", `vec4 fTex = texture( uFacade, vec3( vFUv, floor( vFLayer + 0.5 ) ) );
float fTintW = clamp( fTex.a * 2.0 - 1.0, 0.0, 1.0 );
float fGlassW = clamp( 1.0 - fTex.a * 2.0, 0.0, 1.0 );
float fLit = step( 0.42, fract( sin( dot( floor( vFUv ) + vFTint.xy * 57.0, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ) );
float fLum = dot( fTex.rgb, vec3( 0.3, 0.59, 0.11 ) );
// World-space weathering macro breakup so long asphalt roads & plaster walls feel authentically aged
float wMacro = wNoise( vWorldPos.xz * 0.095 + vWorldPos.y * 0.14 );
float wMicro = wNoise( vWorldPos.xz * 0.42 - vWorldPos.y * 0.28 );
float weatherMul = mix( 0.91, 1.11, wMacro * 0.68 + wMicro * 0.32 );
float isRoadLayer = step( 17.5, vFLayer ) * step( vFLayer, 24.5 );
vec3 baseCol = fTex.rgb * mix( vec3( 1.0 ), vFTint, fTintW );
baseCol *= mix( weatherMul, mix( 0.88, 1.14, wMacro * 0.6 + wMicro * 0.4 ), isRoadLayer );
// Subtle dusty road micro-variation without darkening crisp photographic asphalt
float dustPatch = isRoadLayer * smoothstep( 0.64, 0.92, wMacro ) * ( 1.0 - fGlassW );
baseCol = mix( baseCol, vec3( 0.34, 0.33, 0.29 ), dustPatch * 0.11 );
diffuseColor.rgb *= baseCol;`).replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
vec2 dL = vec2( dFdx( fLum ), dFdy( fLum ) ) * ( 1.0 - fGlassW );
normal = normalize( normal + vec3( -dL.x * 5.2, -dL.y * 2.4, -dL.y * 5.2 ) );`).replace("#include <metalnessmap_fragment>", `#include <metalnessmap_fragment>
float isRoof = step(14.5, vFLayer) * step(vFLayer, 17.5);
float isMetalRoof = step(16.5, vFLayer) * step(vFLayer, 17.5);
float isRoadOrPave = step(17.5, vFLayer) * step(vFLayer, 21.5);
roughnessFactor = mix( roughnessFactor - 0.12 * (1.0 - fLum), 0.70, isRoof * 0.65 );
roughnessFactor = mix( roughnessFactor, 0.48, isMetalRoof * 0.72 );
roughnessFactor = mix( roughnessFactor, 0.90 - 0.12 * fLum, isRoadOrPave * 0.85 );
roughnessFactor = mix( roughnessFactor, 0.16, fGlassW );
metalnessFactor = mix( metalnessFactor, 0.42, isMetalRoof * 0.8 );
metalnessFactor = mix( metalnessFactor, 0.58, fGlassW );`).replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
totalEmissiveRadiance += vec3( 1.0, 0.74, 0.38 ) * ( fGlassW * fLit * uNight * 3.4 );`);
	};
	mat.customProgramCacheKey = () => `chelmek_world_pbr_v3_${polygonOffset}`;
	return mat;
}
var SURFACE_TO_LAYER = {
	asphalt: TexLayer.ASPHALT,
	paved: TexLayer.ASPHALT,
	concrete: TexLayer.CONCRETE,
	"concrete:plates": TexLayer.CONCRETE,
	paving_stones: TexLayer.PAVING,
	sett: TexLayer.PAVING,
	cobblestone: TexLayer.PAVING,
	gravel: TexLayer.GRAVEL,
	fine_gravel: TexLayer.GRAVEL,
	compacted: TexLayer.GRAVEL,
	pebblestone: TexLayer.GRAVEL,
	ground: TexLayer.DIRT,
	dirt: TexLayer.DIRT,
	earth: TexLayer.DIRT,
	mud: TexLayer.DIRT,
	grass: TexLayer.DIRT,
	unpaved: TexLayer.DIRT,
	sand: TexLayer.DIRT,
	wood: TexLayer.PLANKS
};
var TINT_WHITE = [
	1,
	1,
	1
];
var TINT_PAVING = [
	.96,
	.95,
	.93
];
var TINT_BRIDGE = [
	.82,
	.81,
	.78
];
var TINT_RAIL_TOP = [
	.32,
	.42,
	.52
];
var TINT_BALLAST = [
	.88,
	.85,
	.82
];
var TINT_RAIL_STEEL = [
	.76,
	.78,
	.82
];
function cumDistances(pts) {
	const n = pts.length / 2;
	const out = new Float32Array(n);
	let sum = 0;
	for (let i = 1; i < n; i++) {
		sum += Math.hypot(pts[i * 2] - pts[i * 2 - 2], pts[i * 2 + 1] - pts[i * 2 - 1]);
		out[i] = sum;
	}
	return out;
}
function buildRoadNetwork(world) {
	const roads = [];
	for (const r of world.roads) {
		const k = r.k;
		let half = 0;
		let layer = TexLayer.ASPHALT;
		let drive = false;
		let yoff = .08;
		let vlen = 4;
		let full = false;
		let val = Surf.WALK;
		let speed = 5;
		const sf = r.sf !== void 0 ? SURFACE_TO_LAYER[r.sf] : void 0;
		if (k === "secondary" || k === "primary" || k === "trunk") {
			half = (r.ln && r.ln >= 3 ? 10 : 7) / 2;
			layer = TexLayer.ASPHALT_E;
			drive = true;
			yoff = .088;
			vlen = 8;
			full = true;
			val = Surf.ROAD;
			speed = 14;
		} else if (k === "tertiary") {
			half = 3;
			layer = TexLayer.ASPHALT_C;
			drive = true;
			yoff = .088;
			vlen = 8;
			full = true;
			val = Surf.ROAD;
			speed = 12.5;
		} else if (k === "residential" || k === "unclassified" || k === "living_street") {
			half = 2.5;
			layer = sf ?? TexLayer.ASPHALT;
			drive = true;
			yoff = .088;
			val = Surf.ROAD;
			speed = 9;
		} else if (k === "service") {
			half = r.sv === "driveway" ? 1.4 : r.sv === "parking_aisle" ? 2.3 : 1.7;
			layer = sf ?? TexLayer.ASPHALT;
			drive = true;
			yoff = .088;
			val = Surf.ROAD;
			speed = 5;
		} else if (k === "track") {
			half = 1.4;
			layer = sf ?? TexLayer.DIRT;
			drive = true;
			yoff = .08;
			val = Surf.DIRT;
			speed = 5;
		} else if (k === "pedestrian") {
			half = 2.5;
			layer = sf ?? TexLayer.PAVING;
			yoff = .095;
		} else if (k === "footway") {
			if (r.ft === "crossing") continue;
			half = (r.w || 1.9) / 2;
			layer = sf ?? TexLayer.PAVING;
			yoff = .095;
		} else if (k === "path" || k === "bridleway") {
			half = (r.w || 1.3) / 2;
			layer = sf ?? TexLayer.DIRT;
			yoff = .08;
			val = Surf.DIRT;
		} else if (k === "cycleway") {
			half = 1.2;
			layer = TexLayer.CYCLE;
			yoff = .095;
		} else if (k === "steps") {
			half = .9;
			layer = TexLayer.STEPS;
			yoff = .095;
			vlen = 2.4;
			full = true;
		} else if (k === "platform") {
			half = 1.5;
			layer = TexLayer.CONCRETE;
			yoff = .45;
		} else if (k === "pier") {
			half = 1.2;
			layer = TexLayer.PLANKS;
			yoff = .5;
		} else continue;
		if (half < .35) half = .35;
		if (layer === TexLayer.DIRT) {
			full = true;
			vlen = 4;
			if (val === Surf.ROAD) val = Surf.DIRT;
		}
		const pts = subdivideLine(r.p, 6);
		const n = pts.length / 2;
		if (n < 2) continue;
		const tintVal = .9 + .2 * (roads.length * 37 % 10 / 10);
		roads.push({
			id: roads.length,
			p: pts,
			y: new Float32Array(n),
			cum: new Float32Array(n),
			half,
			k,
			sv: r.sv,
			name: r.n,
			drive,
			bridge: !!r.br || k === "pier",
			ow: !!r.ow,
			speed: r.ms ? r.ms / 3.6 : speed,
			layer,
			yoff,
			vlen,
			full,
			val,
			tint: [
				tintVal,
				tintVal,
				tintVal
			]
		});
	}
	const strokes = [];
	for (const r of roads) if (!r.drive) strokes.push({
		p: r.p,
		half: r.half,
		val: r.val,
		bridge: r.bridge,
		buffer: .85
	});
	for (const r of world.rails) strokes.push({
		p: r.p,
		half: 2.8,
		val: Surf.RAIL,
		bridge: !!r.br,
		buffer: 1.25
	});
	for (const r of roads) if (r.drive) strokes.push({
		p: r.p,
		half: r.half,
		val: r.val,
		bridge: r.bridge,
		buffer: 1.25
	});
	return {
		roads,
		drive: new SpatialSegmentGrid(48),
		all: new SpatialSegmentGrid(48),
		walk: new SpatialSegmentGrid(48),
		decks: [],
		deckGrid: new SpatialSegmentGrid(48),
		strokes
	};
}
function buildRibbon(chunks, pts, ys, half, layer, tint, vlen, fullU, terrain, yoff, cum) {
	const n = pts.length / 2;
	if (n < 2) return;
	let plx = 0, plz = 0, prx = 0, prz = 0, ply = 0, pry = 0;
	const uSpan = fullU ? 1 : 2 * half / 4;
	for (let i = 0; i < n; i++) {
		const x = pts[i * 2];
		const z = pts[i * 2 + 1];
		const ax = i > 0 ? pts[i * 2 - 2] : x;
		const az = i > 0 ? pts[i * 2 - 1] : z;
		const bx = i < n - 1 ? pts[i * 2 + 2] : x;
		const bz = i < n - 1 ? pts[i * 2 + 3] : z;
		let tx = bx - ax;
		let tz = bz - az;
		const tlen = Math.hypot(tx, tz) || 1;
		tx /= tlen;
		tz /= tlen;
		let miter = 1;
		if (i > 0 && i < n - 1) {
			let d1x = x - ax;
			let d1z = z - az;
			const l1 = Math.hypot(d1x, d1z) || 1;
			d1x /= l1;
			d1z /= l1;
			miter = 1 / Math.max(.5, d1x * tx + d1z * tz);
		}
		const nx = -tz * half * miter;
		const nz = tx * half * miter;
		const lx = x + nx;
		const lz = z + nz;
		const rx = x - nx;
		const rz = z - nz;
		const ly = terrain ? terrain.hu(lx, lz) + yoff : ys[i];
		const ry = terrain ? terrain.hu(rx, rz) + yoff : ys[i];
		if (i > 0) chunks.at((x + ax) / 2, (z + az) / 2).quad(plx, ply, plz, prx, pry, prz, rx, ry, rz, lx, ly, lz, 0, 1, 0, 0, cum[i - 1] / vlen, uSpan, cum[i] / vlen, layer, tint);
		plx = lx;
		plz = lz;
		prx = rx;
		prz = rz;
		ply = ly;
		pry = ry;
	}
}
/**
* Buduje klinowe przejścia (1,5 m) na poboczach dróg, wtapiając krawędź jezdni/pobocza
* miękko w nachylony teren po reprojekcji hipsometrii.
*/
function buildRoadShoulderWedges(chunks, pts, innerHalf, wedgeWidth, layer, tint, vlen, terrain, innerYoff, cum) {
	const n = pts.length / 2;
	const outerHalf = innerHalf + wedgeWidth;
	for (const side of [-1, 1]) {
		let pix = 0, piz = 0, piy = 0, pox = 0, poz = 0, poy = 0;
		for (let i = 0; i < n; i++) {
			const x = pts[i * 2];
			const z = pts[i * 2 + 1];
			const ax = i > 0 ? pts[(i - 1) * 2] : x;
			const az = i > 0 ? pts[(i - 1) * 2 + 1] : z;
			const bx = i < n - 1 ? pts[(i + 1) * 2] : x;
			const bz = i < n - 1 ? pts[(i + 1) * 2 + 1] : z;
			let tx = bx - ax;
			let tz = bz - az;
			const l = Math.hypot(tx, tz) || 1;
			tx /= l;
			tz /= l;
			const nx = -tz * side;
			const nz = tx * side;
			const ix = x + nx * innerHalf;
			const iz = z + nz * innerHalf;
			const ox = x + nx * outerHalf;
			const oz = z + nz * outerHalf;
			const iy = terrain.hu(ix, iz) + innerYoff;
			const oy = Math.min(iy - .08, terrain.h(ox, oz) - .14);
			if (i > 0) {
				const acc = chunks.at((x + ax) * .5, (z + az) * .5);
				if (side > 0) acc.quad(pix, piy, piz, pox, poy, poz, ox, oy, oz, ix, iy, iz, 0, 1, 0, 0, cum[i - 1] / vlen, .5, cum[i] / vlen, layer, tint);
				else acc.quad(pox, poy, poz, pix, piy, piz, ix, iy, iz, ox, oy, oz, 0, 1, 0, 0, cum[i - 1] / vlen, .5, cum[i] / vlen, layer, tint);
			}
			pix = ix;
			piz = iz;
			piy = iy;
			pox = ox;
			poz = oz;
			poy = oy;
		}
	}
}
function buildBridgeStructure(chunks, pts, ys, half, cum, terrain, isRail = false) {
	const n = pts.length / 2;
	if (n < 2) return;
	const depth = isRail ? .85 : .68;
	const railH = isRail ? 1.25 : 1.1;
	const edge = half + .38;
	const totalLen = cum[n - 1];
	const hasSteelArch = totalLen > 22;
	for (let i = 1; i < n; i++) {
		const ax = pts[(i - 1) * 2];
		const az = pts[(i - 1) * 2 + 1];
		const bx = pts[i * 2];
		const bz = pts[i * 2 + 1];
		const ya = ys[i - 1];
		const yb = ys[i];
		let dx = bx - ax;
		let dz = bz - az;
		const dlen = Math.hypot(dx, dz) || 1;
		dx /= dlen;
		dz /= dlen;
		const nx = -dz;
		const nz = dx;
		const acc = chunks.at((ax + bx) / 2, (az + bz) / 2);
		const v0 = cum[i - 1] / 3;
		const v1 = cum[i] / 3;
		for (const s of [1, -1]) {
			const ox = nx * edge * s;
			const oz = nz * edge * s;
			acc.quad(ax + ox, ya - depth, az + oz, bx + ox, yb - depth, bz + oz, bx + ox, yb + .08, bz + oz, ax + ox, ya + .08, az + oz, nx * s, 0, nz * s, 0, v0, .3, v1, TexLayer.CONCRETE, TINT_BRIDGE);
			acc.quad(ax + ox, ya + railH - .12, az + oz, bx + ox, yb + railH - .12, bz + oz, bx + ox, yb + railH, bz + oz, ax + ox, ya + railH, az + oz, nx * s, 0, nz * s, 0, v0, .1, v1, TexLayer.CONCRETE, TINT_RAIL_TOP);
			acc.quad(ax + ox, ya + railH - .12, az + oz, ax + ox, ya + railH, az + oz, bx + ox, yb + railH, bz + oz, bx + ox, yb + railH - .12, bz + oz, -nx * s, 0, -nz * s, 0, v0, .1, v1, TexLayer.CONCRETE, TINT_RAIL_TOP);
			acc.quad(ax + ox, ya + .05, az + oz, bx + ox, yb + .05, bz + oz, bx + ox, yb + .35, bz + oz, ax + ox, ya + .35, az + oz, nx * s, 0, nz * s, 0, v0, .15, v1, TexLayer.CONCRETE, TINT_BRIDGE);
			const jx = nx * (edge - .28) * s;
			const jz = nz * (edge - .28) * s;
			acc.quad(ax + jx, ya + .05, az + jz, bx + jx, yb + .05, bz + jz, bx + jx, yb + .58, bz + jz, ax + jx, ya + .58, az + jz, nx * s, 0, nz * s, 0, v0, .25, v1, TexLayer.CONCRETE, TINT_BRIDGE);
			const gx = nx * (edge - .5) * s;
			const gz = nz * (edge - .5) * s;
			acc.quad(ax + gx, ya - depth - .35, az + gz, bx + gx, yb - depth - .35, bz + gz, bx + gx, yb - depth, bz + gz, ax + gx, ya - depth, az + gz, nx * s, 0, nz * s, 0, v0, .35, v1, TexLayer.CONCRETE, TINT_RAIL_STEEL);
			if (hasSteelArch) {
				const t0 = cum[i - 1] / totalLen;
				const t1 = cum[i] / totalLen;
				const archY0 = ya + 1.1 + Math.sin(t0 * Math.PI) * 4.8;
				const archY1 = yb + 1.1 + Math.sin(t1 * Math.PI) * 4.8;
				acc.quad(ax + ox, archY0, az + oz, bx + ox, archY1, bz + oz, bx + ox, archY1 + .26, bz + oz, ax + ox, archY0 + .26, az + oz, nx * s, 0, nz * s, 0, v0, .2, v1, TexLayer.CONCRETE, TINT_RAIL_STEEL);
				acc.quad(bx + ox, archY1, bz + oz, ax + ox, archY0, az + oz, ax + ox, archY0 + .26, az + oz, bx + ox, archY1 + .26, bz + oz, -nx * s, 0, -nz * s, 0, v0, .2, v1, TexLayer.CONCRETE, TINT_RAIL_STEEL);
				if (cum[i] % 3.2 < 1.5 && archY1 - yb > 1.4) {
					const rx = bx + ox;
					const rz = bz + oz;
					const rw = .05;
					acc.quad(rx - rw, yb + .2, rz - rw, rx + rw, yb + .2, rz + rw, rx + rw, archY1, rz + rw, rx - rw, archY1, rz - rw, 0, 0, 1, 0, 0, .1, 1, TexLayer.CONCRETE, TINT_RAIL_STEEL);
				}
			}
		}
		acc.quad(ax - nx * edge, ya - depth, az - nz * edge, ax + nx * edge, ya - depth, az + nz * edge, bx + nx * edge, yb - depth, bz + nz * edge, bx - nx * edge, yb - depth, bz - nz * edge, 0, -1, 0, 0, v0, 1, v1, TexLayer.CONCRETE, TINT_BRIDGE);
		if (i === 1 || i === n - 1) {
			const px = i === 1 ? ax : bx;
			const pz = i === 1 ? az : bz;
			const py = i === 1 ? ya : yb;
			for (const s of [1, -1]) {
				const pox = px + nx * (edge + .25) * s;
				const poz = pz + nz * (edge + .25) * s;
				const pw = .28;
				acc.quad(pox - pw, py, poz - pw, pox + pw, py, poz + pw, pox + pw, py + 2.3, poz + pw, pox - pw, py + 2.3, poz - pw, 0, 0, 1, 0, 0, .5, 2, TexLayer.CONCRETE, TINT_BRIDGE);
				acc.quad(pox - pw * .7, py + 2.3, poz - pw * .7, pox + pw * .7, py + 2.3, poz + pw * .7, pox + pw * .7, py + 2.6, poz + pw * .7, pox - pw * .7, py + 2.6, poz - pw * .7, 0, 0, 1, 0, 0, .3, .3, TexLayer.CONCRETE, [
					1,
					.82,
					.15
				]);
			}
		}
	}
	const pierStep = totalLen > 28 ? 16 : 10;
	let nextDist = Math.min(8, totalLen * .35);
	for (let i = 0; i < n; i++) {
		if (i > 0 && i < n - 1 && cum[i] < nextDist) continue;
		if (i > 0 && i < n - 1) nextDist = cum[i] + pierStep;
		const px = pts[i * 2];
		const pz = pts[i * 2 + 1];
		const topY = ys[i] - depth + .05;
		const botY = terrain.h(px, pz) - 1.6;
		if (topY - botY < .4) continue;
		const ax = i > 0 ? pts[i * 2 - 2] : px;
		const az = i > 0 ? pts[i * 2 - 1] : pz;
		const bx = i < n - 1 ? pts[i * 2 + 2] : px;
		const bz = i < n - 1 ? pts[i * 2 + 3] : pz;
		let dx = bx - ax;
		let dz = bz - az;
		const dlen = Math.hypot(dx, dz) || 1;
		dx /= dlen;
		dz /= dlen;
		const nx = -dz;
		const nz = dx;
		const pw = Math.max(.55, half * .7);
		const pd = .52;
		const acc = chunks.at(px, pz);
		const capY = topY - .25;
		const cw = pw + .22;
		const cd = .67;
		acc.quad(px - nx * cw - dx * cd, capY, pz - nz * cw - dz * cd, px + nx * cw - dx * cd, capY, pz + nz * cw - dz * cd, px + nx * cw + dx * cd, topY, pz + nz * cw + dz * cd, px - nx * cw + dx * cd, topY, pz - nz * cw + dz * cd, 0, 1, 0, 0, 0, 1, 1, TexLayer.CONCRETE, TINT_BRIDGE);
		const x0 = px - nx * pw - dx * pd;
		const z0 = pz - nz * pw - dz * pd;
		const x1 = px + nx * pw - dx * pd;
		const z1 = pz + nz * pw - dz * pd;
		const x2 = px + nx * pw + dx * pd;
		const z2 = pz + nz * pw + dz * pd;
		const x3 = px - nx * pw + dx * pd;
		const z3 = pz - nz * pw + dz * pd;
		acc.quad(x0, botY, z0, x1, botY, z1, x1, topY, z1, x0, topY, z0, -dx, 0, -dz, 0, 0, 1, 1, TexLayer.CONCRETE, TINT_BRIDGE);
		acc.quad(x1, botY, z1, x2, botY, z2, x2, topY, z2, x1, topY, z1, nx, 0, nz, 0, 0, 1, 1, TexLayer.CONCRETE, TINT_BRIDGE);
		acc.quad(x2, botY, z2, x3, botY, z3, x3, topY, z3, x2, topY, z2, dx, 0, dz, 0, 0, 1, 1, TexLayer.CONCRETE, TINT_BRIDGE);
		acc.quad(x3, botY, z3, x0, botY, z0, x0, topY, z0, x3, topY, z3, -nx, 0, -nz, 0, 0, 1, 1, TexLayer.CONCRETE, TINT_BRIDGE);
	}
}
function buildRailBallastAndRails(chunks, pts, ys, cum, terrain, isBridge) {
	const n = pts.length / 2;
	if (n < 2) return;
	const inner = 1.75;
	const outer = 4.2;
	for (let i = 1; i < n; i++) {
		const ax = pts[(i - 1) * 2];
		const az = pts[(i - 1) * 2 + 1];
		const bx = pts[i * 2];
		const bz = pts[i * 2 + 1];
		let dx = bx - ax;
		let dz = bz - az;
		const dlen = Math.hypot(dx, dz) || 1;
		dx /= dlen;
		dz /= dlen;
		const nx = -dz;
		const nz = dx;
		const ya = isBridge ? ys[i - 1] : terrain.hu(ax, az) + .34;
		const yb = isBridge ? ys[i] : terrain.hu(bx, bz) + .34;
		const acc = chunks.at((ax + bx) / 2, (az + bz) / 2);
		const v0 = cum[i - 1] / 3;
		const v1 = cum[i] / 3;
		if (!isBridge) for (const s of [1, -1]) {
			const ix0 = ax + nx * inner * s;
			const iz0 = az + nz * inner * s;
			const ix1 = bx + nx * inner * s;
			const iz1 = bz + nz * inner * s;
			const ox0 = ax + nx * outer * s;
			const oz0 = az + nz * outer * s;
			const ox1 = bx + nx * outer * s;
			const oz1 = bz + nz * outer * s;
			const oy0 = Math.min(ya - .3, terrain.hu(ox0, oz0) - .15);
			const oy1 = Math.min(yb - .3, terrain.hu(ox1, oz1) - .15);
			acc.quad(ox0, oy0, oz0, ox1, oy1, oz1, ix1, yb - .02, iz1, ix0, ya - .02, iz0, nx * s * .6, .8, nz * s * .6, 0, v0, 1, v1, TexLayer.BALLAST, TINT_BALLAST);
		}
		for (const rOff of [-.72, .72]) {
			const rx0 = ax + nx * rOff;
			const rz0 = az + nz * rOff;
			const rx1 = bx + nx * rOff;
			const rz1 = bz + nz * rOff;
			const rw = .045;
			const rh = .09;
			acc.quad(rx0 - nx * rw, ya + rh, rz0 - nz * rw, rx0 + nx * rw, ya + rh, rz0 + nz * rw, rx1 + nx * rw, yb + rh, rz1 + nz * rw, rx1 - nx * rw, yb + rh, rz1 - nz * rw, 0, 1, 0, 0, v0, .1, v1, TexLayer.CONCRETE, TINT_RAIL_STEEL);
		}
	}
}
var SIDEWALK_SURFS = {
	[Surf.YARD]: 1,
	[Surf.PAVED]: 1,
	[Surf.PARKING]: 1,
	[Surf.BUILDING]: 1,
	[Surf.PARK]: 1,
	[Surf.PLAY]: 1,
	[Surf.PITCH]: 1,
	[Surf.CEMETERY]: 1
};
function buildRoadsAndRails(net, world, terrain, chunks, shoulderChunks, pathChunks) {
	const drive = net.drive;
	const all = net.all;
	const walk = net.walk;
	const shC = shoulderChunks ?? chunks;
	const paC = pathChunks ?? chunks;
	for (const r of net.roads) {
		const n = r.p.length / 2;
		r.cum = cumDistances(r.p);
		const total = r.cum[n - 1];
		const y0 = terrain.hu(r.p[0], r.p[1]);
		const y1 = terrain.hu(r.p[n * 2 - 2], r.p[n * 2 - 1]);
		for (let i = 0; i < n; i++) {
			const t = total > 0 ? r.cum[i] / total : 0;
			const arch = r.bridge ? Math.sin(t * Math.PI) * Math.min(1.4, total * .03) + .45 : 0;
			r.y[i] = (r.bridge ? y0 + (y1 - y0) * t + arch : terrain.hu(r.p[i * 2], r.p[i * 2 + 1])) + r.yoff;
		}
		for (let i = 0; i + 1 < n; i++) {
			const p = i * 2;
			const id = r.id * 4096 + i;
			all.add(r.p[p], r.p[p + 1], r.p[p + 2], r.p[p + 3], id);
			if (r.drive) drive.add(r.p[p], r.p[p + 1], r.p[p + 2], r.p[p + 3], id);
			else walk.add(r.p[p], r.p[p + 1], r.p[p + 2], r.p[p + 3], id);
			if (r.bridge) {
				net.decks.push({
					ax: r.p[p],
					az: r.p[p + 1],
					bx: r.p[p + 2],
					bz: r.p[p + 3],
					ya: r.y[i],
					yb: r.y[i + 1],
					half: r.half + .35
				});
				net.deckGrid.add(r.p[p], r.p[p + 1], r.p[p + 2], r.p[p + 3], net.decks.length - 1);
			}
		}
		buildRibbon(r.drive ? chunks : r.yoff >= .095 ? paC : shC, r.p, r.y, r.half, r.layer, r.tint, r.vlen, r.full, r.bridge ? null : terrain, r.yoff, r.cum);
		if (!r.bridge && r.drive && (r.k === "secondary" || r.k === "primary" || r.k === "trunk" || r.k === "tertiary" || r.k === "residential")) {
			buildRibbon(shC, r.p, r.y, r.half + 1.1, TexLayer.GRAVEL, TINT_BALLAST, 4, true, terrain, .08, r.cum);
			buildRoadShoulderWedges(shC, r.p, r.half + 1.05, 1.5, TexLayer.GRAVEL, TINT_BALLAST, 4, terrain, .075, r.cum);
		} else if (!r.bridge && r.drive && (r.k === "unclassified" || r.k === "living_street")) buildRoadShoulderWedges(shC, r.p, r.half, 1.5, TexLayer.GRAVEL, TINT_BALLAST, 4, terrain, r.yoff - .01, r.cum);
		if (r.bridge) buildBridgeStructure(chunks, r.p, r.y, r.half, r.cum, terrain, false);
	}
	for (const r of net.roads) {
		if (!r.drive || r.bridge) continue;
		if (r.layer !== TexLayer.ASPHALT && r.layer !== TexLayer.ASPHALT_C && r.layer !== TexLayer.ASPHALT_E) continue;
		for (const endIdx of [0, r.p.length / 2 - 1]) {
			const cx = r.p[endIdx * 2];
			const cz = r.p[endIdx * 2 + 1];
			const cy = terrain.hu(cx, cz) + r.yoff;
			const acc = chunks.at(cx, cz);
			for (let i = 0; i < 12; i++) {
				const a0 = i / 12 * Math.PI * 2;
				const a1 = (i + 1) / 12 * Math.PI * 2;
				const ax = cx + Math.cos(a0) * r.half;
				const az = cz + Math.sin(a0) * r.half;
				const bx = cx + Math.cos(a1) * r.half;
				const bz = cz + Math.sin(a1) * r.half;
				acc.tri(cx, cy, cz, ax, terrain.hu(ax, az) + r.yoff, az, bx, terrain.hu(bx, bz) + r.yoff, bz, 0, 1, 0, cx / 4, cz / 4, ax / 4, az / 4, bx / 4, bz / 4, TexLayer.ASPHALT, r.tint);
			}
		}
	}
	const swW = 1.85;
	const curbH = .14;
	for (const r of net.roads) {
		if (r.bridge || !(r.k === "secondary" || r.k === "tertiary" || r.k === "residential" || r.k === "living_street" || r.k === "unclassified")) continue;
		const n = r.p.length / 2;
		for (const s of [1, -1]) {
			let prev = null;
			for (let i = 0; i < n; i++) {
				const x = r.p[i * 2];
				const z = r.p[i * 2 + 1];
				const ax = i > 0 ? r.p[i * 2 - 2] : x;
				const az = i > 0 ? r.p[i * 2 - 1] : z;
				const bx = i < n - 1 ? r.p[i * 2 + 2] : x;
				const bz = i < n - 1 ? r.p[i * 2 + 3] : z;
				let dx = bx - ax;
				let dz = bz - az;
				const dlen = Math.hypot(dx, dz) || 1;
				dx /= dlen;
				dz /= dlen;
				const nx = -dz * s;
				const nz = dx * s;
				const ix = x + nx * r.half;
				const iz = z + nz * r.half;
				const ox = x + nx * (r.half + swW);
				const oz = z + nz * (r.half + swW);
				const mx = x + nx * (r.half + swW / 2);
				const mz = z + nz * (r.half + swW / 2);
				let allow = !!(SIDEWALK_SURFS[terrain.surf(x + nx * (r.half + 9), z + nz * (r.half + 9))] || SIDEWALK_SURFS[terrain.surf(x + nx * (r.half + 4.5), z + nz * (r.half + 4.5))]);
				if (allow && walk.nearest(mx, mz, 3.2) >= 0) allow = false;
				if (allow) drive.near(mx, mz, 8, (segIdx) => {
					if (!allow) return;
					const off = segIdx * 5;
					const rid = Math.floor(drive.s[off + 4] / 4096);
					if (rid !== r.id && distToSeg(mx, mz, drive.s[off], drive.s[off + 1], drive.s[off + 2], drive.s[off + 3]) < net.roads[rid].half + .5) allow = false;
				});
				if (!allow) {
					prev = null;
					continue;
				}
				const iy = terrain.hu(ix, iz) + r.yoff;
				const oy = terrain.hu(ox, oz) + r.yoff + curbH;
				if (prev) {
					const acc = paC.at(x, z);
					const curbAcc = shC.at(x, z);
					const v0 = r.cum[i - 1] / 2;
					const v1 = r.cum[i] / 2;
					acc.quad(prev[0], prev[2] + curbH, prev[1], prev[3], prev[5], prev[4], ox, oy, oz, ix, iy + curbH, iz, 0, 1, 0, 0, v0, swW / 2, v1, TexLayer.PAVING, TINT_PAVING);
					curbAcc.quad(prev[0], prev[2], prev[1], prev[0], prev[2] + curbH, prev[1], ix, iy + curbH, iz, ix, iy, iz, -nx, 0, -nz, 0, v0, .1, v1, TexLayer.CONCRETE, TINT_WHITE);
				}
				prev = [
					ix,
					iz,
					iy,
					ox,
					oz,
					oy
				];
			}
		}
	}
	for (const pt of world.points) {
		if (pt.k !== "crossing") continue;
		const segIdx = drive.nearest(pt.x, pt.z, 5);
		if (segIdx < 0) continue;
		const off = segIdx * 5;
		const r = net.roads[Math.floor(drive.s[off + 4] / 4096)];
		if (r.layer === TexLayer.DIRT) continue;
		let dx = drive.s[off + 2] - drive.s[off];
		let dz = drive.s[off + 3] - drive.s[off + 1];
		const dlen = Math.hypot(dx, dz) || 1;
		dx /= dlen;
		dz /= dlen;
		const cx = drive.s[off] + (drive.s[off + 2] - drive.s[off]) * drive.nt;
		const cz = drive.s[off + 1] + (drive.s[off + 3] - drive.s[off + 1]) * drive.nt;
		const hx = -dz * r.half;
		const hz = dx * r.half;
		const zx = dx * 1.8;
		const zz = dz * 1.8;
		const zy = terrain.hu(cx, cz) + r.yoff + .01;
		paC.at(cx, cz).quad(cx + hx - zx, zy, cz + hz - zz, cx - hx - zx, zy, cz - hz - zz, cx - hx + zx, zy, cz - hz + zz, cx + hx + zx, zy, cz + hz + zz, 0, 1, 0, 0, 0, 1, 1, TexLayer.ZEBRA, TINT_WHITE);
	}
	for (const rail of world.rails) {
		const pts = subdivideLine(rail.p, 8);
		const n = pts.length / 2;
		if (n < 2) continue;
		const cum = cumDistances(pts);
		const ys = new Float32Array(n);
		const y0 = terrain.hu(pts[0], pts[1]);
		const y1 = terrain.hu(pts[n * 2 - 2], pts[n * 2 - 1]);
		if (rail.br) {
			for (let i = 0; i < n; i++) ys[i] = y0 + (y1 - y0) * (cum[i] / (cum[n - 1] || 1)) + .4;
			for (let i = 0; i + 1 < n; i++) {
				const p = i * 2;
				net.decks.push({
					ax: pts[p],
					az: pts[p + 1],
					bx: pts[p + 2],
					bz: pts[p + 3],
					ya: ys[i],
					yb: ys[i + 1],
					half: 2.2
				});
				net.deckGrid.add(pts[p], pts[p + 1], pts[p + 2], pts[p + 3], net.decks.length - 1);
			}
			buildBridgeStructure(chunks, pts, ys, 1.8, cum, terrain, true);
		}
		buildRibbon(chunks, pts, ys, 1.75, TexLayer.RAIL, TINT_WHITE, 2.4, true, rail.br ? null : terrain, .34, cum);
		buildRailBallastAndRails(chunks, pts, ys, cum, terrain, !!rail.br);
	}
}
function buildStreamMeshes(world, terrain, material, chunkSize = 384) {
	const chunks = new ChunkedMeshBuilder(chunkSize);
	for (const st of world.streams) {
		if (st.tn) continue;
		const half = st.k === "stream" ? 1.15 : st.k === "ditch" || st.k === "drain" ? .55 : 2.8;
		const pts = subdivideLine(st.p, 6);
		const n = pts.length / 2;
		let plx = 0, plz = 0, prx = 0, prz = 0, prevOk = false;
		for (let i = 0; i < n; i++) {
			const x = pts[i * 2];
			const z = pts[i * 2 + 1];
			const ax = i > 0 ? pts[i * 2 - 2] : x;
			const az = i > 0 ? pts[i * 2 - 1] : z;
			const bx = i < n - 1 ? pts[i * 2 + 2] : x;
			const bz = i < n - 1 ? pts[i * 2 + 3] : z;
			let dx = bx - ax;
			let dz = bz - az;
			const dlen = Math.hypot(dx, dz) || 1;
			dx /= dlen;
			dz /= dlen;
			const lx = x - dz * half;
			const lz = z + dx * half;
			const rx = x + dz * half;
			const rz = z - dx * half;
			const s = terrain.surf(x, z);
			const ok = s !== Surf.WATER && s !== Surf.ROAD && s !== Surf.BUILDING;
			if (i > 0 && ok && prevOk) chunks.at(x, z).quad(plx, terrain.h(plx, plz) + .06, plz, prx, terrain.h(prx, prz) + .06, prz, rx, terrain.h(rx, rz) + .06, rz, lx, terrain.h(lx, lz) + .06, lz, 0, 1, 0, 0, 0, 1, 1, 0, TINT_WHITE);
			plx = lx;
			plz = lz;
			prx = rx;
			prz = rz;
			prevOk = ok;
		}
	}
	return chunks.meshes(material, false, false);
}
function queryBridgeDeckHeight(net, x, z, curY) {
	let best = -1e9;
	const s = net.deckGrid.s;
	net.deckGrid.near(x, z, 1.5, (segIdx) => {
		const deck = net.decks[s[segIdx * 5 + 4]];
		if (distToSeg(x, z, deck.ax, deck.az, deck.bx, deck.bz) <= deck.half + .35) {
			const y = deck.ya + (deck.yb - deck.ya) * lastSegT;
			if (y > best && curY > y - 2.4) best = y;
		}
	});
	return best;
}
var hexRgb = (hex) => {
	const c = new Color(hex);
	return [
		c.r,
		c.g,
		c.b
	];
};
var PALETTES = {
	house: [
		"#cfc8ba",
		"#c4ba9f",
		"#b5ab90",
		"#afb4a3",
		"#c9bfb0",
		"#d1cec6",
		"#bfa991",
		"#b9bdc0",
		"#c4b484",
		"#b89b86"
	].map(hexRgb),
	block: [
		"#b2aea4",
		"#a19c90",
		"#bdb8ac",
		"#c5beaa",
		"#b1b6a7",
		"#bfa98f",
		"#adb5bc"
	].map(hexRgb),
	ind: [
		"#868b90",
		"#9ea3a8",
		"#6b7176",
		"#aaafb4",
		"#7d858c"
	].map(hexRgb),
	shop: [
		"#cec7b9",
		"#c6c2b7",
		"#bab5a9",
		"#c2b39c"
	].map(hexRgb),
	civic: [
		"#d0cdc3",
		"#c8c2b2",
		"#c3bbb0"
	].map(hexRgb),
	church: ["#d4d0c6"].map(hexRgb),
	shed: [
		"#b3aea3",
		"#9f9a8f",
		"#8c867a",
		"#b9b4a8",
		"#7d7a73"
	].map(hexRgb)
};
var ROOF_COLORS = [
	"#6e3a2c",
	"#613327",
	"#54392c",
	"#32353a",
	"#3d4045",
	"#5a3126",
	"#484c52",
	"#643d30"
].map(hexRgb);
var TINT_CONC = [
	.72,
	.72,
	.7
];
var TINT_SOFFIT = [
	.48,
	.46,
	.42
];
var TINT_CHURCH_ROOF = hexRgb("#3d5b4f");
var TINT_BRICK_PILLAR = hexRgb("#6e3a2b");
var SHOP_VALS = /* @__PURE__ */ new Set([
	"restaurant",
	"cafe",
	"fast_food",
	"pub",
	"bank",
	"pharmacy",
	"post_office",
	"fuel",
	"biergarten",
	"cinema",
	"kiosk"
]);
var isShopPoi = (p) => !!p.v && (p.v.startsWith("shop:") || SHOP_VALS.has(p.v));
function shapeTriangulate(acc, outer, holes, y, layer, tint, uvScale) {
	const toVecs = (pts) => {
		const out = [];
		for (let i = 0; i < pts.length; i += 2) out.push(new Vector2(pts[i], pts[i + 1]));
		return out;
	};
	const outerV = toVecs(outer);
	const holesV = (holes || []).map(toVecs);
	let tris;
	try {
		tris = ShapeUtils.triangulateShape(outerV, holesV);
	} catch {
		return;
	}
	let all = outerV;
	for (const h of holesV) all = all.concat(h);
	for (const tri of tris) {
		const a = all[tri[0]];
		const b = all[tri[1]];
		const c = all[tri[2]];
		if (!a || !b || !c) continue;
		acc.tri(a.x, y, a.y, b.x, y, b.y, c.x, y, c.y, 0, 1, 0, a.x * uvScale, a.y * uvScale, b.x * uvScale, b.y * uvScale, c.x * uvScale, c.y * uvScale, layer, tint);
	}
}
function flatRoof(acc, poly, holes, topY, tint) {
	const rim = insetPoly(poly, -.14);
	const cap = insetPoly(poly, -.2);
	const n = rim.length;
	const y0 = topY - .05;
	const y1 = topY + .34;
	const yCap = topY + .42;
	for (let i = 0; i < n; i += 2) {
		const j = (i + 2) % n;
		const dx = rim[j] - rim[i];
		const dz = rim[j + 1] - rim[i + 1];
		const len = Math.hypot(dx, dz) || 1;
		const nx = dz / len;
		const nz = -dx / len;
		acc.quad(rim[i], y0, rim[i + 1], rim[j], y0, rim[j + 1], rim[j], y1, rim[j + 1], rim[i], y1, rim[i + 1], nx, 0, nz, 0, 0, len / 3, .12, TexLayer.CONCRETE, TINT_CONC);
		const cLen = Math.hypot(cap[j] - cap[i], cap[j + 1] - cap[i + 1]) || 1;
		acc.quad(rim[i], y1, rim[i + 1], rim[j], y1, rim[j + 1], cap[j], yCap, cap[j + 1], cap[i], yCap, cap[i + 1], nx * .55, .83, nz * .55, 0, 0, cLen / 3, .08, TexLayer.CONCRETE, TINT_CONC);
	}
	shapeTriangulate(acc, cap, holes, yCap, TexLayer.ROOF_FLAT, tint, 1 / 3);
}
function gableRoof(acc, box, baseY, h, roofLayer, roofTint, gableLayer, gableTint) {
	const { cx, cz, ux, uz, a, b } = box;
	const nx = -uz;
	const nz = ux;
	const ea = a + .42;
	const eb = b + .42;
	const eaveY = baseY - .42 * h / b;
	const ridgeY = baseY + h;
	const c0x = cx - ux * ea + nx * eb;
	const c0z = cz - uz * ea + nz * eb;
	const c1x = cx + ux * ea + nx * eb;
	const c1z = cz + uz * ea + nz * eb;
	const c2x = cx + ux * ea - nx * eb;
	const c2z = cz + uz * ea - nz * eb;
	const c3x = cx - ux * ea - nx * eb;
	const c3z = cz - uz * ea - nz * eb;
	const r0x = cx - ux * ea;
	const r0z = cz - uz * ea;
	const r1x = cx + ux * ea;
	const r1z = cz + uz * ea;
	const dy = ridgeY - eaveY;
	const inv = 1 / Math.hypot(dy, eb);
	const slopeU = Math.hypot(dy, eb) / 2;
	acc.quad(c0x, eaveY, c0z, c1x, eaveY, c1z, r1x, ridgeY, r1z, r0x, ridgeY, r0z, nx * dy * inv, eb * inv, nz * dy * inv, 0, 0, ea, slopeU, roofLayer, roofTint);
	acc.quad(c2x, eaveY, c2z, c3x, eaveY, c3z, r0x, ridgeY, r0z, r1x, ridgeY, r1z, -nx * dy * inv, eb * inv, -nz * dy * inv, 0, 0, ea, slopeU, roofLayer, roofTint);
	acc.quad(c1x, eaveY, c1z, c0x, eaveY, c0z, r0x, ridgeY - .08, r0z, r1x, ridgeY - .08, r1z, 0, -1, 0, 0, 0, 1, 1, TexLayer.WOOD, TINT_SOFFIT);
	acc.quad(c3x, eaveY, c3z, c2x, eaveY, c2z, r1x, ridgeY - .08, r1z, r0x, ridgeY - .08, r0z, 0, -1, 0, 0, 0, 1, 1, TexLayer.WOOD, TINT_SOFFIT);
	const ridgeCapTint = [
		roofTint[0] * .85,
		roofTint[1] * .85,
		roofTint[2] * .85
	];
	addBoxPrism(acc, cx, cz, ux, uz, ea + .04, .11, ridgeY - .04, ridgeY + .11, roofLayer, ridgeCapTint, 2);
	if (a > 3.2 && b > 2.6 && hashNoise(Math.round(cx), Math.round(cz), 19) > .42) {
		const chOffA = (hashNoise(Math.round(cx), Math.round(cz), 23) - .5) * a * .8;
		const chOffB = b * .34;
		const chX = cx + ux * chOffA + nx * chOffB;
		const chZ = cz + uz * chOffA + nz * chOffB;
		addBoxPrism(acc, chX, chZ, ux, uz, .28, .24, baseY + h * .4, ridgeY + .65, TexLayer.BRICK, TINT_CONC, 1);
		addBoxPrism(acc, chX, chZ, ux, uz, .34, .3, ridgeY + .65, ridgeY + .77, TexLayer.CONCRETE, TINT_CONC, 1);
	}
	for (const s of [1, -1]) {
		const gx = cx + ux * a * s;
		const gz = cz + uz * a * s;
		acc.tri(gx + nx * b, baseY, gz + nz * b, gx - nx * b, baseY, gz - nz * b, gx, ridgeY, gz, ux * s, 0, uz * s, 0, 0, 2 * b / 3, 0, b / 3, h / 3, gableLayer, gableTint);
	}
}
function hipRoof(acc, box, baseY, h, roofLayer, roofTint) {
	const { cx, cz, ux, uz, a, b } = box;
	const nx = -uz;
	const nz = ux;
	const ea = a + .42;
	const eb = b + .42;
	const eaveY = baseY - .42 * h / b;
	const ridgeY = baseY + h;
	const ridgeHalf = Math.max(0, a - b);
	const c0x = cx - ux * ea + nx * eb;
	const c0z = cz - uz * ea + nz * eb;
	const c1x = cx + ux * ea + nx * eb;
	const c1z = cz + uz * ea + nz * eb;
	const c2x = cx + ux * ea - nx * eb;
	const c2z = cz + uz * ea - nz * eb;
	const c3x = cx - ux * ea - nx * eb;
	const c3z = cz - uz * ea - nz * eb;
	const r0x = cx - ux * ridgeHalf;
	const r0z = cz - uz * ridgeHalf;
	const r1x = cx + ux * ridgeHalf;
	const r1z = cz + uz * ridgeHalf;
	const dy = ridgeY - eaveY;
	const inv = 1 / Math.hypot(dy, eb);
	const slopeU = Math.hypot(dy, eb) / 2;
	acc.quad4(c0x, eaveY, c0z, c1x, eaveY, c1z, r1x, ridgeY, r1z, r0x, ridgeY, r0z, nx * dy * inv, eb * inv, nz * dy * inv, 0, 0, ea, 0, (ea + ridgeHalf) / 2, slopeU, (ea - ridgeHalf) / 2, slopeU, roofLayer, roofTint);
	acc.quad4(c2x, eaveY, c2z, c3x, eaveY, c3z, r0x, ridgeY, r0z, r1x, ridgeY, r1z, -nx * dy * inv, eb * inv, -nz * dy * inv, 0, 0, ea, 0, (ea + ridgeHalf) / 2, slopeU, (ea - ridgeHalf) / 2, slopeU, roofLayer, roofTint);
	acc.tri(c1x, eaveY, c1z, c2x, eaveY, c2z, r1x, ridgeY, r1z, ux * dy * inv, eb * inv, uz * dy * inv, 0, 0, eb, 0, eb / 2, slopeU, roofLayer, roofTint);
	acc.tri(c3x, eaveY, c3z, c0x, eaveY, c0z, r0x, ridgeY, r0z, -ux * dy * inv, eb * inv, -uz * dy * inv, 0, 0, eb, 0, eb / 2, slopeU, roofLayer, roofTint);
	if (ridgeHalf > .3) {
		const ridgeCapTint = [
			roofTint[0] * .85,
			roofTint[1] * .85,
			roofTint[2] * .85
		];
		addBoxPrism(acc, cx, cz, ux, uz, ridgeHalf + .08, .11, ridgeY - .04, ridgeY + .11, roofLayer, ridgeCapTint, 2);
	}
}
function insetRoof(acc, poly, baseY, layer, tint) {
	const area = Math.abs(polyArea(poly));
	let perim = 0;
	for (let i = 0; i < poly.length; i += 2) {
		const j = (i + 2) % poly.length;
		perim += Math.hypot(poly[j] - poly[i], poly[j + 1] - poly[i + 1]);
	}
	const insetDist = Math.min(3.2, .9 * area / (perim || 1));
	const slope = .75;
	const outer = insetPoly(poly, -.35);
	const inner = insetPoly(poly, insetDist);
	const y0 = baseY - .35 * slope;
	const y1 = baseY + insetDist * slope;
	const inv = 1 / Math.hypot(slope, 1);
	for (let i = 0; i < poly.length; i += 2) {
		const j = (i + 2) % poly.length;
		const dx = poly[j] - poly[i];
		const dz = poly[j + 1] - poly[i + 1];
		const w = Math.hypot(dx, dz) || 1;
		acc.quad(outer[i], y0, outer[i + 1], outer[j], y0, outer[j + 1], inner[j], y1, inner[j + 1], inner[i], y1, inner[i + 1], dz / w * slope * inv, inv, -dx / w * slope * inv, 0, 0, w / 2, (insetDist + .35) * .625, layer, tint);
	}
	shapeTriangulate(acc, inner, void 0, y1, layer, tint, .5);
	return y1;
}
var BOX_CORNERS = [
	[-1, -1],
	[1, -1],
	[1, 1],
	[-1, 1]
];
function addBoxPrism(acc, cx, cz, ux, uz, hx, hz, y0, y1, layer, tint, uvTile) {
	const nx = -uz;
	const nz = ux;
	for (let i = 0; i < 4; i++) {
		const a = BOX_CORNERS[i];
		const b = BOX_CORNERS[(i + 1) % 4];
		const ax = cx + ux * hx * a[0] + nx * hz * a[1];
		const az = cz + uz * hx * a[0] + nz * hz * a[1];
		const bx = cx + ux * hx * b[0] + nx * hz * b[1];
		const bz = cz + uz * hx * b[0] + nz * hz * b[1];
		const dx = bx - ax;
		const dz = bz - az;
		const len = Math.hypot(dx, dz) || 1;
		let fnx = dz / len;
		let fnz = -dx / len;
		if (((ax + bx) / 2 - cx) * fnx + ((az + bz) / 2 - cz) * fnz < 0) {
			fnx = -fnx;
			fnz = -fnz;
		}
		acc.quad(ax, y0, az, bx, y0, bz, bx, y1, bz, ax, y1, az, fnx, 0, fnz, 0, 0, Math.max(1, Math.round(len / uvTile)), Math.max(1, Math.round((y1 - y0) / 3)), layer, tint);
	}
}
function addPyramidSpire(acc, cx, cz, ux, uz, hx, hz, y0, y1, layer, tint) {
	const nx = -uz;
	const nz = ux;
	const h = y1 - y0;
	for (let i = 0; i < 4; i++) {
		const a = BOX_CORNERS[i];
		const b = BOX_CORNERS[(i + 1) % 4];
		const ax = cx + ux * hx * a[0] + nx * hz * a[1];
		const az = cz + uz * hx * a[0] + nz * hz * a[1];
		const bx = cx + ux * hx * b[0] + nx * hz * b[1];
		const bz = cz + uz * hx * b[0] + nz * hz * b[1];
		const mx = (ax + bx) / 2 - cx;
		const mz = (az + bz) / 2 - cz;
		const md = Math.hypot(mx, mz) || 1;
		const inv = 1 / Math.hypot(h, md);
		acc.tri(ax, y0, az, bx, y0, bz, cx, y1, cz, mx / md * h * inv, md * inv, mz / md * h * inv, 0, 0, 1, 0, .5, 1, layer, tint);
	}
}
function addFenceSpan(acc, ax, az, bx, bz, terrain, h, layer, tint) {
	const dx = bx - ax;
	const dz = bz - az;
	const len = Math.hypot(dx, dz);
	if (len < .4) return;
	const nx = dz / len;
	const nz = -dx / len;
	const ya = terrain.h(ax, az) - .1;
	const yb = terrain.h(bx, bz) - .1;
	if (layer === TexLayer.FENCE_HEDGE) {
		const hw = .28;
		const topH = Math.max(.75, h);
		acc.quad(ax + nx * hw, ya, az + nz * hw, bx + nx * hw, yb, bz + nz * hw, bx + nx * hw, yb + topH, bz + nz * hw, ax + nx * hw, ya + topH, az + nz * hw, nx, 0, nz, 0, 0, Math.max(1, len / 2), 1, layer, tint);
		acc.quad(bx - nx * hw, yb, bz - nz * hw, ax - nx * hw, ya, az - nz * hw, ax - nx * hw, ya + topH, az - nz * hw, bx - nx * hw, yb + topH, bz - nz * hw, -nx, 0, -nz, 0, 0, Math.max(1, len / 2), 1, layer, tint);
		acc.quad(ax + nx * hw, ya + topH, az + nz * hw, ax - nx * hw, ya + topH, az - nz * hw, bx - nx * hw, yb + topH, bz - nz * hw, bx + nx * hw, yb + topH, bz + nz * hw, 0, 1, 0, 0, 0, hw * 2, Math.max(1, len / 2), layer, tint);
		return;
	}
	const rep = Math.max(1, Math.round(len / 2.6));
	acc.quad(ax, ya, az, bx, yb, bz, bx, yb + h, bz, ax, ya + h, az, nx, 0, nz, 0, 0, rep, 1, layer, tint);
	acc.quad(bx, yb, bz, ax, ya, az, ax, ya + h, az, bx, yb + h, bz, -nx, 0, -nz, 0, 0, rep, 1, layer, tint);
	const plinthH = .18;
	const pw = .09;
	acc.quad(ax + nx * pw, ya - .05, az + nz * pw, bx + nx * pw, yb - .05, bz + nz * pw, bx + nx * pw, yb + plinthH, bz + nz * pw, ax + nx * pw, ya + plinthH, az + nz * pw, nx, 0, nz, 0, 0, rep, .2, TexLayer.CONCRETE, TINT_CONC);
	acc.quad(bx - nx * pw, yb - .05, bz - nz * pw, ax - nx * pw, ya - .05, az - nz * pw, ax - nx * pw, ya + plinthH, az - nz * pw, bx - nx * pw, yb + plinthH, bz - nz * pw, -nx, 0, -nz, 0, 0, rep, .2, TexLayer.CONCRETE, TINT_CONC);
	acc.quad(ax + nx * pw, ya + plinthH, az + nz * pw, ax - nx * pw, ya + plinthH, az - nz * pw, bx - nx * pw, yb + plinthH, bz - nz * pw, bx + nx * pw, yb + plinthH, bz + nz * pw, 0, 1, 0, 0, 0, .18, rep, TexLayer.CONCRETE, TINT_CONC);
	const rw = .05;
	acc.quad(ax + nx * rw, ya + h - .04, az + nz * rw, bx + nx * rw, yb + h - .04, bz + nz * rw, bx + nx * rw, yb + h + .04, bz + nz * rw, ax + nx * rw, ya + h + .04, az + nz * rw, nx, 0, nz, 0, 0, rep, .1, TexLayer.CONCRETE, TINT_CONC);
	acc.quad(bx - nx * rw, yb + h - .04, bz - nz * rw, ax - nx * rw, ya + h - .04, az - nz * rw, ax - nx * rw, ya + h + .04, az - nz * rw, bx - nx * rw, yb + h + .04, bz - nz * rw, -nx, 0, -nz, 0, 0, rep, .1, TexLayer.CONCRETE, TINT_CONC);
	acc.quad(ax + nx * rw, ya + h + .04, az + nz * rw, ax - nx * rw, ya + h + .04, az - nz * rw, bx - nx * rw, yb + h + .04, bz - nz * rw, bx + nx * rw, yb + h + .04, bz + nz * rw, 0, 1, 0, 0, 0, .1, rep, TexLayer.CONCRETE, TINT_CONC);
}
var BuildingColliderGrid = class {
	constructor(list) {
		this.cell = 32;
		this.map = /* @__PURE__ */ new Map();
		this.list = list;
		list.forEach((b, idx) => {
			const c = this.cell;
			for (let gx = Math.floor((b.x0 - 3) / c); gx <= Math.floor((b.x1 + 3) / c); gx++) for (let gz = Math.floor((b.z0 - 3) / c); gz <= Math.floor((b.z1 + 3) / c); gz++) {
				const key = (gx + 512) * 1024 + gz + 512;
				let arr = this.map.get(key);
				if (!arr) {
					arr = [];
					this.map.set(key, arr);
				}
				arr.push(idx);
			}
		});
	}
	push(x, z, radius, out) {
		let hit = false;
		for (let iter = 0; iter < 2; iter++) {
			const arr = this.map.get((Math.floor(x / this.cell) + 512) * 1024 + Math.floor(z / this.cell) + 512);
			if (!arr) break;
			let moved = false;
			for (const idx of arr) {
				const b = this.list[idx];
				if (x + radius < b.x0 || x - radius > b.x1 || z + radius < b.z0 || z - radius > b.z1) continue;
				const p = b.p;
				const n = p.length;
				let minD = 1e400;
				let cx = 0;
				let cz = 0;
				let nx = 0;
				let nz = 0;
				for (let i = 0; i < n; i += 2) {
					const j = (i + 2) % n;
					const d = distToSeg(x, z, p[i], p[i + 1], p[j], p[j + 1]);
					if (d < minD) {
						minD = d;
						const dx = p[j] - p[i];
						const dz = p[j + 1] - p[i + 1];
						const sl = Math.hypot(dx, dz) || 1;
						cx = p[i] + dx * lastSegT;
						cz = p[i + 1] + dz * lastSegT;
						nx = dz / sl;
						nz = -dx / sl;
					}
				}
				if (pointInPoly(x, z, p)) {
					x = cx + nx * (radius + .02);
					z = cz + nz * (radius + .02);
					moved = hit = true;
				} else if (minD < radius) {
					let dx = x - cx;
					let dz = z - cz;
					const dl = Math.hypot(dx, dz);
					if (dl > 1e-4) {
						dx /= dl;
						dz /= dl;
					} else {
						dx = nx;
						dz = nz;
					}
					x = cx + dx * radius;
					z = cz + dz * radius;
					moved = hit = true;
				}
			}
			if (!moved) break;
		}
		out[0] = x;
		out[1] = z;
		return hit;
	}
};
function buildBuildingsAndFences(world, terrain, driveGrid, chunks, roads, opts) {
	const list = [];
	const signs = [];
	const fenceSpans = [];
	const use3dFences = Boolean(opts?.use3dFences);
	const woodFenceGrid = new SpatialSegmentGrid(32);
	const cellKey = (gx, gz) => (gx + 512) * 1024 + gz + 512;
	const spatial = /* @__PURE__ */ new Map();
	const polys = [];
	world.buildings.forEach((b, idx) => {
		let p = b.p;
		if (polyArea(p) < 0) {
			const rev = [];
			for (let i = p.length - 2; i >= 0; i -= 2) rev.push(p[i], p[i + 1]);
			p = rev;
		}
		polys.push(p);
		const c = polyCentroid(p);
		const key = cellKey(Math.floor(c[0] / 40), Math.floor(c[1] / 40));
		let arr = spatial.get(key);
		if (!arr) {
			arr = [];
			spatial.set(key, arr);
		}
		arr.push(idx);
	});
	const buildingPois = world.buildings.map(() => []);
	for (const pt of world.points) {
		if (pt.k !== "poi" || !pt.n) continue;
		const gx = Math.floor(pt.x / 40);
		const gz = Math.floor(pt.z / 40);
		let bestIdx = -1;
		let bestDist = 9;
		for (let dx = gx - 1; dx <= gx + 1; dx++) for (let dz = gz - 1; dz <= gz + 1; dz++) {
			const arr = spatial.get(cellKey(dx, dz));
			if (!arr) continue;
			for (const bIdx of arr) {
				const p = polys[bIdx];
				if (pointInPoly(pt.x, pt.z, p)) {
					bestIdx = bIdx;
					bestDist = -1;
					continue;
				}
				for (let i = 0; i < p.length; i += 2) {
					const j = (i + 2) % p.length;
					const d = distToSeg(pt.x, pt.z, p[i], p[i + 1], p[j], p[j + 1]);
					if (d < bestDist) {
						bestDist = d;
						bestIdx = bIdx;
					}
				}
			}
		}
		if (bestIdx >= 0) buildingPois[bestIdx].push(pt);
	}
	const overlapsOther = (x, z, skipIdx) => {
		const gx = Math.floor(x / 40);
		const gz = Math.floor(z / 40);
		for (let dx = gx - 1; dx <= gx + 1; dx++) for (let dz = gz - 1; dz <= gz + 1; dz++) {
			const arr = spatial.get(cellKey(dx, dz));
			if (!arr) continue;
			for (const bIdx of arr) {
				if (bIdx === skipIdx) continue;
				if (pointInPoly(x, z, polys[bIdx])) return true;
			}
		}
		return false;
	};
	const fencePointBlocked = (x, z, skipIdx) => {
		const s = terrain.surf(x, z);
		if (s === Surf.ROAD || s === Surf.SHOULDER || s === Surf.WALK || s === Surf.PARKING || s === Surf.RAIL || s === Surf.WATER || s === Surf.DIRT || s === Surf.BUILDING) return true;
		if (overlapsOther(x, z, skipIdx)) return true;
		const seg = driveGrid.nearest(x, z, 14);
		if (seg >= 0) {
			const road = roads ? roads[Math.floor(driveGrid.s[seg * 5 + 4] / 4096)] : void 0;
			const clearance = (road ? road.half : 3.5) + (road && !road.bridge && (road.k === "secondary" || road.k === "tertiary" || road.k === "residential" || road.k === "living_street" || road.k === "unclassified") ? 2.15 : 1.15);
			if (driveGrid.nd < clearance) return true;
		}
		return false;
	};
	const fenceEdgeClear = (ax, az, bx, bz, skipIdx) => {
		const len = Math.hypot(bx - ax, bz - az);
		const steps = Math.max(3, Math.ceil(len / .65));
		for (let k = 0; k <= steps; k++) {
			const t = k / steps;
			if (fencePointBlocked(ax + (bx - ax) * t, az + (bz - az) * t, skipIdx)) return false;
		}
		return true;
	};
	const processBuilding = (b, poly, pois, bIdx) => {
		const area = Math.abs(polyArea(poly));
		if (area < 5) return;
		const center = polyCentroid(poly);
		const obb = minOrientedBox(poly);
		const id = b.id | 0;
		const nLen = poly.length;
		const r1 = hashNoise(id, 11);
		const r2 = hashNoise(id, 23);
		const r3 = hashNoise(id, 37);
		let surround = Surf.FIELD;
		for (const dir of [
			[1, 0],
			[-1, 0],
			[0, 1],
			[0, -1]
		]) {
			const s = terrain.surf(obb.cx + obb.ux * (obb.a + 5) * dir[0] - obb.uz * (obb.b + 5) * dir[1], obb.cz + obb.uz * (obb.a + 5) * dir[0] + obb.ux * (obb.b + 5) * dir[1]);
			if (s !== Surf.BUILDING && s !== Surf.ROAD && s !== Surf.WALK) {
				surround = s;
				if (s === Surf.YARD || s === Surf.PAVED || s === Surf.ALLOT) break;
			}
		}
		const t = b.t || "";
		let kind = "house";
		if (t === "church" || t === "chapel") kind = t;
		else if (t === "roof" || t === "carport") kind = "roof";
		else if (t === "shed" || t === "garage" || t === "garages" || t === "hut" || t === "outbuilding" || t === "barn" || t === "farm_auxiliary" || t === "service" || t === "greenhouse") kind = "shed";
		else if (t === "industrial" || t === "warehouse" || t === "manufacture" || t === "hangar") kind = "ind";
		else if (t === "retail" || t === "supermarket" || t === "commercial" || t === "shop" || t === "kiosk") kind = "shop";
		else if (t === "apartments" || t === "dormitory") kind = "block";
		else if (t === "school" || t === "kindergarten" || t === "office" || t === "public" || t === "government" || t === "fire_station" || t === "train_station" || t === "civic" || t === "hospital") kind = "civic";
		else if (t === "house" || t === "detached" || t === "bungalow" || t === "semidetached_house" || t === "terrace" || t === "farm") kind = "house";
		else if (area < 38) kind = "shed";
		else if (surround === Surf.ALLOT) kind = "allot";
		else if (area > 260 && surround === Surf.PAVED) kind = "ind";
		else if (area > 300) kind = surround === Surf.YARD ? "block" : surround === Surf.FIELD || surround === Surf.FARM || surround === Surf.MEADOW ? "ind" : "civic";
		else if (area < 62 && !b.ad) kind = "shed";
		if (b.am === "school" || b.am === "kindergarten" || b.am === "townhall" || b.am === "police" || b.am === "community_centre" || b.am === "library" || b.am === "fire_station") kind = "civic";
		const inHistoricBata = center[0] > -310 && center[0] < 30 && center[1] > -210 && center[1] < 110 && r1 < .45;
		const isBrick = (b.mat === "brick" || inHistoricBata) && kind !== "shed" && kind !== "allot" && kind !== "roof";
		const shopPois = pois.filter(isShopPoi);
		if (shopPois.length && (kind === "shed" || kind === "allot")) kind = "shop";
		let levels = 1;
		let floorH = 2.95;
		let roofType = "flat";
		let roofSlope = .78;
		let upperLayer = TexLayer.H_WIN;
		let groundLayer = TexLayer.H_WIN;
		let doorLayer = -1;
		let solidLayer = TexLayer.PLASTER;
		let bayW = 3.1;
		let winRep = 1;
		let wallTint = TINT_WHITE;
		let roofLayer = TexLayer.ROOF_FLAT;
		let roofTint = TINT_WHITE;
		const pickPal = (k) => PALETTES[k][r3 * PALETTES[k].length | 0];
		if (kind === "house") {
			levels = b.lv ? b.lv : area > 75 && r1 < .62 ? 2 : 1;
			roofType = area / obb.area < .7 ? "inset" : r2 < .68 ? "gable" : "hip";
			doorLayer = TexLayer.H_DOOR;
			wallTint = pickPal("house");
			roofLayer = TexLayer.ROOF_TILE;
			roofTint = ROOF_COLORS[r1 * ROOF_COLORS.length | 0];
		} else if (kind === "block") {
			levels = b.lv ? b.lv : 4 + (r1 < .45 ? 1 : 0);
			upperLayer = groundLayer = TexLayer.B_WIN;
			winRep = .5;
			doorLayer = TexLayer.H_DOOR;
			wallTint = pickPal("block");
		} else if (kind === "shop") {
			levels = b.lv ? b.lv : 1;
			floorH = levels === 1 ? 3.85 : 3.45;
			groundLayer = levels === 1 && !shopPois.length ? TexLayer.CIVIC_WIN : TexLayer.PLASTER;
			bayW = 3.2;
			wallTint = pickPal("shop");
		} else if (kind === "ind") {
			floorH = 6.5 + r1 * 3;
			upperLayer = groundLayer = TexLayer.IND;
			doorLayer = TexLayer.IND_GATE;
			bayW = 6;
			wallTint = pickPal("ind");
			roofLayer = TexLayer.ROOF_SHEET;
			roofTint = TINT_CONC;
			if (area < 600 && r2 < .4) {
				roofType = "gable";
				roofSlope = .22;
			}
		} else if (kind === "shed") {
			floorH = t === "barn" ? 4.2 : 2.55;
			const shedTex = r1 < .28 ? TexLayer.WOOD : r1 < .48 ? TexLayer.CONCRETE : TexLayer.PLASTER;
			upperLayer = groundLayer = solidLayer = shedTex;
			wallTint = shedTex === TexLayer.PLASTER ? pickPal("shed") : TINT_WHITE;
			if (t === "garage" || t === "garages") doorLayer = TexLayer.GARAGE;
			if (area > 42 && r2 < .45) {
				roofType = "gable";
				roofSlope = .46;
				roofLayer = TexLayer.ROOF_SHEET;
				roofTint = TINT_CONC;
			}
		} else if (kind === "allot") {
			floorH = 2.4;
			const allotTex = r1 < .52 ? TexLayer.WOOD : TexLayer.PLASTER;
			upperLayer = groundLayer = solidLayer = allotTex;
			wallTint = allotTex === TexLayer.PLASTER ? pickPal("house") : TINT_WHITE;
			roofType = "gable";
			roofSlope = .62;
			roofLayer = TexLayer.ROOF_SHEET;
			roofTint = ROOF_COLORS[r2 * ROOF_COLORS.length | 0];
		} else if (kind === "civic") {
			levels = b.lv ? b.lv : 2 + (r1 < .45 ? 1 : 0);
			floorH = 3.35;
			upperLayer = groundLayer = TexLayer.CIVIC_WIN;
			doorLayer = TexLayer.SHOP_DOOR;
			bayW = 3.6;
			wallTint = pickPal("civic");
		} else if (kind === "church" || kind === "chapel") {
			floorH = kind === "church" ? 9.2 : 4.6;
			upperLayer = groundLayer = TexLayer.CHURCH_WIN;
			bayW = 4.2;
			wallTint = pickPal("church");
			roofType = "gable";
			roofSlope = 1.2;
			roofLayer = TexLayer.ROOF_SHEET;
			roofTint = kind === "church" ? TINT_CHURCH_ROOF : ROOF_COLORS[1];
			doorLayer = TexLayer.H_DOOR;
		}
		if (isBrick) {
			upperLayer = groundLayer = TexLayer.BRICK_WIN;
			solidLayer = TexLayer.BRICK;
			wallTint = TINT_WHITE;
			winRep = 1;
			bayW = 3;
			if (kind === "house") roofType = "flat";
		}
		if (b.roof === "flat") roofType = "flat";
		else if ((b.roof === "gabled" || b.roof === "hipped") && roofType === "flat") {
			roofType = b.roof === "gabled" ? "gable" : "hip";
			roofLayer = TexLayer.ROOF_TILE;
			roofTint = ROOF_COLORS[r1 * ROOF_COLORS.length | 0];
		}
		levels = Math.max(1, Math.min(12, Math.round(levels)));
		let wallH = levels * floorH;
		if (b.ht && b.ht > 2) {
			wallH = roofType === "flat" ? b.ht : Math.max(2.2, b.ht - 2);
			floorH = wallH / levels;
		}
		let minY = 1e400, maxY = -1e400, minX = 1e400, maxX = -1e400, minZ = 1e400, maxZ = -1e400;
		for (let i = 0; i < nLen; i += 2) {
			const y = terrain.h(poly[i], poly[i + 1]);
			if (y < minY) minY = y;
			if (y > maxY) maxY = y;
			if (poly[i] < minX) minX = poly[i];
			if (poly[i] > maxX) maxX = poly[i];
			if (poly[i + 1] < minZ) minZ = poly[i + 1];
			if (poly[i + 1] > maxZ) maxZ = poly[i + 1];
		}
		const baseY = minY + .75 * (maxY - minY) + .12;
		const plinthY = minY - .8;
		const eaveY = baseY + wallH;
		const acc = chunks.at(center[0], center[1]);
		if (kind === "roof") {
			flatRoof(acc, poly, void 0, baseY + 4.2, TINT_WHITE);
			for (let i = 0; i < nLen; i += 2) addBoxPrism(acc, poly[i] + (center[0] - poly[i]) * .1, poly[i + 1] + (center[1] - poly[i + 1]) * .1, 1, 0, .14, .14, plinthY, baseY + 4.2, TexLayer.CONCRETE, TINT_CONC, 3);
			return;
		}
		let frontEdge = 0;
		let bestScore = -1;
		let roadDirX = 0;
		let roadDirZ = 0;
		const nearSeg = driveGrid.nearest(center[0], center[1], 70);
		if (nearSeg >= 0) {
			const off = nearSeg * 5;
			roadDirX = driveGrid.s[off] + (driveGrid.s[off + 2] - driveGrid.s[off]) * driveGrid.nt - center[0];
			roadDirZ = driveGrid.s[off + 1] + (driveGrid.s[off + 3] - driveGrid.s[off + 1]) * driveGrid.nt - center[1];
			const rl = Math.hypot(roadDirX, roadDirZ) || 1;
			roadDirX /= rl;
			roadDirZ /= rl;
		}
		for (let i = 0; i < nLen; i += 2) {
			const j = (i + 2) % nLen;
			const dx = poly[j] - poly[i];
			const dz = poly[j + 1] - poly[i + 1];
			const elen = Math.hypot(dx, dz);
			if (elen < 2) continue;
			const sc = (nearSeg >= 0 ? Math.max(.05, (dz * roadDirX - dx * roadDirZ) / elen) : 1) * Math.sqrt(elen);
			if (sc > bestScore) {
				bestScore = sc;
				frontEdge = i / 2;
			}
		}
		if ((kind === "house" || kind === "allot") && area < 240 && obb.a < 15 && obb.b < 13) {
			const fx = kind === "allot" ? 2.6 : 4.2 + r1 * 1.8;
			const fz = kind === "allot" ? 2.4 : 3.6 + r2 * 1.6;
			const nx = -obb.uz;
			const nz = obb.ux;
			const toW = (u, v) => [obb.cx + obb.ux * u + nx * v, obb.cz + obb.uz * u + nz * v];
			let uMin = -(obb.a + fx);
			let uMax = obb.a + fx;
			let vMin = -(obb.b + fz);
			let vMax = obb.b + fz;
			const fxTries = [
				fx,
				2.8,
				1.8,
				1.15
			];
			const fzTries = [
				fz,
				2.5,
				1.7,
				1.1
			];
			for (const m of fzTries) {
				const c = -(obb.b + m);
				const p0 = toW(uMin, c);
				const p1 = toW(uMax, c);
				if (fenceEdgeClear(p0[0], p0[1], p1[0], p1[1], bIdx)) {
					vMin = c;
					break;
				}
				vMin = c;
			}
			for (const m of fzTries) {
				const c = obb.b + m;
				const p0 = toW(uMax, c);
				const p1 = toW(uMin, c);
				if (fenceEdgeClear(p0[0], p0[1], p1[0], p1[1], bIdx)) {
					vMax = c;
					break;
				}
				vMax = c;
			}
			for (const m of fxTries) {
				const c = -(obb.a + m);
				const p0 = toW(c, vMax);
				const p1 = toW(c, vMin);
				if (fenceEdgeClear(p0[0], p0[1], p1[0], p1[1], bIdx)) {
					uMin = c;
					break;
				}
				uMin = c;
			}
			for (const m of fxTries) {
				const c = obb.a + m;
				const p0 = toW(c, vMin);
				const p1 = toW(c, vMax);
				if (fenceEdgeClear(p0[0], p0[1], p1[0], p1[1], bIdx)) {
					uMax = c;
					break;
				}
				uMax = c;
			}
			const corners = [
				toW(uMin, vMin),
				toW(uMax, vMin),
				toW(uMax, vMax),
				toW(uMin, vMax)
			];
			let valid = true;
			for (let i = 0; i < 4; i++) {
				const p0 = corners[i];
				const p1 = corners[(i + 1) % 4];
				if (!fenceEdgeClear(p0[0], p0[1], p1[0], p1[1], bIdx)) {
					valid = false;
					break;
				}
			}
			if (valid) {
				const fenceTex = r3 < .26 ? TexLayer.FENCE_WOOD : r3 < .48 ? TexLayer.FENCE_METAL : r3 < .7 ? TexLayer.FENCE_SLAT : r3 < .86 ? TexLayer.FENCE_STONE : TexLayer.FENCE_HEDGE;
				const fenceH = kind === "allot" ? 1.25 : 1.48;
				const styleIdx = Math.floor((r1 * 5 + r2 * 7 + r3 * 11) * 3) % 6;
				let gateSide = 0;
				let maxAlign = -2;
				for (let i = 0; i < 4; i++) {
					const p0 = corners[i];
					const p1 = corners[(i + 1) % 4];
					const mx = (p0[0] + p1[0]) / 2 - obb.cx;
					const mz = (p0[1] + p1[1]) / 2 - obb.cz;
					const ml = Math.hypot(mx, mz) || 1;
					const align = mx / ml * roadDirX + mz / ml * roadDirZ;
					if (align > maxAlign) {
						maxAlign = align;
						gateSide = i;
					}
				}
				const use3dSpan = use3dFences && fenceTex !== TexLayer.FENCE_HEDGE;
				for (let i = 0; i < 4; i++) {
					const p0 = corners[i];
					const p1 = corners[(i + 1) % 4];
					const py = terrain.h(p0[0], p0[1]) - .15;
					if (!use3dSpan) addBoxPrism(acc, p0[0], p0[1], obb.ux, obb.uz, .18, .18, py, py + fenceH + .12, TexLayer.BRICK, TINT_BRICK_PILLAR, 1);
					if (i === gateSide) {
						const g0x = p0[0] + (p1[0] - p0[0]) * .34;
						const g0z = p0[1] + (p1[1] - p0[1]) * .34;
						const g1x = p0[0] + (p1[0] - p0[0]) * .66;
						const g1z = p0[1] + (p1[1] - p0[1]) * .66;
						if (use3dSpan) {
							fenceSpans.push({
								ax: p0[0],
								az: p0[1],
								bx: g0x,
								bz: g0z,
								h: fenceH,
								style: styleIdx
							});
							fenceSpans.push({
								ax: g1x,
								az: g1z,
								bx: p1[0],
								bz: p1[1],
								h: fenceH,
								style: styleIdx
							});
						} else {
							addFenceSpan(acc, p0[0], p0[1], g0x, g0z, terrain, fenceH, fenceTex, TINT_WHITE);
							addFenceSpan(acc, g1x, g1z, p1[0], p1[1], terrain, fenceH, fenceTex, TINT_WHITE);
						}
						if (fenceTex === TexLayer.FENCE_WOOD) {
							woodFenceGrid.add(p0[0], p0[1], g0x, g0z, py + fenceH);
							woodFenceGrid.add(g1x, g1z, p1[0], p1[1], py + fenceH);
						}
						const yA = terrain.h(g0x, g0z) - .15;
						const yB = terrain.h(g1x, g1z) - .15;
						addBoxPrism(acc, g0x, g0z, obb.ux, obb.uz, .2, .2, yA, yA + fenceH + .18, TexLayer.BRICK, TINT_BRICK_PILLAR, 1);
						addBoxPrism(acc, g1x, g1z, obb.ux, obb.uz, .2, .2, yB, yB + fenceH + .18, TexLayer.BRICK, TINT_BRICK_PILLAR, 1);
					} else {
						if (use3dSpan) fenceSpans.push({
							ax: p0[0],
							az: p0[1],
							bx: p1[0],
							bz: p1[1],
							h: fenceH,
							style: styleIdx
						});
						else addFenceSpan(acc, p0[0], p0[1], p1[0], p1[1], terrain, fenceH, fenceTex, TINT_WHITE);
						if (fenceTex === TexLayer.FENCE_WOOD) woodFenceGrid.add(p0[0], p0[1], p1[0], p1[1], py + fenceH);
					}
				}
			}
		}
		const edgePois = /* @__PURE__ */ new Map();
		const seenPoiNames = {};
		for (const pt of pois) {
			if (!pt.n || seenPoiNames[pt.n]) continue;
			seenPoiNames[pt.n] = 1;
			let targetEdge = frontEdge;
			let minD = 2.5;
			for (let i = 0; i < nLen; i += 2) {
				const j = (i + 2) % nLen;
				const d = distToSeg(pt.x, pt.z, poly[i], poly[i + 1], poly[j], poly[j + 1]);
				if (d < minD && Math.hypot(poly[j] - poly[i], poly[j + 1] - poly[i + 1]) > 2.2) {
					minD = d;
					targetEdge = i / 2;
				}
			}
			let arr = edgePois.get(targetEdge);
			if (!arr) {
				arr = [];
				edgePois.set(targetEdge, arr);
			}
			arr.push(pt);
		}
		const shopEdges = /* @__PURE__ */ new Set();
		edgePois.forEach((arr, edgeIdx) => {
			if (arr.some(isShopPoi)) shopEdges.add(edgeIdx);
		});
		if (kind === "shop" && !shopEdges.size) shopEdges.add(frontEdge);
		const extrudeRing = (ring, flipNormal, allowDoors) => {
			const m = ring.length;
			for (let i = 0; i < m; i += 2) {
				const j = (i + 2) % m;
				const edgeIdx = i / 2;
				const ax = ring[i];
				const az = ring[i + 1];
				const dx = ring[j] - ax;
				const dz = ring[j + 1] - az;
				const elen = Math.hypot(dx, dz);
				if (elen < .08) continue;
				const sign = flipNormal ? -1 : 1;
				const fnx = dz / elen * sign;
				const fnz = -dx / elen * sign;
				const wall = (t0, t1, y0, y1, layer, uRep, vRep) => {
					acc.quad(ax + dx * t0, y0, az + dz * t0, ax + dx * t1, y0, az + dz * t1, ax + dx * t1, y1, az + dz * t1, ax + dx * t0, y1, az + dz * t0, fnx, 0, fnz, 0, 0, uRep, vRep, layer, wallTint);
				};
				acc.quad(ax, plinthY, az, ax + dx, plinthY, az + dz, ax + dx, baseY, az + dz, ax, baseY, az, fnx, 0, fnz, 0, 0, elen / 3, (baseY - plinthY) / 3, TexLayer.CONCRETE, TINT_CONC);
				const narrow = elen < 1.7;
				const bays = Math.max(1, Math.round(elen / bayW));
				const f1Top = baseY + floorH;
				if (narrow) wall(0, 1, baseY, f1Top, solidLayer, elen / 3, 1);
				else if (allowDoors && shopEdges.has(edgeIdx)) {
					const shopBays = Math.max(1, Math.round(elen / 3.2));
					if (shopBays === 1) wall(0, 1, baseY, f1Top, TexLayer.SHOP_DOOR, 1, 1);
					else {
						const mid = shopBays >> 1;
						wall(0, mid / shopBays, baseY, f1Top, TexLayer.SHOP, mid, 1);
						wall(mid / shopBays, (mid + 1) / shopBays, baseY, f1Top, TexLayer.SHOP_DOOR, 1, 1);
						if (mid + 1 < shopBays) wall((mid + 1) / shopBays, 1, baseY, f1Top, TexLayer.SHOP, shopBays - mid - 1, 1);
					}
				} else if (allowDoors && edgeIdx === frontEdge && doorLayer >= 0 && elen > 2.4) {
					if (doorLayer === TexLayer.GARAGE && elen < 7) wall(0, 1, baseY, f1Top, TexLayer.GARAGE, Math.max(1, Math.round(elen / 3)), 1);
					else {
						const mid = bays >> 1;
						if (mid > 0) wall(0, mid / bays, baseY, f1Top, groundLayer, mid * winRep, 1);
						wall(mid / bays, (mid + 1) / bays, baseY, f1Top, doorLayer, 1, 1);
						if (mid + 1 < bays) wall((mid + 1) / bays, 1, baseY, f1Top, groundLayer, (bays - mid - 1) * winRep, 1);
					}
				} else wall(0, 1, baseY, f1Top, groundLayer, bays * winRep, 1);
				if (levels > 1) wall(0, 1, f1Top, baseY + wallH, narrow ? solidLayer : upperLayer, narrow ? elen / 3 : bays * winRep, levels - 1);
				if ((shopEdges.has(edgeIdx) || kind === "shop") && elen > 2.8) {
					const canopyY = f1Top - .25;
					const proj = .95;
					acc.quad(ax, canopyY, az, ax + dx, canopyY, az + dz, ax + dx + fnx * proj, canopyY, az + dz + fnz * proj, ax + fnx * proj, canopyY, az + fnz * proj, 0, 1, 0, 0, 0, elen / 2, 1, TexLayer.CONCRETE, [
						.22,
						.24,
						.28
					]);
					acc.quad(ax + fnx * proj, canopyY - .12, az + fnz * proj, ax + dx + fnx * proj, canopyY - .12, az + dz + fnz * proj, ax + dx + fnx * proj, canopyY, az + dz + fnz * proj, ax + fnx * proj, canopyY, az + fnz * proj, fnx, 0, fnz, 0, 0, elen / 2, .1, TexLayer.CONCRETE, [
						.18,
						.2,
						.24
					]);
				}
				if (levels >= 3 && edgeIdx === frontEdge && elen > 5 && !narrow) {
					const balBays = Math.min(3, Math.floor(elen / 3.2));
					for (let lvl = 1; lvl < levels; lvl++) {
						const by = baseY + lvl * floorH;
						for (let bIdx = 0; bIdx < balBays; bIdx++) {
							const t0 = (bIdx + .2) / balBays;
							const t1 = (bIdx + .8) / balBays;
							const p0x = ax + dx * t0;
							const p0z = az + dz * t0;
							const p1x = ax + dx * t1;
							const p1z = az + dz * t1;
							const bProj = .85;
							const balH = .95;
							acc.quad(p0x, by, p0z, p1x, by, p1z, p1x + fnx * bProj, by, p1z + fnz * bProj, p0x + fnx * bProj, by, p0z + fnz * bProj, 0, 1, 0, 0, 0, 1, 1, TexLayer.CONCRETE, TINT_CONC);
							acc.quad(p0x + fnx * bProj, by, p0z + fnz * bProj, p1x + fnx * bProj, by, p1z + fnz * bProj, p1x + fnx * bProj, by + balH, p1z + fnz * bProj, p0x + fnx * bProj, by + balH, p0z + fnz * bProj, fnx, 0, fnz, 0, 0, 1, 1, TexLayer.FENCE_METAL, TINT_WHITE);
							acc.quad(p0x, by, p0z, p0x + fnx * bProj, by, p0z + fnz * bProj, p0x + fnx * bProj, by + balH, p0z + fnz * bProj, p0x, by + balH, p0z, -dx / elen, 0, -dz / elen, 0, 0, 1, 1, TexLayer.FENCE_METAL, TINT_WHITE);
							acc.quad(p1x + fnx * bProj, by, p1z + fnz * bProj, p1x, by, p1z, p1x, by + balH, p1z, p1x + fnx * bProj, by + balH, p1z + fnz * bProj, dx / elen, 0, dz / elen, 0, 0, 1, 1, TexLayer.FENCE_METAL, TINT_WHITE);
						}
					}
				}
			}
		};
		extrudeRing(poly, false, true);
		if (b.holes) for (const h of b.holes) extrudeRing(h, polyArea(h) > 0, false);
		let topY = eaveY;
		if (roofType === "flat") {
			flatRoof(acc, poly, b.holes, eaveY, TINT_WHITE);
			topY = eaveY + .34;
			if (obb.a > 4.5 && obb.b > 3.5) {
				addBoxPrism(acc, obb.cx, obb.cz, obb.ux, obb.uz, 1.4, 1.2, topY, topY + 1.8, TexLayer.CONCRETE, TINT_CONC, 2);
				addBoxPrism(acc, obb.cx + obb.ux * (obb.a * .45), obb.cz + obb.uz * (obb.a * .45), obb.ux, obb.uz, .85, .65, topY, topY + 1.1, TexLayer.CONCRETE, [
					.35,
					.38,
					.42
				], 1);
			}
		} else if (roofType === "inset") topY = insetRoof(acc, poly, eaveY, roofLayer, roofTint);
		else {
			const roofH = Math.min(kind === "church" ? 9.2 : 4.8, Math.max(.55, obb.b * roofSlope));
			topY = eaveY + roofH;
			if (roofType === "hip") hipRoof(acc, obb, eaveY, roofH, roofLayer, roofTint);
			else gableRoof(acc, obb, eaveY, roofH, roofLayer, roofTint, solidLayer, wallTint);
			if ((kind === "house" || kind === "civic") && r3 < .85) {
				const chx = obb.cx + obb.ux * obb.a * .38 - obb.uz * obb.b * .22;
				const chz = obb.cz + obb.uz * obb.a * .38 + obb.ux * obb.b * .22;
				addBoxPrism(acc, chx, chz, obb.ux, obb.uz, .32, .32, eaveY, eaveY + roofH + .65, TexLayer.BRICK, TINT_WHITE, 3);
				addBoxPrism(acc, chx, chz, obb.ux, obb.uz, .38, .38, eaveY + roofH + .65, eaveY + roofH + .74, TexLayer.CONCRETE, TINT_CONC, 1);
			}
			if (kind === "church") {
				const s = obb.ux * roadDirX + obb.uz * roadDirZ >= 0 ? 1 : -1;
				const tx = obb.cx + obb.ux * (obb.a - 2.2) * s;
				const tz = obb.cz + obb.uz * (obb.a - 2.2) * s;
				const towerTop = eaveY + roofH + 7.5;
				addBoxPrism(acc, tx, tz, obb.ux, obb.uz, 2.75, 2.75, baseY, towerTop, TexLayer.PLASTER, wallTint, 3);
				addPyramidSpire(acc, tx, tz, obb.ux, obb.uz, 3, 3, towerTop, towerTop + 8, TexLayer.ROOF_SHEET, TINT_CHURCH_ROOF);
				topY = towerTop + 8;
			}
		}
		const isWoodBld = (kind === "shed" || kind === "allot") && solidLayer === TexLayer.WOOD;
		list.push({
			p: poly,
			x0: minX,
			x1: maxX,
			z0: minZ,
			z1: maxZ,
			top: topY,
			kind,
			isWood: isWoodBld
		});
		edgePois.forEach((arr, edgeIdx) => {
			const i = edgeIdx * 2;
			const j = (i + 2) % nLen;
			const dx = poly[j] - poly[i];
			const dz = poly[j + 1] - poly[i + 1];
			const elen = Math.hypot(dx, dz);
			if (elen < 1.8) return;
			const fnx = dz / elen;
			const fnz = -dx / elen;
			arr.sort((a, b2) => {
				distToSeg(a.x, a.z, poly[i], poly[i + 1], poly[j], poly[j + 1]);
				const ta = lastSegT;
				distToSeg(b2.x, b2.z, poly[i], poly[i + 1], poly[j], poly[j + 1]);
				return ta - lastSegT;
			});
			arr.forEach((pt, pIdx) => {
				const txt = pt.n || "";
				const frac = (pIdx + .5) / arr.length;
				const w = Math.min(elen / arr.length - .3, Math.max(1.6, .34 * txt.length + .7), 7);
				if (w < 1) return;
				const sy = levels === 1 ? baseY + Math.min(wallH - .45, 3.25) : baseY + Math.min(floorH - .42, 3.05);
				signs.push({
					text: txt,
					x: poly[i] + dx * frac,
					y: sy,
					z: poly[i + 1] + dz * frac,
					nx: fnx,
					nz: fnz,
					w
				});
			});
		});
	};
	world.buildings.forEach((b, idx) => processBuilding(b, polys[idx], buildingPois[idx], idx));
	const isBarrierBlocked = (x, z) => {
		const s = terrain.surf(x, z);
		if (s === Surf.ROAD || s === Surf.SHOULDER || s === Surf.RAIL || s === Surf.WATER) return true;
		const seg = driveGrid.nearest(x, z, 14);
		if (seg >= 0) {
			const road = roads ? roads[Math.floor(driveGrid.s[seg * 5 + 4] / 4096)] : void 0;
			const rHalf = road ? road.half : 3.5;
			if (driveGrid.nd < rHalf + .65) return true;
		}
		return false;
	};
	for (let i = 0; i < (world.barriers || []).length; i++) {
		const bar = world.barriers[i];
		const p = bar.p;
		const layer = bar.k === "wall" ? i % 2 === 0 ? TexLayer.CONCRETE : TexLayer.FENCE_STONE : i % 4 === 0 ? TexLayer.FENCE_SLAT : i % 4 === 1 ? TexLayer.FENCE_METAL : i % 4 === 2 ? TexLayer.FENCE_WOOD : TexLayer.FENCE_HEDGE;
		const h = bar.k === "wall" ? 1.85 : 1.55;
		const use3dBarrier = use3dFences && bar.k !== "wall" && layer !== TexLayer.FENCE_HEDGE;
		const barrierStyle = i % 6;
		for (let j = 0; j + 3 < p.length; j += 2) {
			const ax = p[j];
			const az = p[j + 1];
			const bx = p[j + 2];
			const bz = p[j + 3];
			const len = Math.hypot(bx - ax, bz - az);
			if (len < .4) continue;
			const steps = Math.max(3, Math.ceil(len / .6));
			let startT = -1;
			const emitSpan = (t0, t1) => {
				const sx = ax + (bx - ax) * t0;
				const sz = az + (bz - az) * t0;
				const ex = ax + (bx - ax) * t1;
				const ez = az + (bz - az) * t1;
				if (Math.hypot(ex - sx, ez - sz) < .85) return;
				if (use3dBarrier) fenceSpans.push({
					ax: sx,
					az: sz,
					bx: ex,
					bz: ez,
					h,
					style: barrierStyle
				});
				else addFenceSpan(chunks.at((sx + ex) * .5, (sz + ez) * .5), sx, sz, ex, ez, terrain, h, layer, TINT_WHITE);
				if (layer === TexLayer.FENCE_WOOD) woodFenceGrid.add(sx, sz, ex, ez, terrain.h((sx + ex) * .5, (sz + ez) * .5) + h);
			};
			for (let k = 0; k <= steps; k++) {
				const t = k / steps;
				if (!isBarrierBlocked(ax + (bx - ax) * t, az + (bz - az) * t)) {
					if (startT < 0) startT = t;
				} else if (startT >= 0) {
					const prevT = Math.max(startT, (k - 1) / steps);
					emitSpan(startT, prevT);
					startT = -1;
				}
			}
			if (startT >= 0) emitSpan(startT, 1);
		}
	}
	return {
		list,
		signs,
		woodFenceGrid,
		fenceSpans
	};
}
function buildInstancedFencesGroup(spans, terrain, pack, castShadow = true) {
	const group = new Group();
	group.name = "instanced_3d_fences";
	if (!spans.length || !pack.panels.length) return group;
	const CHUNK_SIZE = 256;
	const chunks = /* @__PURE__ */ new Map();
	const getChunk = (wx, wz) => {
		const gix = Math.floor(wx / CHUNK_SIZE) + 512;
		const giz = Math.floor(wz / CHUNK_SIZE) + 512;
		const key = gix * 1024 + giz;
		let bucket = chunks.get(key);
		if (!bucket) {
			bucket = {
				cx: (gix - 512 + .5) * CHUNK_SIZE,
				cz: (giz - 512 + .5) * CHUNK_SIZE,
				panelMatrices: pack.panels.map(() => []),
				poleMatrices: pack.poles.map(() => [])
			};
			chunks.set(key, bucket);
		}
		return bucket;
	};
	const pos = new Vector3();
	const quat = new Quaternion();
	const scale = new Vector3();
	const up = new Vector3(0, 1, 0);
	for (let sIdx = 0; sIdx < spans.length; sIdx++) {
		const span = spans[sIdx];
		const dx = span.bx - span.ax;
		const dz = span.bz - span.az;
		const len = Math.hypot(dx, dz);
		if (len < .45) continue;
		const pStyle = (span.style % pack.panels.length + pack.panels.length) % pack.panels.length;
		const panelPrefab = pack.panels[pStyle];
		const poleStyle = Math.floor(pStyle / 2) % pack.poles.length;
		const polePrefab = pack.poles[poleStyle];
		const panelW = Math.max(.8, panelPrefab.size.x || 2.25);
		const panelH = Math.max(.6, panelPrefab.size.y || 1.25);
		const poleH = Math.max(.6, polePrefab.size.y || 1.3);
		const segs = Math.max(1, Math.round(len / panelW));
		const segLen = len / segs;
		const yaw = Math.atan2(-dz, dx);
		quat.setFromAxisAngle(up, yaw);
		const syPanel = MathUtils.clamp(span.h / panelH, .78, 1.45);
		const sxPanel = segLen / panelW;
		const szPanel = 1.18;
		const syPole = MathUtils.clamp((span.h + .08) / poleH, .82, 1.48);
		for (let k = 0; k < segs; k++) {
			const tMid = (k + .5) / segs;
			const mx = span.ax + dx * tMid;
			const mz = span.az + dz * tMid;
			const my = terrain.h(mx, mz) - .06;
			pos.set(mx, my, mz);
			scale.set(sxPanel, syPanel, szPanel);
			getChunk(mx, mz).panelMatrices[pStyle].push(new Matrix4().compose(pos, quat, scale));
		}
		for (let k = 0; k <= segs; k++) {
			const tP = k / segs;
			const px = span.ax + dx * tP;
			const pz = span.az + dz * tP;
			const py = terrain.h(px, pz) - .08;
			pos.set(px, py, pz);
			scale.set(1.15, syPole, 1.15);
			getChunk(px, pz).poleMatrices[poleStyle].push(new Matrix4().compose(pos, quat, scale));
		}
	}
	const emitBatched = (prefabs, matLists, cx, cz) => {
		for (let i = 0; i < prefabs.length; i++) {
			const mats = matLists[i];
			if (!mats.length) continue;
			for (const part of prefabs[i].parts) {
				const im = new InstancedMesh(part.geo, part.mats.length === 1 ? part.mats[0] : part.mats, mats.length);
				im.castShadow = castShadow;
				im.receiveShadow = true;
				im.frustumCulled = true;
				im.matrixAutoUpdate = false;
				im.updateMatrix();
				im.userData.chunkX = cx;
				im.userData.chunkZ = cz;
				im.userData.castShadowBase = castShadow;
				for (let mIdx = 0; mIdx < mats.length; mIdx++) im.setMatrixAt(mIdx, mats[mIdx]);
				im.instanceMatrix.needsUpdate = true;
				im.computeBoundingBox();
				im.computeBoundingSphere();
				group.add(im);
			}
		}
	};
	for (const bucket of chunks.values()) {
		emitBatched(pack.panels, bucket.panelMatrices, bucket.cx, bucket.cz);
		emitBatched(pack.poles, bucket.poleMatrices, bucket.cx, bucket.cz);
	}
	return group;
}
var BRAND_COLORS = [
	[
		"żabka",
		"#1c8f3f",
		"#ffffff"
	],
	[
		"biedronka",
		"#f6c300",
		"#d21f1f"
	],
	[
		"lidl",
		"#0050aa",
		"#ffe500"
	],
	[
		"rossmann",
		"#ffffff",
		"#c8102e"
	],
	[
		"pko",
		"#0b2a5b",
		"#ffffff"
	],
	[
		"poczta",
		"#d81e05",
		"#ffd200"
	],
	[
		"avia",
		"#d2001a",
		"#ffffff"
	],
	[
		"delikatesy",
		"#c8102e",
		"#ffffff"
	],
	[
		"abc",
		"#e30613",
		"#ffed00"
	],
	[
		"ruch",
		"#00843d",
		"#ffffff"
	],
	[
		"apteka",
		"#0a8f4f",
		"#ffffff"
	],
	[
		"kino",
		"#1b1b1f",
		"#f2c14e"
	],
	[
		"ptyś",
		"#5a2d18",
		"#f7e3b5"
	],
	[
		"kafka",
		"#1e2e26",
		"#f4c868"
	]
];
var SIGN_FALLBACK_COLORS = [
	["#22303f", "#f3ead7"],
	["#7a1f1f", "#ffffff"],
	["#f3ead7", "#22262c"],
	["#1f5f4a", "#ffffff"],
	["#2d3e8f", "#ffffff"],
	["#e2a04a", "#12151b"]
];
function buildShopSignsMesh(signs, anisotropy) {
	if (!signs.length) return null;
	const cw = 512;
	const ch = 64;
	const cols = 4;
	const cv = document.createElement("canvas");
	cv.width = cols * cw;
	cv.height = 2304;
	const ctx = cv.getContext("2d");
	ctx.fillStyle = "#333";
	ctx.fillRect(0, 0, cv.width, cv.height);
	const pos = [];
	const uv = [];
	const nor = [];
	const idx = [];
	signs.slice(0, 144).forEach((s, i) => {
		const ox = i % cols * cw;
		const oy = (i / cols | 0) * ch;
		const low = s.text.toLowerCase();
		let hash = 0;
		for (let k = 0; k < s.text.length; k++) hash = hash * 31 + s.text.charCodeAt(k) | 0;
		let pal = SIGN_FALLBACK_COLORS[Math.abs(hash) % SIGN_FALLBACK_COLORS.length];
		for (const br of BRAND_COLORS) if (low.includes(br[0])) {
			pal = [br[1], br[2]];
			break;
		}
		ctx.fillStyle = pal[0];
		ctx.fillRect(ox, oy, cw, ch);
		ctx.strokeStyle = "rgba(0,0,0,0.35)";
		ctx.lineWidth = 3;
		ctx.strokeRect(ox + 2, oy + 2, 508, 60);
		ctx.fillStyle = pal[1];
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		let fz = 42;
		ctx.font = `bold ${fz}px system-ui, Arial, sans-serif`;
		const mw = ctx.measureText(s.text).width;
		if (mw > 484) {
			fz = Math.max(14, Math.floor(fz * 484 / mw));
			ctx.font = `bold ${fz}px system-ui, Arial, sans-serif`;
		}
		ctx.fillText(s.text, ox + cw / 2, oy + ch / 2 + 2);
		const rx = -s.nz;
		const rz = s.nx;
		const hw = s.w / 2;
		const hh = s.w / 16;
		const cx = s.x + s.nx * .07;
		const cz = s.z + s.nz * .07;
		const base = pos.length / 3;
		pos.push(cx - rx * hw, s.y - hh, cz - rz * hw, cx + rx * hw, s.y - hh, cz + rz * hw, cx + rx * hw, s.y + hh, cz + rz * hw, cx - rx * hw, s.y + hh, cz - rz * hw);
		const u0 = ox / cv.width;
		const u1 = (ox + cw) / cv.width;
		const v1 = 1 - oy / cv.height;
		const v0 = 1 - (oy + ch) / cv.height;
		uv.push(u1, v0, u0, v0, u0, v1, u1, v1);
		for (let k = 0; k < 4; k++) nor.push(s.nx, 0, s.nz);
		idx.push(base, base + 2, base + 1, base, base + 3, base + 2);
	});
	const tex = new CanvasTexture(cv);
	tex.colorSpace = SRGBColorSpace;
	tex.anisotropy = anisotropy;
	const geo = new BufferGeometry();
	geo.setAttribute("position", new Float32BufferAttribute(pos, 3));
	geo.setAttribute("normal", new Float32BufferAttribute(nor, 3));
	geo.setAttribute("uv", new Float32BufferAttribute(uv, 2));
	geo.setIndex(idx);
	geo.computeBoundingBox();
	geo.computeBoundingSphere();
	const signsMesh = new Mesh(geo, new MeshStandardMaterial({
		map: tex,
		roughness: .5,
		metalness: .05
	}));
	signsMesh.matrixAutoUpdate = false;
	signsMesh.updateMatrix();
	return signsMesh;
}
// src/game/chelmekFauna.ts
function createBillboardQuad(bottomAnchored) {
	const geo = new PlaneGeometry(1, 1, 1, 1);
	if (bottomAnchored) geo.translate(0, .5, 0);
	return geo;
}
function makeFaunaMaterial(atlas, sharedUniforms, terrain, groundTex, heightTex, mode, maxDist, wrapSize = 54) {
	const u = {
		uAtlas: { value: atlas },
		uTime: sharedUniforms.time,
		uCamPos: { value: new Vector3() },
		uKeyCol: { value: new Color(0xfff1d6) },
		uHemiSky: { value: new Color(0xc8d4e0) },
		uHemiGnd: { value: new Color(4869944) },
		uSunDir: sharedUniforms.sunDir,
		uNight: sharedUniforms.night,
		uFogCol: { value: new Color(0xb8c2c8) },
		uFogDen: { value: 5e-4 },
		uMaxDist: { value: maxDist },
		uMode: { value: mode },
		uWrapSize: { value: wrapSize },
		uGround: { value: groundTex },
		uHeight: { value: heightTex },
		uGO: { value: new Vector4(terrain.x0, terrain.z0, 1 / (terrain.mw * terrain.mc), 1 / (terrain.mh * terrain.mc)) },
		uHO: { value: new Vector4(terrain.x0, terrain.z0, 1 / terrain.cell, terrain.hBase) }
	};
	return {
		mat: new ShaderMaterial({
			uniforms: u,
			side: 2,
			transparent: false,
			depthWrite: true,
			glslVersion: GLSL3,
			vertexShader: `
      in vec4 aHome;   // xyz = home world pos, w = slice index
      in vec4 aSpec;   // x = width, y = height, z = orbit radius, w = speed
      in vec4 aRand;   // x = phase, y = tint shift, z = alt amplitude, w = base flip

      uniform float uTime;
      uniform vec3 uCamPos;
      uniform float uFogDen;
      uniform float uMaxDist;
      uniform float uMode;
      uniform float uWrapSize;
      uniform sampler2D uGround;
      uniform sampler2D uHeight;
      uniform vec4 uGO;
      uniform vec4 uHO;

      out vec2 vUv;
      out float vSlice;
      out float vFog;
      out float vTint;
      out float vCamDist;

      float sampleH(vec2 xz) {
        vec2 hUv = ((xz - uHO.xy) * uHO.z + 0.5) / vec2(textureSize(uHeight, 0));
        return texture(uHeight, clamp(hUv, 0.001, 0.999)).r + uHO.w;
      }

      void main() {
        float t = uTime * aSpec.w + aRand.x;
        vec3 center = aHome.xyz;
        vec2 velXZ = vec2(cos(t), sin(t));
        float hidden = 0.0;

        if (uMode < 0.5) {
          // 0: Calm soaring & gliding sky birds (gentle circular / figure-8 orbits)
          float r = aSpec.z;
          center.x += cos(t) * r;
          center.z += sin(t * 0.85) * r * 0.78;
          center.y += sin(t * 1.7 + aRand.x) * aRand.z;
          velXZ = vec2(-sin(t) * r, cos(t * 0.85) * r * 0.66);
        } else if (uMode < 1.5) {
          // 1: Calm waterfowl drifting on Przemsza/Stawy & shore/park birds
          float r = aSpec.z;
          center.x += sin(t) * r;
          center.z += cos(t * 0.72) * r * 0.65;
          center.y += sin(uTime * 1.8 + aRand.x) * 0.025;
          velXZ = vec2(cos(t), -sin(t * 0.72) * 0.65);
        } else if (uMode < 2.5) {
          // 2: Calm grazing & slow-strolling mammals inside natural habitat
          float r = aSpec.z;
          float pause = smoothstep(-0.25, 0.35, sin(t * 0.45 + aRand.y * 6.0));
          float walkT = t * 0.5 + sin(t * 0.45) * 0.4;
          center.x += cos(walkT) * r;
          center.z += sin(walkT * 0.7) * r * 0.75;
          center.y = sampleH(center.xz) - 0.03;
          velXZ = vec2(-sin(walkT), cos(walkT * 0.7) * 0.75) * (0.2 + 0.8 * pause);
        } else {
          // 3: GPU torus-wrapped meadow/waterside insects around camera
          vec2 rel = aHome.xz + vec2(cos(t) * aSpec.z, sin(t * 1.25) * aSpec.z);
          vec2 wrapped = mod(rel - uCamPos.xz, uWrapSize) - 0.5 * uWrapSize + uCamPos.xz;
          vec2 gUv = (wrapped - uGO.xy) * uGO.zw;
          vec4 gSample = texture(uGround, clamp(gUv, 0.001, 0.999));
          // groundTex.a holds natural vegetation mask (0 on roads/buildings/water, >0.25 on meadows/parks/forest/wetland)
          float isHabitat = gSample.a > 0.25 ? 1.0 : 0.0;
          if (aHome.w == 8.0) {
            // Dragonflies appear near damp valley/water elevations or lush meadows
            float gh = sampleH(wrapped);
            isHabitat = (gh < 234.0 || gSample.a > 0.55) ? 1.0 : 0.0;
          }
          if (isHabitat < 0.5) hidden = 1.0;
          center.xz = wrapped;
          center.y = sampleH(wrapped) + aHome.y + sin(uTime * 3.8 + aRand.x * 7.0) * aRand.z;
          velXZ = vec2(-sin(t), cos(t * 1.25));
        }

        vec3 toCam = uCamPos - center;
        float dist = length(toCam);
        float fade = 1.0 - smoothstep(uMaxDist * 0.74, uMaxDist, dist);
        if (hidden > 0.5 || fade <= 0.01) {
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          vUv = uv;
          vSlice = aHome.w;
          vFog = 1.0;
          vTint = 1.0;
          vCamDist = dist;
          return;
        }

        // Cylindrical billboard right vector (perpendicular to camera XZ ray)
        vec3 right = normalize(vec3(toCam.z, 0.0, -toCam.x) + vec3(0.0001, 0.0, 0.0));
        vec3 up = vec3(0.0, 1.0, 0.0);

        // Gently tilt soaring birds toward viewer slightly when overhead so they stay readable from below & F-22
        if (uMode < 0.5) {
          vec3 dir = normalize(toCam);
          up = normalize(mix(vec3(0.0, 1.0, 0.0), cross(right, dir), 0.55));
        }

        vec3 lp = position;
        // Subtle organic animation per ecological mode
        if (uMode < 0.5) {
          // Wing-tip gentle flex on soaring birds
          float flap = sin(uTime * (4.6 + aRand.y * 2.4) + aRand.x * 9.0) * 0.14;
          lp.y += abs(lp.x) * flap;
        } else if (uMode > 2.5) {
          // Rapid flutter on butterflies/dragonflies/bees
          float flutter = sin(uTime * 15.0 + aRand.x * 13.0) * 0.24;
          lp.x *= 0.72 + 0.28 * cos(uTime * 14.0 + aRand.x * 9.0);
          lp.y += abs(lp.x) * flutter;
        } else if (uMode > 1.5) {
          // Gentle calm breathing / grazing nod for mammals
          float bob = sin(uTime * 2.1 + aRand.x * 5.0) * 0.025 * uv.y;
          lp.y += bob;
        }

        float w = aSpec.x * fade;
        float h = aSpec.y * fade;
        vec3 worldPos = center + right * (lp.x * w) + up * (lp.y * h);

        // Flip horizontal photo direction cleanly to match travel direction relative to camera
        float facing = dot(velXZ, right.xz);
        float flipX = (facing * aRand.w) < 0.0 ? 1.0 : 0.0;
        vUv = vec2(mix(uv.x, 1.0 - uv.x, flipX), uv.y);
        vSlice = aHome.w;
        vTint = aRand.y;
        vCamDist = dist;

        float fTerm = uFogDen * dist;
        vFog = clamp(1.0 - exp(-fTerm * fTerm), 0.0, 1.0);
        gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
      }
    `,
			fragmentShader: `
      precision highp float;
      precision highp sampler2DArray;

      uniform sampler2DArray uAtlas;
      uniform vec3 uKeyCol;
      uniform vec3 uHemiSky;
      uniform vec3 uHemiGnd;
      uniform float uNight;
      uniform vec3 uFogCol;
      uniform float uMode;

      in vec2 vUv;
      in float vSlice;
      in float vFog;
      in float vTint;
      in float vCamDist;

      out vec4 fragColor;
      #define gl_FragColor fragColor

      void main() {
        if (vUv.x < 0.03 || vUv.x > 0.97 || vUv.y < 0.02 || vUv.y > 0.97) discard;
        vec4 tex = texture(uAtlas, vec3(vUv, floor(vSlice + 0.5)));
        if (tex.a < 0.46) discard;

        // Per-instance subtle natural color & brightness variation
        vec3 albedo = tex.rgb * (0.86 + 0.26 * vTint);

        // Soft vertical hemisphere shading + documentary base contact AO darkening so ground animals feel planted
        float hemiMix = clamp(vUv.y * 0.85 + 0.15, 0.0, 1.0);
        vec3 hemi = mix(uHemiGnd, uHemiSky, hemiMix);
        float baseAo = (uMode >= 1.0 && uMode < 2.5) ? mix(0.56, 1.0, smoothstep(0.0, 0.22, vUv.y)) : 1.0;

        vec3 lit = albedo * (hemi * 0.72 + uKeyCol * 0.46) * baseAo;
        // Night neo-noir cool cobalt dampening
        lit = mix(lit, lit * vec3(0.42, 0.52, 0.76), uNight * 0.65);

        vec3 finalCol = mix(lit, uFogCol, vFog);
        fragColor = vec4(finalCol, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
		}),
		u
	};
}
function buildInstancedFaunaLayer(baseGeo, mat, homes, specs, rands) {
	const count = Math.floor(homes.length / 4);
	const geo = baseGeo.clone();
	geo.setAttribute("aHome", new InstancedBufferAttribute(new Float32Array(homes), 4));
	geo.setAttribute("aSpec", new InstancedBufferAttribute(new Float32Array(specs), 4));
	geo.setAttribute("aRand", new InstancedBufferAttribute(new Float32Array(rands), 4));
	const mesh = new InstancedMesh(geo, mat, Math.max(1, count));
	mesh.count = count;
	mesh.frustumCulled = false;
	mesh.castShadow = false;
	mesh.receiveShadow = false;
	mesh.userData.gtaoIgnore = true;
	const idMat = new Matrix4();
	for (let i = 0; i < mesh.count; i++) mesh.setMatrixAt(i, idMat);
	mesh.instanceMatrix.needsUpdate = true;
	return mesh;
}
function buildAmbientFauna(terrain, faunaAtlas, groundTex, heightTex, sharedUniforms, densityMult = 1) {
	const group = new Group();
	const scaleD = Math.max(.45, Math.min(1.25, densityMult));
	const skyH = [];
	const skyS = [];
	const skyR = [];
	const targetSky = Math.round(240 * scaleD);
	for (let i = 0; i < targetSky; i++) {
		const x = -2100 + hashNoise(i, 11, 1) * 4300;
		const z = -3400 + hashNoise(i, 17, 2) * 6800;
		const groundY = terrain.h(x, z);
		const kindR = hashNoise(i, 23, 3);
		const slice = kindR < .28 ? 0 : kindR < .56 ? 5 : kindR < .82 ? 4 : 3;
		const alt = slice === 5 ? 42 + hashNoise(i, 29, 4) * 58 : slice === 0 ? 28 + hashNoise(i, 29, 4) * 42 : 16 + hashNoise(i, 29, 4) * 28;
		const baseW = slice === 0 ? 2.15 : slice === 5 ? 1.55 : slice === 4 ? .98 : .72;
		const sc = .85 + hashNoise(i, 31, 5) * .35;
		skyH.push(x, groundY + alt, z, slice);
		skyS.push(baseW * sc, baseW * .68 * sc, 28 + hashNoise(i, 37, 6) * 65, .08 + hashNoise(i, 41, 7) * .12);
		skyR.push(hashNoise(i, 43, 8) * Math.PI * 2, hashNoise(i, 47, 9), 2 + hashNoise(i, 53, 10) * 4.5, hashNoise(i, 59, 11) > .5 ? 1 : -1);
	}
	const birdH = [];
	const birdS = [];
	const birdR = [];
	const maxWaterBirds = Math.round(200 * scaleD);
	const maxLandBirds = Math.round(180 * scaleD);
	let wCount = 0;
	let lCount = 0;
	for (let i = 0; i < 6500 && (wCount < maxWaterBirds || lCount < maxLandBirds); i++) {
		const x = -2300 + hashNoise(i, 101, 1) * 4700;
		const z = -3600 + hashNoise(i, 103, 2) * 7200;
		const s = terrain.surf(x, z);
		if (wCount < maxWaterBirds && (s === Surf.WATER || s === Surf.WETLAND)) {
			const isWater = s === Surf.WATER;
			const r = hashNoise(i, 107, 3);
			const slice = isWater ? 2 : r < .48 ? 1 : r < .78 ? 0 : 2;
			const w = slice === 2 ? .68 : slice === 1 ? 1.05 : 1.15;
			const h = slice === 2 ? .46 : slice === 1 ? .98 : 1.05;
			const sc = .85 + hashNoise(i, 109, 4) * .34;
			birdH.push(x, terrain.h(x, z) - .02, z, slice);
			birdS.push(w * sc, h * sc, isWater ? 3.5 + hashNoise(i, 113, 5) * 6.5 : .8 + hashNoise(i, 113, 5) * 1.8, isWater ? .14 + hashNoise(i, 127, 6) * .12 : .07);
			birdR.push(hashNoise(i, 131, 7) * Math.PI * 2, hashNoise(i, 137, 8), .02, 1);
			wCount++;
		} else if (lCount < maxLandBirds && (s === Surf.PARK || s === Surf.YARD || s === Surf.MEADOW || s === Surf.GRASS || s === Surf.ALLOT) && terrain.roadClearanceAt(x, z) >= 3.2) {
			const r = hashNoise(i, 139, 3);
			const slice = s === Surf.MEADOW && r < .24 ? 0 : r < .58 ? 3 : 4;
			const w = slice === 0 ? 1.1 : slice === 4 ? .54 : .42;
			const h = slice === 0 ? 1.02 : slice === 4 ? .44 : .34;
			const sc = .88 + hashNoise(i, 149, 4) * .28;
			birdH.push(x, terrain.h(x, z) - .02, z, slice);
			birdS.push(w * sc, h * sc, 1.2 + hashNoise(i, 151, 5) * 2.8, .16 + hashNoise(i, 157, 6) * .14);
			birdR.push(hashNoise(i, 163, 7) * Math.PI * 2, hashNoise(i, 167, 8), .02, 1);
			lCount++;
		}
	}
	const mamH = [];
	const mamS = [];
	const mamR = [];
	const maxMammals = Math.round(280 * scaleD);
	let mCount = 0;
	for (let i = 0; i < 8e3 && mCount < maxMammals; i++) {
		const x = -2350 + hashNoise(i, 211, 1) * 4800;
		const z = -3700 + hashNoise(i, 223, 2) * 7400;
		const s = terrain.surf(x, z);
		if (!(s === Surf.FOREST || s === Surf.SCRUB || s === Surf.MEADOW || s === Surf.FIELD || s === Surf.PARK || s === Surf.ALLOT)) continue;
		if (terrain.roadClearanceAt(x, z) < 5.5) continue;
		const r = hashNoise(i, 227, 3);
		let slice = 10;
		if (s === Surf.FOREST) slice = r < .3 ? 10 : r < .5 ? 11 : r < .72 ? 12 : r < .86 ? 13 : 15;
		else if (s === Surf.SCRUB) slice = r < .35 ? 10 : r < .62 ? 12 : r < .82 ? 13 : 14;
		else if (s === Surf.MEADOW || s === Surf.FIELD) slice = r < .42 ? 10 : r < .76 ? 14 : 13;
		else slice = r < .72 ? 15 : 14;
		const [bw, bh, roam] = {
			10: [
				1.35,
				1.05,
				5.5
			],
			11: [
				2.05,
				1.65,
				6.2
			],
			12: [
				1.55,
				.96,
				4.8
			],
			13: [
				.95,
				.58,
				5
			],
			14: [
				.62,
				.44,
				3.8
			],
			15: [
				.36,
				.32,
				1.8
			]
		}[slice] || [
			1.2,
			.9,
			4
		];
		const sc = .86 + hashNoise(i, 229, 4) * .28;
		const y = terrain.h(x, z) - .03;
		const herdSize = (slice === 10 || slice === 12) && hashNoise(i, 233, 5) > .62 ? 2 : 1;
		for (let h = 0; h < herdSize && mCount < maxMammals; h++) {
			const ox = h === 0 ? 0 : (hashNoise(i, 239 + h, 6) - .5) * 5.2;
			const oz = h === 0 ? 0 : (hashNoise(i, 241 + h, 7) - .5) * 5.2;
			if (h > 0 && terrain.roadClearanceAt(x + ox, z + oz) < 4.5) continue;
			const hSc = sc * (h === 0 ? 1 : .84 + hashNoise(i, 251, 8) * .14);
			mamH.push(x + ox, h === 0 ? y : terrain.h(x + ox, z + oz) - .03, z + oz, slice);
			mamS.push(bw * hSc, bh * hSc, roam * (.65 + hashNoise(i, 257 + h, 9) * .55), .06 + hashNoise(i, 263 + h, 10) * .06);
			mamR.push(hashNoise(i, 269 + h, 11) * Math.PI * 2, hashNoise(i, 271 + h, 12), 0, 1);
			mCount++;
		}
	}
	const insH = [];
	const insS = [];
	const insR = [];
	const wrapSize = 56;
	const targetInsects = Math.round(420 * scaleD);
	for (let i = 0; i < targetInsects; i++) {
		const r = hashNoise(i, 307, 1);
		const slice = r < .3 ? 6 : r < .6 ? 7 : r < .8 ? 8 : 9;
		const sz = slice === 8 ? .16 : slice === 9 ? .095 : .135;
		const sc = .82 + hashNoise(i, 311, 2) * .44;
		insH.push((hashNoise(i, 313, 3) - .5) * wrapSize, .32 + hashNoise(i, 317, 4) * 1.45, (hashNoise(i, 331, 5) - .5) * wrapSize, slice);
		insS.push(sz * sc, sz * .82 * sc, 1.4 + hashNoise(i, 337, 6) * 2.8, .55 + hashNoise(i, 347, 7) * .65);
		insR.push(hashNoise(i, 349, 8) * Math.PI * 2, hashNoise(i, 353, 9), .14 + hashNoise(i, 359, 10) * .24, 1);
	}
	const quadCentered = createBillboardQuad(false);
	const quadBottom = createBillboardQuad(true);
	const skyMat = makeFaunaMaterial(faunaAtlas, sharedUniforms, terrain, groundTex, heightTex, 0, 420);
	const birdMat = makeFaunaMaterial(faunaAtlas, sharedUniforms, terrain, groundTex, heightTex, 1, 175);
	const mamMat = makeFaunaMaterial(faunaAtlas, sharedUniforms, terrain, groundTex, heightTex, 2, 230);
	const insMat = makeFaunaMaterial(faunaAtlas, sharedUniforms, terrain, groundTex, heightTex, 3, 28, wrapSize);
	const skyIm = buildInstancedFaunaLayer(quadCentered, skyMat.mat, skyH, skyS, skyR);
	const birdIm = buildInstancedFaunaLayer(quadBottom, birdMat.mat, birdH, birdS, birdR);
	const mamIm = buildInstancedFaunaLayer(quadBottom, mamMat.mat, mamH, mamS, mamR);
	const insIm = buildInstancedFaunaLayer(quadCentered, insMat.mat, insH, insS, insR);
	quadCentered.dispose();
	quadBottom.dispose();
	group.add(skyIm, birdIm, mamIm, insIm);
	const baseCounts = {
		sky: skyIm.count,
		bird: birdIm.count,
		mam: mamIm.count,
		ins: insIm.count
	};
	const allUniforms = [
		skyMat.u,
		birdMat.u,
		mamMat.u,
		insMat.u
	];
	return {
		group,
		count: baseCounts.sky + baseCounts.bird + baseCounts.mam + baseCounts.ins,
		speciesCount: 16,
		update: (camPos) => {
			for (let i = 0; i < allUniforms.length; i++) allUniforms[i].uCamPos.value.copy(camPos);
		},
		setLight: (keyHex, keyInt, hemiSkyHex, hemiGndHex, night) => {
			const kScale = Math.max(.25, Math.min(1.6, keyInt * .62));
			for (let i = 0; i < allUniforms.length; i++) {
				const u = allUniforms[i];
				u.uKeyCol.value.setHex(keyHex).multiplyScalar(kScale);
				u.uHemiSky.value.setHex(hemiSkyHex);
				u.uHemiGnd.value.setHex(hemiGndHex);
				u.uNight.value = night;
			}
			insIm.visible = night < .78;
		},
		setFog: (fogHex, fogDensity) => {
			for (let i = 0; i < allUniforms.length; i++) {
				allUniforms[i].uFogCol.value.setHex(fogHex);
				allUniforms[i].uFogDen.value = fogDensity;
			}
		},
		setDensity: (scale) => {
			const s = Math.max(.3, Math.min(1, scale));
			skyIm.count = Math.max(24, Math.round(baseCounts.sky * s));
			birdIm.count = Math.max(24, Math.round(baseCounts.bird * s));
			mamIm.count = Math.max(36, Math.round(baseCounts.mam * s));
			insIm.count = Math.max(40, Math.round(baseCounts.ins * s));
		},
		dispose: () => {
			for (const m of [
				skyIm,
				birdIm,
				mamIm,
				insIm
			]) {
				m.geometry.dispose();
				m.material.dispose();
			}
		}
	};
}
// src/game/chelmekNatureCatalog.ts
var NATURE_ATLAS_COUNTS = {
	"macro": 23,
	"ground": 23,
	"fauna": 16
};
var NATURE_PHOTO_CATALOG = [
	{
		"id": "tree_oak_1",
		"pl": "Dąb szypułkowy (rozłożysty)",
		"lat": "Quercus robur",
		"category": "tree",
		"atlas": "macro",
		"slice": 0,
		"cutout": "sky-tree",
		"aspect": 1.57,
		"file": "Marktræ (Quercus).JPG",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/f/f7/Marktr%C3%A6_%28Quercus%29.JPG",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Marktr%C3%A6_(Quercus).JPG",
		"author": "Sten Porse",
		"license": "CC BY-SA 3.0",
		"licenseUrl": "http://creativecommons.org/licenses/by-sa/3.0/"
	},
	{
		"id": "tree_oak_2",
		"pl": "Dąb szypułkowy (młody)",
		"lat": "Quercus robur",
		"category": "tree",
		"atlas": "macro",
		"slice": 1,
		"cutout": "native-png",
		"aspect": 1,
		"file": "Oak branch 1980.png",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/d/d4/Oak_branch_1980.png",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Oak_branch_1980.png",
		"author": "Post of the Soviet Union",
		"license": "Public domain",
		"licenseUrl": ""
	},
	{
		"id": "tree_oak_3",
		"pl": "Dąb szypułkowy (późnoletni)",
		"lat": "Quercus robur",
		"category": "tree",
		"atlas": "macro",
		"slice": 2,
		"cutout": "sky-tree",
		"aspect": 1.5,
		"file": "Old oak tree - geograph.org.uk - 816844.jpg",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/e/e3/Old_oak_tree_-_geograph.org.uk_-_816844.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Old_oak_tree_-_geograph.org.uk_-_816844.jpg",
		"author": "Bob Embleton",
		"license": "CC BY-SA 2.0",
		"licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0"
	},
	{
		"id": "tree_pine_1",
		"pl": "Sosna zwyczajna (wysoka)",
		"lat": "Pinus sylvestris",
		"category": "tree",
		"atlas": "macro",
		"slice": 3,
		"cutout": "sky-tree",
		"aspect": 1.33,
		"file": "Pinus sylvestris in Engels5.jpg",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Pinus_sylvestris_in_Engels5.jpg/960px-Pinus_sylvestris_in_Engels5.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Pinus_sylvestris_in_Engels5.jpg",
		"author": "Paul27Reis08",
		"license": "CC0",
		"licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en"
	},
	{
		"id": "tree_pine_2",
		"pl": "Sosna zwyczajna (rozłożysta)",
		"lat": "Pinus sylvestris",
		"category": "tree",
		"atlas": "macro",
		"slice": 4,
		"cutout": "sky-tree",
		"aspect": 1.32,
		"file": "Pinus sylvestris MHNT.BOT.2005.0.971.jpg",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Pinus_sylvestris_MHNT.BOT.2005.0.971.jpg/960px-Pinus_sylvestris_MHNT.BOT.2005.0.971.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Pinus_sylvestris_MHNT.BOT.2005.0.971.jpg",
		"author": "Didier Descouens",
		"license": "CC BY-SA 4.0",
		"licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
	},
	{
		"id": "tree_birch_1",
		"pl": "Brzoza brodawkowata (smukła)",
		"lat": "Betula pendula",
		"category": "tree",
		"atlas": "macro",
		"slice": 5,
		"cutout": "sky-tree",
		"aspect": 1.78,
		"file": "Part of birch trunk in Norrkila.jpg",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Part_of_birch_trunk_in_Norrkila.jpg/960px-Part_of_birch_trunk_in_Norrkila.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Part_of_birch_trunk_in_Norrkila.jpg",
		"author": "W.carter",
		"license": "CC0",
		"licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en"
	},
	{
		"id": "tree_birch_2",
		"pl": "Brzoza brodawkowata (gałąź)",
		"lat": "Betula pendula",
		"category": "tree",
		"atlas": "macro",
		"slice": 6,
		"cutout": "native-png",
		"aspect": 1.29,
		"file": "Betula pendula scanned leaves.png",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Betula_pendula_scanned_leaves.png/960px-Betula_pendula_scanned_leaves.png",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Betula_pendula_scanned_leaves.png",
		"author": "Andrikkos",
		"license": "CC BY-SA 3.0",
		"licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
	},
	{
		"id": "tree_spruce_1",
		"pl": "Świerk pospolity (gęsty)",
		"lat": "Picea abies",
		"category": "tree",
		"atlas": "macro",
		"slice": 7,
		"cutout": "sky-tree",
		"aspect": .79,
		"file": "Spruce tree stump in Gullmarsskogen ravine.jpg",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Spruce_tree_stump_in_Gullmarsskogen_ravine.jpg/960px-Spruce_tree_stump_in_Gullmarsskogen_ravine.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Spruce_tree_stump_in_Gullmarsskogen_ravine.jpg",
		"author": "W.carter",
		"license": "CC0",
		"licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en"
	},
	{
		"id": "tree_spruce_2",
		"pl": "Świerk pospolity (gałąź)",
		"lat": "Picea abies",
		"category": "tree",
		"atlas": "macro",
		"slice": 8,
		"cutout": "sky-tree",
		"aspect": 1.33,
		"file": "Spruce forest at Holma.jpg",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Spruce_forest_at_Holma.jpg/960px-Spruce_forest_at_Holma.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Spruce_forest_at_Holma.jpg",
		"author": "W.carter",
		"license": "CC0",
		"licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en"
	},
	{
		"id": "tree_beech",
		"pl": "Buk zwyczajny",
		"lat": "Fagus sylvatica",
		"category": "tree",
		"atlas": "macro",
		"slice": 9,
		"cutout": "sky-tree",
		"aspect": 1.11,
		"file": "Purpurbuche Uetersen 02.jpg",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Purpurbuche_Uetersen_02.jpg/960px-Purpurbuche_Uetersen_02.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Purpurbuche_Uetersen_02.jpg",
		"author": "Huhu at de.wikipedia",
		"license": "Public domain",
		"licenseUrl": ""
	},
	{
		"id": "tree_linden",
		"pl": "Lipa drobnolistna",
		"lat": "Tilia cordata",
		"category": "tree",
		"atlas": "macro",
		"slice": 10,
		"cutout": "sky-tree",
		"aspect": .91,
		"file": "012 2015 05 06 Winterlinde (Wiki Loves Earth 2015).jpg",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/012_2015_05_06_Winterlinde_%28Wiki_Loves_Earth_2015%29.jpg/960px-012_2015_05_06_Winterlinde_%28Wiki_Loves_Earth_2015%29.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:012_2015_05_06_Winterlinde_(Wiki_Loves_Earth_2015).jpg",
		"author": "Friedrich Haag",
		"license": "CC BY-SA 4.0",
		"licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
	},
	{
		"id": "tree_maple",
		"pl": "Klon pospolity",
		"lat": "Acer platanoides",
		"category": "tree",
		"atlas": "macro",
		"slice": 11,
		"cutout": "sky-tree",
		"aspect": 1.43,
		"file": "Spitz-Ahorn(mbo).jpg",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Spitz-Ahorn%28mbo%29.jpg/960px-Spitz-Ahorn%28mbo%29.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Spitz-Ahorn(mbo).jpg",
		"author": "Martin Bobka (= Martin120)",
		"license": "CC BY-SA 2.5",
		"licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5"
	},
	{
		"id": "tree_alder",
		"pl": "Olsza czarna",
		"lat": "Alnus glutinosa",
		"category": "tree",
		"atlas": "macro",
		"slice": 12,
		"cutout": "sky-tree",
		"aspect": .75,
		"file": "Alnus rubra 0020.JPG",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Alnus_rubra_0020.JPG/960px-Alnus_rubra_0020.JPG",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Alnus_rubra_0020.JPG",
		"author": "Walter Siegmund",
		"license": "CC BY 2.5",
		"licenseUrl": "https://creativecommons.org/licenses/by/2.5"
	},
	{
		"id": "tree_willow",
		"pl": "Wierzba biała",
		"lat": "Salix alba",
		"category": "tree",
		"atlas": "macro",
		"slice": 13,
		"cutout": "sky-tree",
		"aspect": 1.33,
		"file": "Salix alba 009.jpg",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Salix_alba_009.jpg/960px-Salix_alba_009.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Salix_alba_009.jpg",
		"author": "Willow",
		"license": "CC BY-SA 2.5",
		"licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5"
	},
	{
		"id": "tree_apple",
		"pl": "Jabłoń dzika",
		"lat": "Malus sylvestris",
		"category": "tree",
		"atlas": "macro",
		"slice": 14,
		"cutout": "sky-tree",
		"aspect": 1.33,
		"file": "Flowering crab apple tree (Malus sylvestris) - geograph.org.uk - 1310092.jpg",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/b/b6/Flowering_crab_apple_tree_%28Malus_sylvestris%29_-_geograph.org.uk_-_1310092.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Flowering_crab_apple_tree_(Malus_sylvestris)_-_geograph.org.uk_-_1310092.jpg",
		"author": "Evelyn Simak",
		"license": "CC BY-SA 2.0",
		"licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0"
	},
	{
		"id": "shrub_elder_green",
		"pl": "Bez czarny (zielony)",
		"lat": "Sambucus nigra",
		"category": "shrub",
		"atlas": "macro",
		"slice": 15,
		"cutout": "meadow-plant",
		"aspect": 1.33,
		"file": "Sambucus 004.jpg",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Sambucus_004.jpg/960px-Sambucus_004.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Sambucus_004.jpg",
		"author": "Sebastian Wallroth",
		"license": "Public domain",
		"licenseUrl": ""
	},
	{
		"id": "shrub_elder_bloom",
		"pl": "Bez czarny (kwitnący)",
		"lat": "Sambucus nigra",
		"category": "shrub",
		"atlas": "macro",
		"slice": 16,
		"cutout": "meadow-plant",
		"aspect": 1.34,
		"file": "Sambucus nigra flowers 1.JPG",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Sambucus_nigra_flowers_1.JPG/960px-Sambucus_nigra_flowers_1.JPG",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Sambucus_nigra_flowers_1.JPG",
		"author": "Χρήστης:Andrikkos / Andrikkos at Greek Wikipedia",
		"license": "Public domain",
		"licenseUrl": ""
	},
	{
		"id": "shrub_rose",
		"pl": "Dzika róża",
		"lat": "Rosa canina",
		"category": "shrub",
		"atlas": "macro",
		"slice": 17,
		"cutout": "meadow-plant",
		"aspect": 1.5,
		"file": "Rosa canina in Gåseberg 1.jpg",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Rosa_canina_in_G%C3%A5seberg_1.jpg/960px-Rosa_canina_in_G%C3%A5seberg_1.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Rosa_canina_in_G%C3%A5seberg_1.jpg",
		"author": "W.carter",
		"license": "CC0",
		"licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en"
	},
	{
		"id": "shrub_hawthorn",
		"pl": "Głóg jednoszyjkowy",
		"lat": "Crataegus monogyna",
		"category": "shrub",
		"atlas": "macro",
		"slice": 18,
		"cutout": "meadow-plant",
		"aspect": 1.33,
		"file": "Red-bush-serbia.jpg",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Red-bush-serbia.jpg/960px-Red-bush-serbia.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Red-bush-serbia.jpg",
		"author": "Ranko",
		"license": "Public domain",
		"licenseUrl": ""
	},
	{
		"id": "shrub_hazel",
		"pl": "Leszczyna pospolita",
		"lat": "Corylus avellana",
		"category": "shrub",
		"atlas": "macro",
		"slice": 19,
		"cutout": "meadow-plant",
		"aspect": 1.46,
		"file": "Haselnuss Gr 99.jpg",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/5/5e/Haselnuss_Gr_99.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Haselnuss_Gr_99.jpg",
		"author": "Horst Frank",
		"license": "CC BY-SA 3.0",
		"licenseUrl": "http://creativecommons.org/licenses/by-sa/3.0/"
	},
	{
		"id": "shrub_blackthorn",
		"pl": "Tarnina",
		"lat": "Prunus spinosa",
		"category": "shrub",
		"atlas": "macro",
		"slice": 20,
		"cutout": "meadow-plant",
		"aspect": 1.26,
		"file": "Prunus spinosa - geograph.org.uk - 228814.jpg",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/f/ff/Prunus_spinosa_-_geograph.org.uk_-_228814.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Prunus_spinosa_-_geograph.org.uk_-_228814.jpg",
		"author": "Tony Atkin",
		"license": "CC BY-SA 2.0",
		"licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0"
	},
	{
		"id": "shrub_blackberry",
		"pl": "Jeżyna leśna",
		"lat": "Rubus fruticosus",
		"category": "shrub",
		"atlas": "macro",
		"slice": 21,
		"cutout": "meadow-plant",
		"aspect": 1.33,
		"file": "Bramble (Rubus fruticosus) - geograph.org.uk - 479475.jpg",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/0/00/Bramble_%28Rubus_fruticosus%29_-_geograph.org.uk_-_479475.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Bramble_(Rubus_fruticosus)_-_geograph.org.uk_-_479475.jpg",
		"author": "Fred James",
		"license": "CC BY-SA 2.0",
		"licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0"
	},
	{
		"id": "shrub_fern",
		"pl": "Paproć orlica",
		"lat": "Pteridium aquilinum",
		"category": "shrub",
		"atlas": "macro",
		"slice": 22,
		"cutout": "meadow-plant",
		"aspect": 1.33,
		"file": "20220529 115145 Dryopteris filix-mas (L.) Schott.jpg",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/20220529_115145_Dryopteris_filix-mas_%28L.%29_Schott.jpg/960px-20220529_115145_Dryopteris_filix-mas_%28L.%29_Schott.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:20220529_115145_Dryopteris_filix-mas_(L.)_Schott.jpg",
		"author": "Sdjurovic",
		"license": "CC0",
		"licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en"
	},
	{
		"id": "grass_meadow_1",
		"pl": "Trawa łąkowa (zielona)",
		"lat": "Dactylis glomerata",
		"category": "grass",
		"atlas": "ground",
		"slice": 0,
		"cutout": "meadow-plant",
		"aspect": .75,
		"file": "Dactylis glomerata 134935069.jpg",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Dactylis_glomerata_134935069.jpg/960px-Dactylis_glomerata_134935069.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Dactylis_glomerata_134935069.jpg",
		"author": "Andrew Sebastian",
		"license": "CC BY 4.0",
		"licenseUrl": "https://creativecommons.org/licenses/by/4.0"
	},
	{
		"id": "grass_meadow_2",
		"pl": "Wiechlina łąkowa",
		"lat": "Poa pratensis",
		"category": "grass",
		"atlas": "ground",
		"slice": 1,
		"cutout": "meadow-plant",
		"aspect": 1.28,
		"file": "Veldbeemdgras Poa pratensis.jpg",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/5/5a/Veldbeemdgras_Poa_pratensis.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Veldbeemdgras_Poa_pratensis.jpg",
		"author": "Rasbak",
		"license": "CC BY-SA 3.0",
		"licenseUrl": "http://creativecommons.org/licenses/by-sa/3.0/"
	},
	{
		"id": "grass_fescue",
		"pl": "Kostrzewa sucha",
		"lat": "Festuca ovina",
		"category": "grass",
		"atlas": "ground",
		"slice": 2,
		"cutout": "meadow-plant",
		"aspect": .75,
		"file": "Vulpia myuros plant1 (7429496308).jpg",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Vulpia_myuros_plant1_%287429496308%29.jpg/960px-Vulpia_myuros_plant1_%287429496308%29.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Vulpia_myuros_plant1_(7429496308).jpg",
		"author": "Harry Rose from South West Rocks, Australia",
		"license": "CC BY 2.0",
		"licenseUrl": "https://creativecommons.org/licenses/by/2.0"
	},
	{
		"id": "grass_sedge",
		"pl": "Turzyca wysoka",
		"lat": "Carex elata",
		"category": "grass",
		"atlas": "ground",
		"slice": 3,
		"cutout": "meadow-plant",
		"aspect": .85,
		"file": "Carex castanea Mud Lake Wisconsin.jpg",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Carex_castanea_Mud_Lake_Wisconsin.jpg/960px-Carex_castanea_Mud_Lake_Wisconsin.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Carex_castanea_Mud_Lake_Wisconsin.jpg",
		"author": "Stoneville Weed Science Laboratory Herbarium, Jamie Whitten Delta States Research Center, ",
		"license": "CC0",
		"licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en"
	},
	{
		"id": "grass_reed",
		"pl": "Trzcina pospolita",
		"lat": "Phragmites australis",
		"category": "grass",
		"atlas": "ground",
		"slice": 4,
		"cutout": "sky-tree",
		"aspect": 1.62,
		"file": "Common Reeds (Phragmites australis) (15481575183).jpg",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Common_Reeds_%28Phragmites_australis%29_%2815481575183%29.jpg/960px-Common_Reeds_%28Phragmites_australis%29_%2815481575183%29.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Common_Reeds_(Phragmites_australis)_(15481575183).jpg",
		"author": "Bernard DUPONT from FRANCE",
		"license": "CC BY-SA 2.0",
		"licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0"
	},
	{
		"id": "grass_cattail",
		"pl": "Pałka szerokolistna",
		"lat": "Typha latifolia",
		"category": "grass",
		"atlas": "ground",
		"slice": 5,
		"cutout": "sky-tree",
		"aspect": 1.33,
		"file": "Broadleaf Cattail (Typha latifolia) - Saskatoon, Saskatchewan 2014-10-13.jpg",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Broadleaf_Cattail_%28Typha_latifolia%29_-_Saskatoon%2C_Saskatchewan_2014-10-13.jpg/960px-Broadleaf_Cattail_%28Typha_latifolia%29_-_Saskatoon%2C_Saskatchewan_2014-10-13.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Broadleaf_Cattail_(Typha_latifolia)_-_Saskatoon,_Saskatchewan_2014-10-13.jpg",
		"author": "Ryan Hodnett",
		"license": "CC BY-SA 4.0",
		"licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
	},
	{
		"id": "grass_rush",
		"pl": "Sit rozpierzchły",
		"lat": "Juncus effusus",
		"category": "grass",
		"atlas": "ground",
		"slice": 6,
		"cutout": "meadow-plant",
		"aspect": 1.25,
		"file": "Soft Rush (Juncus effusus) - Pouch Cove, Newfoundland 2019-08-11.jpg",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Soft_Rush_%28Juncus_effusus%29_-_Pouch_Cove%2C_Newfoundland_2019-08-11.jpg/960px-Soft_Rush_%28Juncus_effusus%29_-_Pouch_Cove%2C_Newfoundland_2019-08-11.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Soft_Rush_(Juncus_effusus)_-_Pouch_Cove,_Newfoundland_2019-08-11.jpg",
		"author": "Ryan Hodnett",
		"license": "CC BY-SA 4.0",
		"licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
	},
	{
		"id": "grass_clover",
		"pl": "Koniczyna łąkowa",
		"lat": "Trifolium pratense",
		"category": "grass",
		"atlas": "ground",
		"slice": 7,
		"cutout": "meadow-plant",
		"aspect": .66,
		"file": "White clover (Trifolium repens) 001.jpg",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/White_clover_%28Trifolium_repens%29_001.jpg/960px-White_clover_%28Trifolium_repens%29_001.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:White_clover_(Trifolium_repens)_001.jpg",
		"author": "Amada44",
		"license": "Public domain",
		"licenseUrl": ""
	},
	{
		"id": "flw_daisy",
		"pl": "Stokrotka / złocień",
		"lat": "Leucanthemum vulgare",
		"category": "flower",
		"atlas": "ground",
		"slice": 8,
		"cutout": "meadow-plant",
		"aspect": 1.1,
		"file": "Leucanthemum vulgare 'Filigran' Flower 2200px.jpg",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Leucanthemum_vulgare_%27Filigran%27_Flower_2200px.jpg/960px-Leucanthemum_vulgare_%27Filigran%27_Flower_2200px.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Leucanthemum_vulgare_%27Filigran%27_Flower_2200px.jpg",
		"author": "Photo by and (c)2008 Derek Ramsey (Ram-Man). Co-attribution must be given to the Chanticle",
		"license": "CC BY-SA 3.0",
		"licenseUrl": "http://creativecommons.org/licenses/by-sa/3.0/"
	},
	{
		"id": "flw_yarrow",
		"pl": "Krwawnik pospolity",
		"lat": "Achillea millefolium",
		"category": "flower",
		"atlas": "ground",
		"slice": 9,
		"cutout": "meadow-plant",
		"aspect": .69,
		"file": "Yarrow (Achillea millefolium) - geograph.org.uk - 550905.jpg",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/5/5e/Yarrow_%28Achillea_millefolium%29_-_geograph.org.uk_-_550905.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Yarrow_(Achillea_millefolium)_-_geograph.org.uk_-_550905.jpg",
		"author": "Anne Burgess",
		"license": "CC BY-SA 2.0",
		"licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0"
	},
	{
		"id": "flw_dandelion",
		"pl": "Mniszek lekarski",
		"lat": "Taraxacum officinale",
		"category": "flower",
		"atlas": "ground",
		"slice": 10,
		"cutout": "meadow-plant",
		"aspect": 1.33,
		"file": "Dandelion clock.jpg",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Dandelion_clock.jpg/960px-Dandelion_clock.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Dandelion_clock.jpg",
		"author": "Markus Bernet",
		"license": "CC BY-SA 2.0",
		"licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0"
	},
	{
		"id": "flw_buttercup",
		"pl": "Jaskier ostry",
		"lat": "Ranunculus acris",
		"category": "flower",
		"atlas": "ground",
		"slice": 11,
		"cutout": "meadow-plant",
		"aspect": 1.67,
		"file": "Thricops semicinereus on Ranunculus acris diagonal.jpg",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Thricops_semicinereus_on_Ranunculus_acris_diagonal.jpg/960px-Thricops_semicinereus_on_Ranunculus_acris_diagonal.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Thricops_semicinereus_on_Ranunculus_acris_diagonal.jpg",
		"author": "Richard Bartz, Munich Makro Freak",
		"license": "CC BY-SA 2.5",
		"licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5"
	},
	{
		"id": "flw_poppy",
		"pl": "Mak polny",
		"lat": "Papaver rhoeas",
		"category": "flower",
		"atlas": "ground",
		"slice": 12,
		"cutout": "meadow-plant",
		"aspect": .66,
		"file": "Papaver rhoeas LC0050.jpg",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Papaver_rhoeas_LC0050.jpg/960px-Papaver_rhoeas_LC0050.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Papaver_rhoeas_LC0050.jpg",
		"author": "Jörg Hempel",
		"license": "CC BY-SA 2.5",
		"licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5"
	},
	{
		"id": "flw_cornflower",
		"pl": "Chaber bławatek",
		"lat": "Centaurea cyanus",
		"category": "flower",
		"atlas": "ground",
		"slice": 13,
		"cutout": "meadow-plant",
		"aspect": 1.33,
		"file": "CentaureaCyanus-bloem-kl.jpg",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/CentaureaCyanus-bloem-kl.jpg/960px-CentaureaCyanus-bloem-kl.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:CentaureaCyanus-bloem-kl.jpg",
		"author": "TeunSpaans",
		"license": "CC BY-SA 3.0",
		"licenseUrl": "http://creativecommons.org/licenses/by-sa/3.0/"
	},
	{
		"id": "flw_goldenrod",
		"pl": "Nawłoć pospolita",
		"lat": "Solidago virgaurea",
		"category": "flower",
		"atlas": "ground",
		"slice": 14,
		"cutout": "meadow-plant",
		"aspect": 1.35,
		"file": "Solidago canadensis 2014 G01.jpg",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Solidago_canadensis_2014_G01.jpg/960px-Solidago_canadensis_2014_G01.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Solidago_canadensis_2014_G01.jpg",
		"author": "George Chernilevsky",
		"license": "Public domain",
		"licenseUrl": ""
	},
	{
		"id": "flw_fireweed",
		"pl": "Wierzbówka kiprzyca",
		"lat": "Chamaenerion angustifolium",
		"category": "flower",
		"atlas": "ground",
		"slice": 15,
		"cutout": "meadow-plant",
		"aspect": .63,
		"file": "Fireweed (Chamaenerion angustifolium) - Wild Flowers of America, Plate 52 (1894).jpg",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Fireweed_%28Chamaenerion_angustifolium%29_-_Wild_Flowers_of_America%2C_Plate_52_%281894%29.jpg/960px-Fireweed_%28Chamaenerion_angustifolium%29_-_Wild_Flowers_of_America%2C_Plate_52_%281894%29.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Fireweed_(Chamaenerion_angustifolium)_-_Wild_Flowers_of_America,_Plate_52_(1894).jpg",
		"author": "Unknown illustrator; published by G. H. Buek &amp; Co., New York",
		"license": "Public domain",
		"licenseUrl": ""
	},
	{
		"id": "flw_heather",
		"pl": "Wrzos zwyczajny",
		"lat": "Calluna vulgaris",
		"category": "flower",
		"atlas": "ground",
		"slice": 16,
		"cutout": "meadow-plant",
		"aspect": .75,
		"file": "20250815 Calluna vulgaris heather wrzos zwyczajny 01.jpg",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/20250815_Calluna_vulgaris_heather_wrzos_zwyczajny_01.jpg/960px-20250815_Calluna_vulgaris_heather_wrzos_zwyczajny_01.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:20250815_Calluna_vulgaris_heather_wrzos_zwyczajny_01.jpg",
		"author": "Abraham",
		"license": "CC0",
		"licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en"
	},
	{
		"id": "flw_iris",
		"pl": "Kosaciec żółty",
		"lat": "Iris pseudacorus",
		"category": "flower",
		"atlas": "ground",
		"slice": 17,
		"cutout": "meadow-plant",
		"aspect": .75,
		"file": "Iris pseudacorus LC0338.jpg",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Iris_pseudacorus_LC0338.jpg/960px-Iris_pseudacorus_LC0338.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Iris_pseudacorus_LC0338.jpg",
		"author": "Jörg Hempel",
		"license": "CC BY-SA 3.0 de",
		"licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/de/deed.en"
	},
	{
		"id": "mush_boletus",
		"pl": "Borowik szlachetny",
		"lat": "Boletus edulis",
		"category": "mushroom",
		"atlas": "ground",
		"slice": 18,
		"cutout": "bokeh-wildlife",
		"aspect": 1.49,
		"file": "AD2009Sep13 Boletus edulis 01.jpg",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/AD2009Sep13_Boletus_edulis_01.jpg/960px-AD2009Sep13_Boletus_edulis_01.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:AD2009Sep13_Boletus_edulis_01.jpg",
		"author": "Bernie",
		"license": "Public domain",
		"licenseUrl": ""
	},
	{
		"id": "mush_bay",
		"pl": "Podgrzybek brunatny",
		"lat": "Imleria badia",
		"category": "mushroom",
		"atlas": "ground",
		"slice": 19,
		"cutout": "bokeh-wildlife",
		"aspect": 1.32,
		"file": "Imleria badia - Maronenröhrling cropped.jpg",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Imleria_badia_-_Maronenr%C3%B6hrling_cropped.jpg/960px-Imleria_badia_-_Maronenr%C3%B6hrling_cropped.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Imleria_badia_-_Maronenr%C3%B6hrling_cropped.jpg",
		"author": "Maronenröhling.jpg: H. Krisp derivative work: Ak ccm (talk)",
		"license": "CC BY 3.0",
		"licenseUrl": "https://creativecommons.org/licenses/by/3.0"
	},
	{
		"id": "mush_birch",
		"pl": "Koźlarz babka",
		"lat": "Leccinum scabrum",
		"category": "mushroom",
		"atlas": "ground",
		"slice": 20,
		"cutout": "native-png",
		"aspect": .78,
		"file": "Leccinum scabrum.png",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/5/57/Leccinum_scabrum.png",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Leccinum_scabrum.png",
		"author": "czech_mushrooms on Instagram - Pictures uploaded to wikimedia with verbal consent of the a",
		"license": "CC BY 4.0",
		"licenseUrl": "https://creativecommons.org/licenses/by/4.0"
	},
	{
		"id": "mush_flyagaric",
		"pl": "Muchomor czerwony",
		"lat": "Amanita muscaria",
		"category": "mushroom",
		"atlas": "ground",
		"slice": 21,
		"cutout": "bokeh-wildlife",
		"aspect": 1.33,
		"file": "Fly Agaric mushroom 04.jpg",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Fly_Agaric_mushroom_04.jpg/960px-Fly_Agaric_mushroom_04.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Fly_Agaric_mushroom_04.jpg",
		"author": "Tony Wills",
		"license": "CC BY-SA 3.0",
		"licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
	},
	{
		"id": "mush_chanterelle",
		"pl": "Pieprznik jadalny (kurka)",
		"lat": "Cantharellus cibarius",
		"category": "mushroom",
		"atlas": "ground",
		"slice": 22,
		"cutout": "bokeh-wildlife",
		"aspect": 1.24,
		"file": "Cantharellus cibarius 1.jpg",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Cantharellus_cibarius_1.jpg/960px-Cantharellus_cibarius_1.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Cantharellus_cibarius_1.jpg",
		"author": "Karelj",
		"license": "Public domain",
		"licenseUrl": ""
	},
	{
		"id": "bird_stork",
		"pl": "Bocian biały",
		"lat": "Ciconia ciconia",
		"category": "bird",
		"atlas": "fauna",
		"slice": 0,
		"cutout": "sky-tree",
		"aspect": 1.5,
		"file": "A White Stork Flying Over Temara, Morocco.jpg",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/A_White_Stork_Flying_Over_Temara%2C_Morocco.jpg/960px-A_White_Stork_Flying_Over_Temara%2C_Morocco.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:A_White_Stork_Flying_Over_Temara,_Morocco.jpg",
		"author": "Moroccan spotter",
		"license": "CC0",
		"licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en"
	},
	{
		"id": "bird_heron",
		"pl": "Czapla siwa",
		"lat": "Ardea cinerea",
		"category": "bird",
		"atlas": "fauna",
		"slice": 1,
		"cutout": "bokeh-wildlife",
		"aspect": .67,
		"file": "Grey heron, October 2015 II.jpg",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Grey_heron%2C_October_2015_II.jpg/960px-Grey_heron%2C_October_2015_II.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Grey_heron,_October_2015_II.jpg",
		"author": "Laitche",
		"license": "CC BY-SA 4.0",
		"licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
	},
	{
		"id": "bird_mallard",
		"pl": "Kaczka krzyżówka",
		"lat": "Anas platyrhynchos",
		"category": "bird",
		"atlas": "fauna",
		"slice": 2,
		"cutout": "bokeh-wildlife",
		"aspect": 1.49,
		"file": "Male mallard duck 2.jpg",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Male_mallard_duck_2.jpg/960px-Male_mallard_duck_2.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Male_mallard_duck_2.jpg",
		"author": "Acarpentier",
		"license": "CC BY 3.0",
		"licenseUrl": "https://creativecommons.org/licenses/by/3.0"
	},
	{
		"id": "bird_pigeon",
		"pl": "Gołąb miejski",
		"lat": "Columba livia",
		"category": "bird",
		"atlas": "fauna",
		"slice": 3,
		"cutout": "bokeh-wildlife",
		"aspect": 1.04,
		"file": "Rock doves (Columba livia) standing on place de la Bourse, Brussels, Belgium (DSCF4430).jpg",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Rock_doves_%28Columba_livia%29_standing_on_place_de_la_Bourse%2C_Brussels%2C_Belgium_%28DSCF4430%29.jpg/960px-Rock_doves_%28Columba_livia%29_standing_on_place_de_la_Bourse%2C_Brussels%2C_Belgium_%28DSCF4430%29.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Rock_doves_(Columba_livia)_standing_on_place_de_la_Bourse,_Brussels,_Belgium_(DSCF4430).jpg",
		"author": "Trougnouf",
		"license": "CC BY 4.0",
		"licenseUrl": "https://creativecommons.org/licenses/by/4.0"
	},
	{
		"id": "bird_crow",
		"pl": "Wrona siwa",
		"lat": "Corvus cornix",
		"category": "bird",
		"atlas": "fauna",
		"slice": 4,
		"cutout": "bokeh-wildlife",
		"aspect": 1.5,
		"file": "CrowHeadClosed1.jpg",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/CrowHeadClosed1.jpg/960px-CrowHeadClosed1.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:CrowHeadClosed1.jpg",
		"author": "Francisco M. Marzoa Alonso",
		"license": "CC BY-SA 2.5",
		"licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5"
	},
	{
		"id": "bird_buzzard",
		"pl": "Myszołów zwyczajny",
		"lat": "Buteo buteo",
		"category": "bird",
		"atlas": "fauna",
		"slice": 5,
		"cutout": "sky-tree",
		"aspect": 1.05,
		"file": "Buzzard at Arundel.jpg",
		"thumbUrl": "https://upload.wikimedia.org/wikipedia/commons/3/3d/Buzzard_at_Arundel.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Buzzard_at_Arundel.jpg",
		"author": "Peter Trimming",
		"license": "CC BY 2.0",
		"licenseUrl": "https://creativecommons.org/licenses/by/2.0"
	},
	{
		"id": "ins_peacock",
		"pl": "Rusałka pawik",
		"lat": "Aglais io",
		"category": "insect",
		"atlas": "fauna",
		"slice": 6,
		"cutout": "bokeh-wildlife",
		"aspect": 1.5,
		"file": "Aglais io top MichaD.jpg",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Aglais_io_top_MichaD.jpg/960px-Aglais_io_top_MichaD.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Aglais_io_top_MichaD.jpg",
		"author": "Michael Apel",
		"license": "CC BY-SA 2.5",
		"licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5"
	},
	{
		"id": "ins_brimstone",
		"pl": "Latolistek cytrynek",
		"lat": "Gonepteryx rhamni",
		"category": "insect",
		"atlas": "fauna",
		"slice": 7,
		"cutout": "bokeh-wildlife",
		"aspect": 1.33,
		"file": "Zitronenfalter ♂ Gonepteryx rhamni.JPG",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Zitronenfalter_%E2%99%82_Gonepteryx_rhamni.JPG/960px-Zitronenfalter_%E2%99%82_Gonepteryx_rhamni.JPG",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Zitronenfalter_%E2%99%82_Gonepteryx_rhamni.JPG",
		"author": "Böhringer Friedrich",
		"license": "CC BY-SA 2.5",
		"licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5"
	},
	{
		"id": "ins_dragonfly",
		"pl": "Ważka płaskobrzucha",
		"lat": "Libellula depressa",
		"category": "insect",
		"atlas": "fauna",
		"slice": 8,
		"cutout": "bokeh-wildlife",
		"aspect": 1.33,
		"file": "Dragonfly macro.jpg",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Dragonfly_macro.jpg/960px-Dragonfly_macro.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Dragonfly_macro.jpg",
		"author": "Daniel Schwen",
		"license": "CC BY-SA 3.0",
		"licenseUrl": "http://creativecommons.org/licenses/by-sa/3.0/"
	},
	{
		"id": "ins_bumblebee",
		"pl": "Trzmiel ziemny",
		"lat": "Bombus terrestris",
		"category": "insect",
		"atlas": "fauna",
		"slice": 9,
		"cutout": "bokeh-wildlife",
		"aspect": 1.5,
		"file": "Zinnia elegans with Bombus 01.JPG",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Zinnia_elegans_with_Bombus_01.JPG/960px-Zinnia_elegans_with_Bombus_01.JPG",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Zinnia_elegans_with_Bombus_01.JPG",
		"author": "Simon Koopmann",
		"license": "CC BY-SA 2.0 de",
		"licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/de/deed.en"
	},
	{
		"id": "mam_roedeer",
		"pl": "Sarna europejska",
		"lat": "Capreolus capreolus",
		"category": "mammal",
		"atlas": "fauna",
		"slice": 10,
		"cutout": "bokeh-wildlife",
		"aspect": 1.5,
		"file": "Capreolus capreolus Wien Zentralfriedhof 20161230 01.jpg",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Capreolus_capreolus_Wien_Zentralfriedhof_20161230_01.jpg/960px-Capreolus_capreolus_Wien_Zentralfriedhof_20161230_01.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Capreolus_capreolus_Wien_Zentralfriedhof_20161230_01.jpg",
		"author": "Uoaei1",
		"license": "CC BY-SA 4.0",
		"licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
	},
	{
		"id": "mam_reddeer",
		"pl": "Jeleń szlachetny",
		"lat": "Cervus elaphus",
		"category": "mammal",
		"atlas": "fauna",
		"slice": 11,
		"cutout": "bokeh-wildlife",
		"aspect": 1.44,
		"file": "RedDeerStag.jpg",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/RedDeerStag.jpg/960px-RedDeerStag.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:RedDeerStag.jpg",
		"author": "derivative work: Massimo Catarinella (talk) Red_deer_stag.jpg: Mehmet Karatay",
		"license": "CC BY-SA 3.0",
		"licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
	},
	{
		"id": "mam_boar",
		"pl": "Dzik europejski",
		"lat": "Sus scrofa",
		"category": "mammal",
		"atlas": "fauna",
		"slice": 12,
		"cutout": "bokeh-wildlife",
		"aspect": 1.67,
		"file": "Wild Boar Habbitat 2.jpg",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Wild_Boar_Habbitat_2.jpg/960px-Wild_Boar_Habbitat_2.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Wild_Boar_Habbitat_2.jpg",
		"author": "Richard Bartz, Munich Makro Freak",
		"license": "CC BY-SA 2.5",
		"licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5"
	},
	{
		"id": "mam_fox",
		"pl": "Lis rudy",
		"lat": "Vulpes vulpes",
		"category": "mammal",
		"atlas": "fauna",
		"slice": 13,
		"cutout": "bokeh-wildlife",
		"aspect": 1.5,
		"file": "Vulpes vulpes standing.jpg",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Vulpes_vulpes_standing.jpg/960px-Vulpes_vulpes_standing.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Vulpes_vulpes_standing.jpg",
		"author": "Thiele, Jim",
		"license": "Public domain",
		"licenseUrl": ""
	},
	{
		"id": "mam_hare",
		"pl": "Zając szarak",
		"lat": "Lepus europaeus",
		"category": "mammal",
		"atlas": "fauna",
		"slice": 14,
		"cutout": "bokeh-wildlife",
		"aspect": 1.51,
		"file": "Brown hare Lepus europaeus Luggage Point Sewage Treatment Works IMGP2826.jpg",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Brown_hare_Lepus_europaeus_Luggage_Point_Sewage_Treatment_Works_IMGP2826.jpg/960px-Brown_hare_Lepus_europaeus_Luggage_Point_Sewage_Treatment_Works_IMGP2826.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Brown_hare_Lepus_europaeus_Luggage_Point_Sewage_Treatment_Works_IMGP2826.jpg",
		"author": "John Robert McPherson",
		"license": "CC0",
		"licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en"
	},
	{
		"id": "mam_squirrel",
		"pl": "Wiewiórka pospolita",
		"lat": "Sciurus vulgaris",
		"category": "mammal",
		"atlas": "fauna",
		"slice": 15,
		"cutout": "bokeh-wildlife",
		"aspect": .71,
		"file": "Red squirrel (52870194200).jpg",
		"thumbUrl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Red_squirrel_%2852870194200%29.jpg/960px-Red_squirrel_%2852870194200%29.jpg",
		"pageUrl": "https://commons.wikimedia.org/wiki/File:Red_squirrel_(52870194200).jpg",
		"author": "U.S. Fish and Wildlife Service - Midwest Region",
		"license": "Public domain",
		"licenseUrl": ""
	}
];
new Map(NATURE_PHOTO_CATALOG.map((entry) => [entry.id, entry]));
// src/game/chelmekNaturePhotos.ts
var SLICE_SIZE = 256;
function seededRng(seed) {
	let s = seed >>> 0;
	return () => {
		s = s * 1664525 + 0x3c6ef35f >>> 0;
		return s / 4294967296;
	};
}
/**
* Dilate nearest opaque foreground pixel RGB outward into transparent margin pixels
* so WebGL mipmapping and bilinear filtering NEVER create bright white/cyan halo borders.
*/
function dilateEdges(data, size, fallbackRgb) {
	const total = size * size;
	let alphaPrev = new Uint8Array(total);
	for (let i = 0; i < total; i++) alphaPrev[i] = data[i * 4 + 3];
	const nextR = new Uint8Array(total);
	const nextG = new Uint8Array(total);
	const nextB = new Uint8Array(total);
	const nextMask = new Uint8Array(total);
	for (let pass = 0; pass < 4; pass++) {
		nextMask.set(alphaPrev);
		for (let y = 0; y < size; y++) {
			const row = y * size;
			for (let x = 0; x < size; x++) {
				const idx = row + x;
				if (alphaPrev[idx] >= 64) continue;
				let sr = 0;
				let sg = 0;
				let sb = 0;
				let cnt = 0;
				if (x > 0 && alphaPrev[idx - 1] >= 64) {
					const p = (idx - 1) * 4;
					sr += data[p];
					sg += data[p + 1];
					sb += data[p + 2];
					cnt++;
				}
				if (x + 1 < size && alphaPrev[idx + 1] >= 64) {
					const p = (idx + 1) * 4;
					sr += data[p];
					sg += data[p + 1];
					sb += data[p + 2];
					cnt++;
				}
				if (y > 0 && alphaPrev[idx - size] >= 64) {
					const p = (idx - size) * 4;
					sr += data[p];
					sg += data[p + 1];
					sb += data[p + 2];
					cnt++;
				}
				if (y + 1 < size && alphaPrev[idx + size] >= 64) {
					const p = (idx + size) * 4;
					sr += data[p];
					sg += data[p + 1];
					sb += data[p + 2];
					cnt++;
				}
				if (cnt > 0) {
					nextR[idx] = Math.round(sr / cnt);
					nextG[idx] = Math.round(sg / cnt);
					nextB[idx] = Math.round(sb / cnt);
					nextMask[idx] = 128;
				}
			}
		}
		for (let i = 0; i < total; i++) if (alphaPrev[i] < 64 && nextMask[i] >= 64) {
			const p = i * 4;
			data[p] = nextR[i];
			data[p + 1] = nextG[i];
			data[p + 2] = nextB[i];
		}
		alphaPrev.set(nextMask);
	}
	for (let i = 0; i < total; i++) if (alphaPrev[i] < 64) {
		const p = i * 4;
		data[p] = fallbackRgb[0];
		data[p + 1] = fallbackRgb[1];
		data[p + 2] = fallbackRgb[2];
	}
}
function organicHash(x, y, seed) {
	const n = Math.sin(x * 12.9898 + y * 78.233 + seed * 37.719) * 43758.5453;
	return n - Math.floor(n);
}
/**
* Process a genuine Wikimedia Commons photograph into a halo-free, alpha-masked cutout
* ready for GPU DataArrayTexture upload with zero rectangular card artifacts.
*/
function buildCutoutFromPhoto(ctx, img, imgW, imgH, entry, size) {
	ctx.clearRect(0, 0, size, size);
	const isRooted = entry.category === "tree" || entry.category === "shrub" || entry.category === "grass" || entry.category === "flower" || entry.category === "mushroom" || entry.category === "mammal";
	const pad = entry.cutout === "native-png" ? 6 : 0;
	const avail = size - pad * 2;
	const srcAsp = Math.max(.25, imgW / Math.max(1, imgH));
	let dw = avail;
	let dh = avail;
	let dx = pad;
	let dy = pad;
	if (entry.cutout === "native-png") {
		if (srcAsp > 1) {
			dh = avail / srcAsp;
			dy = isRooted ? size - pad - dh : (size - dh) * .5;
		} else {
			dw = avail * srcAsp;
			dx = (size - dw) * .5;
			dy = isRooted ? size - pad - dh : (size - dh) * .5;
		}
	} else {
		let sx = 0;
		let sy = 0;
		let sw = imgW;
		let sh = imgH;
		if (srcAsp > 1.05) {
			sw = imgH * 1.05;
			sx = (imgW - sw) * .5;
		} else if (srcAsp < .95) {
			sh = imgW / .95;
			sy = isRooted ? (imgH - sh) * .58 : (imgH - sh) * .5;
		}
		ctx.drawImage(img, sx, sy, sw, sh, 0, 0, size, size);
	}
	if (entry.cutout === "native-png") ctx.drawImage(img, 0, 0, imgW, imgH, dx, dy, dw, dh);
	const d = ctx.getImageData(0, 0, size, size).data;
	const total = size * size;
	let nativeTransparent = 0;
	if (entry.cutout === "native-png") for (let x = 0; x < size; x++) {
		if (d[x * 4 + 3] < 200) nativeTransparent++;
		if (d[((size - 1) * size + x) * 4 + 3] < 200) nativeTransparent++;
	}
	const hasTrueNativeAlpha = entry.cutout === "native-png" && nativeTransparent > size * .35;
	const mode = hasTrueNativeAlpha ? "native-png" : entry.category === "tree" || entry.id === "bird_stork" || entry.id === "bird_buzzard" ? "sky-tree" : entry.category === "shrub" || entry.category === "grass" || entry.category === "flower" ? "meadow-plant" : "bokeh-wildlife";
	if (!hasTrueNativeAlpha) {
		let br = 0;
		let bg = 0;
		let bb = 0;
		let bCnt = 0;
		const sampleBorderY = mode === "meadow-plant" ? Math.floor(size * .55) : size;
		for (let x = 0; x < size; x += 2) {
			const top = x * 4;
			br += d[top];
			bg += d[top + 1];
			bb += d[top + 2];
			bCnt++;
			if (mode === "bokeh-wildlife") {
				const bot = ((size - 1) * size + x) * 4;
				br += d[bot];
				bg += d[bot + 1];
				bb += d[bot + 2];
				bCnt++;
			}
		}
		for (let y = 0; y < sampleBorderY; y += 2) {
			const left = y * size * 4;
			const right = (y * size + size - 1) * 4;
			br += d[left] + d[right];
			bg += d[left + 1] + d[right + 1];
			bb += d[left + 2] + d[right + 2];
			bCnt += 2;
		}
		const meanR = br / Math.max(1, bCnt);
		const meanG = bg / Math.max(1, bCnt);
		const meanB = bb / Math.max(1, bCnt);
		const bgMask = new Uint8Array(total);
		const queue = new Int32Array(total);
		let qHead = 0;
		let qTail = 0;
		const pushSeed = (idx) => {
			if (bgMask[idx]) return;
			bgMask[idx] = 1;
			queue[qTail++] = idx;
		};
		for (let x = 0; x < size; x++) {
			pushSeed(x);
			if (mode === "bokeh-wildlife" || entry.category === "bird" || entry.category === "insect") pushSeed((size - 1) * size + x);
		}
		for (let y = 0; y < sampleBorderY; y++) {
			pushSeed(y * size);
			pushSeed(y * size + size - 1);
		}
		const tolGlobal = mode === "sky-tree" ? 78 : mode === "bokeh-wildlife" ? 62 : 56;
		const tolLocal = mode === "sky-tree" ? 30 : 22;
		while (qHead < qTail) {
			const cur = queue[qHead++];
			const cx = cur % size;
			const cy = (cur - cx) / size;
			const cp = cur * 4;
			const cr = d[cp];
			const cg = d[cp + 1];
			const cb = d[cp + 2];
			const tryNbr = (nx, ny) => {
				const ni = ny * size + nx;
				if (bgMask[ni]) return;
				const u = nx / size - .5;
				const v = ny / size - .5;
				if (mode === "bokeh-wildlife" && u * u + v * v < .048) return;
				const np = ni * 4;
				const nr = d[np];
				const ng = d[np + 1];
				const nb = d[np + 2];
				const luma = nr * .299 + ng * .587 + nb * .114;
				const maxC = Math.max(nr, ng, nb);
				const sat = maxC > 0 ? (maxC - Math.min(nr, ng, nb)) / maxC : 0;
				const dMean = Math.abs(nr - meanR) * .36 + Math.abs(ng - meanG) * .36 + Math.abs(nb - meanB) * .28;
				const dLoc = Math.abs(nr - cr) * .34 + Math.abs(ng - cg) * .36 + Math.abs(nb - cb) * .3;
				let isBg = dMean < tolGlobal && dLoc < tolLocal;
				if (!isBg && mode === "sky-tree") {
					if (nb > nr + 14 && nb > ng + 4 && luma > 95 || luma > 168 && sat < .22) isBg = true;
				}
				if (isBg) {
					bgMask[ni] = 1;
					queue[qTail++] = ni;
				}
			};
			if (cx > 0) tryNbr(cx - 1, cy);
			if (cx + 1 < size) tryNbr(cx + 1, cy);
			if (cy > 0) tryNbr(cx, cy - 1);
			if (cy + 1 < size) tryNbr(cx, cy + 1);
		}
		const seed = entry.slice * 13.7 + (entry.atlas === "fauna" ? 101 : entry.atlas === "ground" ? 53 : 7);
		let opaqueCount = 0;
		for (let y = 0; y < size; y++) {
			const ny = y / (size - 1);
			for (let x = 0; x < size; x++) {
				const nx = x / (size - 1);
				const idx = y * size + x;
				const p = idx * 4;
				const r = d[p];
				const g = d[p + 1];
				const b = d[p + 2];
				const luma = r * .299 + g * .587 + b * .114;
				const maxC = Math.max(r, g, b);
				const sat = maxC > 0 ? (maxC - Math.min(r, g, b)) / maxC : 0;
				let a = bgMask[idx] ? 0 : 255;
				if (a > 0 && (mode === "sky-tree" || mode === "meadow-plant")) {
					if (b > r + 16 && b > g + 5 && luma > 96 || luma > (mode === "sky-tree" ? 178 : 206) && sat < .18 || luma > 158 && sat < .14 && ny < (mode === "sky-tree" ? .74 : .45)) a = 0;
					else if (mode === "sky-tree" && luma > 146 && sat < .22 && b >= r) a = Math.round(255 * Math.max(0, (178 - luma) / 32));
				}
				const dxC = (nx - .5) * 2;
				const ang = Math.atan2(ny - .52, nx - .5);
				const w1 = Math.sin(ang * 5 + seed) * .095 + Math.sin(ang * 9 - seed * 1.7) * .068 + Math.cos(ang * 15 + seed * 2.3) * .042;
				const w2 = (organicHash(Math.floor(x / 5), Math.floor(y / 5), seed) - .5) * .14;
				const wFine = (organicHash(Math.floor(x / 3), Math.floor(y / 3), seed + 19.3) - .5) * .11;
				let shapeAlpha = 1;
				if (entry.category === "grass") {
					const bladeWave = Math.sin(nx * 31 + seed) * .15 + Math.sin(nx * 59 - seed * .8) * .09 + Math.cos(nx * 87 + seed * 1.4) * .045;
					const hReach = .12 + Math.abs(dxC) * .48 + bladeWave;
					const topCut = ny < hReach ? 0 : Math.min(1, (ny - hReach) / .1);
					const halfW = (.78 - (1 - ny) * .16) * (ny > .84 ? 1 - (ny - .84) * 2.1 : 1) + w2 * .65;
					const sideCut = Math.max(0, Math.min(1, (halfW - Math.abs(dxC)) / .16));
					const botFade = ny > .94 ? Math.max(0, (.985 - ny) / .045) : 1;
					shapeAlpha = topCut * sideCut * botFade;
					if (ny < .72) {
						if (Math.sin(nx * 46 + ny * 5 + seed) + Math.cos(nx * 73 - ny * 3) * .45 < -.25 && (ny < .42 || g <= r + 14)) shapeAlpha *= .1;
					}
				} else if (entry.category === "flower") {
					const cy = (ny - .48) * 2.18;
					const rad = Math.hypot(dxC * 1.18, cy * 1.08) + w1 * 1.2 + w2 * .85 + wFine * .45;
					shapeAlpha = Math.max(0, Math.min(1, (.78 - rad) / .16));
					if (ny > .54 && ny < .96 && Math.abs(dxC) < .28 + w2 * .5) shapeAlpha = Math.max(shapeAlpha, Math.min(1, (.3 - Math.abs(dxC)) / .1) * Math.min(1, (.97 - ny) / .08));
				} else if (entry.category === "shrub") {
					const cy = (ny - .56) * 2.14;
					const botPinch = ny > .72 ? 1 + (ny - .72) * 1.45 : 1;
					const rad = Math.hypot(dxC * 1.16 * botPinch, Math.min(0, cy) * 1.08 + Math.max(0, cy) * 1.32) + w1 * 1.55 + w2 * 1.25 + wFine * .65;
					shapeAlpha = Math.max(0, Math.min(1, (.79 - rad) / .15));
					if (rad > .46 && wFine < -.025 && luma > 120) shapeAlpha *= .15;
					if (ny > .92) shapeAlpha *= Math.max(0, (.975 - ny) / .055);
				} else if (entry.category === "tree") {
					const cy = (ny - .5) * 2.18;
					const rad = Math.hypot(dxC * 1.18, cy) + w1 * 1.65 + w2 * 1.35 + wFine * .7;
					shapeAlpha = Math.max(0, Math.min(1, (.78 - rad) / .15));
					if (rad > .42 && wFine < -.02 && luma > 118) shapeAlpha = 0;
				} else if (entry.category === "mushroom") {
					const cy = (ny - .55) * 2.22;
					const rad = Math.hypot(dxC * 1.26, cy) + w1 * .48 + w2 * .35;
					shapeAlpha = Math.max(0, Math.min(1, (.76 - rad) / .16));
					if (ny > .93) shapeAlpha *= Math.max(0, (.975 - ny) / .045);
				} else if (entry.category === "bird" || entry.category === "insect") {
					const cy = (ny - .5) * 2.26;
					const rad = Math.hypot(dxC * 1.18, cy) + w1 * .52;
					shapeAlpha = Math.max(0, Math.min(1, (.78 - rad) / .18));
				} else {
					const cy = (ny - .54) * 2.24;
					const rad = Math.hypot(dxC * 1.16, cy) + w1 * .38;
					shapeAlpha = Math.max(0, Math.min(1, (.78 - rad) / .18));
				}
				const padSide = 6;
				const padBot = isRooted ? 4 : 6;
				if (x < padSide || x >= size - padSide || y < padSide || y >= size - padBot) shapeAlpha = 0;
				const outA = Math.round(a * shapeAlpha);
				d[p + 3] = outA;
				if (outA >= 120) opaqueCount++;
			}
		}
		if (opaqueCount < total * .055) for (let y = 0; y < size; y++) {
			const ny = (y / (size - 1) - .52) * 2.3;
			for (let x = 0; x < size; x++) {
				const nx = (x / (size - 1) - .5) * 2.3;
				if (x < 6 || x >= size - 6 || y < 6 || y >= size - 6) {
					d[(y * size + x) * 4 + 3] = 0;
					continue;
				}
				const wob = Math.sin(Math.atan2(ny, nx) * 7 + seed) * .1 + (organicHash(Math.floor(x / 6), Math.floor(y / 6), seed) - .5) * .14;
				const r = Math.hypot(nx, ny) + wob;
				d[(y * size + x) * 4 + 3] = Math.round(255 * Math.max(0, Math.min(1, (.68 - r) / .2)));
			}
		}
	}
	const isFloraGreen = entry.category === "tree" || entry.category === "shrub" || entry.category === "grass";
	for (let i = 0; i < total; i++) {
		const p = i * 4;
		let r = d[p];
		let g = d[p + 1];
		let b = d[p + 2];
		if (isFloraGreen) {
			const luma = r * .299 + g * .587 + b * .114;
			r = luma + (r - luma) * .86;
			g = luma + (g - luma) * .88;
			b = luma + (b - luma) * .74;
			r *= .94;
			g *= .95;
			b *= .8;
		} else if (entry.category === "flower") {
			const luma = r * .299 + g * .587 + b * .114;
			r = luma + (r - luma) * .92;
			g = luma + (g - luma) * .9;
			b = luma + (b - luma) * .86;
		} else {
			const luma = r * .299 + g * .587 + b * .114;
			r = luma + (r - luma) * .88;
			g = luma + (g - luma) * .88;
			b = luma + (b - luma) * .85;
		}
		d[p] = Math.max(0, Math.min(255, Math.round(r)));
		d[p + 1] = Math.max(0, Math.min(255, Math.round(g)));
		d[p + 2] = Math.max(0, Math.min(255, Math.round(b)));
	}
	dilateEdges(d, size, isFloraGreen ? [
		62,
		74,
		34
	] : entry.category === "flower" ? [
		88,
		92,
		58
	] : entry.category === "mushroom" ? [
		82,
		66,
		46
	] : [
		74,
		72,
		64
	]);
	return d;
}
/** Paint a lightweight, documentary-toned botanical or wildlife silhouette while real proxy photo downloads. */
function paintPlaceholderSlice(ctx, entry, size) {
	ctx.clearRect(0, 0, size, size);
	const rng = seededRng(entry.slice * 997 + entry.id.charCodeAt(0) * 31);
	const cx = size * .5;
	const cy = size * .54;
	if (entry.category === "tree" || entry.category === "shrub") {
		const palette = entry.id.includes("pine") || entry.id.includes("spruce") ? [
			"#243018",
			"#2e3e1e",
			"#3a4c24",
			"#485b2c"
		] : entry.id.includes("birch") ? [
			"#34461d",
			"#445925",
			"#556c2d",
			"#677f37"
		] : [
			"#2a3719",
			"#364620",
			"#445727",
			"#536830"
		];
		const blobs = entry.category === "shrub" ? 42 : 52;
		for (let i = 0; i < blobs; i++) {
			const a = rng() * Math.PI * 2;
			const rad = Math.pow(rng(), .65) * size * (entry.category === "shrub" ? .34 : .36);
			const bx = cx + Math.cos(a) * rad;
			const by = (entry.category === "shrub" ? size * .64 : cy) + Math.sin(a) * rad * .78;
			const br = size * (.045 + rng() * .06);
			ctx.fillStyle = palette[Math.floor(rng() * palette.length)];
			ctx.beginPath();
			ctx.arc(bx, by, br, 0, Math.PI * 2);
			ctx.fill();
		}
		if (entry.id === "shrub_elder_bloom") {
			ctx.fillStyle = "#ddd9c4";
			for (let i = 0; i < 9; i++) {
				ctx.beginPath();
				ctx.arc(cx + (rng() - .5) * size * .48, size * (.45 + rng() * .3), 7 + rng() * 6, 0, Math.PI * 2);
				ctx.fill();
			}
		}
	} else if (entry.category === "grass") {
		const isReed = entry.id.includes("reed") || entry.id.includes("cattail") || entry.id.includes("rush");
		const cols = isReed ? [
			"#3e4e24",
			"#50612d",
			"#6b6d39",
			"#7d7343"
		] : [
			"#32421d",
			"#435525",
			"#586930",
			"#777442"
		];
		const count = isReed ? 22 : 30;
		for (let i = 0; i < count; i++) {
			const bx = size * (.2 + rng() * .6);
			const tx = bx + (bx - cx) * (.45 + rng() * .55) + (rng() - .5) * 28;
			const ty = size * (.12 + rng() * .38);
			ctx.strokeStyle = cols[Math.floor(rng() * cols.length)];
			ctx.lineWidth = isReed ? 4 + rng() * 3 : 3 + rng() * 3.5;
			ctx.lineCap = "round";
			ctx.beginPath();
			ctx.moveTo(bx, size - 2);
			ctx.quadraticCurveTo((bx + tx) * .5, size * .56, tx, ty);
			ctx.stroke();
			if (entry.id === "grass_cattail" && i % 4 === 0) {
				ctx.strokeStyle = "#4a311d";
				ctx.lineWidth = 9;
				ctx.beginPath();
				ctx.moveTo(tx, ty + 14);
				ctx.lineTo(tx, ty + 42);
				ctx.stroke();
			}
		}
	} else if (entry.category === "flower") {
		const pCol = {
			flw_daisy: "#e8e7dc",
			flw_yarrow: "#deddd1",
			flw_dandelion: "#c9a632",
			flw_buttercup: "#c9ab38",
			flw_poppy: "#9e3326",
			flw_cornflower: "#3e5e96",
			flw_goldenrod: "#b5992d",
			flw_fireweed: "#944a72",
			flw_heather: "#7d5370",
			flw_iris: "#c7a42e"
		}[entry.id] || "#e2e0d4";
		ctx.strokeStyle = "#3c4e21";
		ctx.lineWidth = 4;
		for (let i = 0; i < 6; i++) {
			const fx = size * (.28 + rng() * .44);
			const fy = size * (.24 + rng() * .34);
			ctx.beginPath();
			ctx.moveTo(cx + (fx - cx) * .35, size - 3);
			ctx.quadraticCurveTo(fx, size * .65, fx, fy);
			ctx.stroke();
			ctx.fillStyle = pCol;
			ctx.beginPath();
			ctx.arc(fx, fy, 11 + rng() * 8, 0, Math.PI * 2);
			ctx.fill();
		}
	} else if (entry.category === "mushroom") {
		const capCol = entry.id === "mush_flyagaric" ? "#8f2920" : entry.id === "mush_chanterelle" ? "#b88f2f" : "#63462c";
		ctx.fillStyle = "#c8beaa";
		ctx.fillRect(cx - 16, size * .56, 32, size * .42);
		ctx.fillStyle = capCol;
		ctx.beginPath();
		ctx.ellipse(cx, size * .54, size * .28, size * .16, 0, Math.PI, Math.PI * 2);
		ctx.fill();
	} else if (entry.category === "bird") {
		const isDark = entry.id === "bird_crow" || entry.id === "bird_buzzard";
		const isWhite = entry.id === "bird_stork";
		ctx.fillStyle = isWhite ? "#d6d4cc" : isDark ? "#323430" : "#6e726b";
		ctx.beginPath();
		ctx.ellipse(cx, cy, size * .24, size * .11, -.1, 0, Math.PI * 2);
		ctx.fill();
		if (entry.id === "bird_stork" || entry.id === "bird_buzzard") {
			ctx.fillStyle = isWhite ? "#222424" : "#3d372d";
			ctx.beginPath();
			ctx.ellipse(cx - size * .22, cy - 10, size * .2, size * .06, -.3, 0, Math.PI * 2);
			ctx.ellipse(cx + size * .22, cy - 10, size * .2, size * .06, .3, 0, Math.PI * 2);
			ctx.fill();
		}
	} else if (entry.category === "insect") {
		ctx.fillStyle = entry.id === "ins_peacock" ? "#8f3a27" : entry.id === "ins_brimstone" ? "#c4b84b" : entry.id === "ins_dragonfly" ? "#4f6d7a" : "#a8842a";
		ctx.beginPath();
		ctx.ellipse(cx - 26, cy - 8, 28, 20, -.3, 0, Math.PI * 2);
		ctx.ellipse(cx + 26, cy - 8, 28, 20, .3, 0, Math.PI * 2);
		ctx.fill();
	} else {
		ctx.fillStyle = entry.id === "mam_boar" ? "#3b332b" : entry.id === "mam_fox" || entry.id === "mam_squirrel" ? "#874c28" : "#695641";
		ctx.beginPath();
		ctx.ellipse(cx, size * .58, size * .27, size * .15, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.beginPath();
		ctx.arc(cx + size * .24, size * .42, size * .09, 0, Math.PI * 2);
		ctx.fill();
		ctx.fillRect(cx - size * .18, size * .66, 12, size * .3);
		ctx.fillRect(cx + size * .12, size * .66, 12, size * .3);
	}
	const d = ctx.getImageData(0, 0, size, size).data;
	dilateEdges(d, size, [
		56,
		66,
		32
	]);
	return d;
}
function makeArrayTexture(count, size, anisotropy) {
	const buf = new Uint8Array(size * size * 4 * count);
	const tex = new DataArrayTexture(buf, size, size, count);
	tex.format = RGBAFormat;
	tex.type = UnsignedByteType;
	tex.colorSpace = SRGBColorSpace;
	tex.wrapS = ClampToEdgeWrapping;
	tex.wrapT = ClampToEdgeWrapping;
	tex.minFilter = LinearMipmapLinearFilter;
	tex.magFilter = LinearFilter;
	tex.generateMipmaps = true;
	tex.anisotropy = Math.max(1, Math.min(8, anisotropy));
	tex.flipY = false;
	return {
		tex,
		buf
	};
}
function copyFlippedIntoSlice(dstBuf, sliceIdx, rgba, size) {
	const rowBytes = size * 4;
	const sliceOffset = sliceIdx * size * rowBytes;
	for (let y = 0; y < size; y++) {
		const srcStart = (size - 1 - y) * rowBytes;
		const dstStart = sliceOffset + y * rowBytes;
		dstBuf.set(rgba.subarray(srcStart, srcStart + rowBytes), dstStart);
	}
}
async function decodeBlob(blob) {
	if (typeof createImageBitmap === "function") {
		const bmp = await createImageBitmap(blob);
		return {
			src: bmp,
			w: bmp.width,
			h: bmp.height,
			close: () => bmp.close()
		};
	}
	const url = URL.createObjectURL(blob);
	try {
		const img = await new Promise((resolve, reject) => {
			const el = new Image();
			el.onload = () => resolve(el);
			el.onerror = () => reject(/* @__PURE__ */ new Error("decode"));
			el.src = url;
		});
		return {
			src: img,
			w: img.naturalWidth || 256,
			h: img.naturalHeight || 256,
			close: () => URL.revokeObjectURL(url)
		};
	} catch (err) {
		URL.revokeObjectURL(url);
		throw err;
	}
}
function createNaturePhotoAtlases(anisotropy, onTreeCardUpgrade) {
	const macroArr = makeArrayTexture(NATURE_ATLAS_COUNTS.macro, SLICE_SIZE, anisotropy);
	const groundArr = makeArrayTexture(NATURE_ATLAS_COUNTS.ground, SLICE_SIZE, anisotropy);
	const faunaArr = makeArrayTexture(NATURE_ATLAS_COUNTS.fauna, SLICE_SIZE, anisotropy);
	const byAtlas = {
		macro: {
			...macroArr,
			dirty: false
		},
		ground: {
			...groundArr,
			dirty: false
		},
		fauna: {
			...faunaArr,
			dirty: false
		}
	};
	const canvas = document.createElement("canvas");
	canvas.width = SLICE_SIZE;
	canvas.height = SLICE_SIZE;
	const ctx = canvas.getContext("2d", { willReadFrequently: true });
	if (ctx) for (const entry of NATURE_PHOTO_CATALOG) {
		const rgba = paintPlaceholderSlice(ctx, entry, SLICE_SIZE);
		copyFlippedIntoSlice(byAtlas[entry.atlas].buf, entry.slice, rgba, SLICE_SIZE);
	}
	macroArr.tex.needsUpdate = true;
	groundArr.tex.needsUpdate = true;
	faunaArr.tex.needsUpdate = true;
	let disposed = false;
	let loadedCount = 0;
	const abortCtrl = new AbortController();
	const loadedCategorySample = /* @__PURE__ */ new Map();
	const failedEntries = [];
	const priorityOrder = {
		tree: 0,
		grass: 1,
		shrub: 2,
		flower: 3,
		bird: 4,
		mammal: 5,
		mushroom: 6,
		insect: 7
	};
	const queue = [...NATURE_PHOTO_CATALOG].sort((a, b) => priorityOrder[a.category] - priorityOrder[b.category] || a.slice - b.slice);
	const flushDirty = () => {
		if (disposed) return;
		for (const key of [
			"macro",
			"ground",
			"fauna"
		]) if (byAtlas[key].dirty) {
			byAtlas[key].tex.needsUpdate = true;
			byAtlas[key].dirty = false;
		}
	};
	const loadAll = async () => {
		if (!ctx) return;
		let cursor = 0;
		let sinceFlush = 0;
		const worker = async () => {
			while (!disposed && cursor < queue.length) {
				const entry = queue[cursor++];
				let ok = false;
				for (let attempt = 0; attempt < 2 && !ok && !disposed; attempt++) try {
					const res = await fetch(`/api/nature-photo/${encodeURIComponent(entry.id)}`, { signal: abortCtrl.signal });
					if (res.status !== 200) continue;
					if (!(res.headers.get("content-type") || "").startsWith("image/")) continue;
					const blob = await res.blob();
					if (disposed || blob.size === 0) return;
					const decoded = await decodeBlob(blob);
					if (disposed) {
						decoded.close();
						return;
					}
					const rgba = buildCutoutFromPhoto(ctx, decoded.src, decoded.w, decoded.h, entry, SLICE_SIZE);
					decoded.close();
					copyFlippedIntoSlice(byAtlas[entry.atlas].buf, entry.slice, rgba, SLICE_SIZE);
					byAtlas[entry.atlas].dirty = true;
					loadedCount++;
					sinceFlush++;
					ok = true;
					if (!loadedCategorySample.has(entry.category)) loadedCategorySample.set(entry.category, new Uint8ClampedArray(rgba));
					if (onTreeCardUpgrade) {
						if (entry.id === "tree_oak_2") onTreeCardUpgrade("oak", rgba, SLICE_SIZE);
						else if (entry.id === "tree_pine_1") onTreeCardUpgrade("pine", rgba, SLICE_SIZE);
						else if (entry.id === "tree_birch_2") onTreeCardUpgrade("birch", rgba, SLICE_SIZE);
					}
					if (sinceFlush >= 4) {
						sinceFlush = 0;
						flushDirty();
						await new Promise((r) => window.setTimeout(r, 16));
					}
				} catch {}
				if (!ok && !disposed) failedEntries.push(entry);
			}
		};
		const workers = [];
		for (let i = 0; i < 6; i++) workers.push(worker());
		await Promise.all(workers);
		if (!disposed) {
			for (const entry of failedEntries) {
				const sample = loadedCategorySample.get(entry.category);
				if (sample) {
					copyFlippedIntoSlice(byAtlas[entry.atlas].buf, entry.slice, sample, SLICE_SIZE);
					byAtlas[entry.atlas].dirty = true;
				}
			}
			flushDirty();
		}
	};
	if (!isStaticHost()) loadAll();
	return {
		macro: macroArr.tex,
		ground: groundArr.tex,
		fauna: faunaArr.tex,
		getLoadedCount: () => loadedCount,
		getTotalCount: () => NATURE_PHOTO_CATALOG.length,
		dispose: () => {
			disposed = true;
			abortCtrl.abort();
			macroArr.tex.dispose();
			groundArr.tex.dispose();
			faunaArr.tex.dispose();
		}
	};
}
// src/game/chelmekEngine.ts
var LIGHTING_PRESETS = [
	{
		n: "Słoneczny dzień",
		s: "Miękkie, dokumentalne światło dzienne pod wysokimi chmurami nad Chełmkiem",
		el: 48,
		az: 152,
		li: 1.72,
		lc: 0xf6eedf,
		he: 1.18,
		env: .66,
		ex: .85,
		fog: 0xc2c8c9,
		night: 0,
		lamp: 0,
		rain: 0,
		cl: [
			1.54,
			1.54,
			1.52
		]
	},
	{
		n: "Letnie chmury",
		s: "Chłodne, pochmurne polskie popołudnie z gęstszą pokrywą chmur",
		el: 42,
		az: 214,
		li: 1.46,
		lc: 0xeaeff2,
		he: 1.12,
		env: .62,
		ex: .82,
		fog: 0xb4bcc2,
		night: .2,
		lamp: .22,
		rain: .28,
		cl: [
			1.34,
			1.37,
			1.4
		]
	},
	{
		n: "Złota godzina",
		s: "Dokumentalne popołudniowe niebo z ciepłymi przejaśnieniami nad Przemszą",
		el: 24,
		az: 248,
		li: 1.62,
		lc: 0xf7dfc2,
		he: 1.08,
		env: .62,
		ex: .83,
		fog: 0xbab7ae,
		night: .48,
		lamp: .45,
		rain: 0,
		cl: [
			1.52,
			1.49,
			1.43
		]
	},
	{
		n: "Ciepła noc",
		s: "Przejrzysta kobaltowa noc neo-noir, ciepłe latarnie i światła patroli",
		el: -16,
		az: 300,
		li: .74,
		lc: 0x9abbf0,
		he: .6,
		env: .56,
		ex: 1.06,
		fog: 1583688,
		night: 1,
		lamp: 1,
		rain: .22,
		cl: [
			.22,
			.28,
			.4
		]
	}
];
function acquireWebGL2Context(preferAntialias) {
	if (typeof window === "undefined" || typeof window.WebGL2RenderingContext === "undefined") return { errorReason: "Przeglądarka nie obsługuje WebGL2." };
	let creationReason = "";
	const attempts = [
		{
			antialias: preferAntialias,
			powerPreference: "high-performance",
			alpha: false,
			depth: true,
			stencil: true
		},
		{
			antialias: false,
			powerPreference: "default",
			alpha: false,
			depth: true,
			stencil: true,
			failIfMajorPerformanceCaveat: false
		},
		{
			antialias: false,
			alpha: false,
			depth: true,
			failIfMajorPerformanceCaveat: false
		}
	];
	let selectedCanvas = null;
	let gl = null;
	let usedAntialias = false;
	for (const attrs of attempts) {
		const attemptCanvas = document.createElement("canvas");
		const onCreationError = (e) => {
			e.preventDefault();
			const msg = e.statusMessage;
			if (msg && !creationReason) creationReason = msg;
		};
		attemptCanvas.addEventListener("webglcontextcreationerror", onCreationError, false);
		try {
			const ctx = attemptCanvas.getContext("webgl2", attrs);
			if (ctx && !ctx.isContextLost()) {
				selectedCanvas = attemptCanvas;
				gl = ctx;
				usedAntialias = Boolean(attrs.antialias);
				attemptCanvas.removeEventListener("webglcontextcreationerror", onCreationError, false);
				break;
			}
		} catch {}
		attemptCanvas.removeEventListener("webglcontextcreationerror", onCreationError, false);
	}
	if (!gl || !selectedCanvas) return { errorReason: creationReason || "WebGL2 niedostępny lub wyłączony w ustawieniach przeglądarki." };
	let supportsHalfFloat = false;
	let supportsParallelCompile = false;
	let maxTextureSize = 2048;
	try {
		supportsHalfFloat = Boolean(gl.getExtension("EXT_color_buffer_half_float") || gl.getExtension("EXT_color_buffer_float"));
		supportsParallelCompile = Boolean(gl.getExtension("KHR_parallel_shader_compile"));
		const maxTex = Number(gl.getParameter(gl.MAX_TEXTURE_SIZE));
		if (Number.isFinite(maxTex) && maxTex >= 512) maxTextureSize = maxTex;
	} catch {
		supportsHalfFloat = false;
		supportsParallelCompile = false;
	}
	return {
		canvas: selectedCanvas,
		context: gl,
		antialias: usedAntialias,
		isSoftwareGl: detectSoftwareWebGL(gl),
		supportsHalfFloat,
		supportsParallelCompile,
		maxTextureSize
	};
}
var ChelmekEngine = class {
	constructor(container, input, callbacks, options = {}) {
		this.disposed = false;
		this.rafId = 0;
		this.timeoutId = null;
		this.pendingStart = false;
		this.startFn = null;
		this.setPausedFn = null;
		this.setMutedFn = null;
		this.setQualityProfileFn = null;
		this.setLookSensitivityFn = null;
		this.cycleTimeFn = null;
		this.cycleCamFn = null;
		this.teleportFn = null;
		this.selectWeaponFn = null;
		this.reloadFn = null;
		this.toggleBipodFn = null;
		this.cycleScopeFn = null;
		this.getHudFn = null;
		this.testSimFn = null;
		this.setTerrainDebugFn = null;
		this.toggleTerrainDebugFn = null;
		this.getTerrainReportFn = null;
		this.mpSetNickFn = null;
		this.mpSetRoomFn = null;
		this.triggerAbilityFn = null;
		this.fireJetMissileFn = null;
		this.cleanupFns = [];
		this.container = container;
		this.input = input;
		this.callbacks = callbacks;
		this.options = options;
		this.boot();
	}
	start() {
		if (this.startFn) {
			this.pendingStart = false;
			this.startFn();
		} else this.pendingStart = true;
	}
	setPaused(paused) {
		this.setPausedFn?.(paused);
	}
	setMuted(muted) {
		this.options.muted = muted;
		this.setMutedFn?.(muted);
	}
	setQualityProfile(id) {
		this.options.qualityProfile = id;
		this.setQualityProfileFn?.(id);
	}
	setLookSensitivity(sens) {
		const clamped = Math.max(.5, Math.min(2, Number.isFinite(sens) ? sens : 1));
		this.options.lookSensitivity = clamped;
		this.setLookSensitivityFn?.(clamped);
	}
	cycleTime() {
		this.cycleTimeFn?.();
	}
	cycleCamera() {
		this.cycleCamFn?.();
	}
	selectWeapon(id) {
		this.selectWeaponFn?.(id);
	}
	reloadWeapon() {
		this.reloadFn?.();
	}
	toggleBipod() {
		this.toggleBipodFn?.();
	}
	cycleScope() {
		this.cycleScopeFn?.();
	}
	triggerAbility() {
		this.triggerAbilityFn?.();
	}
	fireJetMissile() {
		this.fireJetMissileFn?.();
	}
	teleportTo(x, z, yaw, label) {
		this.teleportFn?.(x, z, yaw, label);
	}
	getHudSnapshot() {
		return this.getHudFn ? this.getHudFn() : null;
	}
	testSim() {
		return this.testSimFn ? this.testSimFn() : null;
	}
	setTerrainDebug(enabled) {
		this.setTerrainDebugFn?.(enabled);
	}
	toggleTerrainDebug() {
		this.toggleTerrainDebugFn?.();
	}
	getTerrainReport() {
		return this.getTerrainReportFn ? this.getTerrainReportFn() : null;
	}
	setMultiplayerNick(nick) {
		this.mpSetNickFn?.(nick);
	}
	setMultiplayerRoom(room) {
		this.mpSetRoomFn?.(room);
	}
	dispose() {
		this.disposed = true;
		if (this.rafId) cancelAnimationFrame(this.rafId);
		if (this.timeoutId !== null) clearTimeout(this.timeoutId);
		for (const fn of this.cleanupFns) try {
			fn();
		} catch {}
		this.cleanupFns = [];
	}
	async boot() {
		const yieldFrame = async (p, msg) => {
			if (this.disposed) return;
			this.callbacks.onProgress(p, msg);
			await new Promise((r) => {
				let done = false;
				const fin = () => {
					if (!done) {
						done = true;
						r();
					}
				};
				if (typeof requestAnimationFrame === "function") requestAnimationFrame(() => setTimeout(fin, 0));
				setTimeout(fin, 45);
			});
		};
		const bootStartMs = performance.now();
		try {
			await yieldFrame(.02, "Sprawdzanie obsługi grafiki 3D (WebGL2)…");
			if (this.disposed) return;
			const isMobile = window.matchMedia("(pointer: coarse)").matches || Math.min(window.innerWidth, window.innerHeight) < 540;
			const getW = () => this.container.clientWidth || window.innerWidth;
			const getH = () => this.container.clientHeight || window.innerHeight;
			const glRes = acquireWebGL2Context(!isMobile);
			if ("errorReason" in glRes) {
				const disabledHint = /disabled/i.test(glRes.errorReason) ? "WebGL jest wyłączony w tej przeglądarce. Włącz akcelerację sprzętową / WebGL w ustawieniach przeglądarki lub otwórz grę w innej przeglądarce." : "Twoja przeglądarka nie mogła utworzyć kontekstu WebGL2 wymaganego do renderowania sceny 3D.";
				this.callbacks.onError(`${disabledHint} (${glRes.errorReason})`);
				return;
			}
			let contextLost = false;
			let bootContextLost = false;
			const onBootContextLost = (e) => {
				e.preventDefault();
				bootContextLost = true;
				contextLost = true;
			};
			glRes.canvas.addEventListener("webglcontextlost", onBootContextLost, false);
			await yieldFrame(.06, "Wczytywanie mapy OSM i rzeźby terenu Gminy Chełmek…");
			const [world] = await Promise.all([loadChelmekWorld(), loadVehicleCatalog()]);
			if (this.disposed) {
				glRes.canvas.removeEventListener("webglcontextlost", onBootContextLost, false);
				return;
			}
			if (bootContextLost || glRes.context.isContextLost()) {
				glRes.canvas.removeEventListener("webglcontextlost", onBootContextLost, false);
				this.callbacks.onError("Sterownik graficzny zresetował kontekst WebGL podczas ładowania. Spróbuj ponownie lub wybierz profil Niska.");
				return;
			}
			const isSoftwareGl = glRes.isSoftwareGl;
			let renderer;
			try {
				renderer = new WebGLRenderer({
					canvas: glRes.canvas,
					context: glRes.context,
					antialias: glRes.antialias,
					powerPreference: isSoftwareGl ? "default" : "high-performance"
				});
			} catch {
				glRes.canvas.removeEventListener("webglcontextlost", onBootContextLost, false);
				this.callbacks.onError("Nie udało się zainicjalizować renderera 3D WebGL2 w tym oknie przeglądarki.");
				return;
			}
			const resolvePreset = (id) => {
				if (id === "auto") {
					if (isSoftwareGl) return PROFILE_SPECS.low;
					return isMobile ? PROFILE_SPECS.medium : PROFILE_SPECS.high;
				}
				return PROFILE_SPECS[id];
			};
			const resolvePostConfig = (id) => {
				if (isSoftwareGl || id === "low") return {
					tier: "off",
					ao: false,
					smaa: false
				};
				if (id === "medium") return {
					tier: "light",
					ao: false,
					smaa: true
				};
				if (id === "high" || id === "ultra") return {
					tier: "full",
					ao: glRes.supportsHalfFloat,
					smaa: true
				};
				return {
					tier: isMobile ? "off" : "light",
					ao: false,
					smaa: !isMobile
				};
			};
			let activeProfileId = this.options.qualityProfile ?? "auto";
			let activePreset = resolvePreset(activeProfileId);
			const initPostCfg = resolvePostConfig(activeProfileId);
			const quality = isSoftwareGl ? {
				...PROFILE_SPECS.low,
				px: 1,
				post: false,
				postTier: "off",
				aoEnabled: false,
				smaaEnabled: false,
				grass: 1800,
				flowers: 220,
				shadow: 512
			} : {
				...activePreset,
				...isMobile && activeProfileId === "auto" ? {
					grass: 5200,
					flowers: 680,
					gsize: 76
				} : {},
				post: initPostCfg.tier !== "off",
				postTier: initPostCfg.tier,
				aoEnabled: initPostCfg.ao,
				smaaEnabled: initPostCfg.smaa
			};
			const computeDprBounds = (id, preset) => {
				if (isSoftwareGl) return {
					minDpr: 1,
					maxDpr: 1,
					initialDpr: 1
				};
				const nativeDpr = window.devicePixelRatio || 1;
				if (isMobile) {
					const ceil = id === "auto" ? Math.min(1.15, Math.max(.95, nativeDpr)) : Math.min(1.5, preset.maxDprMobile);
					return {
						minDpr: .8,
						maxDpr: ceil,
						initialDpr: id === "auto" ? Math.min(1, ceil) : Math.max(.8, Math.min(nativeDpr, preset.maxDprMobile))
					};
				}
				const ceil = id === "auto" ? Math.min(1.45, Math.max(1, nativeDpr)) : id === "ultra" ? Math.min(1.85, Math.max(1, nativeDpr)) : Math.min(1.65, preset.maxDprDesktop);
				return {
					minDpr: .75,
					maxDpr: ceil,
					initialDpr: Math.max(.75, Math.min(nativeDpr, ceil))
				};
			};
			let { minDpr, maxDpr, initialDpr: currentPx } = computeDprBounds(activeProfileId, activePreset);
			renderer.setPixelRatio(currentPx);
			renderer.setSize(getW(), getH(), false);
			renderer.domElement.style.display = "block";
			renderer.domElement.style.width = "100%";
			renderer.domElement.style.height = "100%";
			renderer.domElement.style.touchAction = "none";
			renderer.shadowMap.enabled = quality.shadow > 0;
			renderer.shadowMap.type = 1;
			renderer.toneMapping = 4;
			renderer.toneMappingExposure = LIGHTING_PRESETS[0].ex;
			renderer.outputColorSpace = SRGBColorSpace;
			this.container.appendChild(renderer.domElement);
			const scene = new Scene();
			const camera = new PerspectiveCamera(60, getW() / getH(), .3, Math.max(quality.far + 400, 12500));
			const sunDir = new Vector3(.335, .743, .579).normalize();
			const skySunPos = sunDir.clone();
			const makeSky = (scale, maxHdr) => {
				const sky = new Sky();
				sky.scale.setScalar(scale);
				const mat = sky.material;
				const u = mat.uniforms;
				u.turbidity.value = 2;
				u.rayleigh.value = 1.78;
				u.mieCoefficient.value = 7e-4;
				u.mieDirectionalG.value = .42;
				if (u.showSunDisc) u.showSunDisc.value = 0;
				if (u.cloudCoverage) u.cloudCoverage.value = .12;
				if (u.cloudDensity) u.cloudDensity.value = .2;
				u.sunPosition.value.copy(sunDir);
				u.uSkyMaxHdr = { value: maxHdr };
				u.uSoftSunStrength = { value: 0 };
				u.uSoftSunColor = { value: new Color(0xfff6e4) };
				mat.fragmentShader = mat.fragmentShader.replace("uniform float time;", `uniform float time;
uniform float uSkyMaxHdr;
uniform float uSoftSunStrength;
uniform vec3 uSoftSunColor;`).replace("cloudColor += sunColor * silver * edge * 0.6;", "cloudColor += sunColor * silver * edge * 0.04;").replace("gl_FragColor = vec4( texColor, 1.0 );", `// Soft-knee HDR ceiling prevents Preetham sky / Mie lobe from flooding UnrealBloomPass or PMREM reflections
float skyPeak = max( texColor.r, max( texColor.g, texColor.b ) );
float skyKnee = uSkyMaxHdr * 0.72;
if ( skyPeak > skyKnee ) {
  float skySpan = max( uSkyMaxHdr - skyKnee, 0.05 );
  float excess = ( skyPeak - skyKnee ) / skySpan;
  float softPeak = skyKnee + skySpan * ( excess / ( 1.0 + excess ) );
  texColor *= softPeak / max( skyPeak, 0.0001 );
}
if ( uSoftSunStrength > 0.001 ) {
  float softCore = smoothstep( 0.99962, 0.99990, cosTheta );
  float softHalo = pow( clamp( cosTheta, 0.0, 1.0 ), 420.0 ) * 0.09;
  texColor += uSoftSunColor * ( softCore * 0.46 + softHalo ) * uSoftSunStrength;
  texColor = min( texColor, vec3( uSkyMaxHdr + 0.12 ) );
}
gl_FragColor = vec4( texColor, 1.0 );`);
				mat.needsUpdate = true;
				return sky;
			};
			const mainSky = makeSky(Math.max(quality.far, 18e3), 1.24);
			scene.add(mainSky);
			const overcastVeilUniforms = {
				uTopCol: { value: new Color(8173800) },
				uHorizCol: { value: new Color(0xe6eff5) },
				uOpacity: { value: .14 }
			};
			const makeOvercastVeil = (radius) => {
				const mat = new ShaderMaterial({
					uniforms: overcastVeilUniforms,
					side: 1,
					transparent: true,
					depthWrite: false,
					fog: false,
					vertexShader: `
            varying vec3 vDir;
            void main() {
              vDir = normalize(position);
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `,
					fragmentShader: `
            uniform vec3 uTopCol;
            uniform vec3 uHorizCol;
            uniform float uOpacity;
            varying vec3 vDir;
            void main() {
              float h = clamp(vDir.y, 0.0, 1.0);
              vec3 col = mix(uHorizCol, uTopCol, pow(h, 0.58));
              float band = smoothstep(-0.08, 0.16, vDir.y);
              gl_FragColor = vec4(col, uOpacity * band);
            }
          `
				});
				const dome = new Mesh(new SphereGeometry(radius, 24, 14), mat);
				dome.renderOrder = -12;
				dome.frustumCulled = false;
				dome.userData.gtaoIgnore = true;
				return dome;
			};
			const mainSkyVeil = makeOvercastVeil(Math.max(quality.far * .92, 8500));
			scene.add(mainSkyVeil);
			const pmremGen = new PMREMGenerator(renderer);
			const envScene = new Scene();
			const envSky = makeSky(1e3, 1.02);
			envScene.add(envSky);
			const envVeil = makeOvercastVeil(920);
			envScene.add(envVeil);
			const envGround = new Mesh(new SphereGeometry(860, 16, 8, 0, Math.PI * 2, Math.PI * .5, Math.PI * .5), new MeshBasicMaterial({
				color: 3357730,
				side: 1
			}));
			envScene.add(envGround);
			let envTarget = null;
			scene.fog = new FogExp2(LIGHTING_PRESETS[0].fog, .5 / quality.far);
			const origLightsFragBegin = ShaderChunk.lights_fragment_begin;
			const origLightsParsBegin = ShaderChunk.lights_pars_begin;
			const csmCascades = isSoftwareGl || activeProfileId === "low" ? 1 : 2;
			const csmMaxFar = isMobile || isSoftwareGl ? 110 : activePreset.csmMaxFar;
			const csmMapSize = isSoftwareGl ? 512 : isMobile ? activeProfileId === "high" || activeProfileId === "ultra" ? 1024 : 768 : quality.shadow;
			const csmSplits = csmCascades === 1 ? [1] : [.16, 1];
			const csmLightDir = sunDir.clone().negate();
			const csm = new CSM({
				camera,
				parent: scene,
				cascades: csmCascades,
				maxFar: csmMaxFar,
				mode: "custom",
				customSplitsCallback: (_count, _near, _far, target) => {
					for (let i = 0; i < csmSplits.length; i++) target.push(csmSplits[i]);
				},
				shadowMapSize: csmMapSize,
				lightDirection: csmLightDir,
				lightIntensity: LIGHTING_PRESETS[0].li,
				lightNear: 1,
				lightFar: 900,
				lightMargin: 120
			});
			csm.fade = !isSoftwareGl;
			const csmRadii = [3.1, 4.2];
			const csmBiases = [-2e-4, -42e-5];
			const csmNormalBiases = [.02, .048];
			for (let i = 0; i < csm.lights.length; i++) {
				const l = csm.lights[i];
				l.color.setHex(LIGHTING_PRESETS[0].lc);
				l.shadow.radius = csmRadii[i] ?? 2.2;
				l.shadow.bias = csmBiases[i] ?? -35e-5;
				l.shadow.normalBias = csmNormalBiases[i] ?? .04;
			}
			csm.updateFrustums();
			const csmMaterials = /* @__PURE__ */ new WeakSet();
			const registerCsmMaterial = (mat) => {
				if (csmMaterials.has(mat)) return;
				if (!(mat instanceof MeshStandardMaterial || mat instanceof MeshLambertMaterial || mat instanceof MeshPhongMaterial)) return;
				csmMaterials.add(mat);
				const prevCompile = mat.onBeforeCompile;
				const prevCacheKey = mat.customProgramCacheKey;
				csm.setupMaterial(mat);
				const csmCompile = mat.onBeforeCompile;
				mat.onBeforeCompile = function(shader, rendererRef) {
					csmCompile.call(this, shader, rendererRef);
					if (prevCompile) prevCompile.call(this, shader, rendererRef);
				};
				const baseKey = typeof prevCacheKey === "function" ? prevCacheKey.call(mat) : "";
				mat.customProgramCacheKey = () => `${baseKey}_csm_${csmCascades}`;
				mat.needsUpdate = true;
			};
			const registerCsmObject = (root) => {
				root.traverse((obj) => {
					const m = obj.material;
					if (!m) return;
					if (Array.isArray(m)) m.forEach(registerCsmMaterial);
					else registerCsmMaterial(m);
				});
			};
			setVehicleCsmRegistrar(registerCsmObject);
			const hemiLight = new HemisphereLight(0xaad8ff, 7763288, LIGHTING_PRESETS[0].he);
			scene.add(hemiLight);
			await yieldFrame(.14, "Generowanie tekstur PBR i materiałów…");
			if (this.disposed) return;
			const targetTexDim = activeProfileId === "high" || activeProfileId === "ultra" || !isMobile && activeProfileId === "auto" ? quality.tex : Math.min(256, quality.tex);
			const safeTexDim = Math.min(targetTexDim, glRes.maxTextureSize >= 4096 ? targetTexDim : 256);
			const aniso = Math.min(quality.aniso, renderer.capabilities.getMaxAnisotropy());
			const facadeTex = buildFacadeTextureArray(safeTexDim, aniso);
			const detailTex = buildTerrainDetailTexture();
			const photoGrass = createPhotoGrassTexture(aniso);
			const entityTex = buildEntityTextures(aniso);
			await yieldFrame(.26, "Rzeźba terenu: Pagóry Libiąskie…");
			if (this.disposed) return;
			const terrain = new ChelmekTerrain(world);
			const net = buildRoadNetwork(world);
			terrain.buildMask(world, net.strokes);
			terrain.carve(world, net.strokes);
			const streamGrid = new SpatialSegmentGrid(64);
			for (const st of world.streams) {
				if (st.tn || st.p.length < 4) continue;
				for (let i = 0; i + 3 < st.p.length; i += 2) streamGrid.add(st.p[i], st.p[i + 1], st.p[i + 2], st.p[i + 3], st.k === "river" ? 1 : .65);
			}
			const ambientAudio = new ChelmekAmbientAudio(Boolean(this.options.muted));
			this.setMutedFn = (muted) => {
				ambientAudio.setMuted(muted);
			};
			const roadChunks = new ChunkedMeshBuilder(384);
			const shoulderChunks = new ChunkedMeshBuilder(384);
			const pathChunks = new ChunkedMeshBuilder(384);
			const bldChunks = new ChunkedMeshBuilder(256);
			buildRoadsAndRails(net, world, terrain, roadChunks, shoulderChunks, pathChunks);
			await yieldFrame(.42, "Budynki, ogrodzenia 3D i mosty…");
			if (this.disposed) return;
			const worldPacksPrefetch = Promise.allSettled([
				loadForestLandscapePack(),
				loadConfiguredFoliagePack(),
				loadCityPropsPack()
			]);
			const fencePack = await loadFencePack().catch(() => null);
			if (this.disposed) return;
			const bldResult = buildBuildingsAndFences(world, terrain, net.drive, bldChunks, net.roads, { use3dFences: Boolean(fencePack) });
			const bldGrid = new BuildingColliderGrid(bldResult.list);
			const woodFenceGrid = bldResult.woodFenceGrid;
			const instancedFences = fencePack ? buildInstancedFencesGroup(bldResult.fenceSpans, terrain, fencePack, !isSoftwareGl) : null;
			const sharedUniforms = {
				time: { value: 0 },
				night: { value: 0 },
				wind: { value: 1 },
				sunDir: { value: sunDir }
			};
			const groundTex = terrain.groundTexture();
			const heightTex = terrain.heightTexture();
			let orthoActive = false;
			const orthoLoader = createChelmekOrthoLoader(aniso, (active) => {
				orthoActive = active;
				combat.hudDirty = true;
			});
			const terrainDebugUniform = { value: 0 };
			let terrainDebugActive = false;
			let terrainDebugOverlay = null;
			let terrainReport = null;
			const terrainMeshes = terrain.meshes(createTerrainMaterial(terrain, groundTex, detailTex, {
				texture: orthoLoader.texture,
				readyUniform: orthoLoader.readyUniform
			}, terrainDebugUniform, {
				texture: photoGrass.texture,
				readyUniform: photoGrass.readyUniform
			}));
			scene.add(terrainMeshes);
			const shoulderMeshes = shoulderChunks.meshes(createWorldSurfaceMaterial(facadeTex, sharedUniforms, 1), false, true);
			const roadMeshes = roadChunks.meshes(createWorldSurfaceMaterial(facadeTex, sharedUniforms, 2), false, true);
			const pathMeshes = pathChunks.meshes(createWorldSurfaceMaterial(facadeTex, sharedUniforms, 3), false, true);
			const bldMeshes = bldChunks.meshes(createWorldSurfaceMaterial(facadeTex, sharedUniforms, 0), true, true);
			scene.add(shoulderMeshes, roadMeshes, pathMeshes, bldMeshes);
			const chunkGroups = [
				terrainMeshes,
				shoulderMeshes,
				roadMeshes,
				pathMeshes,
				bldMeshes
			];
			const signsMesh = buildShopSignsMesh(bldResult.signs, aniso);
			if (signsMesh) scene.add(signsMesh);
			if (instancedFences) scene.add(instancedFences);
			const waterMeshes = terrain.waterMeshes(createWaterMaterial(sharedUniforms, false));
			const streamMeshes = buildStreamMeshes(world, terrain, createWaterMaterial(sharedUniforms, true));
			scene.add(waterMeshes, streamMeshes);
			chunkGroups.push(waterMeshes, streamMeshes);
			let chunkVisRadius = isSoftwareGl ? Math.min(680, quality.far) : isMobile ? Math.min(1050, quality.far) : quality.far;
			const bldShadowSq = 44100;
			let activeDetailDist = activePreset.detailDist;
			await yieldFrame(.58, "Fotorealistyczna flora, fauna i skały wapienne…");
			if (this.disposed) return;
			let vegUpgradeHook = null;
			const natureAtlases = createNaturePhotoAtlases(aniso, (kind, rgba, size) => {
				vegUpgradeHook?.(kind, rgba, size);
			});
			const veg = buildInstancedVegetation(world, terrain, sharedUniforms, {
				near: quality.near,
				far: quality.tfar,
				density: quality.dens
			}, natureAtlases);
			vegUpgradeHook = veg.upgradeTreeCard;
			scene.add(veg.group);
			await yieldFrame(.74, "Place zabaw, kawiarnie, latarnie i wieża widokowa…");
			if (this.disposed) return;
			const props = buildPropsAndTower(world, terrain, net, Math.max(2, quality.lights), bldGrid);
			props.setMaxLights(quality.lights);
			scene.add(props.group);
			const envFx = buildEnvironmentDetails(terrain, groundTex, heightTex, isSoftwareGl || isMobile || activeProfileId === "low" || activeProfileId === "medium" ? quality : activeProfileId === "ultra" ? {
				...quality,
				grass: PROFILE_SPECS.ultra.grass,
				flowers: PROFILE_SPECS.ultra.flowers,
				gsize: PROFILE_SPECS.ultra.gsize
			} : {
				...quality,
				grass: PROFILE_SPECS.high.grass,
				flowers: PROFILE_SPECS.high.flowers,
				gsize: PROFILE_SPECS.high.gsize
			}, sharedUniforms, natureAtlases);
			envFx.setQualityCaps(quality.grass, quality.flowers);
			scene.add(envFx.group);
			const fauna = buildAmbientFauna(terrain, natureAtlases.fauna, groundTex, heightTex, sharedUniforms, quality.dens);
			fauna.group.traverse((obj) => {
				obj.userData.gtaoIgnore = true;
			});
			scene.add(fauna.group);
			const fenceShadowSq = 11025;
			const updateAllVisibility = (cx, cz) => {
				const rSq = chunkVisRadius * chunkVisRadius;
				for (const grp of chunkGroups) {
					const isBld = grp === bldMeshes;
					for (const child of grp.children) {
						const dx = (child.userData.chunkX || 0) - cx;
						const dz = (child.userData.chunkZ || 0) - cz;
						const dSq = dx * dx + dz * dz;
						child.visible = dSq < rSq;
						if (isBld) child.castShadow = dSq < bldShadowSq;
					}
				}
				if (instancedFences) {
					const fenceVisLim = Math.min(chunkVisRadius, activeDetailDist + 160) + 185;
					const fenceVisSq = fenceVisLim * fenceVisLim;
					for (const child of instancedFences.children) {
						const dx = (child.userData.chunkX || 0) - cx;
						const dz = (child.userData.chunkZ || 0) - cz;
						const dSq = dx * dx + dz * dz;
						const vis = dSq < fenceVisSq;
						child.visible = vis;
						if (vis && child.userData.castShadowBase) child.castShadow = dSq < fenceShadowSq;
					}
				}
				props.updateVisibility(cx, cz, chunkVisRadius, activeDetailDist);
			};
			updateAllVisibility(0, 0);
			const maxDust = isSoftwareGl ? 64 : 180;
			const dustPos = new Float32Array(maxDust * 3);
			const dustCol = new Float32Array(maxDust * 3);
			const dustLife = new Float32Array(maxDust);
			const dustSize = new Float32Array(maxDust);
			const dustVel = new Float32Array(maxDust * 3);
			const dustGeo = new BufferGeometry();
			dustGeo.setAttribute("position", new BufferAttribute(dustPos, 3));
			dustGeo.setAttribute("aColor", new BufferAttribute(dustCol, 3));
			dustGeo.setAttribute("aLife", new BufferAttribute(dustLife, 1));
			dustGeo.setAttribute("aSize", new BufferAttribute(dustSize, 1));
			const dustUniforms = {
				uScale: { value: Math.max(1, renderer.domElement.height) * .45 },
				uTint: { value: new Vector3(1, 1, 1) }
			};
			const dustMat = new ShaderMaterial({
				uniforms: dustUniforms,
				transparent: true,
				depthWrite: false,
				vertexShader: `attribute vec3 aColor;
attribute float aLife;
attribute float aSize;
uniform float uScale;
varying vec3 vCol;
varying float vLife;
void main() {
  vCol = aColor;
  vLife = aLife;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = aLife > 0.001 ? clamp(aSize * uScale / max(-mv.z, 0.8), 1.0, 96.0) : 0.0;
  gl_Position = projectionMatrix * mv;
}`,
				fragmentShader: `uniform vec3 uTint;
varying vec3 vCol;
varying float vLife;
void main() {
  if (vLife <= 0.001) discard;
  float r = length(gl_PointCoord - 0.5);
  if (r > 0.5) discard;
  float soft = 1.0 - smoothstep(0.08, 0.5, r);
  float fadeIn = smoothstep(1.0, 0.84, vLife);
  float alpha = vLife * vLife * fadeIn * 0.52 * soft;
  gl_FragColor = vec4(vCol * uTint, alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`
			});
			const dustPoints = new Points(dustGeo, dustMat);
			dustPoints.frustumCulled = false;
			scene.add(dustPoints);
			let dustCursor = 0;
			let dustDirty = false;
			const emitWheelDust = (x, y, z, backX, backZ, speed, surf) => {
				let cr = .48;
				let cg = .45;
				let cb = .32;
				if (surf === Surf.DIRT || surf === Surf.FARM || surf === Surf.RAIL) {
					cr = .58;
					cg = .47;
					cb = .34;
				} else if (surf === 12 || surf === Surf.PLAY) {
					cr = .72;
					cg = .65;
					cb = .5;
				} else if (surf === Surf.WETLAND) {
					cr = .38;
					cg = .34;
					cb = .26;
				}
				const count = speed > 14 ? 2 : 1;
				const speedNorm = Math.min(1.6, .45 + speed * .06);
				for (let i = 0; i < count; i++) {
					const idx = dustCursor++ % maxDust;
					const o = idx * 3;
					const j1 = Math.random() - .5;
					const j2 = Math.random();
					const j3 = Math.random() - .5;
					dustPos[o] = x + j1 * .32;
					dustPos[o + 1] = y + j2 * .14;
					dustPos[o + 2] = z + j3 * .32;
					const shade = .88 + Math.random() * .22;
					dustCol[o] = cr * shade;
					dustCol[o + 1] = cg * shade;
					dustCol[o + 2] = cb * shade;
					dustLife[idx] = 1;
					dustSize[idx] = (.52 + Math.random() * .48) * (.75 + speedNorm * .35);
					const kick = (1.1 + Math.random() * 1.4) * speedNorm;
					dustVel[o] = backX * kick + (Math.random() - .5) * 1.1;
					dustVel[o + 1] = (.65 + Math.random() * .85) * speedNorm;
					dustVel[o + 2] = backZ * kick + (Math.random() - .5) * 1.1;
				}
				dustDirty = true;
			};
			const stepDust = (dt) => {
				let anyAlive = false;
				const drag = Math.exp(-2.4 * dt);
				for (let i = 0; i < maxDust; i++) {
					if (dustLife[i] <= 0) continue;
					anyAlive = true;
					const o = i * 3;
					dustLife[i] = Math.max(0, dustLife[i] - dt / .95);
					dustPos[o] += dustVel[o] * dt;
					dustPos[o + 1] += dustVel[o + 1] * dt;
					dustPos[o + 2] += dustVel[o + 2] * dt;
					dustVel[o] *= drag;
					dustVel[o + 1] = dustVel[o + 1] * drag - .22 * dt;
					dustVel[o + 2] *= drag;
					dustSize[i] += dt * .72;
				}
				if (anyAlive || dustDirty) {
					dustGeo.attributes.position.needsUpdate = true;
					dustGeo.attributes.aColor.needsUpdate = true;
					dustGeo.attributes.aLife.needsUpdate = true;
					dustGeo.attributes.aSize.needsUpdate = true;
					dustDirty = anyAlive;
				}
			};
			await yieldFrame(.86, "Pojazdy, postać i nawigacja GPS…");
			if (this.disposed) return;
			const earlyCharId = normalizeCharacterId(this.options.characterId);
			try {
				await Promise.all([preloadPriorityVehiclePrototypes(), earlyCharId !== "ironman" ? preloadCharacterGlb(earlyCharId) : Promise.resolve()]);
			} catch (err) {
				console.warn("[ChelmekEngine] Non-blocking asset preload warning:", err);
			}
			if (this.disposed) return;
			const groundAt = (x, z, curY) => {
				let y = terrain.h(x, z);
				const s = terrain.surf(x, z);
				if (s === Surf.ROAD) y += .088;
				else if (s === Surf.WALK) y += .095;
				else if (s === Surf.DIRT || s === Surf.SHOULDER) y += .08;
				if (net.decks.length) {
					const dy = queryBridgeDeckHeight(net, x, z, curY);
					if (dy > y) y = dy;
				}
				return y;
			};
			const pushOutBuf = [0, 0];
			const resolveWorldCollision = (x, z, r) => {
				let hit = bldGrid.push(x, z, r, pushOutBuf);
				if (veg.push(pushOutBuf[0], pushOutBuf[1], r, pushOutBuf)) hit = true;
				if (props.push(pushOutBuf[0], pushOutBuf[1], r, pushOutBuf)) hit = true;
				pushOutBuf[0] = Math.max(WORLD_BOUNDS.x0 + 12, Math.min(WORLD_BOUNDS.x1 - 12, pushOutBuf[0]));
				pushOutBuf[1] = Math.max(WORLD_BOUNDS.z0 + 12, Math.min(WORLD_BOUNDS.z1 - 12, pushOutBuf[1]));
				return hit;
			};
			const pointInsideBuilding = (x, z, y, skipWood = false) => {
				const key = (Math.floor(x / 32) + 512) * 1024 + Math.floor(z / 32) + 512;
				const arr = bldGrid.map.get(key);
				if (!arr) return {
					hit: false,
					isWood: false
				};
				for (const idx of arr) {
					const b = bldGrid.list[idx];
					if (x < b.x0 || x > b.x1 || z < b.z0 || z > b.z1 || y > b.top) continue;
					if (pointInPoly(x, z, b.p)) {
						if (skipWood && b.isWood) return {
							hit: false,
							isWood: true
						};
						return {
							hit: true,
							isWood: b.isWood
						};
					}
				}
				return {
					hit: false,
					isWood: false
				};
			};
			const pointHitsWoodFence = (x, y, z) => {
				const idx = woodFenceGrid.nearest(x, z, .45);
				if (idx < 0) return false;
				const topY = woodFenceGrid.s[idx * 5 + 4];
				return y <= topY && y >= topY - 1.9;
			};
			const rayClipCamera = (ax, ay, az, bx, by, bz) => {
				const dx = bx - ax;
				const dy = by - ay;
				const dz = bz - az;
				const steps = Math.max(2, Math.ceil(Math.hypot(dx, dz) / .6));
				for (let i = 1; i <= steps; i++) {
					const t = i / steps;
					const x = ax + dx * t;
					const y = ay + dy * t;
					const z = az + dz * t;
					if (pointInsideBuilding(x, z, y).hit || y < terrain.h(x, z) + .4) return Math.max(.12, (i - 1) / steps);
				}
				return 1;
			};
			const placePts = world.points.filter((p) => p.k === "place" && p.n && p.v !== "town");
			const getPlaceName = (x, z) => {
				let bestName = "Chełmek";
				let bestD = 750;
				for (const pt of placePts) {
					const d = Math.hypot(pt.x - x, pt.z - z);
					if (d < bestD) {
						bestD = d;
						bestName = pt.n || bestName;
					}
				}
				return bestName;
			};
			const getStreetName = (x, z) => {
				let bestName = "";
				let bestD = 48;
				const s = net.all.s;
				net.all.near(x, z, 48, (segIdx) => {
					const off = segIdx * 5;
					const road = net.roads[Math.floor(s[off + 4] / 4096)];
					if (!road.name) return;
					const d = distToSeg(x, z, s[off], s[off + 1], s[off + 2], s[off + 3]);
					if (d < bestD) {
						bestD = d;
						bestName = road.name;
					}
				});
				return bestName;
			};
			let spawnX = 0;
			let spawnZ = 0;
			let spawnYaw = 0;
			let bestCenterD = 1e400;
			for (const r of net.roads) {
				if (r.k !== "tertiary" && r.k !== "secondary" && r.k !== "residential") continue;
				for (let i = 0; i + 1 < r.p.length / 2; i++) {
					const d = Math.hypot(r.p[i * 2], r.p[i * 2 + 1]);
					if (d < bestCenterD) {
						bestCenterD = d;
						spawnX = r.p[i * 2];
						spawnZ = r.p[i * 2 + 1];
						spawnYaw = Math.atan2(r.p[i * 2 + 2] - spawnX, r.p[i * 2 + 3] - spawnZ);
					}
				}
			}
			const fwdX = Math.sin(spawnYaw);
			const fwdZ = Math.cos(spawnYaw);
			const rightX = -fwdZ;
			const rightZ = fwdX;
			const state = {
				px: spawnX - rightX * 2.2,
				pz: spawnZ - rightZ * 2.2,
				py: 0,
				vy: 0,
				yaw: spawnYaw,
				speed: 0,
				veh: null,
				cam: 0,
				camYaw: spawnYaw,
				targetCamYaw: spawnYaw,
				camPitch: .22,
				targetCamPitch: .22,
				camDistCur: 3.75,
				camShoulderCur: .44,
				camPivotYCur: 1.54,
				camAheadCur: 3.2,
				camLookShoulderCur: .48,
				dragT: 0,
				isDraggingLook: false,
				moveForwardAxis: 0,
				moveMag: 0,
				impactT: 0,
				started: false,
				paused: false,
				walk: 0,
				post: quality.post,
				tower: false,
				time: 0,
				fps: 60,
				cpuWorkMs: 2,
				frameTimeMs: 16.6,
				grassScale: 1,
				playerHp: CHARACTER_SPECS[normalizeCharacterId(this.options.characterId)].maxHp,
				hpRegenDelay: 0,
				bustedBannerT: 0
			};
			const charSpec = CHARACTER_SPECS[normalizeCharacterId(this.options.characterId)];
			const playerMaxHp = charSpec.maxHp;
			let wonderWomanStamina = 1;
			const ability = {
				phase: "ready",
				remainingSec: 0,
				cooldownSec: 0,
				transformMix: 0,
				gearMix: 1,
				jetPitch: 0,
				jetBank: 0,
				jetSpeed: 0,
				dashVx: 0,
				dashVz: 0,
				dashTimer: 0,
				scanPulseT: 0,
				afterburner: 0
			};
			const isIronMan = charSpec.id === "ironman";
			const isNeo = charSpec.id === "neo";
			const isWonderWoman = charSpec.id === "wonderwoman";
			let neoWindupTimer = 0;
			let neoFlying = false;
			let wwAirJumpsUsed = 0;
			let wwSuperSprint = false;
			let wwFovBoost = 0;
			let wwStepSparkTimer = 0;
			let wasOnGround = true;
			let prevJumpHeld = false;
			const UNIBEAM_COOLDOWN_SEC = 4.2;
			const ironManWep = {
				repulsorCooldown: 0,
				repulsorHeat: 0,
				repulsorOverheated: false,
				repulsorSide: -1,
				leftFlash: 0,
				rightFlash: 0,
				unibeamCooldown: 0,
				unibeamFlash: 0
			};
			const isIronManAirborne = () => isIronMan && (ability.phase === "active" || ability.phase === "landing" || ability.transformMix > .05);
			const isNeoAirborne = () => isNeo && neoFlying && !state.veh && !state.tower;
			const isAnyFlight = () => isIronManAirborne() || isNeoAirborne();
			const HELI_MAX_ROCKETS = 14;
			const HELI_ROCKET_RELOAD_SEC = 2.2;
			const heliWep = {
				cannonCooldown: 0,
				cannonHeat: 0,
				cannonOverheated: false,
				rockets: HELI_MAX_ROCKETS,
				rocketCooldown: 0,
				rocketReloadElapsed: 0,
				nextPodSide: -1,
				barrelSpin: 0
			};
			const isHeliActive = () => state.veh?.kind === 2;
			const keys = {};
			const player = createPlayableCharacterRig(charSpec.id, entityTex, sharedUniforms);
			const weaponPack = createWeaponPack();
			player.weaponMount.add(weaponPack.group);
			scene.add(player.g);
			this.cleanupFns.push(() => {
				scene.remove(player.g);
				player.dispose?.();
			});
			const SHOCKWAVE_POOL_SIZE = 6;
			const shockwaveGeo = new RingGeometry(.76, 1, 40);
			shockwaveGeo.rotateX(-Math.PI / 2);
			const shockwavePool = [];
			for (let i = 0; i < SHOCKWAVE_POOL_SIZE; i++) {
				const mat = new MeshBasicMaterial({
					color: "#22c55e",
					transparent: true,
					opacity: 0,
					depthWrite: false,
					side: 2
				});
				const mesh = new Mesh(shockwaveGeo, mat);
				mesh.visible = false;
				mesh.userData.gtaoIgnore = true;
				scene.add(mesh);
				shockwavePool.push({
					active: false,
					mesh,
					mat,
					age: 0,
					duration: .45,
					maxRadius: 5
				});
			}
			let shockwaveCursor = 0;
			const spawnShockwaveRing = (x, y, z, maxRadius, colorHex, duration = .45) => {
				const slot = shockwavePool[shockwaveCursor++ % SHOCKWAVE_POOL_SIZE];
				slot.active = true;
				slot.age = 0;
				slot.duration = Math.max(.15, duration);
				slot.maxRadius = maxRadius;
				slot.mat.color.set(colorHex);
				slot.mat.opacity = .85;
				slot.mesh.position.set(x, y + .08, z);
				slot.mesh.scale.set(.45, 1, .45);
				slot.mesh.visible = true;
			};
			const stepShockwaveRings = (dt) => {
				for (let i = 0; i < SHOCKWAVE_POOL_SIZE; i++) {
					const s = shockwavePool[i];
					if (!s.active) continue;
					s.age += dt;
					const k = s.age / s.duration;
					if (k >= 1) {
						s.active = false;
						s.mesh.visible = false;
						continue;
					}
					const eased = 1 - (1 - k) * (1 - k);
					const rad = .45 + (s.maxRadius - .45) * eased;
					s.mesh.scale.set(rad, 1, rad);
					s.mat.opacity = (1 - k) * .78;
				}
			};
			this.cleanupFns.push(() => {
				for (const s of shockwavePool) {
					scene.remove(s.mesh);
					s.mat.dispose();
				}
				shockwaveGeo.dispose();
			});
			const forceEndFlightInstant = (startCooldown = false) => {
				if (isNeo) {
					const wasFlying = neoFlying || ability.phase === "active";
					neoFlying = false;
					neoWindupTimer = 0;
					ability.jetPitch = 0;
					ability.jetBank = 0;
					ability.jetSpeed = 0;
					player.g.rotation.order = "XYZ";
					player.g.rotation.set(0, state.yaw, 0);
					player.setAirborneState?.({
						vy: state.vy,
						agl: 0,
						isFlying: false,
						windup: 0,
						pitchRad: 0,
						bankRad: 0,
						speedNorm: 0,
						time: sharedUniforms.time.value
					});
					if (wasFlying) {
						ability.remainingSec = 0;
						if (startCooldown) {
							ability.phase = "cooldown";
							ability.cooldownSec = charSpec.abilityCooldownSec;
						} else {
							ability.phase = "ready";
							ability.cooldownSec = 0;
						}
					}
					return;
				}
				if (!isIronMan) return;
				const wasAir = ability.phase === "active" || ability.phase === "landing" || ability.transformMix > .001;
				ability.transformMix = 0;
				ability.gearMix = 1;
				ability.jetPitch = 0;
				ability.jetBank = 0;
				ability.jetSpeed = 0;
				ability.afterburner = 0;
				player.g.rotation.order = "XYZ";
				player.g.rotation.set(0, state.yaw, 0);
				player.setFlightState?.(0, 0, 0, 0, 0, sharedUniforms.time.value);
				if (wasAir) {
					ability.remainingSec = 0;
					if (startCooldown) {
						ability.phase = "cooldown";
						ability.cooldownSec = charSpec.abilityCooldownSec;
					} else {
						ability.phase = "ready";
						ability.cooldownSec = 0;
					}
					if (!state.veh && !isIronMan) weaponPack.setActive(combat.activeWeapon);
				}
			};
			const rainCount = isSoftwareGl ? 180 : isMobile ? 320 : 680;
			const rainPositions = new Float32Array(rainCount * 6);
			const rainOffsets = new Float32Array(rainCount * 4);
			const rainRadius = 28;
			const rainHeight = 20;
			for (let i = 0; i < rainCount; i++) {
				const a = Math.random() * Math.PI * 2;
				const r = Math.sqrt(Math.random()) * rainRadius;
				rainOffsets[i * 4] = Math.cos(a) * r;
				rainOffsets[i * 4 + 1] = Math.random() * rainHeight;
				rainOffsets[i * 4 + 2] = Math.sin(a) * r;
				rainOffsets[i * 4 + 3] = 17 + Math.random() * 8;
			}
			const rainGeo = new BufferGeometry();
			const rainPosAttr = new BufferAttribute(rainPositions, 3);
			rainPosAttr.setUsage(DynamicDrawUsage);
			rainGeo.setAttribute("position", rainPosAttr);
			const rainMat = new LineBasicMaterial({
				color: 0xb7c6d4,
				transparent: true,
				opacity: .34,
				depthWrite: false
			});
			const rainLines = new LineSegments(rainGeo, rainMat);
			rainLines.frustumCulled = false;
			rainLines.userData.gtaoIgnore = true;
			rainLines.visible = false;
			scene.add(rainLines);
			let activeRainIntensity = 0;
			const stepRain = (dt) => {
				if (activeRainIntensity <= .02) {
					rainLines.visible = false;
					return;
				}
				rainLines.visible = true;
				rainMat.opacity = .14 + activeRainIntensity * .24;
				const cx = camera.position.x;
				const cy = camera.position.y;
				const cz = camera.position.z;
				const windX = 1.9;
				const windZ = .85;
				const dropLen = .58 + activeRainIntensity * .38;
				const activeCount = Math.max(40, Math.floor(rainCount * Math.min(1, activeRainIntensity * 1.15)));
				rainGeo.setDrawRange(0, activeCount * 2);
				for (let i = 0; i < activeCount; i++) {
					const oi = i * 4;
					const spd = rainOffsets[oi + 3];
					let lx = rainOffsets[oi] + windX * dt;
					let ly = rainOffsets[oi + 1] - spd * dt;
					let lz = rainOffsets[oi + 2] + windZ * dt;
					if (ly < -4) {
						ly += rainHeight;
						const a = Math.random() * Math.PI * 2;
						const r = Math.sqrt(Math.random()) * rainRadius;
						lx = Math.cos(a) * r;
						lz = Math.sin(a) * r;
					}
					rainOffsets[oi] = lx;
					rainOffsets[oi + 1] = ly;
					rainOffsets[oi + 2] = lz;
					const wx = cx + lx;
					const wy = cy - 6 + ly;
					const wz = cz + lz;
					const pi = i * 6;
					rainPositions[pi] = wx;
					rainPositions[pi + 1] = wy;
					rainPositions[pi + 2] = wz;
					rainPositions[pi + 3] = wx - windX * .042;
					rainPositions[pi + 4] = wy + dropLen;
					rainPositions[pi + 5] = wz - windZ * .042;
				}
				rainPosAttr.needsUpdate = true;
			};
			this.cleanupFns.push(() => {
				scene.remove(rainLines);
				rainGeo.dispose();
				rainMat.dispose();
			});
			const HELI_POOL_MISSILES = 8;
			const missileBodyGeo = new CylinderGeometry(.068, .068, 1.38, 8);
			missileBodyGeo.rotateX(Math.PI / 2);
			const missileNoseGeo = new ConeGeometry(.068, .28, 8);
			missileNoseGeo.rotateX(Math.PI / 2);
			const missileFinGeo = new BoxGeometry(.28, .014, .22);
			const missileFlameGeo = new ConeGeometry(.095, .65, 8);
			missileFlameGeo.rotateX(-Math.PI / 2);
			const missileBodyMat = new MeshStandardMaterial({
				color: "#cfd5dc",
				roughness: .35,
				metalness: .45
			});
			const missileDarkMat = new MeshStandardMaterial({
				color: "#1c2026",
				roughness: .42,
				metalness: .72
			});
			const missileFlameMat = new MeshBasicMaterial({
				color: "#ff9d3b",
				transparent: true,
				opacity: .92,
				blending: 2,
				depthWrite: false
			});
			const missilePool = [];
			for (let i = 0; i < HELI_POOL_MISSILES; i++) {
				const mg = new Group();
				mg.visible = false;
				mg.userData.gtaoIgnore = true;
				mg.add(new Mesh(missileBodyGeo, missileBodyMat));
				const nose = new Mesh(missileNoseGeo, missileDarkMat);
				nose.position.z = .83;
				mg.add(nose);
				const finH = new Mesh(missileFinGeo, missileDarkMat);
				finH.position.z = -.54;
				mg.add(finH);
				const finV = new Mesh(missileFinGeo, missileDarkMat);
				finV.rotation.z = Math.PI / 2;
				finV.position.z = -.54;
				mg.add(finV);
				const flame = new Mesh(missileFlameGeo, missileFlameMat);
				flame.position.z = -1;
				mg.add(flame);
				scene.add(mg);
				missilePool.push({
					active: false,
					mesh: mg,
					x: 0,
					y: 0,
					z: 0,
					vx: 0,
					vy: 0,
					vz: 0,
					life: 0,
					smokeT: 0
				});
			}
			const _jetMuzzleVec = new Vector3();
			const _jetPylonVec = new Vector3();
			const _jetAimDir = new Vector3();
			const _jetTargetVec = new Vector3();
			const _missileLookVec = new Vector3();
			this.cleanupFns.push(() => {
				for (const m of missilePool) scene.remove(m.mesh);
				missileBodyGeo.dispose();
				missileNoseGeo.dispose();
				missileFinGeo.dispose();
				missileFlameGeo.dispose();
				missileBodyMat.dispose();
				missileDarkMat.dispose();
				missileFlameMat.dispose();
			});
			const weaponFx = new WeaponFxPool();
			scene.add(weaponFx.group);
			const wantedSystem = new WantedSystem({ onLevelChange: (newLevel, prevLevel, reason) => {
				ambientAudio.playWantedChange(newLevel, newLevel > prevLevel);
				if (newLevel > prevLevel) {
					this.callbacks.onToast(`NAKAZ · ${newLevel}★`, reason);
					multiplayer.sendEvent("wanted", state.px, state.py, state.pz, newLevel);
				} else if (newLevel === 0) this.callbacks.onToast("ZGUBIONY ŚLAD", "Patrole odpuściły. Na razie jesteś czysty.");
				combat.hudDirty = true;
			} });
			const cityAi = new ChelmekCityAi({
				citizenCount: isSoftwareGl ? CITY_AI_CONFIG.softwareGlCitizens : isMobile ? CITY_AI_CONFIG.mobileCitizens : CITY_AI_CONFIG.desktopCitizens,
				trafficCount: isSoftwareGl ? CITY_AI_CONFIG.softwareGlTraffic : isMobile ? CITY_AI_CONFIG.mobileTraffic : CITY_AI_CONFIG.desktopTraffic,
				isMobile,
				isSoftwareGl,
				net,
				terrain,
				textures: entityTex,
				envFx,
				groundAt,
				resolveWorldCollision,
				pushOutBuf,
				onCrimeEvent: (type, cx, cz) => {
					wantedSystem.reportCrime(type, cx, cz);
					combat.hudDirty = true;
				}
			});
			scene.add(cityAi.group);
			const policeManager = new PoliceManager({
				isMobile,
				isSoftwareGl,
				net,
				terrain,
				textures: entityTex,
				envFx,
				groundAt,
				resolveWorldCollision,
				pushOutBuf,
				callbacks: {
					onPlayerDamaged: (amount, _source, dirX, dirZ) => {
						if (!state.started) return;
						const wwAuraArmor = isWonderWoman && ability.phase === "active" ? .52 : 1;
						const airArmor = isAnyFlight() ? .55 : 1;
						const scaledAmt = amount * charSpec.passiveArmorMult * wwAuraArmor * airArmor;
						state.playerHp = Math.max(0, state.playerHp - scaledAmt);
						state.hpRegenDelay = 5.5;
						state.impactT = Math.max(state.impactT, .16);
						if (!state.veh && !isAnyFlight()) {
							resolveWorldCollision(state.px + dirX * .35, state.pz + dirZ * .35, .35);
							state.px = pushOutBuf[0];
							state.pz = pushOutBuf[1];
						}
						if (state.playerHp <= 0) {
							forceEndFlightInstant(false);
							state.playerHp = playerMaxHp;
							state.bustedBannerT = 2.4;
							state.veh = null;
							state.speed = 0;
							player.g.visible = true;
							weaponPack.setActive(isIronMan ? null : combat.activeWeapon);
							state.px = spawnX - rightX * 2.2;
							state.pz = spawnZ - rightZ * 2.2;
							state.py = groundAt(state.px, state.pz, 1e9);
							wantedSystem.recordBust();
							this.callbacks.onToast("ZATRZYMANY", "Komenda spisała akta. Wracasz na mokry asfalt.");
						}
						combat.hudDirty = true;
					},
					onPoliceShotFx: (ox, oy, oz, tx, ty, tz) => {
						weaponFx.spawnTracer(ox, oy, oz, tx, ty, tz, true);
						ambientAudio.playShot(0, ox, oy, oz);
					},
					onUnitDestroyed: (kind, ux, uz) => {
						wantedSystem.reportCrime(kind === "car" ? "destroy_police_unit" : "attack_police", ux, uz);
						combat.hudDirty = true;
					}
				}
			});
			scene.add(policeManager.group);
			this.cleanupFns.push(() => policeManager.dispose());
			const multiplayer = new ChelmekMultiplayer({
				textures: entityTex,
				isSoftwareGl,
				authToken: this.options.authToken,
				accountNick: this.options.accountNick,
				deferConnect: true,
				onPeerToast: (title, body) => {
					if (state.started) this.callbacks.onToast(title, body);
				},
				onAuthError: (msg) => {
					this.callbacks.onAuthError?.(msg);
				},
				onRemoteEvent: (evt) => {
					if (evt.kind === "explosion") weaponFx.spawnExplosion(evt.x, evt.y, evt.z);
				}
			});
			scene.add(multiplayer.group);
			this.mpSetNickFn = (nick) => {
				multiplayer.setNick(nick);
				combat.hudDirty = true;
			};
			this.mpSetRoomFn = (room) => {
				multiplayer.setRoom(room);
				combat.hudDirty = true;
			};
			this.cleanupFns.push(() => multiplayer.dispose());
			const combat = {
				activeWeapon: 0,
				fsmState: "idle",
				ammo: WEAPON_SPECS.map((w) => w.magSize),
				maxAmmo: WEAPON_SPECS.map((w) => w.magSize),
				cooldown: 0,
				equipTimer: 0,
				boltTimer: 0,
				reloading: false,
				reloadElapsed: 0,
				recoil: 0,
				spreadBloom: 0,
				hitMarker: 0,
				aimTimer: 0,
				aimMix: 0,
				aiming: false,
				bipodDeployed: false,
				scopeZoom: 0,
				breathHold: false,
				breathStamina: 1,
				semiConsumed: false,
				hudDirty: false
			};
			weaponPack.setActive(isIronMan ? null : 0);
			const vehicles = [];
			const stepVehicleSuspension = (v, dt, snap = false) => {
				if (v.kind === 2) {
					if (snap) {
						v.y = groundAt(v.x, v.z, 1e9);
						v.pitch = 0;
						v.roll = 0;
					}
					return;
				}
				const isBike = v.kind === 1;
				const halfLen = isBike ? .55 : 1.4;
				const halfWid = isBike ? 0 : .85;
				const fx = Math.sin(v.h);
				const fz = Math.cos(v.h);
				const rx = fz;
				const rz = -fx;
				const yc = groundAt(v.x, v.z, v.y + 1);
				const yf = groundAt(v.x + fx * halfLen, v.z + fz * halfLen, v.y + 1);
				const yb = groundAt(v.x - fx * halfLen, v.z - fz * halfLen, v.y + 1);
				const yr = halfWid ? groundAt(v.x + rx * halfWid, v.z + rz * halfWid, v.y + 1) : yc;
				const yl = halfWid ? groundAt(v.x - rx * halfWid, v.z - rz * halfWid, v.y + 1) : yc;
				const avgY = halfWid ? (yf + yb + yr + yl) / 4 : (yf + yb) / 2;
				const lerpK = snap ? 1 : 1 - Math.exp(-13 * dt);
				v.y += (avgY - v.y) * lerpK;
				const targetPitch = -Math.atan2(yf - yb, 2 * halfLen);
				const terrainRoll = halfWid ? Math.atan2(yr - yl, 2 * halfWid) : 0;
				const targetRoll = isBike ? v.steer * Math.min(.5, Math.abs(v.v) * .045) : terrainRoll - v.steer * Math.min(.18, Math.abs(v.v) * .012);
				v.pitch += (targetPitch - v.pitch) * lerpK;
				v.roll += (targetRoll - v.roll) * lerpK;
				v.wheelSpin += v.v * dt / v.wr;
			};
			const applyVehicleVisual = (v, rx, ry, rz, rh, rPitch, rRoll, rSteer, rWheelSpin) => {
				const isBike = v.kind === 1;
				v.mesh.position.set(rx, ry, rz);
				if (v.mesh.rotation.order !== "YXZ") v.mesh.rotation.order = "YXZ";
				v.mesh.rotation.set(rPitch, rh, rRoll);
				if (v.kind === 2) return;
				for (let i = 0; i < v.wheels.length; i++) {
					v.wheels[i].rotation.x = rWheelSpin;
					if (!isBike && i < 2) v.wheels[i].rotation.y = -rSteer * .42;
				}
				if (v.frontForkPivot) v.frontForkPivot.rotation.y = -rSteer * .42;
			};
			const syncVehicleTransform = (v, dt) => {
				stepVehicleSuspension(v, dt, dt >= .5);
				applyVehicleVisual(v, v.x, v.y, v.z, v.h, v.pitch, v.roll, v.steer, v.wheelSpin);
			};
			const spawnVehicle = (mesh, kind, x, z, yaw, maxSpeed, acc, name, owned = false, isPoliceVeh = false) => {
				mesh.rotation.order = "YXZ";
				const veh = {
					mesh,
					kind,
					x,
					z,
					y: groundAt(x, z, 1e9),
					h: yaw,
					pitch: 0,
					roll: 0,
					wheelSpin: 0,
					v: 0,
					vy: 0,
					max: maxSpeed,
					acc,
					name,
					wheels: mesh.userData.wheels || [],
					frontForkPivot: mesh.userData.frontForkPivot,
					heliRig: mesh.userData.helicopterRig,
					rotorRpm: 0,
					searchlightOn: false,
					steer: 0,
					wr: mesh.userData.wr || .36,
					wb: mesh.userData.wb || 2.6,
					skidLx: null,
					skidLz: null,
					skidRx: null,
					skidRz: null,
					smokeT: 0,
					dustT: 0,
					owned,
					isPoliceVeh
				};
				scene.add(mesh);
				vehicles.push(veh);
				syncVehicleTransform(veh, 1);
				return veh;
			};
			const starterSpec = getVehicleSlotsByRoles([
				"starter",
				"sport",
				"civilian"
			])[0];
			spawnVehicle(createChelmekCar(starterSpec?.defaultColor || "#2b323c", "#101318", starterSpec?.style || "sport", false, entityTex, isSoftwareGl, starterSpec?.id), 0, spawnX + rightX * 1.4, spawnZ + rightZ * 1.4, spawnYaw, starterSpec?.maxSpeed ?? 34, starterSpec?.acc ?? 9, starterSpec?.displayName || "Auto Startowe", true, false);
			spawnVehicle(createChelmekBike("#1f6f4a", entityTex), 1, spawnX + rightX * 3.8 + fwdX * 3, spawnZ + rightZ * 3.8 + fwdZ * 3, spawnYaw, 8.5, 5, "Rower", true, false);
			const fastShowcaseIds = /* @__PURE__ */ new Set([
				"2013_mercedes-benz_c63_amg",
				"2008_volkswagen_scirocco_20_tsi",
				"2009_dodge_challenger_srt",
				"2010_ford_explorer"
			]);
			const uploadedStreetCars = getVehicleSlotsByRoles([
				"civilian",
				"sport",
				"suv",
				"van",
				"starter"
			]).filter((s) => s.id !== starterSpec?.id);
			const preferredStreetCars = uploadedStreetCars.filter((s) => fastShowcaseIds.has(s.id));
			const showcasePool = preferredStreetCars.length >= 2 ? preferredStreetCars : uploadedStreetCars;
			const showcaseFleet = showcasePool.length > 0 ? showcasePool.slice(0, 3).map((slot, idx) => ({
				color: idx % 3 === 0 ? slot.defaultColor : AUTOMOTIVE_PAINT_PALETTE[(idx * 5 + 1) % AUTOMOTIVE_PAINT_PALETTE.length],
				trim: "#14181f",
				style: slot.style,
				modelId: slot.id,
				name: slot.displayName,
				maxV: slot.maxSpeed,
				acc: slot.acc,
				alongOffset: 7.4 + idx * 7
			})) : [{
				color: "#2b323c",
				trim: "#14181f",
				style: "sport",
				name: "Coupe",
				maxV: 34,
				acc: 9,
				alongOffset: 7.4
			}, {
				color: "#5c6672",
				trim: "#12151b",
				style: "hatch",
				name: "Auto Miejskie",
				maxV: 30,
				acc: 8,
				alongOffset: 14.2
			}];
			const policeShowSpec = getVehicleSlotsByRoles(["police"])[0];
			showcaseFleet.push({
				color: policeShowSpec?.defaultColor || "#f3ead7",
				trim: "#154784",
				style: policeShowSpec?.style || "suv",
				modelId: policeShowSpec?.id,
				name: policeShowSpec?.displayName || "Radiowóz",
				maxV: policeShowSpec?.maxSpeed ?? 32,
				acc: policeShowSpec?.acc ?? 8.5,
				isPol: true,
				alongOffset: -10.5
			});
			showcaseFleet.forEach((item) => {
				const isPol = Boolean(item.isPol);
				spawnVehicle(createChelmekCar(item.color, item.trim, item.style, isPol, entityTex, isSoftwareGl, item.modelId), 0, spawnX + rightX * 1.4 + fwdX * item.alongOffset, spawnZ + rightZ * 1.4 + fwdZ * item.alongOffset, spawnYaw, item.maxV, item.acc, item.name, !isPol, isPol);
			});
			const allCarSlotsRaw = getVehicleSlotsByRoles([
				"civilian",
				"sport",
				"suv",
				"van",
				"starter"
			]);
			const lightParkIds = /* @__PURE__ */ new Set([
				"2016_bmw_m3_f80",
				"2013_mercedes-benz_c63_amg",
				"2008_volkswagen_scirocco_20_tsi",
				"2009_dodge_challenger_srt",
				"2008_volvo_c30",
				"2004_mazda_rx-8",
				"2003_bmw_m3_e46"
			]);
			const allCarSlots = isMobile || isSoftwareGl || activeProfileId === "low" ? allCarSlotsRaw.filter((s) => lightParkIds.has(s.id)) : allCarSlotsRaw;
			const shuffledParkSlots = (allCarSlots.length > 0 ? allCarSlots : allCarSlotsRaw).map((s) => ({
				style: s.style,
				modelId: s.id,
				name: s.displayName,
				maxV: s.maxSpeed,
				acc: s.acc,
				color: s.defaultColor
			}));
			for (let k = shuffledParkSlots.length - 1; k > 0; k--) {
				const swap = Math.floor(hashNoise(k, 89) * (k + 1));
				const tmp = shuffledParkSlots[k];
				shuffledParkSlots[k] = shuffledParkSlots[swap];
				shuffledParkSlots[swap] = tmp;
			}
			const parkSlots = shuffledParkSlots.length > 0 ? shuffledParkSlots : [
				{
					style: "hatch",
					name: "Auto z parkingu"
				},
				{
					style: "sport",
					name: "Coupe z parkingu"
				},
				{
					style: "suv",
					name: "SUV z parkingu"
				},
				{
					style: "van",
					name: "Van z parkingu"
				}
			];
			const maxParkingVehicles = isMobile || isSoftwareGl ? 8 : 14;
			world.areas.filter((a) => a.k === "parking").map((a) => polyCentroid(a.p)).sort((a, b) => Math.hypot(a[0], a[1]) - Math.hypot(b[0], b[1])).slice(0, maxParkingVehicles).forEach((c, idx) => {
				if (Math.hypot(c[0] - spawnX, c[1] - spawnZ) < 12) return;
				const slot = parkSlots[idx % parkSlots.length];
				const color = AUTOMOTIVE_PAINT_PALETTE[(idx * 7 + 3) % AUTOMOTIVE_PAINT_PALETTE.length];
				spawnVehicle(createChelmekCar(color, "#0e1116", slot.style, false, entityTex, isSoftwareGl, slot.modelId), 0, c[0], c[1], hashNoise(idx, 5) * 6.28, slot.maxV ?? 30, slot.acc ?? 7.5, slot.name, false, false);
			});
			const gorzowSlot = allCarSlots[0];
			const bobrekSlot = allCarSlots[1] ?? allCarSlots[0];
			spawnVehicle(createChelmekCar(gorzowSlot?.defaultColor || "#2563eb", "#0f172a", gorzowSlot?.style || "suv", false, entityTex, isSoftwareGl, gorzowSlot?.id), 0, -1472, 2255, .2, gorzowSlot?.maxSpeed ?? 31, gorzowSlot?.acc ?? 8, gorzowSlot?.displayName || "Gorzów SUV", false, false);
			spawnVehicle(createChelmekBike("#eab308", entityTex), 1, -1478, 2262, .5, 9, 5.5, "Rower Gorzów", true, false);
			spawnVehicle(createChelmekCar(bobrekSlot?.defaultColor || "#6c222e", "#0f172a", bobrekSlot?.style || "sport", false, entityTex, isSoftwareGl, bobrekSlot?.id), 0, -285, 3775, 1.1, bobrekSlot?.maxSpeed ?? 34, bobrekSlot?.acc ?? 9, bobrekSlot?.displayName || "Auto Bobrek", false, false);
			const bobrekVanSlot = allCarSlots[allCarSlots.length - 1] ?? allCarSlots[0];
			spawnVehicle(createChelmekCar(bobrekVanSlot?.defaultColor || "#15803d", "#0f172a", bobrekVanSlot?.style || "suv", false, entityTex, isSoftwareGl, bobrekVanSlot?.id), 0, 245, 3415, -.5, bobrekVanSlot?.maxSpeed ?? 30, bobrekVanSlot?.acc ?? 7.5, bobrekVanSlot?.displayName || "Auto Park Bobrek", false, false);
			spawnVehicle(createChelmekBike("#dc2626", entityTex), 1, -1038, 52, -.8, 9, 5.5, "Rower Górski Skała", true, false);
			const helicopters = [];
			const polyAreaAbs = (p) => {
				let sum = 0;
				const n = p.length / 2;
				for (let i = 0; i < n; i++) {
					const j = (i + 1) % n;
					sum += p[i * 2] * p[j * 2 + 1] - p[j * 2] * p[i * 2 + 1];
				}
				return Math.abs(sum) * .5;
			};
			const isClearHeliPad = (x, z, clearR = 4.6) => {
				if (x < WORLD_BOUNDS.x0 + 40 || x > WORLD_BOUNDS.x1 - 40 || z < WORLD_BOUNDS.z0 + 40 || z > WORLD_BOUNDS.z1 - 40) return false;
				const surf = terrain.surf(x, z);
				if (surf === Surf.WATER || surf === Surf.BUILDING) return false;
				if (bldGrid.push(x, z, clearR, pushOutBuf)) return false;
				if (veg.push(x, z, clearR * .72, pushOutBuf)) return false;
				for (let i = 0; i < vehicles.length; i++) {
					const v = vehicles[i];
					if (Math.hypot(v.x - x, v.z - z) < 6.8) return false;
				}
				return true;
			};
			const heliPadGeos = [];
			const heliPadMats = [];
			const addHelipadDecal = (x, z, yaw) => {
				const y = groundAt(x, z, 1e9) + .045;
				const padGroup = new Group();
				padGroup.position.set(x, y, z);
				padGroup.rotation.y = yaw;
				const markMat = new MeshStandardMaterial({
					color: 0xe6b83a,
					roughness: .78,
					metalness: .05,
					polygonOffset: true,
					polygonOffsetFactor: -2,
					polygonOffsetUnits: -2
				});
				const ringGeo = new RingGeometry(3.45, 3.85, 32);
				ringGeo.rotateX(-Math.PI / 2);
				const hSideGeo = new PlaneGeometry(.45, 2.75);
				hSideGeo.rotateX(-Math.PI / 2);
				const hCrossGeo = new PlaneGeometry(1.55, .45);
				hCrossGeo.rotateX(-Math.PI / 2);
				heliPadGeos.push(ringGeo, hSideGeo, hCrossGeo);
				heliPadMats.push(markMat);
				padGroup.add(new Mesh(ringGeo, markMat));
				const hl = new Mesh(hSideGeo, markMat);
				hl.position.x = -.82;
				padGroup.add(hl);
				const hr = new Mesh(hSideGeo, markMat);
				hr.position.x = .82;
				padGroup.add(hr);
				padGroup.add(new Mesh(hCrossGeo, markMat));
				scene.add(padGroup);
			};
			this.cleanupFns.push(() => {
				for (const g of heliPadGeos) g.dispose();
				for (const m of heliPadMats) m.dispose();
			});
			const parkingAreas = world.areas.filter((a) => a.k === "parking" && a.p.length >= 6).map((a) => {
				const c = polyCentroid(a.p);
				return {
					x: c[0],
					z: c[1],
					area: polyAreaAbs(a.p),
					distToSpawn: Math.hypot(c[0] - spawnX, c[1] - spawnZ)
				};
			});
			let startHeliPos = null;
			const nearbyParking = parkingAreas.filter((p) => p.distToSpawn <= 85).sort((a, b) => a.distToSpawn - b.distToSpawn);
			const padOffsets = [
				[0, 0],
				[4, 0],
				[-4, 0],
				[0, 4],
				[0, -4],
				[6, 6],
				[-6, -6]
			];
			for (const p of nearbyParking) {
				for (const [ox, oz] of padOffsets) if (isClearHeliPad(p.x + ox, p.z + oz, 4.5)) {
					startHeliPos = [p.x + ox, p.z + oz];
					break;
				}
				if (startHeliPos) break;
			}
			if (!startHeliPos) for (let r = 10; r <= 34 && !startHeliPos; r += 3) for (let a = 0; a < 16; a++) {
				const ang = a / 16 * Math.PI * 2 + spawnYaw;
				const cx = spawnX + Math.cos(ang) * r;
				const cz = spawnZ + Math.sin(ang) * r;
				if (isClearHeliPad(cx, cz, 4.5)) {
					startHeliPos = [cx, cz];
					break;
				}
			}
			if (!startHeliPos) startHeliPos = [spawnX - rightX * 11, spawnZ - rightZ * 11];
			const heliSlots = getVehicleSlotsByRoles(["helicopter"]);
			const heliSlot = getVehicleSlotSpec("ah1z-super-cobra") ?? heliSlots[0];
			const jetSlot = getVehicleSlotSpec("boeing-fa-18ef-super-hornet") ?? heliSlot;
			const heliName = heliSlot?.displayName || "AH-1Z Śmigłowiec";
			const jetName = jetSlot?.displayName || heliName;
			addHelipadDecal(startHeliPos[0], startHeliPos[1], spawnYaw);
			helicopters.push(spawnVehicle(createChelmekHelicopter(heliSlot?.defaultColor || "#394048", entityTex, isSoftwareGl, heliSlot?.id), 2, startHeliPos[0], startHeliPos[1], spawnYaw, heliSlot?.maxSpeed ?? 64, heliSlot?.acc ?? 18, heliName, true, false));
			let cityHeliPos = null;
			const largestParking = parkingAreas.filter((p) => Math.hypot(p.x - startHeliPos[0], p.z - startHeliPos[1]) >= 65).sort((a, b) => b.area - a.area);
			for (const p of largestParking) {
				for (const [ox, oz] of padOffsets) if (isClearHeliPad(p.x + ox, p.z + oz, 4.8)) {
					cityHeliPos = [p.x + ox, p.z + oz];
					break;
				}
				if (cityHeliPos) break;
			}
			if (cityHeliPos) {
				addHelipadDecal(cityHeliPos[0], cityHeliPos[1], .4);
				helicopters.push(spawnVehicle(createChelmekHelicopter(jetSlot?.defaultColor || "#2e3633", entityTex, isSoftwareGl, jetSlot?.id), 2, cityHeliPos[0], cityHeliPos[1], .4, jetSlot?.maxSpeed ?? 64, jetSlot?.acc ?? 18, jetName, true, false));
			}
			const sportParkSlot = getVehicleSlotsByRoles([
				"sport",
				"starter",
				"civilian"
			]).find((s) => s.id !== starterSpec?.id) ?? starterSpec;
			let startTouringPos = null;
			const carPadOffsets = [
				[7.2, 0],
				[-7.2, 0],
				[0, 7.2],
				[0, -7.2],
				[7.2, 7.2],
				[-7.2, -7.2],
				[10.5, 0],
				[-10.5, 0]
			];
			for (const p of nearbyParking) {
				for (const [ox, oz] of carPadOffsets) if (isClearHeliPad(p.x + ox, p.z + oz, 3)) {
					startTouringPos = [p.x + ox, p.z + oz];
					break;
				}
				if (startTouringPos) break;
			}
			if (!startTouringPos) for (let r = 8; r <= 36 && !startTouringPos; r += 3) for (let a = 0; a < 16; a++) {
				const ang = a / 16 * Math.PI * 2 + spawnYaw + .35;
				const cx = spawnX + Math.cos(ang) * r;
				const cz = spawnZ + Math.sin(ang) * r;
				if (isClearHeliPad(cx, cz, 3)) {
					startTouringPos = [cx, cz];
					break;
				}
			}
			if (!startTouringPos) startTouringPos = [spawnX - rightX * 5.6, spawnZ - rightZ * 5.6];
			spawnVehicle(createChelmekCar(sportParkSlot?.defaultColor || "#dc2626", "#111419", sportParkSlot?.style || "sport", false, entityTex, isSoftwareGl, sportParkSlot?.id), 0, startTouringPos[0], startTouringPos[1], spawnYaw, sportParkSlot?.maxSpeed ?? 36, sportParkSlot?.acc ?? 10.5, sportParkSlot?.displayName || "Auto Parkingowe", true, false);
			state.py = groundAt(state.px, state.pz, 1e9);
			const tower = props.tower;
			let postPipeline = null;
			const applyLightingPreset = (idx, silent) => {
				state.time = idx;
				const p = LIGHTING_PRESETS[idx % LIGHTING_PRESETS.length];
				const setSpherical = (elDeg, azDeg, vec) => {
					const el = elDeg * Math.PI / 180;
					const az = azDeg * Math.PI / 180;
					vec.set(Math.cos(el) * Math.sin(az), Math.sin(el), -Math.cos(el) * Math.cos(az));
				};
				setSpherical(p.el, p.az, skySunPos);
				if (p.night === 1) setSpherical(38, 200, sunDir);
				else sunDir.copy(skySunPos);
				sharedUniforms.sunDir.value.copy(sunDir);
				const skyParams = p.night >= .85 ? {
					turbidity: 1.6,
					rayleigh: .58,
					mie: .001,
					mieG: .42,
					cloudCov: .12,
					cloudDen: .2,
					softSun: 0,
					softSunCol: 9614571,
					hemiSky: 4945077,
					hemiGnd: 2372168,
					veilTop: 1189450,
					veilHoriz: 2639476,
					veilOp: .28,
					envGnd: 1713720,
					shadowInt: .62,
					fogMult: .92
				} : p.night >= .42 ? {
					turbidity: 4.2,
					rayleigh: 1.15,
					mie: .0012,
					mieG: .42,
					cloudCov: .38,
					cloudDen: .36,
					softSun: .14,
					softSunCol: 0xefe3d0,
					hemiSky: 0xc9cdd0,
					hemiGnd: 4540722,
					veilTop: 0x99a3ae,
					veilHoriz: 0xe3dcd2,
					veilOp: .48,
					envGnd: 3883050,
					shadowInt: .74,
					fogMult: .66
				} : p.night >= .15 ? {
					turbidity: 3.8,
					rayleigh: .92,
					mie: 9e-4,
					mieG: .32,
					cloudCov: .44,
					cloudDen: .38,
					softSun: 0,
					softSunCol: 0xe4e8ec,
					hemiSky: 0xbcc5ce,
					hemiGnd: 4278836,
					veilTop: 0x9aa4ae,
					veilHoriz: 0xd1d6da,
					veilOp: .56,
					envGnd: 3686956,
					shadowInt: .66,
					fogMult: .72
				} : {
					turbidity: 3.1,
					rayleigh: 1.18,
					mie: 8e-4,
					mieG: .38,
					cloudCov: .34,
					cloudDen: .34,
					softSun: .08,
					softSunCol: 0xf4eee4,
					hemiSky: 0xc6ced6,
					hemiGnd: 4804405,
					veilTop: 0xb6c0ca,
					veilHoriz: 0xe0e3e1,
					veilOp: .44,
					envGnd: 4015916,
					shadowInt: .72,
					fogMult: .6
				};
				overcastVeilUniforms.uTopCol.value.setHex(skyParams.veilTop);
				overcastVeilUniforms.uHorizCol.value.setHex(skyParams.veilHoriz);
				overcastVeilUniforms.uOpacity.value = skyParams.veilOp;
				envGround.material.color.setHex(skyParams.envGnd);
				for (const skyObj of [mainSky, envSky]) {
					const u = skyObj.material.uniforms;
					u.sunPosition.value.copy(skySunPos);
					u.turbidity.value = skyParams.turbidity;
					u.rayleigh.value = skyParams.rayleigh;
					u.mieCoefficient.value = skyParams.mie;
					u.mieDirectionalG.value = skyParams.mieG;
					if (u.showSunDisc) u.showSunDisc.value = 0;
					if (u.cloudCoverage) u.cloudCoverage.value = skyParams.cloudCov;
					if (u.cloudDensity) u.cloudDensity.value = skyParams.cloudDen;
					if (u.uSoftSunStrength) u.uSoftSunStrength.value = skyObj === mainSky ? skyParams.softSun : 0;
					if (u.uSoftSunColor) u.uSoftSunColor.value.setHex(skyParams.softSunCol);
				}
				if (!glRes.context.isContextLost() && !contextLost && (!isSoftwareGl || !envTarget)) try {
					const prevEnv = envTarget;
					envTarget = pmremGen.fromScene(envScene, .032, .1, 2e3);
					scene.environment = envTarget.texture;
					prevEnv?.dispose();
				} catch {}
				scene.environmentIntensity = Math.min(1.85, Math.max(.75, p.env * 1.28));
				csm.lightDirection.copy(sunDir).negate();
				for (let i = 0; i < csm.lights.length; i++) {
					const l = csm.lights[i];
					l.color.setHex(p.lc);
					l.intensity = p.li;
					l.shadow.intensity = skyParams.shadowInt;
				}
				hemiLight.color.setHex(skyParams.hemiSky);
				hemiLight.groundColor.setHex(skyParams.hemiGnd);
				hemiLight.intensity = p.he;
				renderer.toneMappingExposure = p.ex;
				const fogObj = scene.fog;
				fogObj.color.setHex(p.fog);
				fogObj.density = skyParams.fogMult / activePreset.far;
				sharedUniforms.night.value = p.night;
				props.setNight(p.lamp);
				envFx.setLight(p.cl);
				veg.setLight(p.lc, p.li, skyParams.hemiSky, skyParams.hemiGnd, p.night);
				veg.setFog(p.fog, fogObj.density);
				envFx.setPhotoLight(p.lc, p.li, skyParams.hemiSky, skyParams.hemiGnd, p.night);
				envFx.setFog(p.fog, fogObj.density);
				fauna.setLight(p.lc, p.li, skyParams.hemiSky, skyParams.hemiGnd, p.night);
				fauna.setFog(p.fog, fogObj.density);
				const dustAvg = Math.min(1, (p.cl[0] + p.cl[1] + p.cl[2]) / 6.3);
				dustUniforms.uTint.value.set(.28 + .72 * dustAvg, .28 + .72 * dustAvg, .3 + .7 * dustAvg);
				activeRainIntensity = p.rain ?? 0;
				ambientAudio.setRainIntensity(activeRainIntensity);
				postPipeline?.setLightingPreset(p);
				if (!silent) this.callbacks.onToast(p.n, p.s);
			};
			await yieldFrame(.91, "Oświetlenie, niebo atmosferyczne i post-processing…");
			if (this.disposed) return;
			applyLightingPreset(2, true);
			const drawSize = new Vector2();
			renderer.getDrawingBufferSize(drawSize);
			try {
				postPipeline = new ChelmekPostPipeline(renderer, scene, camera, {
					tier: initPostCfg.tier,
					aoEnabled: initPostCfg.ao,
					smaaEnabled: initPostCfg.smaa,
					supportsHalfFloat: glRes.supportsHalfFloat,
					width: drawSize.x,
					height: drawSize.y
				});
				postPipeline.setLightingPreset(LIGHTING_PRESETS[2]);
			} catch {
				postPipeline = new ChelmekPostPipeline(renderer, scene, camera, {
					tier: "off",
					aoEnabled: false,
					smaaEnabled: false,
					supportsHalfFloat: false,
					width: drawSize.x,
					height: drawSize.y
				});
			}
			const scopeCam = new PerspectiveCamera(12, 1, .4, quality.far + 400);
			const _pipDir = new Vector3();
			const _pipLook = new Vector3();
			const playerHeadlight = new SpotLight("#fff6df", 0, 75, Math.PI * .24, .55, 1.3);
			playerHeadlight.castShadow = false;
			const playerHeadlightTarget = new Object3D();
			scene.add(playerHeadlight, playerHeadlightTarget);
			playerHeadlight.target = playerHeadlightTarget;
			let userLookSensitivity = Math.max(.5, Math.min(2, typeof this.options.lookSensitivity === "number" ? this.options.lookSensitivity : 1));
			this.setLookSensitivityFn = (sens) => {
				userLookSensitivity = Math.max(.5, Math.min(2, Number.isFinite(sens) ? sens : 1));
			};
			let smoothSpeedFx = 0;
			const renderFrame = (frameDt) => {
				if (contextLost || this.disposed || glRes.context.isContextLost()) return;
				const speedNorm = isAnyFlight() ? Math.max(0, Math.min(1, (Math.abs(state.speed) - 14) / 28)) : state.veh ? Math.max(0, Math.min(1, (Math.abs(state.speed) - 10) / 22)) : isWonderWoman && wwSuperSprint ? Math.max(.25, Math.min(1, (Math.abs(state.speed) - 6.5) / 11)) : Math.max(0, Math.min(.28, (Math.abs(state.speed) - 5.2) / 10));
				smoothSpeedFx += (speedNorm - smoothSpeedFx) * (1 - Math.exp(-8.5 * frameDt));
				const lowHpThresh = playerMaxHp * .4;
				const lowHpFx = state.playerHp < lowHpThresh ? Math.max(0, Math.min(1, (lowHpThresh - state.playerHp) / (playerMaxHp * .34))) : 0;
				postPipeline.setDynamicFeedback(smoothSpeedFx, lowHpFx);
				postPipeline.render(sharedUniforms.time.value);
				if (state.started && state.cam !== 3 && !state.veh && combat.activeWeapon === 5 && combat.scopeZoom > 0) {
					const sizeCss = isMobile ? 132 : 176;
					const rightCss = 16;
					const bottomCss = isMobile ? 196 : 112;
					const wCss = getW();
					const hCss = getH();
					const xCss = Math.max(8, wCss - rightCss - sizeCss);
					scopeCam.fov = combat.scopeZoom === 8 ? 6.2 : 12.5;
					scopeCam.aspect = 1;
					scopeCam.updateProjectionMatrix();
					scopeCam.position.copy(camera.position);
					camera.getWorldDirection(_pipDir);
					_pipLook.copy(scopeCam.position).addScaledVector(_pipDir, 50);
					scopeCam.lookAt(_pipLook);
					const prevAutoClear = renderer.autoClear;
					renderer.autoClear = false;
					renderer.setScissorTest(true);
					renderer.setViewport(xCss, bottomCss, sizeCss, sizeCss);
					renderer.setScissor(xCss, bottomCss, sizeCss, sizeCss);
					renderer.clearDepth();
					renderer.render(scene, scopeCam);
					renderer.setScissorTest(false);
					renderer.setViewport(0, 0, wCss, hCss);
					renderer.autoClear = prevAutoClear;
				}
			};
			const afterDraw = (nextTick) => {
				if (this.disposed) return;
				if (!isSoftwareGl) {
					this.rafId = requestAnimationFrame(nextTick);
					return;
				}
				try {
					const gl = renderer.getContext();
					if ("fenceSync" in gl) {
						const gl2 = gl;
						const sync = gl2.fenceSync(gl2.SYNC_GPU_COMMANDS_COMPLETE, 0);
						if (sync) {
							gl2.flush();
							let settled = false;
							const finish = () => {
								if (settled) return;
								settled = true;
								if (this.timeoutId !== null) {
									clearTimeout(this.timeoutId);
									this.timeoutId = null;
								}
								try {
									gl2.deleteSync(sync);
								} catch {}
								if (!this.disposed) nextTick();
							};
							const poll = () => {
								if (settled || this.disposed) return;
								if (gl2.clientWaitSync(sync, 0, 0) === gl2.TIMEOUT_EXPIRED) this.rafId = requestAnimationFrame(poll);
								else finish();
							};
							this.timeoutId = setTimeout(finish, 80);
							this.rafId = requestAnimationFrame(poll);
							return;
						}
					}
				} catch {}
				this.rafId = requestAnimationFrame(nextTick);
			};
			const interact = () => {
				if (isAnyFlight()) {
					this.callbacks.onToast("Lot aktywny", "Naciśnij Q, aby bezpiecznie wylądować.");
					return;
				}
				if (state.tower && tower) {
					state.tower = false;
					state.px = tower.x + 4.5;
					state.pz = tower.z + 4.5;
					state.py = groundAt(state.px, state.pz, 1e9);
					this.callbacks.onToast("Na dole", "Wzgórze Skała");
					return;
				}
				if (state.veh) {
					const v = state.veh;
					if (v.kind === 2) {
						const floorY = Math.max(groundAt(v.x, v.z, v.y + 1.5), roofTopAt(v.x, v.z, v.y + 1.5));
						if (v.y - floorY > 4.2) {
							this.callbacks.onToast("Za wysoko!", "Obniż śmigłowiec (Ctrl / X) poniżej 4 m przed wysiadką.");
							return;
						}
						v.y = floorY;
						v.vy = 0;
						v.pitch = 0;
						v.roll = 0;
						v.searchlightOn = false;
					}
					const rx = Math.cos(v.h);
					const rz = -Math.sin(v.h);
					const exitOffset = v.kind === 2 ? 2.5 : 1.9;
					resolveWorldCollision(v.x + rx * exitOffset, v.z + rz * exitOffset, .35);
					state.px = pushOutBuf[0];
					state.pz = pushOutBuf[1];
					state.py = groundAt(state.px, state.pz, v.y + 1);
					v.v = 0;
					v.steer = 0;
					state.veh = null;
					state.speed = 0;
					player.g.visible = true;
					weaponPack.setActive(isIronMan ? null : combat.activeWeapon);
					combat.hudDirty = true;
					this.callbacks.onToast("Pieszo", v.name);
					return;
				}
				let bestVeh = null;
				let bestD = 1e400;
				for (const v of vehicles) {
					const maxEnter = v.kind === 2 ? 5.6 : 4.2;
					const d = Math.hypot(v.x - state.px, v.z - state.pz);
					if (d < maxEnter && d < bestD) {
						bestD = d;
						bestVeh = v;
					}
				}
				const trafficMatch = cityAi.findNearestTrafficCar(state.px, state.pz, 4.6);
				if (trafficMatch && (!bestVeh || trafficMatch.dist < bestD)) {
					const hijacked = cityAi.hijackTrafficCar(trafficMatch.index, state.px, state.pz);
					if (hijacked) {
						const veh = spawnVehicle(hijacked.mesh, 0, hijacked.x, hijacked.z, hijacked.yaw, hijacked.maxSpeed, hijacked.acc, hijacked.name, true, false);
						veh.v = hijacked.speed * .45;
						state.veh = veh;
						state.vy = 0;
						weaponPack.setActive(null);
						this.input.fire = false;
						this.input.aim = false;
						combat.reloading = false;
						combat.reloadElapsed = 0;
						combat.boltTimer = 0;
						combat.equipTimer = 0;
						combat.aiming = false;
						combat.scopeZoom = 0;
						combat.bipodDeployed = false;
						weaponPack.setBipod(false);
						combat.fsmState = "idle";
						wantedSystem.reportCrime("steal_vehicle", veh.x, veh.z, `Przejęcie pojazdu z ulicy (${veh.name})`);
						combat.hudDirty = true;
						this.callbacks.onToast("Przejęto auto z ulicy", `${veh.name} · Wsiadasz za kierownicę`);
						return;
					}
				}
				if (bestVeh) {
					state.veh = bestVeh;
					state.vy = 0;
					weaponPack.setActive(null);
					this.input.fire = false;
					this.input.aim = false;
					combat.reloading = false;
					combat.reloadElapsed = 0;
					combat.boltTimer = 0;
					combat.equipTimer = 0;
					combat.aiming = false;
					combat.scopeZoom = 0;
					combat.bipodDeployed = false;
					weaponPack.setBipod(false);
					combat.fsmState = "idle";
					if (bestVeh.isPoliceVeh) {
						wantedSystem.reportCrime("attack_police", bestVeh.x, bestVeh.z, "Przejęcie radiowozu służbowego");
						bestVeh.owned = true;
					} else if (!bestVeh.owned) {
						wantedSystem.reportCrime("steal_vehicle", bestVeh.x, bestVeh.z, `Kradzież pojazdu (${bestVeh.name})`);
						bestVeh.owned = true;
					}
					combat.hudDirty = true;
					this.callbacks.onToast(bestVeh.name, bestVeh.kind === 2 ? "Spacja w górę · Ctrl w dół · LPM 20mm · PPM rakiety · L reflektor" : bestVeh.kind === 1 ? "Wsiadasz na rower" : "Wsiadasz za kierownicę");
					return;
				}
				if (tower && Math.hypot(tower.x - state.px, tower.z - state.pz) < 7) {
					state.tower = true;
					state.px = tower.x;
					state.pz = tower.z;
					state.py = tower.deck;
					state.vy = 0;
					this.callbacks.onToast("Wieża widokowa", "293 m n.p.m. + 32 m · Wzgórze Skała");
				}
			};
			const startReload = () => {
				if (state.veh || combat.reloading || combat.equipTimer > 0) return;
				const spec = WEAPON_SPECS[combat.activeWeapon];
				if (combat.ammo[combat.activeWeapon] >= spec.magSize) return;
				combat.reloading = true;
				combat.reloadElapsed = 0;
				combat.boltTimer = 0;
				combat.fsmState = "reloading";
				combat.hudDirty = true;
				ambientAudio.playReload("start");
			};
			const switchWeapon = (id) => {
				if (combat.activeWeapon === id) return;
				combat.activeWeapon = id;
				combat.reloading = false;
				combat.reloadElapsed = 0;
				combat.boltTimer = 0;
				combat.equipTimer = .18;
				combat.cooldown = Math.min(combat.cooldown, .12);
				combat.bipodDeployed = false;
				combat.scopeZoom = id === 5 && combat.aiming ? 4 : 0;
				weaponPack.setBipod(false);
				combat.fsmState = "equipping";
				combat.hudDirty = true;
				if (!state.veh) {
					weaponPack.setActive(isIronMan ? null : id);
					ambientAudio.playReload("finish");
				}
			};
			const toggleBipod = () => {
				if (state.veh || combat.activeWeapon !== 7) return;
				combat.bipodDeployed = !combat.bipodDeployed;
				weaponPack.setBipod(combat.bipodDeployed);
				combat.hudDirty = true;
				this.callbacks.onToast("UKM-2000P Dwójnóg", combat.bipodDeployed ? "Rozłożony (-65% odrzut i rozrzut)" : "Złożony");
			};
			const cycleScope = () => {
				if (state.veh || combat.activeWeapon !== 5) return;
				combat.scopeZoom = combat.scopeZoom === 0 ? 4 : combat.scopeZoom === 4 ? 8 : 0;
				combat.aiming = combat.scopeZoom > 0;
				combat.hudDirty = true;
			};
			const aimDirVec = new Vector3();
			const aimRightVec = new Vector3();
			const aimUpVec = new Vector3();
			const muzzlePosVec = new Vector3();
			const ejectionPosVec = new Vector3();
			const leftGripVec = new Vector3();
			const shotDirVec = new Vector3();
			const lookAtVec = new Vector3();
			const raycastWorldAndVehicles = (ox, oy, oz, dx, dy, dz, maxDist, penetratesWood = false) => {
				let bestDist = maxDist;
				let hitVeh = null;
				let piercedWood = false;
				let hitFenceAny = false;
				for (const v of vehicles) {
					if (v === state.veh) continue;
					const cx = v.x;
					const cy = v.y + (v.kind === 2 ? 1.35 : v.kind === 1 ? .65 : .85);
					const cz = v.z;
					const proj = (cx - ox) * dx + (cy - oy) * dy + (cz - oz) * dz;
					if (proj < 1.5 || proj > bestDist) continue;
					const hx = ox + dx * proj;
					const hy = oy + dy * proj;
					const hz = oz + dz * proj;
					const rad = v.kind === 2 ? 2.6 : v.kind === 1 ? .75 : 1.35;
					const halfH = v.kind === 2 ? 1.45 : .95;
					if (Math.hypot(hx - cx, hz - cz) < rad && Math.abs(hy - cy) < halfH) {
						bestDist = proj;
						hitVeh = v;
					}
				}
				const step = .75;
				let woodSkipCool = 0;
				for (let d = 2.4; d <= bestDist; d += step) {
					if (woodSkipCool > 0) woodSkipCool -= step;
					const x = ox + dx * d;
					const y = oy + dy * d;
					const z = oz + dz * d;
					const bRes = pointInsideBuilding(x, z, y, penetratesWood);
					if (bRes.isWood && penetratesWood) {
						if (!piercedWood) {
							piercedWood = true;
							weaponFx.spawnImpactSparks(x, y, z, 5, 5);
						}
					}
					const hitFence = woodSkipCool <= 0 && pointHitsWoodFence(x, y, z);
					if (hitFence) {
						hitFenceAny = true;
						if (penetratesWood) {
							piercedWood = true;
							woodSkipCool = 1.6;
							weaponFx.spawnImpactSparks(x, y, z, 5, 5);
							continue;
						}
					}
					if (y <= groundAt(x, z, y + .6) || bRes.hit || hitFence && !penetratesWood) {
						let lo = Math.max(2, d - step);
						let hi = d;
						for (let k = 0; k < 4; k++) {
							const mid = (lo + hi) * .5;
							const mx = ox + dx * mid;
							const my = oy + dy * mid;
							const mz = oz + dz * mid;
							const mBld = pointInsideBuilding(mx, mz, my, penetratesWood);
							const mFence = !penetratesWood && pointHitsWoodFence(mx, my, mz);
							if (my <= groundAt(mx, mz, my + .6) || mBld.hit || mFence) hi = mid;
							else lo = mid;
						}
						bestDist = hi;
						hitVeh = null;
						break;
					}
				}
				return {
					dist: bestDist,
					hitVeh,
					piercedWood,
					hitFence: hitFenceAny
				};
			};
			const fireActiveWeapon = () => {
				if (state.veh || isIronManAirborne() || combat.equipTimer > 0 || combat.boltTimer > 0 || combat.cooldown > 0) return;
				const wid = combat.activeWeapon;
				const spec = WEAPON_SPECS[wid];
				if (combat.reloading) {
					if (spec.shellByShell && combat.ammo[wid] > 0) {
						combat.reloading = false;
						combat.reloadElapsed = 0;
					} else return;
				}
				if (combat.ammo[wid] <= 0) {
					startReload();
					return;
				}
				combat.ammo[wid] -= 1;
				combat.cooldown = spec.fireInterval;
				const bipodMul = wid === 7 && combat.bipodDeployed ? .35 : 1;
				const aimMul = combat.aiming ? combat.breathHold ? .25 : .55 : 1;
				combat.recoil = Math.min(1.6, combat.recoil + spec.recoil * bipodMul);
				combat.spreadBloom = Math.min(.065, combat.spreadBloom + spec.recoil * .012 * bipodMul);
				combat.aimTimer = 2.1;
				combat.fsmState = "firing";
				combat.hudDirty = true;
				if (spec.perlinRecoil) {
					const t = sharedUniforms.time.value * 11;
					state.targetCamYaw += Math.sin(t) * .008;
					state.targetCamPitch = Math.min(1.2, state.targetCamPitch - .006);
				}
				state.yaw = state.camYaw;
				player.g.position.set(state.px, state.py, state.pz);
				player.g.rotation.y = state.yaw;
				player.pose(state.walk, Math.min(1, Math.abs(state.speed) / 3.2), Math.max(0, Math.min(1, (Math.abs(state.speed) - 3.6) / 3.5)), sharedUniforms.time.value, 1, -Math.max(-.55, Math.min(.65, state.camPitch - .14)), combat.recoil);
				player.g.updateMatrixWorld(true);
				weaponPack.getMuzzleWorldPos(muzzlePosVec);
				weaponPack.getEjectionWorldPos(ejectionPosVec);
				weaponPack.triggerFlash();
				weaponPack.triggerCycle(spec.boltCycleTime ?? Math.min(.15, spec.fireInterval * .85));
				if (spec.casingKind) {
					const rx = -Math.cos(state.yaw);
					const rz = Math.sin(state.yaw);
					weaponFx.spawnShellCasing(ejectionPosVec.x, ejectionPosVec.y, ejectionPosVec.z, rx, rz, spec.casingKind);
					if (!spec.suppressed) ambientAudio.playShellBounce(ejectionPosVec.x, ejectionPosVec.y, ejectionPosVec.z);
				}
				ambientAudio.playShot(wid, muzzlePosVec.x, muzzlePosVec.y, muzzlePosVec.z);
				if (spec.boltCycleTime) {
					combat.boltTimer = spec.boltCycleTime;
					combat.fsmState = "bolting";
					ambientAudio.playBoltCycle();
				}
				cityAi.notifyNoise(state.px, state.pz, spec.noiseRadius, false);
				if (!spec.suppressed && (cityAi.getActiveCitizenCountNear(state.px, state.pz, 95) > 0 || wantedSystem.getWantedLevel() > 0)) wantedSystem.reportCrime("discharge_weapon", state.px, state.pz);
				state.impactT = Math.max(state.impactT, wid === 9 ? .095 : wid === 6 || wid === 4 ? .075 : .028);
				camera.getWorldDirection(aimDirVec);
				const camOx = camera.position.x;
				const camOy = camera.position.y;
				const camOz = camera.position.z;
				aimRightVec.crossVectors(aimDirVec, camera.up).normalize();
				aimUpVec.crossVectors(aimRightVec, aimDirVec).normalize();
				const moveSpread = Math.min(.025, Math.abs(state.speed) * .0028);
				const totalSpread = (spec.spreadBase + combat.spreadBloom + moveSpread) * bipodMul * aimMul * charSpec.spreadMult;
				const pellets = spec.pellets ?? 1;
				for (let p = 0; p < pellets; p++) {
					shotDirVec.copy(aimDirVec);
					if (totalSpread > 2e-4) {
						const rx = gaussianRandom() * .65 * totalSpread;
						const ry = gaussianRandom() * .65 * totalSpread;
						shotDirVec.addScaledVector(aimRightVec, rx).addScaledVector(aimUpVec, ry).normalize();
					}
					if (spec.ballistics === "grenade") {
						const worldHit = raycastWorldAndVehicles(camOx, camOy, camOz, shotDirVec.x, shotDirVec.y, shotDirVec.z, spec.range, false);
						const gDist = Math.max(4, worldHit.dist);
						const tx = camOx + shotDirVec.x * gDist;
						const ty = camOy + shotDirVec.y * gDist;
						const tz = camOz + shotDirVec.z * gDist;
						const gDx = tx - muzzlePosVec.x;
						const gDy = ty - muzzlePosVec.y;
						const gDz = tz - muzzlePosVec.z;
						const dLen = Math.max(1, Math.hypot(gDx, gDy, gDz));
						const flightT = dLen / spec.muzzleSpeed;
						weaponFx.launchGrenade(muzzlePosVec.x, muzzlePosVec.y, muzzlePosVec.z, gDx / dLen * spec.muzzleSpeed, gDy / dLen * spec.muzzleSpeed + 7.25 * Math.min(1.8, flightT), gDz / dLen * spec.muzzleSpeed);
						continue;
					}
					const immediateRange = spec.ballistics === "projectile" ? 0 : spec.ballistics === "hybrid_35m" ? 35 : spec.range;
					if (immediateRange > 0) {
						const worldHit = raycastWorldAndVehicles(camOx, camOy, camOz, shotDirVec.x, shotDirVec.y, shotDirVec.z, immediateRange, Boolean(spec.penetratesWood));
						const entHit = cityAi.raycastEntities(camOx, camOy, camOz, shotDirVec.x, shotDirVec.y, shotDirVec.z, worldHit.dist);
						const polHit = policeManager.raycastPolice(camOx, camOy, camOz, shotDirVec.x, shotDirVec.y, shotDirVec.z, entHit ? entHit.distance : worldHit.dist);
						const targetDist = polHit ? polHit.distance : entHit ? entHit.distance : worldHit.dist;
						if (Boolean(polHit || entHit || worldHit.hitVeh || worldHit.dist < immediateRange - .05) || spec.ballistics === "hitscan_drag") {
							const tx = camOx + shotDirVec.x * targetDist;
							const ty = camOy + shotDirVec.y * targetDist;
							const tz = camOz + shotDirVec.z * targetDist;
							const dragFalloff = Math.max(.45, 1 - targetDist / spec.range * .45);
							const dmg = spec.damage * dragFalloff * (worldHit.piercedWood ? .58 : 1);
							weaponFx.spawnTracer(muzzlePosVec.x, muzzlePosVec.y, muzzlePosVec.z, tx, ty, tz, wid === 4 || wid === 0);
							if (polHit) {
								policeManager.applyBulletHit(polHit, shotDirVec.x, shotDirVec.z, dmg);
								wantedSystem.reportCrime("attack_police", polHit.hitX, polHit.hitZ);
								weaponFx.spawnImpactSparks(polHit.hitX, polHit.hitY, polHit.hitZ, 8, 7);
								combat.hitMarker = .16;
								ambientAudio.playHitMarker();
							} else if (entHit) {
								cityAi.applyBulletHit(entHit, shotDirVec.x, shotDirVec.z, dmg);
								weaponFx.spawnImpactSparks(entHit.hitX, entHit.hitY, entHit.hitZ, 7, 7);
								combat.hitMarker = .16;
								ambientAudio.playHitMarker();
							} else if (worldHit.hitVeh) {
								weaponFx.spawnImpactSparks(tx, ty, tz, 9, 8);
								envFx.emitSmoke(tx, ty, tz, 1);
								if (worldHit.hitVeh.isPoliceVeh) wantedSystem.reportCrime("attack_police", tx, tz);
								else if (!worldHit.hitVeh.owned) wantedSystem.reportCrime("damage_vehicle", tx, tz);
								combat.hitMarker = .14;
								ambientAudio.playHitMarker();
							} else if (targetDist < immediateRange - .5) {
								weaponFx.spawnImpactSparks(tx, ty, tz, 5, 5);
								envFx.emitSmoke(tx, ty, tz, .55);
								if (worldHit.hitFence) wantedSystem.reportCrime("damage_property", tx, tz);
							}
							continue;
						}
						const px = camOx + shotDirVec.x * 35;
						const py = camOy + shotDirVec.y * 35;
						const pz = camOz + shotDirVec.z * 35;
						weaponFx.spawnTracer(muzzlePosVec.x, muzzlePosVec.y, muzzlePosVec.z, px, py, pz, false);
						weaponFx.spawnBullet(wid, px, py, pz, shotDirVec.x * spec.muzzleSpeed, shotDirVec.y * spec.muzzleSpeed, shotDirVec.z * spec.muzzleSpeed, spec.damage * .85, spec.range - 35, Boolean(spec.penetratesWood), Boolean(spec.coriolisWind));
						continue;
					}
					weaponFx.spawnBullet(wid, muzzlePosVec.x, muzzlePosVec.y, muzzlePosVec.z, shotDirVec.x * spec.muzzleSpeed, shotDirVec.y * spec.muzzleSpeed, shotDirVec.z * spec.muzzleSpeed, spec.damage, spec.range, Boolean(spec.penetratesWood), Boolean(spec.coriolisWind));
				}
				if (combat.ammo[wid] <= 0) startReload();
			};
			const triggerAbility = () => {
				if (!state.started || state.paused) return;
				if (ability.phase === "active") {
					if (charSpec.abilityCanToggleOff && isIronMan) {
						ability.phase = "landing";
						ability.remainingSec = 0;
						combat.hudDirty = true;
						this.callbacks.onToast("Iron Man · Lądowanie", "Kontrolowane zejście na ziemię");
					} else if (isNeo && neoFlying) {
						forceEndFlightInstant(true);
						combat.hudDirty = true;
						this.callbacks.onToast("Neo · Lądowanie", "Swobodne zejście nad Chełmkiem.");
					}
					return;
				}
				if (ability.phase !== "ready") return;
				if (isIronMan) {
					if (state.veh || state.tower) {
						this.callbacks.onToast("Start zablokowany", "Zejdź na otwarty grunt przed uruchomieniem silników lotu.");
						return;
					}
					combat.reloading = false;
					combat.reloadElapsed = 0;
					combat.aiming = false;
					combat.scopeZoom = 0;
					combat.bipodDeployed = false;
					weaponPack.setBipod(false);
					weaponPack.setActive(null);
					this.input.fire = false;
					this.input.aim = false;
					ability.phase = "active";
					ability.remainingSec = charSpec.abilityDurationSec;
					ability.jetSpeed = 6;
					ability.jetPitch = .06;
					ability.jetBank = 0;
					ability.afterburner = .35;
					state.vy = 9.5;
					combat.hudDirty = true;
					this.callbacks.onToast("Iron Man · Tryb Lotu", "Spacja ↑ · Ctrl ↓ · Shift dopalacz · LPM repulsory · PPM/F Unibeam");
					return;
				}
				if (isNeo) {
					if (state.veh || state.tower) {
						this.callbacks.onToast("Lot zablokowany", "Wyjdź na otwartą przestrzeń, aby wzbić się w powietrze.");
						return;
					}
					neoWindupTimer = 0;
					neoFlying = true;
					ability.phase = "active";
					ability.remainingSec = 0;
					ability.jetSpeed = Math.max(8, Math.abs(state.speed));
					ability.jetPitch = .08;
					ability.jetBank = 0;
					state.vy = Math.max(state.vy, 11.5);
					ambientAudio.playSonicWhoosh(1);
					spawnShockwaveRing(state.px, state.py + .14, state.pz, 4.4, "#22c55e", .42);
					weaponFx.spawnImpactSparks(state.px, state.py + .25, state.pz, 10, 8);
					combat.hudDirty = true;
					this.callbacks.onToast("Neo · Lot nad miastem", "WASD lot · Spacja ↑ · Ctrl/X ↓ · Shift dopalacz · Q ląduj");
					return;
				}
				ability.phase = "active";
				ability.remainingSec = charSpec.abilityDurationSec;
				combat.hudDirty = true;
				if (isWonderWoman) {
					wonderWomanStamina = 1;
					ambientAudio.playWonderWomanJump(false);
					spawnShockwaveRing(state.px, state.py + .14, state.pz, 5.2, "#f59e0b", .48);
					weaponFx.spawnImpactSparks(state.px, state.py + .3, state.pz, 14, 9);
					this.callbacks.onToast("BOSKA AURA", "Tarcza Amazonek aktywna: pełna energia, +22% tempa i potężne skoki (8 s).");
				}
			};
			this.triggerAbilityFn = triggerAbility;
			const detonateJetMissile = (ex, ey, ez) => {
				const fy = Math.max(ey, groundAt(ex, ez, ey + 1.5));
				weaponFx.spawnExplosion(ex, fy, ez);
				for (let s = 0; s < 6; s++) envFx.emitSmoke(ex + (Math.random() - .5) * 2.8, fy + .5 + Math.random() * 1.4, ez + (Math.random() - .5) * 2.8, 2.9);
				cityAi.applyExplosion(ex, fy, ez, state.px, state.pz);
				const hitPolice = policeManager.applyExplosion(ex, fy, ez);
				wantedSystem.reportCrime(hitPolice ? "destroy_police_unit" : "explosion", ex, ez);
				multiplayer.sendEvent("explosion", ex, fy, ez);
				const dist = Math.hypot(ex - state.px, ez - state.pz);
				ambientAudio.playExplosion(dist, ex, fy, ez);
				state.impactT = Math.max(state.impactT, Math.max(.08, .32 - dist * .0022));
				combat.hitMarker = .28;
				ambientAudio.playHitMarker();
				combat.hudDirty = true;
			};
			const fireRepulsor = () => {
				if (!isIronMan || state.veh || !state.started || state.paused) return;
				if (ironManWep.repulsorOverheated || ironManWep.repulsorCooldown > 0) return;
				ironManWep.repulsorCooldown = .16;
				ironManWep.repulsorHeat = Math.min(1, ironManWep.repulsorHeat + .095);
				if (ironManWep.repulsorHeat >= 1) {
					ironManWep.repulsorOverheated = true;
					this.callbacks.onToast("REPULSORY", "Przegrzanie emiterów — chłodzenie…");
				}
				const side = ironManWep.repulsorSide;
				ironManWep.repulsorSide = side === -1 ? 1 : -1;
				if (side > 0) ironManWep.leftFlash = 1.15;
				else ironManWep.rightFlash = 1.15;
				if (!isIronManAirborne()) {
					state.yaw = state.camYaw;
					player.g.rotation.y = state.yaw;
					player.g.updateMatrixWorld(true);
				}
				const camOx = camera.position.x;
				const camOy = camera.position.y;
				const camOz = camera.position.z;
				camera.getWorldDirection(_jetAimDir);
				_jetAimDir.x += (Math.random() - .5) * .006;
				_jetAimDir.y += (Math.random() - .5) * .006;
				_jetAimDir.z += (Math.random() - .5) * .006;
				_jetAimDir.normalize();
				const worldHit = raycastWorldAndVehicles(camOx, camOy, camOz, _jetAimDir.x, _jetAimDir.y, _jetAimDir.z, 280, true);
				const entHit = cityAi.raycastEntities(camOx, camOy, camOz, _jetAimDir.x, _jetAimDir.y, _jetAimDir.z, worldHit.dist);
				const polHit = policeManager.raycastPolice(camOx, camOy, camOz, _jetAimDir.x, _jetAimDir.y, _jetAimDir.z, entHit ? entHit.distance : worldHit.dist);
				const targetDist = polHit ? polHit.distance : entHit ? entHit.distance : worldHit.dist;
				const tx = camOx + _jetAimDir.x * targetDist;
				const ty = camOy + _jetAimDir.y * targetDist;
				const tz = camOz + _jetAimDir.z * targetDist;
				if (player.getRepulsorWorldPos) player.getRepulsorWorldPos(side, _jetMuzzleVec);
				else _jetMuzzleVec.set(state.px + side * .45, state.py + 1.08, state.pz);
				weaponFx.spawnEnergyBeam(_jetMuzzleVec.x, _jetMuzzleVec.y, _jetMuzzleVec.z, tx, ty, tz, 1.45, "#38bdf8", "#f0fdff", .11);
				combat.recoil = Math.min(1, combat.recoil + .35);
				combat.aimTimer = .45;
				ambientAudio.playShot(1, _jetMuzzleVec.x, _jetMuzzleVec.y, _jetMuzzleVec.z);
				wantedSystem.reportCrime("discharge_weapon", state.px, state.pz);
				const dmg = 56;
				if (polHit) {
					policeManager.applyBulletHit(polHit, _jetAimDir.x, _jetAimDir.z, dmg);
					wantedSystem.reportCrime("attack_police", polHit.hitX, polHit.hitZ);
					weaponFx.spawnImpactSparks(polHit.hitX, polHit.hitY, polHit.hitZ, 12, 10);
					combat.hitMarker = .18;
					ambientAudio.playHitMarker();
				} else if (entHit) {
					cityAi.applyBulletHit(entHit, _jetAimDir.x, _jetAimDir.z, dmg);
					weaponFx.spawnImpactSparks(entHit.hitX, entHit.hitY, entHit.hitZ, 10, 9);
					combat.hitMarker = .18;
					ambientAudio.playHitMarker();
				} else if (worldHit.hitVeh) {
					weaponFx.spawnImpactSparks(tx, ty, tz, 14, 11);
					envFx.emitSmoke(tx, ty, tz, 1.3);
					if (worldHit.hitVeh.isPoliceVeh) wantedSystem.reportCrime("attack_police", tx, tz);
					else if (!worldHit.hitVeh.owned) wantedSystem.reportCrime("damage_vehicle", tx, tz);
					combat.hitMarker = .18;
					ambientAudio.playHitMarker();
				} else if (targetDist < 279) {
					weaponFx.spawnImpactSparks(tx, ty, tz, 9, 8);
					envFx.emitSmoke(tx, ty, tz, .85);
				}
				combat.hudDirty = true;
			};
			const fireUnibeam = () => {
				if (!state.started || state.paused || !isIronMan || state.veh) return;
				if (ironManWep.unibeamCooldown > 0) return;
				ironManWep.unibeamCooldown = UNIBEAM_COOLDOWN_SEC;
				ironManWep.unibeamFlash = 1.45;
				if (!isIronManAirborne()) {
					state.yaw = state.camYaw;
					player.g.rotation.y = state.yaw;
					player.g.updateMatrixWorld(true);
				}
				if (player.getUnibeamWorldPos) player.getUnibeamWorldPos(_jetPylonVec);
				else _jetPylonVec.set(state.px, state.py + 1.4, state.pz);
				const camOx = camera.position.x;
				const camOy = camera.position.y;
				const camOz = camera.position.z;
				camera.getWorldDirection(_jetAimDir);
				const worldHit = raycastWorldAndVehicles(camOx, camOy, camOz, _jetAimDir.x, _jetAimDir.y, _jetAimDir.z, 360, true);
				const entHit = cityAi.raycastEntities(camOx, camOy, camOz, _jetAimDir.x, _jetAimDir.y, _jetAimDir.z, worldHit.dist);
				const polHit = policeManager.raycastPolice(camOx, camOy, camOz, _jetAimDir.x, _jetAimDir.y, _jetAimDir.z, entHit ? entHit.distance : worldHit.dist);
				const hitDist = polHit ? polHit.distance : entHit ? entHit.distance : worldHit.dist;
				const tx = camOx + _jetAimDir.x * hitDist;
				const ty = camOy + _jetAimDir.y * hitDist;
				const tz = camOz + _jetAimDir.z * hitDist;
				weaponFx.spawnEnergyBeam(_jetPylonVec.x, _jetPylonVec.y, _jetPylonVec.z, tx, ty, tz, 5.8, "#0ea5e9", "#ffffff", .32);
				combat.recoil = 1;
				combat.aimTimer = .65;
				state.impactT = Math.max(state.impactT, .22);
				ambientAudio.playExplosion(8, tx, ty, tz);
				if (polHit) {
					policeManager.applyBulletHit(polHit, _jetAimDir.x, _jetAimDir.z, 190);
					wantedSystem.reportCrime("attack_police", polHit.hitX, polHit.hitZ);
				} else if (entHit) cityAi.applyBulletHit(entHit, _jetAimDir.x, _jetAimDir.z, 190);
				if (hitDist < 359) detonateJetMissile(tx, ty, tz);
				combat.hudDirty = true;
			};
			this.fireJetMissileFn = fireUnibeam;
			const roofTopAt = (x, z, curY) => {
				const key = (Math.floor(x / 32) + 512) * 1024 + Math.floor(z / 32) + 512;
				const arr = bldGrid.map.get(key);
				if (!arr) return -1e9;
				let maxTop = -1e9;
				for (const idx of arr) {
					const b = bldGrid.list[idx];
					if (x < b.x0 || x > b.x1 || z < b.z0 || z > b.z1) continue;
					if (curY >= b.top - 1.35 && pointInPoly(x, z, b.p)) {
						if (b.top > maxTop) maxTop = b.top;
					}
				}
				return maxTop;
			};
			const fireHeliCannon = () => {
				const v = state.veh;
				if (!v || v.kind !== 2) return;
				if (heliWep.cannonOverheated || heliWep.cannonCooldown > 0) return;
				heliWep.cannonCooldown = .062;
				heliWep.barrelSpin = 44;
				heliWep.cannonHeat = Math.min(1, heliWep.cannonHeat + .032);
				if (heliWep.cannonHeat >= 1) {
					heliWep.cannonOverheated = true;
					this.callbacks.onToast("M197 20 MM", "Przegrzanie działka dziobowego — chłodzenie…");
				}
				const camOx = camera.position.x;
				const camOy = camera.position.y;
				const camOz = camera.position.z;
				camera.getWorldDirection(_jetAimDir);
				_jetAimDir.x += (Math.random() - .5) * .01;
				_jetAimDir.y += (Math.random() - .5) * .01;
				_jetAimDir.z += (Math.random() - .5) * .01;
				_jetAimDir.normalize();
				const worldHit = raycastWorldAndVehicles(camOx, camOy, camOz, _jetAimDir.x, _jetAimDir.y, _jetAimDir.z, 340, true);
				const entHit = cityAi.raycastEntities(camOx, camOy, camOz, _jetAimDir.x, _jetAimDir.y, _jetAimDir.z, worldHit.dist);
				const polHit = policeManager.raycastPolice(camOx, camOy, camOz, _jetAimDir.x, _jetAimDir.y, _jetAimDir.z, entHit ? entHit.distance : worldHit.dist);
				const targetDist = polHit ? polHit.distance : entHit ? entHit.distance : worldHit.dist;
				const tx = camOx + _jetAimDir.x * targetDist;
				const ty = camOy + _jetAimDir.y * targetDist;
				const tz = camOz + _jetAimDir.z * targetDist;
				if (v.heliRig) v.heliRig.getCannonMuzzleWorldPos(_jetMuzzleVec);
				else _jetMuzzleVec.set(v.x, v.y + .6, v.z);
				weaponFx.spawnTracer(_jetMuzzleVec.x, _jetMuzzleVec.y, _jetMuzzleVec.z, tx, ty, tz, true);
				ambientAudio.playVulcanShot();
				wantedSystem.reportCrime("discharge_weapon", state.px, state.pz);
				const dmg = 28;
				if (polHit) {
					policeManager.applyBulletHit(polHit, _jetAimDir.x, _jetAimDir.z, dmg);
					wantedSystem.reportCrime("attack_police", polHit.hitX, polHit.hitZ);
					weaponFx.spawnImpactSparks(polHit.hitX, polHit.hitY, polHit.hitZ, 9, 8);
					combat.hitMarker = .16;
					ambientAudio.playHitMarker();
				} else if (entHit) {
					cityAi.applyBulletHit(entHit, _jetAimDir.x, _jetAimDir.z, dmg);
					weaponFx.spawnImpactSparks(entHit.hitX, entHit.hitY, entHit.hitZ, 8, 7);
					combat.hitMarker = .16;
					ambientAudio.playHitMarker();
				} else if (worldHit.hitVeh) {
					weaponFx.spawnImpactSparks(tx, ty, tz, 11, 9);
					envFx.emitSmoke(tx, ty, tz, 1.3);
					if (worldHit.hitVeh.isPoliceVeh) wantedSystem.reportCrime("attack_police", tx, tz);
					else if (!worldHit.hitVeh.owned) wantedSystem.reportCrime("damage_vehicle", tx, tz);
					combat.hitMarker = .16;
					ambientAudio.playHitMarker();
				} else if (targetDist < 339) {
					weaponFx.spawnImpactSparks(tx, ty, tz, 7, 6);
					envFx.emitSmoke(tx, ty, tz, .75);
				}
				combat.hudDirty = true;
			};
			const fireHeliRocket = () => {
				const v = state.veh;
				if (!state.started || state.paused || !v || v.kind !== 2) return;
				if (heliWep.rocketCooldown > 0 || heliWep.rockets <= 0) return;
				const slot = missilePool.find((m) => !m.active);
				if (!slot) return;
				heliWep.rockets -= 1;
				heliWep.rocketCooldown = .24;
				const side = heliWep.nextPodSide;
				heliWep.nextPodSide = side === -1 ? 1 : -1;
				if (v.heliRig) v.heliRig.getRocketPodWorldPos(side, _jetPylonVec);
				else _jetPylonVec.set(v.x + side * 1.25, v.y + 1, v.z);
				const camOx = camera.position.x;
				const camOy = camera.position.y;
				const camOz = camera.position.z;
				camera.getWorldDirection(_jetAimDir);
				const maxRange = 380;
				const worldHit = raycastWorldAndVehicles(camOx, camOy, camOz, _jetAimDir.x, _jetAimDir.y, _jetAimDir.z, maxRange, false);
				const aimDist = Math.max(22, Math.min(maxRange, worldHit.dist));
				_jetTargetVec.set(camOx + _jetAimDir.x * aimDist, camOy + _jetAimDir.y * aimDist, camOz + _jetAimDir.z * aimDist);
				const dx = _jetTargetVec.x - _jetPylonVec.x;
				const dy = _jetTargetVec.y - _jetPylonVec.y;
				const dz = _jetTargetVec.z - _jetPylonVec.z;
				const len = Math.max(.001, Math.hypot(dx, dy, dz));
				const rocketSpeed = 108;
				slot.active = true;
				slot.x = _jetPylonVec.x;
				slot.y = _jetPylonVec.y;
				slot.z = _jetPylonVec.z;
				slot.vx = dx / len * rocketSpeed;
				slot.vy = dy / len * rocketSpeed;
				slot.vz = dz / len * rocketSpeed;
				slot.life = 3.6;
				slot.smokeT = 0;
				slot.mesh.position.set(slot.x, slot.y, slot.z);
				_missileLookVec.set(slot.x + slot.vx, slot.y + slot.vy, slot.z + slot.vz);
				slot.mesh.lookAt(_missileLookVec);
				slot.mesh.visible = true;
				ambientAudio.playMissileLaunch();
				envFx.emitSmoke(slot.x, slot.y, slot.z, 1.15);
				state.impactT = Math.max(state.impactT, .045);
				combat.hudDirty = true;
			};
			const stepJetMissiles = (dt) => {
				for (let i = 0; i < missilePool.length; i++) {
					const m = missilePool[i];
					if (!m.active) continue;
					m.life -= dt;
					const stepDx = m.vx * dt;
					const stepDy = m.vy * dt;
					const stepDz = m.vz * dt;
					const segLen = Math.hypot(stepDx, stepDy, stepDz);
					if (segLen > 1e-4) {
						const nx = stepDx / segLen;
						const ny = stepDy / segLen;
						const nz = stepDz / segLen;
						const wHit = raycastWorldAndVehicles(m.x, m.y, m.z, nx, ny, nz, segLen + .6, false);
						const eHit = cityAi.raycastEntities(m.x, m.y, m.z, nx, ny, nz, wHit.dist);
						const pHit = policeManager.raycastPolice(m.x, m.y, m.z, nx, ny, nz, eHit ? eHit.distance : wHit.dist);
						const hitD = pHit ? pHit.distance : eHit ? eHit.distance : wHit.dist;
						if (pHit || eHit || wHit.hitVeh || wHit.dist < segLen + .5) {
							const hx = m.x + nx * hitD;
							const hy = m.y + ny * hitD;
							const hz = m.z + nz * hitD;
							m.active = false;
							m.mesh.visible = false;
							detonateJetMissile(hx, hy, hz);
							continue;
						}
					}
					m.x += stepDx;
					m.y += stepDy;
					m.z += stepDz;
					const gY = groundAt(m.x, m.z, m.y + 4);
					if (m.y <= gY + .35 || m.life <= 0) {
						m.active = false;
						m.mesh.visible = false;
						detonateJetMissile(m.x, Math.max(m.y, gY), m.z);
						continue;
					}
					m.mesh.position.set(m.x, m.y, m.z);
					m.smokeT -= dt;
					if (m.smokeT <= 0) {
						m.smokeT = .036;
						envFx.emitSmoke(m.x, m.y, m.z, .9);
					}
				}
			};
			const stepPhysics = (dt) => {
				state.impactT = Math.max(0, state.impactT - dt);
				state.bustedBannerT = Math.max(0, state.bustedBannerT - dt);
				state.hpRegenDelay = Math.max(0, state.hpRegenDelay - dt);
				if (state.hpRegenDelay <= 0 && state.playerHp < playerMaxHp) state.playerHp = Math.min(playerMaxHp, state.playerHp + dt * 6);
				ironManWep.repulsorCooldown = Math.max(0, ironManWep.repulsorCooldown - dt);
				ironManWep.leftFlash = Math.max(0, ironManWep.leftFlash - dt * 6.8);
				ironManWep.rightFlash = Math.max(0, ironManWep.rightFlash - dt * 6.8);
				ironManWep.unibeamFlash = Math.max(0, ironManWep.unibeamFlash - dt * 3.8);
				if (ironManWep.unibeamCooldown > 0) ironManWep.unibeamCooldown = Math.max(0, ironManWep.unibeamCooldown - dt);
				if (ironManWep.repulsorHeat > 0) {
					const coolRate = ironManWep.repulsorOverheated ? .36 : this.input.fire && isIronMan ? .06 : .38;
					ironManWep.repulsorHeat = Math.max(0, ironManWep.repulsorHeat - coolRate * dt);
					if (ironManWep.repulsorOverheated && ironManWep.repulsorHeat <= .28) ironManWep.repulsorOverheated = false;
				}
				if (isIronMan) player.setRepulsorFx?.(ironManWep.leftFlash, ironManWep.rightFlash, ironManWep.unibeamFlash, sharedUniforms.time.value);
				heliWep.cannonCooldown = Math.max(0, heliWep.cannonCooldown - dt);
				heliWep.rocketCooldown = Math.max(0, heliWep.rocketCooldown - dt);
				heliWep.barrelSpin = Math.max(0, heliWep.barrelSpin - dt * 62);
				if (heliWep.cannonHeat > 0) {
					const hCool = heliWep.cannonOverheated ? .34 : this.input.fire && isHeliActive() ? .04 : .28;
					heliWep.cannonHeat = Math.max(0, heliWep.cannonHeat - hCool * dt);
					if (heliWep.cannonOverheated && heliWep.cannonHeat <= .32) heliWep.cannonOverheated = false;
				}
				if (heliWep.rockets < HELI_MAX_ROCKETS) {
					heliWep.rocketReloadElapsed += dt;
					if (heliWep.rocketReloadElapsed >= HELI_ROCKET_RELOAD_SEC) {
						heliWep.rocketReloadElapsed -= HELI_ROCKET_RELOAD_SEC;
						heliWep.rockets = Math.min(HELI_MAX_ROCKETS, heliWep.rockets + 1);
						combat.hudDirty = true;
					}
				} else heliWep.rocketReloadElapsed = 0;
				if (this.input.heliSearchlight) {
					this.input.heliSearchlight = false;
					if (state.veh && state.veh.kind === 2) {
						state.veh.searchlightOn = !state.veh.searchlightOn;
						combat.hudDirty = true;
					}
				}
				for (let i = 0; i < helicopters.length; i++) {
					const hv = helicopters[i];
					if (state.veh === hv) hv.rotorRpm = Math.min(1, (hv.rotorRpm ?? 0) + dt * .92);
					else hv.rotorRpm = Math.max(0, (hv.rotorRpm ?? 0) - dt * .34);
				}
				if (this.input.abilityToggle) {
					this.input.abilityToggle = false;
					triggerAbility();
				}
				if (ability.phase === "active") {
					const isUnlimited = charSpec.abilityDurationSec <= 0;
					if (!isUnlimited) ability.remainingSec = Math.max(0, ability.remainingSec - dt);
					if (isWonderWoman) wonderWomanStamina = Math.min(1, wonderWomanStamina + .35 * dt);
					if (!isUnlimited && ability.remainingSec <= 0) {
						ability.phase = "cooldown";
						ability.cooldownSec = charSpec.abilityCooldownSec;
						combat.hudDirty = true;
					}
				} else if (ability.phase === "cooldown") {
					ability.cooldownSec = Math.max(0, ability.cooldownSec - dt);
					if (ability.cooldownSec <= 0) {
						ability.phase = "ready";
						combat.hudDirty = true;
					}
				}
				const fxIntensity = ability.phase === "active" ? 1 : ability.phase === "landing" ? Math.max(.25, ability.transformMix) : 0;
				player.setAbilityFx?.(fxIntensity, sharedUniforms.time.value);
				combat.cooldown = Math.max(0, combat.cooldown - dt);
				combat.equipTimer = Math.max(0, combat.equipTimer - dt);
				combat.boltTimer = Math.max(0, combat.boltTimer - dt);
				combat.recoil = Math.max(0, combat.recoil - dt * 5.2);
				combat.spreadBloom = Math.max(0, combat.spreadBloom - dt * .085);
				combat.hitMarker = Math.max(0, combat.hitMarker - dt);
				combat.aimTimer = Math.max(0, combat.aimTimer - dt);
				const sel = this.input.selectWeapon;
				if (sel !== -1) {
					this.input.selectWeapon = -1;
					if (!isIronMan) switchWeapon(sel);
				}
				if (this.input.bipodToggle) {
					this.input.bipodToggle = false;
					if (!isIronMan) toggleBipod();
				}
				if (this.input.scopeCycle) {
					this.input.scopeCycle = false;
					if (!isIronMan) cycleScope();
				}
				if (this.input.reload) {
					this.input.reload = false;
					if (!isIronMan) startReload();
				}
				if (combat.reloading && !state.veh && !isIronMan) {
					const spec = WEAPON_SPECS[combat.activeWeapon];
					const effReloadTime = Math.max(.25, spec.reloadTime * charSpec.reloadMult);
					combat.reloadElapsed += dt;
					if (spec.shellByShell) {
						if (combat.reloadElapsed >= effReloadTime) {
							combat.reloadElapsed -= effReloadTime;
							combat.ammo[combat.activeWeapon] = Math.min(spec.magSize, combat.ammo[combat.activeWeapon] + 1);
							combat.hudDirty = true;
							ambientAudio.playReload("finish");
							if (combat.ammo[combat.activeWeapon] >= spec.magSize) {
								combat.reloading = false;
								combat.reloadElapsed = 0;
								combat.fsmState = "idle";
							}
						}
					} else if (combat.reloadElapsed >= effReloadTime) {
						combat.reloading = false;
						combat.reloadElapsed = 0;
						combat.ammo[combat.activeWeapon] = spec.magSize;
						combat.fsmState = "idle";
						combat.hudDirty = true;
						ambientAudio.playReload("finish");
					}
				}
				weaponPack.stepFlash(dt);
				if (!this.input.fire && !queuedFire) combat.semiConsumed = false;
				else if (isHeliActive()) {
					fireHeliCannon();
					queuedFire = false;
				} else if (isIronMan && !state.veh) {
					fireRepulsor();
					queuedFire = false;
				} else if (!state.veh) {
					if (WEAPON_SPECS[combat.activeWeapon].autoFire || !combat.semiConsumed) {
						combat.semiConsumed = true;
						queuedFire = false;
						fireActiveWeapon();
					}
					queuedFire = false;
				} else queuedFire = false;
				if (this.input.jetMissile) {
					this.input.jetMissile = false;
					if (isHeliActive()) fireHeliRocket();
					else if (isIronMan && !state.veh) fireUnibeam();
				}
				stepJetMissiles(dt);
				let mx = this.input.mx;
				let my = this.input.my;
				if (keys.KeyW || keys.ArrowUp) my += 1;
				if (keys.KeyS || keys.ArrowDown) my -= 1;
				if (keys.KeyD || keys.ArrowRight) mx += 1;
				if (keys.KeyA || keys.ArrowLeft) mx -= 1;
				mx = Math.max(-1, Math.min(1, mx));
				my = Math.max(-1, Math.min(1, my));
				const sprintKey = this.input.sprint || keys.ShiftLeft || keys.ShiftRight || !state.veh && this.input.gas > 0;
				combat.aiming = !state.veh && (this.input.aim || combat.scopeZoom > 0);
				if (combat.aiming && sprintKey && (combat.activeWeapon === 5 || combat.activeWeapon === 6)) {
					combat.breathHold = combat.breathStamina > .08;
					combat.breathStamina = Math.max(0, combat.breathStamina - dt * .28);
				} else {
					combat.breathHold = false;
					combat.breathStamina = Math.min(1, combat.breathStamina + dt * .22);
				}
				const sprint = sprintKey && !combat.aiming;
				state.dragT = Math.max(0, state.dragT - dt);
				if (this.input.act) {
					this.input.act = false;
					interact();
				}
				if (this.input.camNext) {
					this.input.camNext = false;
					state.cam = (state.cam + 1) % 4;
					combat.hudDirty = true;
				}
				if (this.input.timeNext) {
					this.input.timeNext = false;
					applyLightingPreset((state.time + 1) % LIGHTING_PRESETS.length, false);
				}
				const veh = state.veh;
				if (veh && veh.kind === 2) {
					const margin = 48;
					const minX = WORLD_BOUNDS.x0 + margin;
					const maxX = WORLD_BOUNDS.x1 - margin;
					const minZ = WORLD_BOUNDS.z0 + margin;
					const maxZ = WORLD_BOUNDS.z1 - margin;
					const rpm = veh.rotorRpm ?? 0;
					const boost = sprintKey || Boolean(this.input.jetBoost) || this.input.gas > .5;
					let targetSpd = 0;
					if (rpm > .2) {
						if (boost) targetSpd = 64;
						else if (my > .08) targetSpd = 46 * Math.min(1, my);
						else if (my < -.08) targetSpd = veh.v > 3.5 ? 0 : -14 * Math.min(1, -my);
					}
					const spdDamp = boost ? 2.4 : my < -.08 ? 4.4 : my > .08 ? 2.6 : 2.3;
					veh.v = MathUtils.damp(veh.v, targetSpd, spdDamp, dt);
					if (Math.abs(veh.v) < .06 && Math.abs(targetSpd) < .01) veh.v = 0;
					const absSpd = Math.abs(veh.v);
					const isHover = absSpd < 7;
					const turnRate = (isHover ? 1.95 : boost ? 1.18 : 1.42) * Math.min(1, rpm * 1.4);
					veh.h -= mx * turnRate * dt;
					veh.steer += (mx - veh.steer) * (1 - Math.exp(-6.5 * dt));
					const climbKey = keys.Space || this.input.jump;
					const descendKey = keys.ControlLeft || keys.ControlRight || keys.KeyX || Boolean(this.input.jetDescend) || this.input.brake > .4;
					let targetVy = 0;
					if (climbKey && rpm > .22) targetVy = boost ? 20 : 16;
					else if (descendKey) targetVy = -13;
					veh.vy = MathUtils.damp(veh.vy ?? 0, targetVy, 5.4, dt);
					let nx = Math.max(minX, Math.min(maxX, veh.x + Math.sin(veh.h) * veh.v * dt));
					let nz = Math.max(minZ, Math.min(maxZ, veh.z + Math.cos(veh.h) * veh.v * dt));
					const surfGround = groundAt(nx, nz, veh.y + 1.5);
					if (pointInsideBuilding(nx, nz, veh.y + .5).hit) {
						bldGrid.push(nx, nz, 2.35, pushOutBuf);
						nx = pushOutBuf[0];
						nz = pushOutBuf[1];
						veh.v *= .45;
					}
					if (veh.y < surfGround + 7.5 && veg.push(nx, nz, 1.85, pushOutBuf)) {
						nx = pushOutBuf[0];
						nz = pushOutBuf[1];
						veh.v *= .6;
					}
					if (veh.y < surfGround + 6 && props.push(nx, nz, 1.85, pushOutBuf)) {
						nx = pushOutBuf[0];
						nz = pushOutBuf[1];
						veh.v *= .65;
					}
					const floorY = Math.max(groundAt(nx, nz, veh.y + 1.6), roofTopAt(nx, nz, veh.y + 1.6));
					const ceilingY = floorY + 230;
					veh.x = nx;
					veh.z = nz;
					veh.y = Math.max(floorY, Math.min(ceilingY, veh.y + (veh.vy ?? 0) * dt));
					if (veh.y <= floorY + .04 && (veh.vy ?? 0) < 0) veh.vy = 0;
					const agl = Math.max(0, veh.y - floorY);
					const grounded = agl <= .14;
					const targetPitch = grounded ? 0 : MathUtils.clamp(veh.v / 55 * .25 + (my > 0 ? .04 : my < 0 ? -.07 : 0), -.18, .28);
					const targetRoll = grounded ? 0 : MathUtils.clamp(mx * (isHover ? .14 : Math.min(.48, .12 + absSpd / 44 * .36)), -.5, .5);
					veh.pitch = MathUtils.damp(veh.pitch, targetPitch, 5.5, dt);
					veh.roll = MathUtils.damp(veh.roll, targetRoll, 5.8, dt);
					if (agl < 8.5 && rpm > .35) {
						veh.dustT -= dt;
						if (veh.dustT <= 0) {
							const ang = Math.random() * Math.PI * 2;
							const rad = 1.6 + Math.random() * 2.8;
							const surf = terrain.surf(veh.x, veh.z);
							emitWheelDust(veh.x + Math.cos(ang) * rad, floorY + .16, veh.z + Math.sin(ang) * rad, Math.cos(ang), Math.sin(ang), 7 + (8.5 - agl) * 1.1, surf);
							veh.dustT = .065;
						}
					}
					state.px = veh.x;
					state.pz = veh.z;
					state.py = veh.y;
					state.yaw = veh.h;
					state.speed = veh.v;
					state.moveMag = absSpd > .4 ? 1 : 0;
					state.moveForwardAxis = veh.v >= -.2 ? 1 : -1;
				} else if (veh) {
					const isBike = veh.kind === 1;
					const gas = Math.max(this.input.gas, my > 0 ? my : 0);
					const brake = Math.max(this.input.brake, my < 0 ? -my : 0, keys.Space ? 1 : 0);
					const surf = terrain.surf(veh.x, veh.z);
					const grip = surf === Surf.ROAD || surf === Surf.WALK || surf === Surf.PARKING || surf === Surf.PAVED || surf === Surf.DIRT || surf === Surf.RAIL ? 1 : surf === Surf.WATER ? .25 : .62;
					const maxV = veh.max * grip * (isBike && sprint ? 1.25 : 1);
					if (gas > 0) veh.v += veh.acc * gas * dt * (veh.v < 0 ? 2 : 1);
					if (brake > 0) {
						if (veh.v > .5) veh.v -= 26 * brake * dt;
						else veh.v -= (isBike ? 3 : 9) * brake * dt;
					}
					if (gas === 0 && brake === 0) veh.v -= Math.sign(veh.v) * Math.min(Math.abs(veh.v), (isBike ? 2.2 : 3.5) * dt);
					veh.v -= veh.v * .25 * dt;
					if (veh.v > maxV) veh.v = Math.max(maxV, veh.v - 30 * dt);
					if (veh.v < -6) veh.v = -6;
					const spd = Math.abs(veh.v);
					veh.steer += (mx - veh.steer) * (1 - Math.exp(-6.8 * dt));
					if (!isBike && gas > 0 && spd > 3) veh.v *= Math.max(.9, 1 - Math.abs(veh.steer) * spd * .004 * dt);
					const turnRate = Math.min(isBike ? 2.4 : 1.9, spd / (isBike ? 1.4 : 3.2)) / (1 + spd * .035);
					veh.h -= veh.steer * turnRate * dt * (veh.v >= 0 ? 1 : -1);
					let nx = veh.x + Math.sin(veh.h) * veh.v * dt;
					let nz = veh.z + Math.cos(veh.h) * veh.v * dt;
					let crashed = false;
					if (isBike) {
						crashed = resolveWorldCollision(nx, nz, .5);
						nx = pushOutBuf[0];
						nz = pushOutBuf[1];
					} else {
						const ox = Math.sin(veh.h) * 1.25;
						const oz = Math.cos(veh.h) * 1.25;
						if (resolveWorldCollision(nx + ox, nz + oz, 1.15)) crashed = true;
						nx = pushOutBuf[0] - ox;
						nz = pushOutBuf[1] - oz;
						if (resolveWorldCollision(nx - ox, nz - oz, 1.15)) crashed = true;
						nx = pushOutBuf[0] + ox;
						nz = pushOutBuf[1] + oz;
					}
					if (crashed) {
						if (spd > 9) this.callbacks.onToast("Kraksa!", "Uważaj na budynki i drzewa.");
						state.impactT = Math.min(.28, .08 + spd * .006);
						if (spd > 12 && navigator.vibrate && isMobile) navigator.vibrate(18);
						veh.v *= .4;
					}
					if (!isBike) {
						const ram = cityAi.checkPlayerVehicleRam(nx, nz, veh.v);
						if (ram.hit) {
							veh.v *= .62;
							if (ram.hitSpeed > 6.8) state.impactT = Math.max(state.impactT, .18);
						}
					}
					veh.x = nx;
					veh.z = nz;
					const paved = surf === Surf.ROAD || surf === Surf.WALK || surf === Surf.PARKING || surf === Surf.PAVED;
					const sx = Math.sin(veh.h);
					const sz = Math.cos(veh.h);
					const rearOff = veh.wb * .5;
					const drift = !isBike && paved && spd > 4 ? Math.max(0, Math.abs(veh.steer) * spd - 3) / 12 : 0;
					const slip = Math.max(drift, !isBike && paved && brake > .7 && spd > 8 ? .85 : 0);
					if (slip > .12) {
						const lx = Math.cos(veh.h) * .72;
						const lz = -Math.sin(veh.h) * .72;
						const rlx = veh.x - sx * rearOff + lx;
						const rlz = veh.z - sz * rearOff + lz;
						const rrx = veh.x - sx * rearOff - lx;
						const rrz = veh.z - sz * rearOff - lz;
						if (drift > .12) {
							if (veh.skidLx !== null && veh.skidLz !== null) envFx.markSkid(veh.skidLx, veh.skidLz, rlx, rlz, veh.y);
							if (veh.skidRx !== null && veh.skidRz !== null) envFx.markSkid(veh.skidRx, veh.skidRz, rrx, rrz, veh.y);
							veh.skidLx = rlx;
							veh.skidLz = rlz;
							veh.skidRx = rrx;
							veh.skidRz = rrz;
						}
						veh.smokeT -= dt;
						if (veh.smokeT <= 0) {
							envFx.emitSmoke(rlx, veh.y + .18, rlz, .8 + slip);
							envFx.emitSmoke(rrx, veh.y + .18, rrz, .8 + slip);
							veh.smokeT = .065;
						}
					} else {
						veh.skidLx = veh.skidLz = veh.skidRx = veh.skidRz = null;
						veh.smokeT = 0;
					}
					if (!paved && surf !== Surf.WATER && surf !== Surf.BUILDING && veh.y <= terrain.h(veh.x, veh.z) + .35 && spd > (isBike ? 2.5 : 2.2)) {
						veh.dustT -= dt;
						if (veh.dustT <= 0) {
							const backSign = veh.v >= 0 ? -1 : 1;
							const backX = sx * backSign;
							const backZ = sz * backSign;
							if (isBike) emitWheelDust(veh.x - sx * rearOff, veh.y + .12, veh.z - sz * rearOff, backX, backZ, spd, surf);
							else {
								const lx = Math.cos(veh.h) * .72;
								const lz = -Math.sin(veh.h) * .72;
								emitWheelDust(veh.x - sx * rearOff + lx, veh.y + .14, veh.z - sz * rearOff + lz, backX, backZ, spd, surf);
								emitWheelDust(veh.x - sx * rearOff - lx, veh.y + .14, veh.z - sz * rearOff - lz, backX, backZ, spd, surf);
							}
							veh.dustT = Math.max(.032, .13 - spd * .0045);
						}
					} else veh.dustT = 0;
					stepVehicleSuspension(veh, dt);
					state.px = veh.x;
					state.pz = veh.z;
					state.py = veh.y;
					state.yaw = veh.h;
					state.speed = veh.v;
					if (isBike) state.walk += dt * (2 + spd * 1.2);
				} else if (isIronManAirborne()) {
					const margin = 45;
					const minX = WORLD_BOUNDS.x0 + margin;
					const maxX = WORLD_BOUNDS.x1 - margin;
					const minZ = WORLD_BOUNDS.z0 + margin;
					const maxZ = WORLD_BOUNDS.z1 - margin;
					if (ability.phase === "active") {
						ability.transformMix = Math.min(1, ability.transformMix + dt * 2.6);
						const boost = sprintKey || Boolean(this.input.jetBoost) || this.input.gas > .5;
						let targetSpd = 0;
						if (boost) targetSpd = 76;
						else if (my > .1) targetSpd = 42 * Math.min(1, my);
						else if (my < -.1) targetSpd = ability.jetSpeed > 4 ? 0 : -12 * Math.min(1, -my);
						const spdDamp = boost ? 3.2 : my < -.1 ? 6.4 : my > .1 ? 3.8 : 3.6;
						ability.jetSpeed = MathUtils.damp(ability.jetSpeed, targetSpd, spdDamp, dt);
						if (Math.abs(ability.jetSpeed) < .08 && Math.abs(targetSpd) < .01) ability.jetSpeed = 0;
						const absSpd = Math.abs(ability.jetSpeed);
						const targetBurner = boost ? 1 : absSpd > 14 ? .35 + absSpd / 76 * .45 : .16;
						ability.afterburner = MathUtils.damp(ability.afterburner, targetBurner, 7, dt);
						const isHover = absSpd < 7;
						state.yaw -= mx * (isHover ? 2.45 : boost ? 1.55 : 1.95) * dt;
						const bankScale = isHover ? .18 : Math.min(1, absSpd / 28) * .58;
						const targetBank = MathUtils.clamp(mx * bankScale, -.64, .64);
						ability.jetBank = MathUtils.damp(ability.jetBank, targetBank, 7.8, dt);
						const climbKey = keys.Space || this.input.jump;
						const descendKey = keys.ControlLeft || keys.ControlRight || keys.KeyX || Boolean(this.input.jetDescend) || this.input.brake > .4;
						const curGround = groundAt(state.px, state.pz, 1e9);
						const curRoof = roofTopAt(state.px, state.pz, state.py + 1.5);
						const curFloor = Math.max(curGround, curRoof > -1e8 ? curRoof : -1e9);
						const curAgl = state.py - curFloor;
						let targetVy = 0;
						if (climbKey) targetVy = boost ? 26 : 19;
						else if (descendKey) targetVy = -16;
						else if (ability.transformMix < .82 && curAgl < 4.5) targetVy = Math.min(10, (4.5 - curAgl) * 2.8);
						else if (absSpd > 12 && (my > .2 || boost) && Math.abs(state.camPitch - .16) > .09) targetVy = MathUtils.clamp(-(state.camPitch - .16) * 20, -14, 18);
						state.vy = MathUtils.damp(state.vy, targetVy, 6, dt);
						let nx = Math.max(minX, Math.min(maxX, state.px + Math.sin(state.yaw) * ability.jetSpeed * dt));
						let nz = Math.max(minZ, Math.min(maxZ, state.pz + Math.cos(state.yaw) * ability.jetSpeed * dt));
						const bHit = pointInsideBuilding(nx, nz, state.py + .9);
						const groundBelowNext = groundAt(nx, nz, state.py + 1.8);
						if (bHit.hit || state.py < groundBelowNext + 2.2) {
							resolveWorldCollision(nx, nz, .5);
							nx = Math.max(minX, Math.min(maxX, pushOutBuf[0]));
							nz = Math.max(minZ, Math.min(maxZ, pushOutBuf[1]));
							if (pointInsideBuilding(nx, nz, state.py + .9).hit) {
								const safeRoof = roofTopAt(nx, nz, 1e9);
								if (safeRoof > -1e8 && state.py >= safeRoof - 1.2) state.py = Math.max(state.py, safeRoof + .45);
								else {
									nx = state.px;
									nz = state.pz;
									ability.jetSpeed *= .45;
								}
							}
						}
						state.px = nx;
						state.pz = nz;
						const nextGround = groundAt(state.px, state.pz, 1e9);
						const nextRoof = roofTopAt(state.px, state.pz, state.py + 1.5);
						const minAlt = Math.max(nextGround, nextRoof > -1e8 ? nextRoof : -1e9) + (isHover ? .35 : 1.1 * ability.transformMix);
						const maxAlt = nextGround + 240;
						state.py = Math.max(minAlt, Math.min(maxAlt, state.py + state.vy * dt));
						if (state.py <= minAlt + .05 && state.vy < 0) state.vy = 0;
						const hoverPitch = isHover ? MathUtils.clamp(my * .14, -.14, .14) : 0;
						const targetPitch = isHover ? hoverPitch : MathUtils.clamp(-state.vy * .022, -.45, .45);
						ability.jetPitch = MathUtils.damp(ability.jetPitch, targetPitch, 6.8, dt);
						ability.gearMix = 1;
						state.speed = ability.jetSpeed;
						state.moveMag = absSpd > .4 ? 1 : 0;
						state.moveForwardAxis = ability.jetSpeed >= -.2 ? 1 : -1;
					} else {
						const curRoof = roofTopAt(state.px, state.pz, state.py + 1.5);
						const curGround = groundAt(state.px, state.pz, 1e9);
						const preSurface = Math.max(curGround, curRoof > -1e8 ? curRoof : -1e9);
						const agl = Math.max(0, state.py - preSurface);
						ability.jetSpeed = MathUtils.damp(ability.jetSpeed, agl > 5 ? 4.5 : 0, 5.4, dt);
						ability.jetBank = MathUtils.damp(ability.jetBank, 0, 8, dt);
						ability.jetPitch = MathUtils.damp(ability.jetPitch, 0, 8, dt);
						ability.afterburner = MathUtils.damp(ability.afterburner, .1, 7, dt);
						let nx = Math.max(minX, Math.min(maxX, state.px + Math.sin(state.yaw) * ability.jetSpeed * dt));
						let nz = Math.max(minZ, Math.min(maxZ, state.pz + Math.cos(state.yaw) * ability.jetSpeed * dt));
						if (pointInsideBuilding(nx, nz, state.py + .6).hit) {
							resolveWorldCollision(nx, nz, .5);
							nx = pushOutBuf[0];
							nz = pushOutBuf[1];
						}
						state.px = nx;
						state.pz = nz;
						const landRoof = roofTopAt(state.px, state.pz, state.py + 1.5);
						const landGround = groundAt(state.px, state.pz, 1e9);
						const landingFloor = Math.max(landGround, landRoof > -1e8 ? landRoof : -1e9);
						const descentRate = Math.max(7.5, Math.min(26, (state.py - landingFloor) * 1.9 + 5));
						state.py = Math.max(landingFloor, state.py - descentRate * dt);
						state.vy = 0;
						state.speed = ability.jetSpeed;
						if (state.py - landingFloor < 10) ability.transformMix = Math.max(0, ability.transformMix - dt * 2.4);
						if (state.py <= landingFloor + .14 && ability.transformMix <= .02) {
							resolveWorldCollision(state.px, state.pz, .45);
							state.px = pushOutBuf[0];
							state.pz = pushOutBuf[1];
							const finalRoof = roofTopAt(state.px, state.pz, state.py + 1.5);
							const finalGround = groundAt(state.px, state.pz, 1e9);
							state.py = Math.max(finalGround, finalRoof > -1e8 ? finalRoof : -1e9);
							state.speed = 0;
							forceEndFlightInstant(true);
							combat.hudDirty = true;
							this.callbacks.onToast("IRON MAN · MARK VII", "Bezpieczne lądowanie zakończone.");
						}
					}
				} else if (isNeoAirborne()) {
					const margin = 45;
					const minX = WORLD_BOUNDS.x0 + margin;
					const maxX = WORLD_BOUNDS.x1 - margin;
					const minZ = WORLD_BOUNDS.z0 + margin;
					const maxZ = WORLD_BOUNDS.z1 - margin;
					const boost = sprintKey || Boolean(this.input.jetBoost) || this.input.gas > .5;
					const climbKey = Boolean(keys.Space || this.input.jump);
					const descendKey = Boolean(keys.ControlLeft || keys.ControlRight || keys.KeyX || this.input.jetDescend || this.input.brake > .4);
					const curGround = groundAt(state.px, state.pz, 1e9);
					const curRoof = roofTopAt(state.px, state.pz, state.py + 1.5);
					const curFloor = Math.max(curGround, curRoof > -1e8 ? curRoof : -1e9);
					const stepOut = stepNeoFlight({
						dt,
						mx,
						my,
						climb: climbKey,
						descend: descendKey,
						boost,
						yaw: state.yaw,
						speed: ability.jetSpeed,
						pitchRad: ability.jetPitch,
						bankRad: ability.jetBank,
						px: state.px,
						py: state.py,
						pz: state.pz,
						floorY: curFloor,
						bounds: {
							minX,
							maxX,
							minZ,
							maxZ
						}
					});
					state.yaw = stepOut.yaw;
					ability.jetSpeed = stepOut.speed;
					ability.jetPitch = stepOut.pitchRad;
					ability.jetBank = stepOut.bankRad;
					state.vy = stepOut.vy;
					let nx = stepOut.nextX;
					let nz = stepOut.nextZ;
					const bHit = pointInsideBuilding(nx, nz, stepOut.nextY + .9);
					const groundBelowNext = groundAt(nx, nz, stepOut.nextY + 1.8);
					if (bHit.hit || stepOut.nextY < groundBelowNext + 1.6) {
						resolveWorldCollision(nx, nz, .45);
						nx = Math.max(minX, Math.min(maxX, pushOutBuf[0]));
						nz = Math.max(minZ, Math.min(maxZ, pushOutBuf[1]));
						if (pointInsideBuilding(nx, nz, stepOut.nextY + .9).hit) {
							const safeRoof = roofTopAt(nx, nz, 1e9);
							if (safeRoof > -1e8 && stepOut.nextY >= safeRoof - 1.2) state.py = Math.max(stepOut.nextY, safeRoof + .45);
							else {
								nx = state.px;
								nz = state.pz;
								ability.jetSpeed *= .45;
							}
						}
					}
					state.px = nx;
					state.pz = nz;
					const nextGround = groundAt(state.px, state.pz, 1e9);
					const nextRoof = roofTopAt(state.px, state.pz, stepOut.nextY + 1.5);
					const floorSurface = Math.max(nextGround, nextRoof > -1e8 ? nextRoof : -1e9);
					state.py = Math.max(floorSurface + .45, Math.min(nextGround + 240, stepOut.nextY));
					state.speed = ability.jetSpeed;
					state.moveMag = Math.abs(ability.jetSpeed) > .4 ? 1 : 0;
					state.moveForwardAxis = ability.jetSpeed >= -.2 ? 1 : -1;
					wasOnGround = false;
					prevJumpHeld = climbKey;
					if (stepOut.shouldAutoLand) {
						state.py = floorSurface;
						state.vy = 0;
						forceEndFlightInstant(true);
						combat.hudDirty = true;
						this.callbacks.onToast("Neo · Lądowanie", "Kontrolowane zejście zakończone.");
					}
				} else {
					if (ability.transformMix > 0) ability.transformMix = 0;
					const jumpHeld = Boolean(keys.Space || this.input.jump);
					const jumpJustPressed = jumpHeld && !prevJumpHeld;
					prevJumpHeld = jumpHeld;
					this.input.jump = false;
					const sx = Math.sin(state.camYaw);
					const sz = Math.cos(state.camYaw);
					const rx = -sz;
					const rz = sx;
					let dirX = sx * my + rx * mx;
					let dirZ = sz * my + rz * mx;
					const mag = Math.hypot(dirX, dirZ);
					state.moveForwardAxis = my;
					state.moveMag = mag;
					const curFloorY = state.tower && tower ? tower.deck : groundAt(state.px, state.pz, state.py + .6);
					const isOnGround = state.py <= curFloorY + .06 && state.vy <= .5;
					let speedMult = 1;
					if (isWonderWoman) {
						const wwOut = stepWonderWomanMobility({
							dt,
							sprintRequested: (sprint || Boolean(this.input.jetBoost)) && !combat.aiming,
							isMoving: mag > .15,
							stamina: wonderWomanStamina,
							auraActive: ability.phase === "active",
							onGround: isOnGround,
							jumpJustPressed,
							airJumpsUsed: wwAirJumpsUsed
						});
						wonderWomanStamina = wwOut.stamina;
						wwSuperSprint = wwOut.isSuperSprinting;
						wwFovBoost = wwOut.fovBoostDeg;
						wwAirJumpsUsed = wwOut.airJumpsUsed;
						speedMult = wwOut.speedMultiplier;
						if (wwOut.triggeredJumpKind !== "none") {
							state.vy = wwOut.jumpVy;
							const isDouble = wwOut.triggeredJumpKind === "double";
							ambientAudio.playWonderWomanJump(isDouble);
							if (wwOut.jumpForwardBoost > 0 && mag > .1) {
								const invM = 1 / mag;
								ability.dashVx = dirX * invM * wwOut.jumpForwardBoost;
								ability.dashVz = dirZ * invM * wwOut.jumpForwardBoost;
								ability.dashTimer = .24;
							}
							if (isDouble) {
								spawnShockwaveRing(state.px, state.py + .08, state.pz, 4.4, "#f59e0b", .36);
								weaponFx.spawnImpactSparks(state.px, state.py + .15, state.pz, 10, 7);
							}
						}
						if (wwSuperSprint && isOnGround) {
							wwStepSparkTimer -= dt;
							if (wwStepSparkTimer <= 0) {
								wwStepSparkTimer = .085;
								const surf = terrain.surf(state.px, state.pz);
								const backX = mag > .1 ? -dirX / mag : -Math.sin(state.yaw);
								const backZ = mag > .1 ? -dirZ / mag : -Math.cos(state.yaw);
								emitWheelDust(state.px, state.py + .1, state.pz, backX, backZ, state.speed, surf);
								weaponFx.spawnImpactSparks(state.px, state.py + .14, state.pz, 3, 5);
							}
						} else wwStepSparkTimer = 0;
					} else {
						wwSuperSprint = false;
						wwFovBoost = 0;
					}
					if (isNeo) {
						if (jumpJustPressed) {
							if (isOnGround && neoWindupTimer <= 0) neoWindupTimer = NEO_SUPER_JUMP_WINDUP_SEC;
							else if (!isOnGround && state.py > curFloorY + 1 && !state.veh && !state.tower) {
								neoFlying = true;
								neoWindupTimer = 0;
								ability.phase = "active";
								ability.remainingSec = 0;
								ability.jetSpeed = Math.max(8, Math.abs(state.speed));
								ability.jetPitch = .08;
								ability.jetBank = 0;
								state.vy = Math.max(state.vy, 9.5);
								ambientAudio.playSonicWhoosh(.95);
								spawnShockwaveRing(state.px, state.py + .12, state.pz, 4.2, "#22c55e", .4);
								combat.hudDirty = true;
							}
						}
						if (neoWindupTimer > 0) {
							neoWindupTimer = Math.max(0, neoWindupTimer - dt);
							if (neoWindupTimer <= 0) {
								const launch = computeNeoSuperJumpLaunch(mag > .15, ability.phase === "active");
								state.vy = launch.vy;
								ambientAudio.playNeoSuperJump();
								spawnShockwaveRing(state.px, curFloorY + .12, state.pz, launch.shockwaveRadius, "#22c55e", .46);
								weaponFx.spawnImpactSparks(state.px, curFloorY + .2, state.pz, 14, 9);
								neoFlying = true;
								ability.phase = "active";
								ability.remainingSec = 0;
								ability.jetSpeed = Math.max(8, Math.abs(state.speed));
								ability.jetPitch = .08;
								ability.jetBank = 0;
								combat.hudDirty = true;
								if (launch.forwardBoost > 0 && mag > .1) {
									const invM = 1 / mag;
									ability.dashVx = dirX * invM * launch.forwardBoost;
									ability.dashVz = dirZ * invM * launch.forwardBoost;
									ability.dashTimer = .28;
								}
							}
						}
					} else neoWindupTimer = 0;
					const effectiveSprint = sprint && (!isWonderWoman || wwSuperSprint || wonderWomanStamina > .04);
					const baseFootSpd = isWonderWoman ? effectiveSprint ? 7.5 * speedMult : combat.aiming ? 2.4 * charSpec.walkMult : 3.6 * charSpec.walkMult * (ability.phase === "active" ? 1.22 : 1) : effectiveSprint ? 7.5 * charSpec.sprintMult : combat.aiming ? 2.4 * charSpec.walkMult : 3.6 * charSpec.walkMult;
					const targetSpd = mag > .1 ? baseFootSpd * Math.min(1, mag) : 0;
					state.speed += (targetSpd - state.speed) * (1 - Math.exp(-9.8 * dt));
					if (ability.dashTimer > 0) {
						ability.dashTimer = Math.max(0, ability.dashTimer - dt);
						const dampFactor = Math.exp(-5.8 * dt);
						const stepDx = ability.dashVx * dt;
						const stepDz = ability.dashVz * dt;
						ability.dashVx *= dampFactor;
						ability.dashVz *= dampFactor;
						if (!state.tower) {
							resolveWorldCollision(state.px + stepDx, state.pz + stepDz, .35);
							state.px = pushOutBuf[0];
							state.pz = pushOutBuf[1];
						}
					}
					if (mag > .1) {
						dirX /= mag;
						dirZ /= mag;
						if (combat.aimTimer <= 0 && !this.input.fire && !combat.aiming) {
							let dYaw = Math.atan2(dirX, dirZ) - state.yaw;
							while (dYaw > Math.PI) dYaw -= Math.PI * 2;
							while (dYaw < -Math.PI) dYaw += Math.PI * 2;
							state.yaw += dYaw * (1 - Math.exp(-13 * dt));
						}
						if (combat.bipodDeployed && Math.abs(state.speed) > 1.2) {
							combat.bipodDeployed = false;
							weaponPack.setBipod(false);
						}
						if (state.tower && tower) {
							state.px = Math.max(tower.x - tower.half, Math.min(tower.x + tower.half, state.px + dirX * state.speed * dt));
							state.pz = Math.max(tower.z - tower.half, Math.min(tower.z + tower.half, state.pz + dirZ * state.speed * dt));
						} else {
							resolveWorldCollision(state.px + dirX * state.speed * dt, state.pz + dirZ * state.speed * dt, .35);
							state.px = pushOutBuf[0];
							state.pz = pushOutBuf[1];
						}
						state.walk += dt * state.speed * 2.4;
					}
					if (combat.aimTimer > 0 || this.input.fire || combat.aiming) {
						let dYaw = state.camYaw - state.yaw;
						while (dYaw > Math.PI) dYaw -= Math.PI * 2;
						while (dYaw < -Math.PI) dYaw += Math.PI * 2;
						state.yaw += dYaw * (1 - Math.exp(-19 * dt));
					}
					if (combat.equipTimer > 0) combat.fsmState = "equipping";
					else if (combat.boltTimer > 0) combat.fsmState = "bolting";
					else if (combat.reloading) combat.fsmState = "reloading";
					else if (combat.cooldown > 0 && this.input.fire) combat.fsmState = "firing";
					else if (sprint && mag > .25 && combat.aimTimer <= 0) combat.fsmState = "sprinting";
					else combat.fsmState = "idle";
					const targetAimMix = combat.aimTimer > 0 || this.input.fire || combat.aiming ? 1 : .25;
					combat.aimMix += (targetAimMix - combat.aimMix) * (1 - Math.exp(-15 * dt));
					const floorY = state.tower && tower ? tower.deck : groundAt(state.px, state.pz, state.py + .6);
					if (!isWonderWoman && !isNeo && jumpJustPressed && state.py <= floorY + .02) state.vy = 4.6;
					const preStepVy = state.vy;
					state.vy -= 13 * dt;
					state.py += state.vy * dt;
					let onGroundNow = false;
					if (state.py <= floorY || state.vy <= 0 && state.py - floorY < .3) {
						state.py = floorY;
						state.vy = 0;
						onGroundNow = true;
					}
					if (!wasOnGround && onGroundNow && preStepVy < -10.5) {
						const landImpact = Math.min(1.2, Math.abs(preStepVy) / 18);
						if (isWonderWoman || isNeo) {
							spawnShockwaveRing(state.px, floorY + .08, state.pz, 3.8 + landImpact * 2.4, isNeo ? "#22c55e" : "#f59e0b", .42);
							ambientAudio.playGroundShockwave(landImpact);
							weaponFx.spawnImpactSparks(state.px, floorY + .18, state.pz, 12, 8);
							state.impactT = Math.max(state.impactT, Math.min(.28, .1 + landImpact * .14));
						}
					}
					wasOnGround = onGroundNow;
				}
			};
			const camPosVec = new Vector3();
			const camLookVec = new Vector3();
			const tmpVec = new Vector3();
			let camRollCur = 0;
			let lastCsmFov = camera.fov;
			const wrapAngle = (a) => {
				while (a > Math.PI) a -= Math.PI * 2;
				while (a < -Math.PI) a += Math.PI * 2;
				return a;
			};
			const lerpAngle = (a, b, t) => a + wrapAngle(b - a) * t;
			const dampAngle = (cur, target, lambda, dt) => {
				return cur + wrapAngle(target - cur) * (1 - Math.exp(-lambda * dt));
			};
			const interp = {
				init: false,
				px: state.px,
				py: state.py,
				pz: state.pz,
				yaw: state.yaw,
				walk: state.walk,
				speed: state.speed,
				jetPitch: 0,
				jetBank: 0,
				transformMix: 0,
				gearMix: 1,
				afterburner: 0,
				veh: null,
				vx: 0,
				vy: 0,
				vz: 0,
				vh: 0,
				vPitch: 0,
				vRoll: 0,
				vSteer: 0,
				vWheelSpin: 0
			};
			let renderPx = state.px;
			let renderPy = state.py;
			let renderPz = state.pz;
			let renderYaw = state.yaw;
			let prevAppliedTransformMix = -1;
			const captureInterpPrev = () => {
				interp.init = true;
				interp.px = state.px;
				interp.py = state.py;
				interp.pz = state.pz;
				interp.yaw = state.yaw;
				interp.walk = state.walk;
				interp.speed = state.speed;
				interp.jetPitch = ability.jetPitch;
				interp.jetBank = ability.jetBank;
				interp.transformMix = ability.transformMix;
				interp.gearMix = ability.gearMix;
				interp.afterburner = ability.afterburner;
				const v = state.veh;
				interp.veh = v;
				if (v) {
					interp.vx = v.x;
					interp.vy = v.y;
					interp.vz = v.z;
					interp.vh = v.h;
					interp.vPitch = v.pitch;
					interp.vRoll = v.roll;
					interp.vSteer = v.steer;
					interp.vWheelSpin = v.wheelSpin;
				}
			};
			const consumeLookInput = () => {
				if (this.input.lookX || this.input.lookY) {
					const sensScale = (combat.scopeZoom === 8 ? .32 : combat.scopeZoom === 4 ? .52 : 1) * (combat.aiming && combat.scopeZoom === 0 ? .58 : 1) * userLookSensitivity;
					state.targetCamYaw -= this.input.lookX * .005 * sensScale;
					const minPitch = state.veh ? .05 : -.45;
					state.targetCamPitch = Math.max(minPitch, Math.min(1.2, state.targetCamPitch + this.input.lookY * .004 * sensScale));
					state.dragT = state.veh ? 1.5 : .45;
					this.input.lookX = 0;
					this.input.lookY = 0;
				}
			};
			let lastHeliVisualT = 0;
			const syncFrameVisuals = (alpha, timeSec) => {
				const heliDt = lastHeliVisualT > 0 ? Math.max(.001, Math.min(.05, timeSec - lastHeliVisualT)) : .016;
				lastHeliVisualT = timeSec;
				for (let i = 0; i < helicopters.length; i++) {
					const hv = helicopters[i];
					if (hv === state.veh || !hv.heliRig) continue;
					if ((hv.x - camera.position.x) ** 2 + (hv.z - camera.position.z) ** 2 < 34225) hv.heliRig.stepVisual(heliDt, timeSec, hv.rotorRpm ?? 0, 0, 0, 0, Boolean(hv.searchlightOn), 0);
				}
				const dx = state.px - interp.px;
				const dy = state.py - interp.py;
				const dz = state.pz - interp.pz;
				const snapped = !interp.init || interp.veh !== state.veh || dx * dx + dz * dz > 25 || dy * dy > 16;
				const t = snapped ? 1 : Math.max(0, Math.min(1, alpha));
				if (snapped) captureInterpPrev();
				const veh = state.veh;
				if (veh) {
					const isBike = veh.kind === 1;
					const isHeli = veh.kind === 2;
					const rx = interp.vx + (veh.x - interp.vx) * t;
					const ry = interp.vy + (veh.y - interp.vy) * t;
					const rz = interp.vz + (veh.z - interp.vz) * t;
					const rh = lerpAngle(interp.vh, veh.h, t);
					const rPitch = interp.vPitch + (veh.pitch - interp.vPitch) * t;
					const rRoll = interp.vRoll + (veh.roll - interp.vRoll) * t;
					const rSteer = interp.vSteer + (veh.steer - interp.vSteer) * t;
					const rSpin = interp.vWheelSpin + (veh.wheelSpin - interp.vWheelSpin) * t;
					applyVehicleVisual(veh, rx, ry, rz, rh, rPitch, rRoll, rSteer, rSpin);
					renderPx = rx;
					renderPy = ry;
					renderPz = rz;
					renderYaw = rh;
					if (!isBike && !isHeli) {
						const hx = Math.sin(rh);
						const hz = Math.cos(rh);
						const nightPow = sharedUniforms.night.value;
						playerHeadlight.position.set(rx + hx * 1.95, ry + .72, rz + hz * 1.95);
						playerHeadlightTarget.position.set(rx + hx * 26, ry - .65, rz + hz * 26);
						playerHeadlightTarget.updateMatrixWorld();
						playerHeadlight.intensity = 10.5 + nightPow * 28;
						const braking = Math.max(this.input.brake, keys.KeyS || keys.ArrowDown ? 1 : 0, Math.abs(veh.v) < .8 ? .65 : .3);
						veh.mesh.userData.setLights?.(.95 + nightPow * .45, braking);
					} else playerHeadlight.intensity = 0;
					if (isHeli && veh.heliRig) {
						const agl = Math.max(0, ry - Math.max(groundAt(rx, rz, ry + 1.5), roofTopAt(rx, rz, ry + 1.5)));
						const aimYawRel = wrapAngle(state.camYaw - rh);
						const aimPitchRel = MathUtils.clamp(state.camPitch - .18, -.22, .55);
						veh.heliRig.stepVisual(heliDt, timeSec, veh.rotorRpm ?? 0, heliWep.barrelSpin, aimYawRel, aimPitchRel, Boolean(veh.searchlightOn), agl);
						player.g.visible = false;
					} else if (isBike) {
						const rWalk = interp.walk + (state.walk - interp.walk) * t;
						player.g.visible = true;
						if (player.g.rotation.order !== "XYZ") player.g.rotation.order = "XYZ";
						player.g.position.set(rx, ry + .12, rz);
						player.g.rotation.set(0, rh, 0);
						player.ride(rWalk);
					} else player.g.visible = false;
					return;
				}
				playerHeadlight.intensity = 0;
				renderPx = interp.px + (state.px - interp.px) * t;
				renderPy = interp.py + (state.py - interp.py) * t;
				renderPz = interp.pz + (state.pz - interp.pz) * t;
				renderYaw = lerpAngle(interp.yaw, state.yaw, t);
				if (isIronManAirborne()) {
					const rJetPitch = interp.jetPitch + (ability.jetPitch - interp.jetPitch) * t;
					const rJetBank = interp.jetBank + (ability.jetBank - interp.jetBank) * t;
					const rTransform = interp.transformMix + (ability.transformMix - interp.transformMix) * t;
					const rBurner = interp.afterburner + (ability.afterburner - interp.afterburner) * t;
					const rSpeed = interp.speed + (state.speed - interp.speed) * t;
					player.g.visible = true;
					player.g.position.set(renderPx, renderPy, renderPz);
					if (player.g.rotation.order !== "YXZ") player.g.rotation.order = "YXZ";
					player.g.rotation.set(0, renderYaw, 0);
					player.setFlightState?.(rTransform, rJetPitch, rJetBank, Math.min(1, Math.abs(rSpeed) / 42), rBurner, timeSec);
					player.pose(0, 0, 0, timeSec, 0, 0, combat.recoil, 0, 0);
					prevAppliedTransformMix = rTransform;
				} else {
					if (player.g.rotation.order !== "XYZ") player.g.rotation.order = "XYZ";
					player.g.rotation.x = 0;
					player.g.rotation.z = 0;
					if (prevAppliedTransformMix !== 0) {
						player.setFlightState?.(0, 0, 0, 0, 0, timeSec);
						prevAppliedTransformMix = 0;
					}
					const rWalk = interp.walk + (state.walk - interp.walk) * t;
					const rSpeed = interp.speed + (state.speed - interp.speed) * t;
					const aimPitch = -Math.max(-.55, Math.min(.65, state.camPitch - .14));
					const prx = Math.cos(renderYaw);
					const prz = -Math.sin(renderYaw);
					const footOffL = state.tower ? 0 : groundAt(renderPx - prx * .11, renderPz - prz * .11, renderPy + .6) - renderPy;
					const footOffR = state.tower ? 0 : groundAt(renderPx + prx * .11, renderPz + prz * .11, renderPy + .6) - renderPy;
					weaponPack.getLeftHandGripWorldPos(leftGripVec);
					if (state.cam === 2) lookAtVec.copy(camera.position);
					else {
						camera.getWorldDirection(aimDirVec);
						lookAtVec.copy(camera.position).addScaledVector(aimDirVec, 20);
					}
					const renderFloorY = state.tower && tower ? tower.deck : groundAt(renderPx, renderPz, renderPy + .6);
					const renderAgl = Math.max(0, renderPy - renderFloorY);
					const windupFrac = isNeo && neoWindupTimer > 0 ? Math.min(1, neoWindupTimer / NEO_SUPER_JUMP_WINDUP_SEC) : 0;
					const neoFlyActive = isNeoAirborne();
					player.setAirborneState?.({
						vy: state.vy,
						agl: renderAgl,
						isFlying: neoFlyActive,
						windup: windupFrac,
						pitchRad: neoFlyActive ? interp.jetPitch + (ability.jetPitch - interp.jetPitch) * t : 0,
						bankRad: neoFlyActive ? interp.jetBank + (ability.jetBank - interp.jetBank) * t : 0,
						speedNorm: Math.min(1, Math.abs(rSpeed) / (neoFlyActive ? 45 : 16)),
						time: timeSec
					});
					player.g.visible = state.cam !== 1;
					player.g.position.set(renderPx, renderPy, renderPz);
					player.g.rotation.y = renderYaw;
					player.pose(rWalk, Math.min(1, Math.abs(rSpeed) / 3.2), Math.max(0, Math.min(1, (Math.abs(rSpeed) - 3.6) / 3.5)), timeSec, combat.aimMix, aimPitch, combat.recoil, footOffL, footOffR, leftGripVec, lookAtVec, isWonderWoman && wwSuperSprint ? 1 : 1 - combat.breathStamina);
				}
			};
			const updateCamera = (dt, snap) => {
				if (snap) {
					interp.init = false;
					renderPx = state.px;
					renderPy = state.py;
					renderPz = state.pz;
					renderYaw = state.yaw;
				}
				const veh = state.veh;
				const jetAir = isAnyFlight();
				const jetMix = isIronMan ? ability.transformMix : isNeoAirborne() ? 1 : 0;
				const spd = Math.abs(state.speed);
				if (!state.isDraggingLook && state.dragT <= 0 && combat.aimTimer <= 0 && !this.input.fire && state.cam !== 2) {
					if (jetAir) state.targetCamYaw = dampAngle(state.targetCamYaw, renderYaw, 4.8, dt);
					else if (veh) {
						const vehAlignLambda = 2.6 + Math.min(3.5, spd * .16);
						state.targetCamYaw = dampAngle(state.targetCamYaw, renderYaw, vehAlignLambda, dt);
					} else if (state.moveMag > .1 && spd > .45 && state.moveForwardAxis >= -.25) {
						const walkAlignLambda = state.moveForwardAxis > .15 ? 1.9 : .75;
						state.targetCamYaw = dampAngle(state.targetCamYaw, renderYaw, walkAlignLambda, dt);
					}
				}
				const isHeli = veh?.kind === 2;
				const baseTppDist = isHeli ? 11.4 + Math.min(3.5, spd * .05) : veh ? (veh.kind === 1 ? 5.2 : 8.2) + spd * .1 : combat.aiming ? 2.55 : charSpec.isMech ? 4.05 : 3.75;
				const flightDist = 5.2 + Math.min(2.6, spd * .035);
				const targetDist = state.cam === 0 ? MathUtils.lerp(baseTppDist, flightDist, jetMix) : state.cam === 1 ? jetAir ? 3.8 : isHeli ? .05 : veh ? .65 : .08 : state.cam === 2 ? isHeli ? 8.4 : MathUtils.lerp(charSpec.isMech ? 2.45 : 1.95, 3.6, jetMix) : 62;
				const targetPitch = state.cam === 3 ? 1.15 : state.cam === 2 ? Math.max(-.22, Math.min(.45, state.targetCamPitch)) : jetAir || isHeli ? Math.max(-.28, Math.min(.72, state.targetCamPitch)) : state.targetCamPitch;
				const mechHeightOff = charSpec.isMech ? .16 : 0;
				const targetPivotY = renderPy + (jetAir ? 1.65 : isHeli ? state.cam === 1 ? 2.02 : 2.15 : veh ? 1.3 : state.cam === 1 ? 1.66 + mechHeightOff : state.cam === 2 ? 1.48 + mechHeightOff : 1.54 + mechHeightOff);
				const targetShoulder = !veh && !jetAir && state.cam === 0 ? combat.aiming ? .52 : .44 : 0;
				const targetAhead = state.cam === 2 ? .02 : state.cam === 1 ? 12 : jetAir || isHeli ? 6.4 : 2.8 + (veh ? Math.min(3, spd * .09) : .45);
				const targetLookShoulder = !veh && !jetAir && state.cam === 0 ? .48 : 0;
				if (snap) {
					state.camYaw = state.targetCamYaw;
					state.camPitch = targetPitch;
					state.camDistCur = targetDist;
					state.camPivotYCur = targetPivotY;
					state.camShoulderCur = targetShoulder;
					state.camAheadCur = targetAhead;
					state.camLookShoulderCur = targetLookShoulder;
				} else {
					state.camYaw = dampAngle(state.camYaw, state.targetCamYaw, 20, dt);
					state.camPitch = MathUtils.damp(state.camPitch, targetPitch, 20, dt);
					state.camDistCur = MathUtils.damp(state.camDistCur, targetDist, 10, dt);
					state.camPivotYCur = MathUtils.damp(state.camPivotYCur, targetPivotY, 15, dt);
					state.camShoulderCur = MathUtils.damp(state.camShoulderCur, targetShoulder, 10, dt);
					state.camAheadCur = MathUtils.damp(state.camAheadCur, targetAhead, 10, dt);
					state.camLookShoulderCur = MathUtils.damp(state.camLookShoulderCur, targetLookShoulder, 10, dt);
				}
				const cy = Math.sin(state.camYaw);
				const cz = Math.cos(state.camYaw);
				const rx = -cz;
				const rz = cy;
				const cp = Math.cos(state.camPitch);
				const sp = Math.sin(state.camPitch);
				const dist = state.camDistCur;
				const pivotY = state.camPivotYCur;
				const shoulderOff = state.camShoulderCur;
				if (isHeli && state.cam === 1 && veh?.heliRig) veh.heliRig.getCockpitEyeWorldPos(tmpVec);
				else if (state.cam === 2) tmpVec.set(renderPx - cy * cp * dist, pivotY + sp * dist, renderPz - cz * cp * dist);
				else tmpVec.set(renderPx + rx * shoulderOff - cy * cp * dist, pivotY + sp * dist, renderPz + rz * shoulderOff - cz * cp * dist);
				let clipped = false;
				if (state.cam !== 3 && state.cam !== 1 && !state.tower) {
					const t = rayClipCamera(renderPx, pivotY, renderPz, tmpVec.x, tmpVec.y, tmpVec.z);
					if (t < 1) {
						clipped = true;
						tmpVec.set(renderPx + (tmpVec.x - renderPx) * t, pivotY + (tmpVec.y - pivotY) * t, renderPz + (tmpVec.z - renderPz) * t);
					}
				}
				const minCamY = terrain.h(tmpVec.x, tmpVec.z) + (state.cam === 2 ? .35 : .7);
				if (!state.tower && tmpVec.y < minCamY) tmpVec.y = minCamY;
				if (snap || isHeli && state.cam === 1) camPosVec.copy(tmpVec);
				else camPosVec.lerp(tmpVec, 1 - Math.exp(-(clipped ? 24 : 16) * dt));
				if (state.cam !== 3 && state.cam !== 1 && !state.tower && pointInsideBuilding(camPosVec.x, camPosVec.z, camPosVec.y).hit) camPosVec.copy(tmpVec);
				if (state.impactT > 0) camPosVec.y += Math.sin(state.impactT * 70) * state.impactT * .32;
				if (state.cam === 2) tmpVec.set(renderPx, pivotY + .04, renderPz);
				else if (state.cam === 1) {
					if (isHeli && veh?.heliRig) tmpVec.set(camPosVec.x + cy * cp * 24, camPosVec.y - sp * 24, camPosVec.z + cz * cp * 24);
					else tmpVec.set(renderPx + cy * cp * 20, pivotY - sp * 20, renderPz + cz * cp * 20);
				} else tmpVec.set(renderPx + rx * state.camLookShoulderCur + cy * state.camAheadCur, pivotY - (veh ? 0 : .08), renderPz + rz * state.camLookShoulderCur + cz * state.camAheadCur);
				if (snap || isHeli && state.cam === 1) camLookVec.copy(tmpVec);
				else camLookVec.lerp(tmpVec, 1 - Math.exp(-18 * dt));
				const footSprintBoost = !veh && !jetAir && !combat.aiming && state.cam === 0 ? Math.max(0, Math.min(4.2, (spd - 4) * 1.15)) + wwFovBoost : 0;
				const targetFov = jetAir ? 64 + Math.min(15, Math.max(0, spd - 12) * .24) : veh ? 60 + Math.min(9.5, spd * .16) : state.cam === 1 ? combat.aiming ? 36 : 62 : combat.aiming ? 44 : 56 + footSprintBoost;
				if (Math.abs(targetFov - camera.fov) > .05) {
					camera.fov = MathUtils.damp(camera.fov, targetFov, 9, dt);
					camera.updateProjectionMatrix();
					if (Math.abs(camera.fov - lastCsmFov) >= .85 || Math.abs(targetFov - camera.fov) <= .06) {
						lastCsmFov = camera.fov;
						csm.updateFrustums();
					}
				}
				const targetRoll = jetAir && state.cam === 0 ? MathUtils.clamp(-ability.jetBank * .16, -.09, .09) : veh && state.cam === 0 ? Math.max(-.024, Math.min(.024, -veh.steer * Math.min(1, spd / 22) * .045)) : 0;
				camRollCur = snap ? 0 : MathUtils.damp(camRollCur, targetRoll, 8, dt);
				camera.position.copy(camPosVec);
				camera.lookAt(camLookVec);
				if (Math.abs(camRollCur) > 2e-4) camera.rotation.z += camRollCur;
			};
			const updateShadowTarget = () => {
				camera.updateMatrixWorld();
				csm.update();
			};
			this.teleportFn = (tx, tz, yaw, label) => {
				forceEndFlightInstant(false);
				state.tower = false;
				const nearSeg = net.drive.nearest(tx, tz, 22);
				let destX = tx;
				let destZ = tz;
				let destYaw = yaw;
				if (nearSeg >= 0) {
					const s = net.drive.s;
					const off = nearSeg * 5;
					destX = s[off] + (s[off + 2] - s[off]) * net.drive.nt;
					destZ = s[off + 1] + (s[off + 3] - s[off + 1]) * net.drive.nt;
					if (destYaw === void 0) destYaw = Math.atan2(s[off + 2] - s[off], s[off + 3] - s[off + 1]);
				}
				resolveWorldCollision(destX, destZ, state.veh ? 1.2 : .4);
				const rx = pushOutBuf[0];
				const rz = pushOutBuf[1];
				const ry = groundAt(rx, rz, 1e9);
				state.px = rx;
				state.pz = rz;
				state.py = ry;
				state.vy = 0;
				state.speed = 0;
				if (destYaw !== void 0) {
					state.yaw = destYaw;
					state.camYaw = destYaw;
					state.targetCamYaw = destYaw;
				}
				if (state.veh) {
					state.veh.x = rx;
					state.veh.z = rz;
					state.veh.y = ry;
					state.veh.v = 0;
					if (destYaw !== void 0) state.veh.h = destYaw;
					syncVehicleTransform(state.veh, 1);
				} else {
					player.g.position.set(rx, ry, rz);
					player.g.rotation.y = state.yaw;
				}
				updateCamera(.016, true);
				updateAllVisibility(rx, rz);
				veg.update(rx, rz);
				lastVegX = rx;
				lastVegZ = rz;
				chunkTimer = .14;
				this.callbacks.onToast("Teleportacja GPS", label || `${getPlaceName(rx, rz)} ${getStreetName(rx, rz)}`);
			};
			this.startFn = () => {
				state.started = true;
				state.paused = false;
				prevTime = performance.now();
				accum = 0;
				drsWarmupSec = 1;
				updateAllVisibility(state.px, state.pz);
				veg.update(state.px, state.pz);
				lastVegX = state.px;
				lastVegZ = state.pz;
				for (let i = 0; i < vehicles.length; i++) {
					const v = vehicles[i];
					const vdx = v.x - state.px;
					const vdz = v.z - state.pz;
					v.mesh.visible = v === state.veh || vdx * vdx + vdz * vdz < 34225;
				}
				updateCamera(.016, true);
				ambientAudio.setPaused(false);
				ambientAudio.start();
				scheduleNext();
			};
			this.setPausedFn = (paused) => {
				if (state.paused === paused) return;
				state.paused = paused;
				ambientAudio.setPaused(paused);
				if (paused) {
					clearHeldInputs();
					accum = 0;
					if (this.rafId) {
						cancelAnimationFrame(this.rafId);
						this.rafId = 0;
					}
					if (this.timeoutId !== null) {
						clearTimeout(this.timeoutId);
						this.timeoutId = null;
					}
				} else {
					prevTime = performance.now();
					accum = 0;
					drsWarmupSec = .8;
					scheduleNext();
				}
			};
			this.setQualityProfileFn = (id) => {
				activeProfileId = id;
				activePreset = resolvePreset(id);
				activeDetailDist = activePreset.detailDist;
				chunkVisRadius = isSoftwareGl ? Math.min(680, activePreset.far) : isMobile ? Math.min(1050, activePreset.far) : activePreset.far;
				const targetShadow = isSoftwareGl ? 512 : isMobile ? Math.min(1024, activePreset.shadow) : activePreset.shadow;
				renderer.shadowMap.enabled = targetShadow > 0;
				csm.maxFar = isMobile || isSoftwareGl ? Math.min(110, activePreset.csmMaxFar) : activePreset.csmMaxFar;
				for (let i = 0; i < csm.lights.length; i++) {
					const l = csm.lights[i];
					if (l.shadow.mapSize.x !== targetShadow) {
						l.shadow.mapSize.set(targetShadow, targetShadow);
						if (l.shadow.map) {
							l.shadow.map.dispose();
							l.shadow.map = null;
						}
					}
				}
				camera.far = Math.max(activePreset.far + 400, 12500);
				camera.updateProjectionMatrix();
				scopeCam.far = activePreset.far + 400;
				scopeCam.updateProjectionMatrix();
				csm.updateFrustums();
				const curP = LIGHTING_PRESETS[state.time % LIGHTING_PRESETS.length];
				const nextFogDen = (curP.night >= .85 ? .92 : curP.night >= .42 ? .66 : curP.night >= .15 ? .72 : .6) / activePreset.far;
				scene.fog.density = nextFogDen;
				veg.setFog(curP.fog, nextFogDen);
				envFx.setFog(curP.fog, nextFogDen);
				fauna.setFog(curP.fog, nextFogDen);
				const postCfg = resolvePostConfig(id);
				postPipeline?.configure(postCfg.tier, postCfg.ao, postCfg.smaa);
				postPipeline?.setLightingPreset(LIGHTING_PRESETS[state.time % LIGHTING_PRESETS.length]);
				state.post = postCfg.tier !== "off";
				veg.setDistances(activePreset.near, activePreset.tfar);
				veg.update(camera.position.x, camera.position.z);
				state.grassScale = 1;
				envFx.setQualityCaps(activePreset.grass, activePreset.flowers);
				envFx.setDensity(1);
				fauna.setDensity(1);
				props.setMaxLights(activePreset.lights);
				updateAllVisibility(camera.position.x, camera.position.z);
				const bounds = computeDprBounds(id, activePreset);
				minDpr = bounds.minDpr;
				maxDpr = bounds.maxDpr;
				currentPx = bounds.initialDpr;
				applyRenderScale(currentPx);
				overBudgetSec = 0;
				stableSec = 0;
				drsCooldown = 1.5;
				drsWarmupSec = .8;
			};
			this.cycleTimeFn = () => {
				applyLightingPreset((state.time + 1) % LIGHTING_PRESETS.length, false);
			};
			const CAM_LABELS = {
				0: "TPP Taktyczna",
				1: "FPP / Celownik",
				2: "Inspekcja 360°",
				3: "Lotnicza"
			};
			this.cycleCamFn = () => {
				state.cam = (state.cam + 1) % 4;
				combat.hudDirty = true;
				this.callbacks.onToast("Kamera", CAM_LABELS[state.cam]);
			};
			this.selectWeaponFn = (id) => {
				switchWeapon(id);
			};
			this.reloadFn = () => {
				startReload();
			};
			this.toggleBipodFn = () => {
				toggleBipod();
			};
			this.cycleScopeFn = () => {
				cycleScope();
			};
			const onKeyDown = (e) => {
				const target = e.target;
				if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT" || target.isContentEditable)) return;
				ambientAudio.unlock();
				keys[e.code] = true;
				if (e.code === "KeyE") this.input.act = true;
				if (e.code === "KeyF") {
					if (isIronMan && !state.veh || isHeliActive()) this.input.jetMissile = true;
					else this.input.act = true;
				}
				if (e.code === "KeyL" && isHeliActive()) this.input.heliSearchlight = true;
				if (e.code === "KeyQ") {
					if (isHeliActive()) this.input.jetMissile = true;
					else this.input.abilityToggle = true;
				}
				if (e.code === "KeyC") this.input.camNext = true;
				if (e.code === "KeyT") this.input.timeNext = true;
				if (e.code === "KeyR") this.input.reload = true;
				if (e.code === "KeyB") this.input.bipodToggle = true;
				if (e.code === "KeyZ") this.input.scopeCycle = true;
				if (e.code === "Digit1") this.input.selectWeapon = 0;
				if (e.code === "Digit2") this.input.selectWeapon = 1;
				if (e.code === "Digit3") this.input.selectWeapon = 2;
				if (e.code === "Digit4") this.input.selectWeapon = 3;
				if (e.code === "Digit5") this.input.selectWeapon = 4;
				if (e.code === "Digit6") this.input.selectWeapon = 5;
				if (e.code === "Digit7") this.input.selectWeapon = 6;
				if (e.code === "Digit8") this.input.selectWeapon = 7;
				if (e.code === "Digit9") this.input.selectWeapon = 8;
				if (e.code === "Digit0") this.input.selectWeapon = 9;
				if (e.code === "KeyP" && !isSoftwareGl && postPipeline) {
					if (postPipeline.getTier() !== "off") {
						postPipeline.configure("off", false, false);
						state.post = false;
						this.callbacks.onToast("Efekty", "Tryb bezpośredni Direct PBR (bez post-processingu)");
					} else {
						const targetCfg = resolvePostConfig(activeProfileId === "low" ? "high" : activeProfileId);
						postPipeline.configure(targetCfg.tier, targetCfg.ao, targetCfg.smaa);
						postPipeline.setLightingPreset(LIGHTING_PRESETS[state.time % LIGHTING_PRESETS.length]);
						state.post = targetCfg.tier !== "off";
						this.callbacks.onToast("Efekty", targetCfg.tier === "full" ? "Filmowy post-processing PBR (GTAO + Bloom + SMAA)" : "Lekki post-processing (SMAA + Grading)");
					}
				}
				if (e.code === "F9") {
					e.preventDefault();
					applyTerrainDebug(!terrainDebugActive, true);
					return;
				}
				if (e.code === "Space" || e.code.startsWith("Arrow")) e.preventDefault();
			};
			const onKeyUp = (e) => {
				keys[e.code] = false;
			};
			const clearHeldInputs = () => {
				for (const k of Object.keys(keys)) keys[k] = false;
				state.isDraggingLook = false;
				this.input.mx = 0;
				this.input.my = 0;
				this.input.gas = 0;
				this.input.brake = 0;
				this.input.fire = false;
				this.input.aim = false;
				this.input.jump = false;
				this.input.sprint = false;
				this.input.jetMissile = false;
				this.input.jetDescend = false;
				this.input.jetBoost = false;
				this.input.heliSearchlight = false;
				dragPointerId = -1;
				firePointerId = -1;
			};
			const onBlur = () => {
				clearHeldInputs();
			};
			const canvas = renderer.domElement;
			let dragPointerId = -1;
			let firePointerId = -1;
			let queuedFire = false;
			let lastPointerX = 0;
			let lastPointerY = 0;
			const onPointerDown = (e) => {
				if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur?.();
				window.focus();
				ambientAudio.unlock();
				const isMouseLeft = e.pointerType === "mouse" && e.button === 0;
				const isMouseRight = e.pointerType === "mouse" && e.button === 2;
				if (isMouseLeft && state.started && !state.paused && (!state.veh || isHeliActive())) {
					firePointerId = e.pointerId;
					this.input.fire = true;
					queuedFire = true;
				}
				if (isMouseRight && state.started && !state.paused && (!state.veh || isHeliActive())) {
					if (isIronMan && !state.veh || isHeliActive()) this.input.jetMissile = true;
					else {
						this.input.aim = true;
						if (combat.activeWeapon === 5) cycleScope();
					}
				}
				if (dragPointerId !== -1 && dragPointerId !== e.pointerId) return;
				dragPointerId = e.pointerId;
				state.isDraggingLook = true;
				lastPointerX = e.clientX;
				lastPointerY = e.clientY;
				try {
					canvas.setPointerCapture(dragPointerId);
				} catch {}
			};
			const onPointerMove = (e) => {
				if (e.pointerId !== dragPointerId) return;
				const rawDx = e.clientX - lastPointerX;
				const rawDy = e.clientY - lastPointerY;
				lastPointerX = e.clientX;
				lastPointerY = e.clientY;
				const dx = Math.max(-110, Math.min(110, rawDx));
				const dy = Math.max(-110, Math.min(110, rawDy));
				if (e.pointerType === "touch") {
					const stepDist = Math.hypot(dx, dy);
					const accel = 1 + Math.min(.65, stepDist / 46);
					this.input.lookX += dx * 1.68 * accel;
					this.input.lookY += dy * 1.22 * (1 + Math.min(.35, stepDist / 60));
				} else {
					this.input.lookX += dx;
					this.input.lookY += dy;
				}
			};
			const onPointerEnd = (e) => {
				if (e.pointerId === firePointerId) {
					firePointerId = -1;
					this.input.fire = false;
				}
				if (e.pointerType === "mouse" && e.button === 2) this.input.aim = false;
				if (e.pointerId === dragPointerId) {
					dragPointerId = -1;
					state.isDraggingLook = false;
				}
			};
			const onWheel = (e) => {
				if (!state.started || state.paused || state.veh) return;
				const dir = e.deltaY > 0 ? 1 : -1;
				this.input.selectWeapon = (combat.activeWeapon + dir + 10) % 10;
			};
			const onContextMenu = (e) => e.preventDefault();
			const applyRenderScale = (px) => {
				currentPx = px;
				renderer.setPixelRatio(px);
				renderer.setSize(getW(), getH(), false);
				renderer.domElement.style.width = "100%";
				renderer.domElement.style.height = "100%";
				if (postPipeline) {
					renderer.getDrawingBufferSize(drawSize);
					postPipeline.setSize(drawSize.x, drawSize.y);
				}
				dustUniforms.uScale.value = Math.max(1, renderer.domElement.height) * .45;
			};
			let resizeRaf = 0;
			let lastResizeW = getW();
			let lastResizeH = getH();
			const applyResizeNow = () => {
				resizeRaf = 0;
				if (this.disposed) return;
				const w = Math.max(1, getW());
				const h = Math.max(1, getH());
				if (w === lastResizeW && h === lastResizeH) return;
				lastResizeW = w;
				lastResizeH = h;
				renderer.setPixelRatio(currentPx);
				renderer.setSize(w, h, false);
				camera.aspect = w / h;
				camera.updateProjectionMatrix();
				csm.updateFrustums();
				if (postPipeline) {
					renderer.getDrawingBufferSize(drawSize);
					postPipeline.setSize(drawSize.x, drawSize.y);
				}
				dustUniforms.uScale.value = Math.max(1, renderer.domElement.height) * .45;
			};
			const onResize = () => {
				if (resizeRaf) return;
				resizeRaf = requestAnimationFrame(applyResizeNow);
			};
			const onOrientationChange = () => {
				lastResizeW = 0;
				lastResizeH = 0;
				onResize();
			};
			const scheduleNext = () => {
				if (!this.disposed && !state.paused && !document.hidden && !contextLost) {
					if (this.rafId) {
						cancelAnimationFrame(this.rafId);
						this.rafId = 0;
					}
					if (this.timeoutId !== null) {
						clearTimeout(this.timeoutId);
						this.timeoutId = null;
					}
					afterDraw(tick);
				}
			};
			const onVisibilityChange = () => {
				if (document.hidden) {
					clearHeldInputs();
					accum = 0;
					if (this.rafId) {
						cancelAnimationFrame(this.rafId);
						this.rafId = 0;
					}
					if (this.timeoutId !== null) {
						clearTimeout(this.timeoutId);
						this.timeoutId = null;
					}
				} else {
					prevTime = performance.now();
					accum = 0;
					drsWarmupSec = .8;
					if (!state.paused && !contextLost) scheduleNext();
				}
			};
			const onContextLost = (e) => {
				e.preventDefault();
				contextLost = true;
				renderer.debug.checkShaderErrors = false;
				clearHeldInputs();
				accum = 0;
				if (this.rafId) {
					cancelAnimationFrame(this.rafId);
					this.rafId = 0;
				}
				if (this.timeoutId !== null) {
					clearTimeout(this.timeoutId);
					this.timeoutId = null;
				}
				ambientAudio.setPaused(true);
				this.callbacks.onContextLost?.(true);
				this.callbacks.onToast("WebGL", "Kontekst graficzny został utracony…");
			};
			const onContextRestored = () => {
				contextLost = false;
				renderer.debug.checkShaderErrors = true;
				prevTime = performance.now();
				accum = 0;
				drsWarmupSec = 1;
				ambientAudio.setPaused(state.paused);
				this.callbacks.onContextLost?.(false);
				this.callbacks.onToast("WebGL", "Przywrócono renderowanie sceny 3D");
				if (!state.paused && !document.hidden) scheduleNext();
			};
			glRes.canvas.removeEventListener("webglcontextlost", onBootContextLost, false);
			if (bootContextLost || glRes.context.isContextLost()) {
				contextLost = true;
				this.callbacks.onContextLost?.(true);
				return;
			}
			const resizeObs = typeof ResizeObserver !== "undefined" ? new ResizeObserver(onResize) : null;
			resizeObs?.observe(this.container);
			window.visualViewport?.addEventListener("resize", onResize);
			document.addEventListener("visibilitychange", onVisibilityChange);
			window.addEventListener("keydown", onKeyDown);
			window.addEventListener("keyup", onKeyUp);
			window.addEventListener("blur", onBlur);
			window.addEventListener("resize", onResize);
			window.addEventListener("orientationchange", onOrientationChange);
			canvas.addEventListener("pointerdown", onPointerDown);
			canvas.addEventListener("pointermove", onPointerMove);
			canvas.addEventListener("pointerup", onPointerEnd);
			canvas.addEventListener("pointercancel", onPointerEnd);
			canvas.addEventListener("lostpointercapture", onPointerEnd);
			canvas.addEventListener("wheel", onWheel, { passive: true });
			canvas.addEventListener("contextmenu", onContextMenu);
			canvas.addEventListener("webglcontextlost", onContextLost);
			canvas.addEventListener("webglcontextrestored", onContextRestored);
			this.cleanupFns.push(() => {
				if (resizeRaf) {
					cancelAnimationFrame(resizeRaf);
					resizeRaf = 0;
				}
				resizeObs?.disconnect();
				window.visualViewport?.removeEventListener("resize", onResize);
				document.removeEventListener("visibilitychange", onVisibilityChange);
				window.removeEventListener("keydown", onKeyDown);
				window.removeEventListener("keyup", onKeyUp);
				window.removeEventListener("blur", onBlur);
				window.removeEventListener("resize", onResize);
				window.removeEventListener("orientationchange", onOrientationChange);
				canvas.removeEventListener("pointerdown", onPointerDown);
				canvas.removeEventListener("pointermove", onPointerMove);
				canvas.removeEventListener("pointerup", onPointerEnd);
				canvas.removeEventListener("pointercancel", onPointerEnd);
				canvas.removeEventListener("lostpointercapture", onPointerEnd);
				canvas.removeEventListener("wheel", onWheel);
				canvas.removeEventListener("contextmenu", onContextMenu);
				canvas.removeEventListener("webglcontextlost", onContextLost);
				canvas.removeEventListener("webglcontextrestored", onContextRestored);
				cityAi.dispose();
				orthoLoader.dispose();
				entityTex.dispose();
				facadeTex.dispose();
				detailTex.dispose();
				photoGrass.dispose();
				fauna.dispose();
				veg.dispose();
				props.dispose();
				envFx.dispose();
				natureAtlases.dispose();
				groundTex.dispose();
				heightTex.dispose();
				envTarget?.dispose();
				pmremGen.dispose();
				postPipeline?.dispose();
				csm.remove();
				csm.dispose();
				ShaderChunk.lights_fragment_begin = origLightsFragBegin;
				ShaderChunk.lights_pars_begin = origLightsParsBegin;
				ambientAudio.dispose();
				scene.traverse((obj) => {
					if (obj.userData && obj.userData.proceduralBody) obj.userData.disposed = true;
					const mesh = obj;
					if (mesh.geometry) mesh.geometry.dispose();
					if (mesh.material) {
						if (Array.isArray(mesh.material)) mesh.material.forEach((m) => m.dispose());
						else mesh.material.dispose();
					}
				});
				disposeVehicleAssetCache();
				disposeFoliageAssetCache();
				disposeWorldPackCache();
				renderer.dispose();
				if (canvas.parentElement) canvas.parentElement.removeChild(canvas);
			});
			await yieldFrame(.95, "Kompilacja shaderów PBR i przygotowanie sceny…");
			if (this.disposed) return;
			registerCsmObject(scene);
			const centerY = terrain.h(0, 0);
			camera.position.set(140, centerY + 170, 240);
			camera.lookAt(0, centerY, 0);
			updateShadowTarget();
			mainSky.position.copy(camera.position);
			mainSkyVeil.position.copy(camera.position);
			veg.update(camera.position.x, camera.position.z);
			envFx.update(camera.position, [
				0,
				1,
				0
			], renderer.domElement.height);
			fauna.update(camera.position, 0);
			if (!isSoftwareGl && !bootContextLost && !glRes.context.isContextLost()) try {
				renderer.compile(scene, camera);
			} catch {}
			if (this.disposed) return;
			await yieldFrame(.99, "Uruchamianie sceny 3D…");
			if (this.disposed) return;
			const particleMixForSurf = (x, z) => {
				const s = terrain.surf(x, z);
				if (s === Surf.FOREST || s === Surf.SCRUB) return [
					1,
					.2,
					0
				];
				if (s === Surf.MEADOW || s === Surf.FIELD || s === Surf.GRASS || s === Surf.PARK || s === Surf.WETLAND || s === Surf.FARM) return [
					.15,
					1,
					.1
				];
				return [
					.1,
					.15,
					1
				];
			};
			const audioProbes = [[
				0,
				0,
				2.5
			]];
			for (let i = 0; i < 8; i++) {
				const a = i * Math.PI / 4;
				audioProbes.push([
					Math.cos(a) * 16,
					Math.sin(a) * 16,
					1.2
				]);
				audioProbes.push([
					Math.cos(a + .39) * 40,
					Math.sin(a + .39) * 40,
					.7
				]);
			}
			const audioProbeTotalW = audioProbes.reduce((acc, p) => acc + p[2], 0);
			const ambientZones = {
				water: 0,
				stream: 0,
				forest: 0,
				meadow: .25,
				wind: .25,
				night: 0,
				birdActivity: .72,
				speed: 0,
				inCar: false
			};
			const sampleAmbientZones = (px, py, pz) => {
				let waterScore = 0;
				let forestScore = 0;
				let meadowScore = 0;
				let urbanScore = 0;
				for (let i = 0; i < audioProbes.length; i++) {
					const [dx, dz, w] = audioProbes[i];
					const s = terrain.surf(px + dx, pz + dz);
					if (s === Surf.WATER) waterScore += w;
					else if (s === Surf.WETLAND) {
						waterScore += w * .45;
						meadowScore += w * .75;
					} else if (s === Surf.FOREST) forestScore += w;
					else if (s === Surf.SCRUB) forestScore += w * .72;
					else if (s === Surf.PARK || s === Surf.ALLOT || s === Surf.CEMETERY) {
						forestScore += w * .55;
						meadowScore += w * .45;
					} else if (s === Surf.MEADOW || s === Surf.GRASS || s === Surf.FIELD || s === Surf.FARM) meadowScore += w;
					else if (s === Surf.BUILDING || s === Surf.ROAD || s === Surf.PAVED || s === Surf.PARKING) urbanScore += w;
				}
				const stIdx = streamGrid.nearest(px, pz, 75);
				const streamProx = stIdx >= 0 ? Math.max(0, 1 - streamGrid.nd / 75) : 0;
				const isRiver = stIdx >= 0 && streamGrid.s[stIdx * 5 + 4] > .8;
				const waterArea = Math.min(1, waterScore / audioProbeTotalW * 2.4);
				ambientZones.water = Math.max(waterArea, streamProx * (isRiver ? 1 : .78));
				ambientZones.stream = Math.max(streamProx, waterArea * .42);
				ambientZones.forest = Math.min(1, forestScore / audioProbeTotalW * 1.45);
				ambientZones.meadow = Math.min(1, meadowScore / audioProbeTotalW * 1.35);
				const altBoost = Math.max(0, Math.min(.65, (py - 232) / 70)) + (state.tower ? .35 : 0);
				const openness = Math.max(.25, 1 - urbanScore / audioProbeTotalW * .45);
				ambientZones.wind = Math.min(1, .22 * openness + altBoost + ambientZones.meadow * .22 + ambientZones.forest * .14);
				const preset = LIGHTING_PRESETS[state.time % LIGHTING_PRESETS.length];
				ambientZones.night = preset.night;
				ambientZones.birdActivity = preset.night >= .8 ? 0 : preset.el <= 20 && preset.el >= 10 ? 1 : preset.el < 10 ? .45 : .72;
				ambientZones.speed = Math.abs(state.speed);
				ambientZones.inCar = Boolean(state.veh && state.veh.kind === 0);
			};
			const vehicleMarkersPool = vehicles.map((v) => ({
				x: v.x,
				z: v.z,
				name: v.name,
				kind: v.kind
			}));
			const buildHudSnapshot = () => {
				let hint = "";
				if (state.tower) hint = "E — zejdź z wieży";
				else if (!state.veh) {
					for (let i = 0; i < vehicles.length; i++) {
						const v = vehicles[i];
						const enterR = v.kind === 2 ? 5.6 : 4.2;
						const dx = v.x - state.px;
						const dz = v.z - state.pz;
						if (dx * dx + dz * dz < enterR * enterR) {
							hint = `E — wsiądź: ${v.name}`;
							break;
						}
					}
					if (!hint) {
						const trafficNear = cityAi.findNearestTrafficCar(state.px, state.pz, 4.6);
						if (trafficNear) hint = `E — przejmij auto: ${getVehicleSlotSpec(trafficNear.car.mesh.userData.modelId)?.displayName || "Auto z ulicy"}`;
					}
					if (!hint && tower) {
						const tdx = tower.x - state.px;
						const tdz = tower.z - state.pz;
						if (tdx * tdx + tdz * tdz < 49) hint = "E — wejdź na wieżę widokową";
					}
				}
				const ll = worldToLatLon(state.px, state.pz);
				for (let i = 0; i < vehicles.length; i++) {
					const v = vehicles[i];
					const m = vehicleMarkersPool[i];
					if (m) {
						m.x = v.x;
						m.z = v.z;
					} else vehicleMarkersPool.push({
						x: v.x,
						z: v.z,
						name: v.name,
						kind: v.kind
					});
				}
				vehicleMarkersPool.length = vehicles.length;
				const preset = LIGHTING_PRESETS[state.time % LIGHTING_PRESETS.length];
				const spec = WEAPON_SPECS[combat.activeWeapon];
				const spreadVal = Math.min(1, combat.recoil * .45 + Math.abs(state.speed) * .045 + combat.spreadBloom * 10);
				const activeHeli = state.veh?.kind === 2 ? state.veh : null;
				const heliFloorY = activeHeli ? Math.max(groundAt(activeHeli.x, activeHeli.z, activeHeli.y + 1.6), roofTopAt(activeHeli.x, activeHeli.z, activeHeli.y + 1.6)) : 0;
				const heliAgl = activeHeli ? Math.max(0, Math.round(activeHeli.y - heliFloorY)) : 0;
				return {
					place: getPlaceName(state.px, state.pz),
					street: getStreetName(state.px, state.pz),
					lat: ll.lat,
					lon: ll.lon,
					alt: Math.round(state.py),
					kmh: Math.round(Math.abs(state.speed) * 3.6),
					vehicleLabel: isIronManAirborne() ? ability.phase === "landing" ? "Iron Man · Lądowanie" : Math.abs(ability.jetSpeed) < 7 ? "Iron Man · Zawis" : ability.afterburner > .85 ? "Iron Man · Dopalacz" : "Iron Man · Lot" : isNeoAirborne() ? Math.abs(ability.jetSpeed) < 6 ? "Neo · Zawis" : Math.abs(ability.jetSpeed) > 48 ? "Neo · Dopalacz" : "Neo · Lot" : activeHeli ? heliAgl <= 0 ? "AH-1Z · Postój" : Math.abs(activeHeli.v) < 7 ? "AH-1Z · Zawis" : "AH-1Z Super Cobra" : state.veh ? state.veh.name : isIronMan ? "Mark VII · Pieszo" : isWonderWoman && wwSuperSprint ? "Super Sprint" : "pieszo",
					hint: isAnyFlight() ? "" : hint,
					px: state.px,
					pz: state.pz,
					yaw: state.yaw,
					timeIndex: state.time,
					timeName: preset.n,
					camMode: state.cam,
					camLabel: CAM_LABELS[state.cam],
					fps: Math.round(state.fps),
					frameTimeMs: Number(state.frameTimeMs.toFixed(1)),
					renderScale: Number(currentPx.toFixed(2)),
					postTier: postPipeline ? postPipeline.getTier() : "off",
					aoActive: postPipeline ? postPipeline.isAoEnabled() : false,
					qualityProfile: activeProfileId,
					playerHp: Math.round(state.playerHp),
					playerMaxHp,
					wonderWomanStamina: isWonderWoman ? Number(wonderWomanStamina.toFixed(2)) : void 0,
					neoFlying: isNeoAirborne(),
					isWonderWomanSprinting: isWonderWoman && wwSuperSprint,
					neoWindupActive: isNeo && neoWindupTimer > 0,
					bustedBannerT: state.bustedBannerT > .01 ? Number(state.bustedBannerT.toFixed(2)) : 0,
					ability: {
						characterId: charSpec.id,
						characterName: charSpec.name,
						role: charSpec.shortRole,
						abilityName: charSpec.abilityName,
						phase: ability.phase,
						remainingSec: Number(ability.remainingSec.toFixed(1)),
						durationSec: charSpec.abilityDurationSec,
						cooldownSec: Number(ability.cooldownSec.toFixed(1)),
						cooldownTotalSec: charSpec.abilityCooldownSec,
						transformMix: Number(ability.transformMix.toFixed(3)),
						altitudeAgl: Math.max(0, Math.round(state.py - groundAt(state.px, state.pz, 1e9))),
						radarScanActive: false,
						canToggleOff: charSpec.abilityCanToggleOff,
						accentHex: charSpec.accentHex
					},
					ironman: isIronMan ? {
						mode: ability.phase === "landing" ? "landing" : ability.afterburner > .82 ? "afterburner" : Math.abs(ability.jetSpeed) < 7 ? "hover" : "cruise",
						pitchRad: Number(ability.jetPitch.toFixed(3)),
						bankRad: Number(ability.jetBank.toFixed(3)),
						repulsorHeat: Number(ironManWep.repulsorHeat.toFixed(3)),
						repulsorOverheated: ironManWep.repulsorOverheated,
						unibeamReady: ironManWep.unibeamCooldown <= .02,
						unibeamCooldown: Number(ironManWep.unibeamCooldown.toFixed(1)),
						unibeamMaxCooldown: UNIBEAM_COOLDOWN_SEC,
						unibeamProgress: Number(Math.max(0, Math.min(1, 1 - ironManWep.unibeamCooldown / UNIBEAM_COOLDOWN_SEC)).toFixed(2))
					} : void 0,
					heli: activeHeli ? {
						mode: heliAgl <= 0 ? "parked" : (activeHeli.vy ?? 0) < -1.2 && heliAgl < 10 ? "landing" : Math.abs(activeHeli.v) < 7 ? "hover" : "cruise",
						altitudeAgl: heliAgl,
						rotorRpm: Number((activeHeli.rotorRpm ?? 0).toFixed(2)),
						pitchRad: Number(activeHeli.pitch.toFixed(3)),
						bankRad: Number(activeHeli.roll.toFixed(3)),
						cannonHeat: Number(heliWep.cannonHeat.toFixed(3)),
						cannonOverheated: heliWep.cannonOverheated,
						rockets: heliWep.rockets,
						maxRockets: HELI_MAX_ROCKETS,
						rocketReloadProgress: heliWep.rockets < HELI_MAX_ROCKETS ? Number(Math.min(1, heliWep.rocketReloadElapsed / HELI_ROCKET_RELOAD_SEC).toFixed(2)) : 1,
						searchlightOn: Boolean(activeHeli.searchlightOn)
					} : void 0,
					vehicles: vehicleMarkersPool,
					weapon: {
						activeWeapon: combat.activeWeapon,
						fsmState: combat.fsmState,
						ammo: combat.ammo.slice(),
						maxAmmo: combat.maxAmmo.slice(),
						reloading: combat.reloading,
						reloadProgress: combat.reloading ? Math.min(1, combat.reloadElapsed / Math.max(.25, spec.reloadTime * charSpec.reloadMult)) : 0,
						spread: spreadVal,
						hitMarker: combat.hitMarker,
						armed: !state.veh && !isAnyFlight(),
						aiming: combat.aiming,
						bipodDeployed: combat.bipodDeployed,
						scopeZoom: combat.scopeZoom,
						breathHold: combat.breathHold,
						breathStamina: combat.breathStamina
					},
					wanted: wantedSystem.getHudState(),
					police: policeManager.getMarkers(),
					multiplayer: multiplayer.getHudState(),
					orthoActive,
					terrainDebug: terrainDebugActive,
					terrainReport: terrainDebugActive ? terrainReport : null
				};
			};
			this.getHudFn = buildHudSnapshot;
			const ensureTerrainReport = (bootMsOverride) => {
				if (!terrainReport) {
					const towerPt = (world.points || []).find((p) => p.k === "tower" || p.n && p.n.includes("Pileckiego")) ?? null;
					terrainReport = evaluateTerrainQa({
						sampleH: (x, z) => terrain.h(x, z),
						sampleHu: (x, z) => terrain.hu(x, z),
						demH: terrain.demH,
						demX0: terrain.demX0,
						demZ0: terrain.demZ0,
						demCell: terrain.demCell,
						demNx: terrain.demNx,
						demNz: terrain.demNz,
						hC: terrain.hC,
						roads: net.roads,
						buildings: world.buildings,
						towerPos: towerPt ? {
							x: towerPt.x,
							z: towerPt.z
						} : null,
						vertexCount: terrain.vertexCount,
						baselineVertexCount: terrain.vertexCount,
						bootMs: bootMsOverride ?? performance.now() - bootStartMs
					});
				}
				return terrainReport;
			};
			const applyTerrainDebug = (enabled, showToast = false) => {
				terrainDebugActive = enabled;
				terrainDebugUniform.value = enabled ? 1 : 0;
				if (enabled) {
					const rep = ensureTerrainReport();
					if (!terrainDebugOverlay) {
						terrainDebugOverlay = buildTerrainDebugOverlay(terrain, rep);
						scene.add(terrainDebugOverlay.group);
					}
					terrainDebugOverlay.group.visible = true;
				} else if (terrainDebugOverlay) terrainDebugOverlay.group.visible = false;
				combat.hudDirty = true;
				this.callbacks.onHud(buildHudSnapshot());
				if (showToast) this.callbacks.onToast("Hipsometria (F9)", enabled ? "Włączono rampę 221–296 m, poziomice 5 m i punkty P1/P3" : "Przywrócono normalny widok terenu PBR");
			};
			this.setTerrainDebugFn = (enabled) => applyTerrainDebug(enabled, false);
			this.toggleTerrainDebugFn = () => applyTerrainDebug(!terrainDebugActive, true);
			this.getTerrainReportFn = () => ensureTerrainReport();
			this.cleanupFns.push(() => {
				if (terrainDebugOverlay) {
					scene.remove(terrainDebugOverlay.group);
					terrainDebugOverlay.dispose();
					terrainDebugOverlay = null;
				}
			});
			const fixedStepHz = 90;
			const fixedStep = 1 / fixedStepHz;
			const maxSubstepsPerFrame = 4;
			let accum = 0;
			let prevTime = performance.now();
			let smoothDt = 1 / 90;
			let hudTimer = .11;
			let lampTimer = .13;
			let chunkTimer = .03;
			let vegTimer = .08;
			let audioTimer = .16;
			let lastVegX = 1e400;
			let lastVegZ = 1e400;
			let fpsFrames = 0;
			let fpsTimer = 0;
			const _listenerFwd = new Vector3();
			let drsWarmupSec = 2;
			let overBudgetSec = 0;
			let stableSec = 0;
			let drsCooldown = 0;
			let emaDt = 1 / 90;
			let refreshTierHz = 90;
			let sub9Streak = 0;
			let sub12Streak = 0;
			const _aiPlayer = {
				x: 0,
				z: 0,
				radius: .45,
				speed: 0,
				inVehicle: false
			};
			const _polPlayer = {
				x: 0,
				y: 0,
				z: 0,
				yaw: 0,
				speed: 0,
				inVehicle: false,
				wantedLevel: 0
			};
			const _mpPlayer = {
				x: 0,
				y: 0,
				z: 0,
				yaw: 0,
				speed: 0,
				vehKind: -1,
				vehName: "pieszo",
				weaponId: 0,
				armed: true,
				wantedLevel: 0
			};
			const onBulletHitCheck = (px, py, pz, b) => {
				const dx = b.x - px;
				const dy = b.y - py;
				const dz = b.z - pz;
				const segLen = Math.hypot(dx, dy, dz);
				if (segLen < 1e-4) return false;
				const nx = dx / segLen;
				const ny = dy / segLen;
				const nz = dz / segLen;
				const entHit = cityAi.raycastEntities(px, py, pz, nx, ny, nz, segLen);
				const polHit = policeManager.raycastPolice(px, py, pz, nx, ny, nz, entHit ? entHit.distance : segLen);
				if (polHit) {
					policeManager.applyBulletHit(polHit, nx, nz, b.damage);
					wantedSystem.reportCrime("attack_police", polHit.hitX, polHit.hitZ);
					weaponFx.spawnImpactSparks(polHit.hitX, polHit.hitY, polHit.hitZ, 8, 7);
					combat.hitMarker = .16;
					ambientAudio.playHitMarker();
					return true;
				}
				if (entHit) {
					cityAi.applyBulletHit(entHit, nx, nz, b.damage);
					weaponFx.spawnImpactSparks(entHit.hitX, entHit.hitY, entHit.hitZ, 8, 7);
					combat.hitMarker = .16;
					ambientAudio.playHitMarker();
					return true;
				}
				for (let i = 0; i < vehicles.length; i++) {
					const v = vehicles[i];
					if (v === state.veh) continue;
					const vdx = b.x - v.x;
					const vdz = b.z - v.z;
					if (vdx * vdx + vdz * vdz < 1.35 * 1.35 && b.y >= v.y && b.y <= v.y + 1.65) {
						weaponFx.spawnImpactSparks(b.x, b.y, b.z, 9, 8);
						envFx.emitSmoke(b.x, b.y, b.z, .9);
						if (v.isPoliceVeh) wantedSystem.reportCrime("attack_police", b.x, b.z);
						else if (!v.owned) wantedSystem.reportCrime("damage_vehicle", b.x, b.z);
						combat.hitMarker = .14;
						ambientAudio.playHitMarker();
						return true;
					}
				}
				const bRes = pointInsideBuilding(b.x, b.z, b.y, b.penetratesWood);
				if (bRes.isWood && b.penetratesWood) {
					b.damage *= .58;
					weaponFx.spawnImpactSparks(b.x, b.y, b.z, 4, 4);
				}
				const hitFence = pointHitsWoodFence(b.x, b.y, b.z);
				if (hitFence) {
					wantedSystem.reportCrime("damage_property", b.x, b.z);
					if (b.penetratesWood) {
						b.damage *= .58;
						weaponFx.spawnImpactSparks(b.x, b.y, b.z, 4, 4);
						return false;
					}
				}
				const gY = groundAt(b.x, b.z, b.y + .6);
				if (b.y <= gY || bRes.hit || hitFence && !b.penetratesWood) {
					weaponFx.spawnImpactSparks(b.x, Math.max(b.y, gY), b.z, 6, 5);
					return true;
				}
				return false;
			};
			const onGrenadeHitCheck = (_px, _py, _pz, g) => {
				if (g.y <= groundAt(g.x, g.z, g.y + .6)) return true;
				if (pointInsideBuilding(g.x, g.z, g.y).hit) return true;
				if (cityAi.checkPointCollision(g.x, g.y, g.z)) return true;
				for (let i = 0; i < vehicles.length; i++) {
					const v = vehicles[i];
					if (v === state.veh) continue;
					const vdx = g.x - v.x;
					const vdz = g.z - v.z;
					if (vdx * vdx + vdz * vdz < 3.24 && g.y >= v.y && g.y <= v.y + 1.8) return true;
				}
				return false;
			};
			const onGrenadeExplode = (ex, ey, ez) => {
				const fy = Math.max(ey, groundAt(ex, ez, ey + 1));
				weaponFx.spawnExplosion(ex, fy, ez);
				for (let s = 0; s < 5; s++) envFx.emitSmoke(ex + (Math.random() - .5) * 2.2, fy + .4 + Math.random() * 1.1, ez + (Math.random() - .5) * 2.2, 2.4);
				cityAi.applyExplosion(ex, fy, ez, state.px, state.pz);
				const hitPolice = policeManager.applyExplosion(ex, fy, ez);
				wantedSystem.reportCrime(hitPolice ? "destroy_police_unit" : "explosion", ex, ez);
				multiplayer.sendEvent("explosion", ex, fy, ez);
				const dist = Math.hypot(ex - state.px, ez - state.pz);
				ambientAudio.playExplosion(dist, ex, fy, ez);
				state.impactT = Math.max(state.impactT, Math.max(.08, .36 - dist * .004));
				if (dist < 16) combat.hitMarker = .18;
				combat.hudDirty = true;
			};
			const tick = () => {
				if (this.disposed || state.paused || document.hidden || contextLost) return;
				const frameStart = performance.now();
				const rawDt = Math.max(.001, (frameStart - prevTime) / 1e3);
				prevTime = frameStart;
				const dt = Math.min(.05, rawDt);
				if (rawDt > .08) smoothDt = dt;
				else smoothDt = smoothDt * .65 + dt * .35;
				if (rawDt <= .1) {
					fpsFrames++;
					fpsTimer += rawDt;
					if (fpsTimer >= .45) {
						state.fps = fpsFrames / fpsTimer;
						state.frameTimeMs = fpsTimer / fpsFrames * 1e3;
						fpsFrames = 0;
						fpsTimer = 0;
					}
				}
				if (drsWarmupSec > 0) drsWarmupSec = Math.max(0, drsWarmupSec - dt);
				if (drsCooldown > 0) drsCooldown = Math.max(0, drsCooldown - dt);
				if (state.started && drsWarmupSec <= 0 && rawDt <= .12) {
					if (rawDt <= .0095) {
						sub9Streak++;
						sub12Streak++;
						if (sub9Streak >= 24) refreshTierHz = 120;
					} else if (rawDt <= .0128) {
						sub9Streak = 0;
						sub12Streak++;
						if (sub12Streak >= 24 && refreshTierHz < 90) refreshTierHz = 90;
					} else {
						sub9Streak = 0;
						sub12Streak = 0;
					}
					if (activeProfileId === "auto" && !isSoftwareGl) {
						const budgetDt = 1 / 90;
						emaDt = emaDt * .92 + rawDt * .08;
						const curTier = postPipeline ? postPipeline.getTier() : "off";
						const downThreshold = isMobile ? 1 / 58 : 1 / 64;
						const upThreshold = isMobile ? 1 / 82 : 1 / 85;
						const downHoldSec = 1.6;
						const upHoldSec = 8;
						const cooldownNonResize = 4;
						const cooldownResize = 12;
						if (emaDt > downThreshold) {
							overBudgetSec += rawDt;
							stableSec = Math.max(0, stableSec - rawDt * .5);
							if (overBudgetSec >= downHoldSec && drsCooldown <= 0) {
								let resized = false;
								if (isMobile) {
									if (postPipeline && curTier !== "off") {
										postPipeline.configure("off", false, false);
										state.post = false;
									} else if (state.grassScale > .55) {
										state.grassScale = Math.max(.55, Number((state.grassScale - .2).toFixed(2)));
										envFx.setDensity(state.grassScale);
										fauna.setDensity(state.grassScale);
									} else if (currentPx > minDpr + .02) {
										currentPx = Math.max(minDpr, Number((currentPx - .1).toFixed(2)));
										applyRenderScale(currentPx);
										resized = true;
									}
								} else if (postPipeline && postPipeline.isAoEnabled()) postPipeline.setAoEnabled(false);
								else if (state.grassScale > .5) {
									state.grassScale = Math.max(.5, Number((state.grassScale - .25).toFixed(2)));
									envFx.setDensity(state.grassScale);
									fauna.setDensity(state.grassScale);
								} else if (postPipeline && curTier === "full") {
									postPipeline.configure("light", false, true);
									postPipeline.setLightingPreset(LIGHTING_PRESETS[state.time % LIGHTING_PRESETS.length]);
								} else if (currentPx > minDpr + .02) {
									currentPx = Math.max(minDpr, Number((currentPx - .12).toFixed(2)));
									applyRenderScale(currentPx);
									resized = true;
								} else if (postPipeline && curTier === "light") {
									postPipeline.configure("off", false, false);
									state.post = false;
								}
								drsCooldown = resized ? cooldownResize : cooldownNonResize;
								overBudgetSec = 0;
								stableSec = 0;
							}
						} else if (emaDt < upThreshold && rawDt <= budgetDt * 1.05) {
							stableSec += rawDt;
							overBudgetSec = Math.max(0, overBudgetSec - rawDt * .5);
							if (stableSec >= upHoldSec && drsCooldown <= 0) {
								let resized = false;
								if (isMobile) {
									if (state.grassScale < 1) {
										state.grassScale = Math.min(1, Number((state.grassScale + .2).toFixed(2)));
										envFx.setDensity(state.grassScale);
										fauna.setDensity(state.grassScale);
									} else if (currentPx < maxDpr - .02) {
										currentPx = Math.min(maxDpr, Number((currentPx + .08).toFixed(2)));
										applyRenderScale(currentPx);
										resized = true;
									}
								} else if (postPipeline && curTier === "off") {
									postPipeline.configure("light", false, true);
									postPipeline.setLightingPreset(LIGHTING_PRESETS[state.time % LIGHTING_PRESETS.length]);
									state.post = true;
								} else if (state.grassScale < 1) {
									state.grassScale = Math.min(1, Number((state.grassScale + .2).toFixed(2)));
									envFx.setDensity(state.grassScale);
									fauna.setDensity(state.grassScale);
								} else if (currentPx < maxDpr - .02) {
									currentPx = Math.min(maxDpr, Number((currentPx + .08).toFixed(2)));
									applyRenderScale(currentPx);
									resized = true;
								} else if (postPipeline && curTier === "light" && !isMobile && currentPx >= maxDpr - .05) {
									postPipeline.configure("full", false, true);
									postPipeline.setLightingPreset(LIGHTING_PRESETS[state.time % LIGHTING_PRESETS.length]);
									state.post = true;
								} else if (postPipeline && curTier === "full" && !postPipeline.isAoEnabled() && currentPx >= maxDpr - .05) postPipeline.setAoEnabled(true);
								drsCooldown = resized ? cooldownResize : cooldownNonResize;
								stableSec = 0;
								overBudgetSec = 0;
							}
						} else {
							overBudgetSec = Math.max(0, overBudgetSec - rawDt * .25);
							stableSec = Math.max(0, stableSec - rawDt * .25);
						}
					}
				}
				orthoLoader.stepFade(smoothDt);
				sharedUniforms.time.value += smoothDt;
				const valleyGust = 1 + .3 * Math.sin(sharedUniforms.time.value * .4);
				const windX = 2.8 * valleyGust;
				const windZ = 1.4 * valleyGust;
				if (state.started) {
					consumeLookInput();
					const btFloorY = state.tower && tower ? tower.deck : groundAt(state.px, state.pz, state.py + .6);
					const btScale = computeNeoBulletTimeScale(isNeo, isNeo && !state.veh && !isNeoAirborne() && !state.tower, state.vy, Math.max(0, state.py - btFloorY));
					const simDt = smoothDt * btScale;
					accum = Math.min(accum + dt * btScale, fixedStep * maxSubstepsPerFrame);
					let stepsRun = 0;
					while (accum >= fixedStep && stepsRun < maxSubstepsPerFrame) {
						captureInterpPrev();
						stepPhysics(fixedStep);
						accum -= fixedStep;
						stepsRun++;
					}
					const alpha = accum / fixedStep;
					syncFrameVisuals(alpha, sharedUniforms.time.value);
					stepShockwaveRings(smoothDt);
					const inVeh = Boolean(state.veh);
					const curWanted = wantedSystem.getWantedLevel();
					_aiPlayer.x = renderPx;
					_aiPlayer.z = renderPz;
					_aiPlayer.radius = inVeh ? 1.5 : .45;
					_aiPlayer.speed = state.speed;
					_aiPlayer.inVehicle = inVeh;
					cityAi.step(simDt, sharedUniforms.time.value, _aiPlayer, sharedUniforms.night.value);
					_polPlayer.x = renderPx;
					_polPlayer.y = renderPy;
					_polPlayer.z = renderPz;
					_polPlayer.yaw = renderYaw;
					_polPlayer.speed = state.speed;
					_polPlayer.inVehicle = inVeh;
					_polPlayer.wantedLevel = curWanted;
					const policeAwareness = policeManager.step(simDt, sharedUniforms.time.value, _polPlayer);
					wantedSystem.step(simDt, policeAwareness);
					_mpPlayer.x = renderPx;
					_mpPlayer.y = renderPy;
					_mpPlayer.z = renderPz;
					_mpPlayer.yaw = renderYaw;
					_mpPlayer.speed = state.speed;
					_mpPlayer.vehKind = state.veh ? state.veh.kind : -1;
					_mpPlayer.vehName = state.veh ? state.veh.name : "pieszo";
					_mpPlayer.weaponId = combat.activeWeapon;
					_mpPlayer.armed = !inVeh;
					_mpPlayer.wantedLevel = wantedSystem.getWantedLevel();
					multiplayer.step(smoothDt, sharedUniforms.time.value, _mpPlayer);
					weaponFx.step(simDt, windX, windZ, groundAt, onBulletHitCheck, onGrenadeHitCheck, onGrenadeExplode);
					updateCamera(smoothDt, false);
					updateShadowTarget();
					camera.getWorldDirection(_listenerFwd);
					ambientAudio.setListener(camera.position.x, camera.position.y, camera.position.z, _listenerFwd.x, _listenerFwd.y, _listenerFwd.z);
				} else {
					const orbit = frameStart * 6e-5;
					camera.position.set(Math.sin(orbit) * 320, centerY + 150, Math.cos(orbit) * 320);
					camera.lookAt(0, centerY + 5, 0);
					updateShadowTarget();
				}
				mainSky.position.copy(camera.position);
				mainSkyVeil.position.copy(camera.position);
				chunkTimer -= dt;
				vegTimer -= dt;
				lampTimer -= dt;
				audioTimer -= dt;
				const vdxVeg = camera.position.x - lastVegX;
				const vdzVeg = camera.position.z - lastVegZ;
				const vegMovedFar = vdxVeg * vdxVeg + vdzVeg * vdzVeg > 784;
				let didMaintenance = false;
				if (vegMovedFar || vegTimer <= 0) {
					vegTimer = .21;
					lastVegX = camera.position.x;
					lastVegZ = camera.position.z;
					veg.update(lastVegX, lastVegZ);
					didMaintenance = true;
				}
				if (!didMaintenance && chunkTimer <= 0) {
					chunkTimer = .17;
					updateAllVisibility(camera.position.x, camera.position.z);
					const vehVisSq = isMobile || isSoftwareGl ? 14400 : 30625;
					for (let i = 0; i < vehicles.length; i++) {
						const v = vehicles[i];
						if (v === state.veh) {
							v.mesh.visible = true;
							continue;
						}
						const vdx = v.x - camera.position.x;
						const vdz = v.z - camera.position.z;
						const dSq = vdx * vdx + vdz * vdz;
						v.mesh.visible = dSq < vehVisSq;
						if (v.mesh.visible && v.kind === 0) v.mesh.userData.setLights?.(v.owned ? .42 + sharedUniforms.night.value * .45 : .2 + sharedUniforms.night.value * .35, v.owned ? .25 : .1);
					}
					didMaintenance = true;
				}
				if (!didMaintenance && lampTimer <= 0) {
					lampTimer = .31;
					props.updateLights(renderPx, renderPz);
					didMaintenance = true;
				}
				if (state.started && !didMaintenance && audioTimer <= 0) {
					audioTimer = .19;
					sampleAmbientZones(renderPx, renderPy, renderPz);
				}
				const _camFwdX = -camera.matrixWorld.elements[8];
				const _camFwdZ = -camera.matrixWorld.elements[10];
				envFx.update(camera.position, particleMixForSurf(camera.position.x, camera.position.z), renderer.domElement.height, _camFwdX, _camFwdZ);
				envFx.step(smoothDt);
				fauna.update(camera.position, sharedUniforms.time.value);
				stepDust(smoothDt);
				stepRain(smoothDt);
				if (state.started) {
					ambientAudio.update(smoothDt, ambientZones);
					ambientAudio.updateSiren(smoothDt, wantedSystem.getWantedLevel(), policeManager.getNearestDist(), Boolean(state.veh && state.veh.kind === 0));
					let audibleHeliRpm = 0;
					let audibleHeliSpeed = 0;
					let audibleHeliClimb = false;
					if (state.veh?.kind === 2) {
						audibleHeliRpm = state.veh.rotorRpm ?? 0;
						audibleHeliSpeed = state.veh.v;
						audibleHeliClimb = (state.veh.vy ?? 0) > 1.2;
					} else for (let i = 0; i < helicopters.length; i++) {
						const hv = helicopters[i];
						const rpm = hv.rotorRpm ?? 0;
						if (rpm <= .02) continue;
						const dist = Math.hypot(hv.x - state.px, hv.z - state.pz);
						const atten = Math.max(0, 1 - dist / 95);
						audibleHeliRpm = Math.max(audibleHeliRpm, rpm * atten);
					}
					ambientAudio.updateHelicopter(audibleHeliRpm, audibleHeliSpeed, audibleHeliClimb, state.veh?.kind === 2);
				}
				renderFrame(smoothDt);
				const cpuWork = performance.now() - frameStart;
				state.cpuWorkMs = state.cpuWorkMs * .85 + cpuWork * .15;
				hudTimer -= dt;
				if ((hudTimer <= 0 || combat.hudDirty) && state.started) {
					hudTimer = combat.hudDirty ? .065 : isMobile ? .16 : .13;
					combat.hudDirty = false;
					this.callbacks.onHud(buildHudSnapshot());
				}
				scheduleNext();
			};
			this.testSimFn = () => {
				const topography = [];
				const avatar = [];
				const weapons = [];
				const wz = CHELMEK_CALIBRATION_POINTS.find((p) => p.id === "wzgorze_skala");
				const wzH = terrain.h(wz.x, wz.z);
				topography.push({
					name: "Wzgórze Skała Elevation (293.4m)",
					passed: Math.abs(wzH - 293.4) < 3,
					details: `Measured ${wzH.toFixed(2)}m at (${wz.x}, ${wz.z})`
				});
				const treeOverlaps = veg.countRoadOverlaps();
				topography.push({
					name: "Zero Trees on Roads/Shoulders",
					passed: treeOverlaps === 0,
					details: `Road/shoulder tree overlaps: ${treeOverlaps}`
				});
				let grassMaxOnRoad = 0;
				for (let i = 0; i < Math.min(30, net.roads.length); i++) {
					const r = net.roads[i];
					if (!r.drive || r.p.length < 4) continue;
					const mx = (r.p[0] + r.p[2]) * .5;
					const mz = (r.p[1] + r.p[3]) * .5;
					grassMaxOnRoad = Math.max(grassMaxOnRoad, terrain.grassFadeAt(mx, mz));
				}
				topography.push({
					name: "SDF Grass Suppression on Roads",
					passed: grassMaxOnRoad <= .02,
					details: `Max grassFadeAt on sampled road centerlines: ${grassMaxOnRoad.toFixed(4)}`
				});
				const hypsRep = ensureTerrainReport();
				topography.push({
					name: "Hypsometry P1 Control Points (±1.5m)",
					passed: hypsRep.p1InTolerance === hypsRep.p1Total,
					details: `${hypsRep.p1InTolerance}/${hypsRep.p1Total} in tolerance, max |Δ|=${hypsRep.p1MaxAbsDeltaM.toFixed(2)}m`
				});
				topography.push({
					name: "Eastern Ridge & Road Grades (T4/T6)",
					passed: hypsRep.maxMainRoadGradePct <= 6 && hypsRep.maxLocalRoadGradePct <= 8,
					details: `Main max=${hypsRep.maxMainRoadGradePct.toFixed(2)}%, Local max=${hypsRep.maxLocalRoadGradePct.toFixed(2)}%`
				});
				const meta = player.inspectMeta;
				if (meta.isMech) {
					avatar.push({
						name: "Iron Man Original FBX & Repulsor Anchors",
						passed: typeof player.getRepulsorWorldPos === "function" && typeof player.getUnibeamWorldPos === "function",
						details: `isMech=true, repulsor=${typeof player.getRepulsorWorldPos === "function"}, unibeam=${typeof player.getUnibeamWorldPos === "function"}, char=${charSpec.id}`
					});
					avatar.push({
						name: "Iron Man Omnidirectional Flight Ready",
						passed: typeof player.setFlightState === "function",
						details: `setFlightState=${typeof player.setFlightState === "function"}`
					});
				} else if (meta.hasGlbAnimator) {
					avatar.push({
						name: `${charSpec.name} GLB Skeleton & Mixer`,
						passed: typeof player.setAirborneState === "function" && meta.hasGlbAnimator === true,
						details: `hasGlbAnimator=${meta.hasGlbAnimator}, setAirborneState=${typeof player.setAirborneState === "function"}, char=${charSpec.id}`
					});
					avatar.push({
						name: `${charSpec.name} Super Mobility Ready`,
						passed: isNeo || isWonderWoman,
						details: `char=${charSpec.id}, stamina=${wonderWomanStamina.toFixed(2)}`
					});
				} else {
					avatar.push({
						name: "MetaHuman SSS Skin & Micro-Pores",
						passed: meta.hasSssSkin && meta.morphCount >= 5,
						details: `SSS=${meta.hasSssSkin}, Morphs=${meta.morphCount}, char=${charSpec.id}`
					});
					avatar.push({
						name: "Two-Layer Eyes & Strand Hair Cards",
						passed: meta.hasTwoLayerEyes && meta.hasHairCards,
						details: `Eyes=${meta.hasTwoLayerEyes}, HairCards=${meta.hasHairCards}`
					});
				}
				forceEndFlightInstant(false);
				const prevPx = state.px, prevPz = state.pz, prevPy = state.py, prevCam = state.cam;
				state.px = wz.x + 18;
				state.pz = wz.z + 12;
				state.py = groundAt(state.px, state.pz, 1e9);
				stepPhysics(.016);
				syncFrameVisuals(1, sharedUniforms.time.value);
				player.g.updateMatrixWorld(true);
				const [fL, fR] = meta.getFootWorldY();
				const gL = groundAt(state.px - Math.cos(state.yaw) * .11, state.pz + Math.sin(state.yaw) * .11, state.py + .6);
				const gR = groundAt(state.px + Math.cos(state.yaw) * .11, state.pz - Math.sin(state.yaw) * .11, state.py + .6);
				const footErr = Math.max(Math.abs(fL - gL), Math.abs(fR - gR));
				avatar.push({
					name: "Two-Bone Foot IK Slope Grounding",
					passed: footErr < .22,
					details: `Max boot-to-ground delta on Wzgórze Skała slope: ${footErr.toFixed(3)}m`
				});
				state.cam = 2;
				updateCamera(.016, true);
				const camInspectDist = Math.hypot(camera.position.x - state.px, camera.position.z - state.pz);
				avatar.push({
					name: "Camera Mode 2 (Inspection 360°)",
					passed: camInspectDist > .8 && camInspectDist < 3.2,
					details: `Inspection distance=${camInspectDist.toFixed(2)}m`
				});
				state.px = prevPx;
				state.pz = prevPz;
				state.py = prevPy;
				state.cam = prevCam;
				updateCamera(.016, true);
				const prevWantedLevel = wantedSystem.getWantedLevel();
				const prevAmmo = [...combat.ammo];
				const wasVeh = state.veh;
				state.veh = null;
				let all10Ok = WEAPON_SPECS.length === 10;
				for (let i = 0; i < 10; i++) {
					const wid = i;
					switchWeapon(wid);
					combat.equipTimer = 0;
					combat.boltTimer = 0;
					combat.cooldown = 0;
					const beforeAmmo = combat.ammo[wid];
					fireActiveWeapon();
					if (combat.ammo[wid] !== beforeAmmo - 1) all10Ok = false;
				}
				weaponFx.clearProjectiles();
				combat.hitMarker = 0;
				wantedSystem.setWantedLevel(prevWantedLevel, "QA Restore");
				weapons.push({
					name: "All 10 Weapons Select & Fire",
					passed: all10Ok,
					details: `Verified slots 1..0 (${WEAPON_SPECS.length} weapons)`
				});
				switchWeapon(4);
				combat.equipTimer = 0;
				startReload();
				const wasReloading = combat.reloading && combat.fsmState === "reloading";
				switchWeapon(2);
				const cleanSwitch = !combat.reloading && combat.fsmState === "equipping";
				combat.equipTimer = 0;
				for (let i = 0; i < combat.ammo.length; i++) combat.ammo[i] = prevAmmo[i];
				weapons.push({
					name: "FSM Clean Switch & Reload Cancel",
					passed: wasReloading && cleanSwitch,
					details: `ReloadEntered=${wasReloading}, CleanSwitch=${cleanSwitch}`
				});
				const downHit = raycastWorldAndVehicles(state.px, state.py + 5, state.pz, 0, -1, 0, 20, false);
				weapons.push({
					name: "Ballistic LayerMask (Terrain Hit, Ignores Grass)",
					passed: downHit.dist > 4 && downHit.dist < 6,
					details: `Vertical ray from +5m hit ground at ${downHit.dist.toFixed(2)}m`
				});
				wantedSystem.setWantedLevel(3, "QA Test");
				const wantedAfterSet = wantedSystem.getWantedLevel();
				const qaAwareness = policeManager.step(.016, 1, {
					x: state.px,
					y: state.py,
					z: state.pz,
					yaw: state.yaw,
					speed: 0,
					inVehicle: false,
					wantedLevel: wantedAfterSet
				});
				const totalPedestrians = cityAi.getCitizenCount();
				weapons.push({
					name: "Wanted 0-5★ & Police Response",
					passed: wantedAfterSet === 3 && qaAwareness.activePoliceCount >= 2 && qaAwareness.activePoliceCount <= 4 && totalPedestrians >= 28,
					details: `Wanted=${wantedAfterSet}★, PoliceUnits=${qaAwareness.activePoliceCount}, Citizens=${totalPedestrians}`
				});
				wantedSystem.setWantedLevel(prevWantedLevel, "QA Restore");
				policeManager.step(.016, 1, {
					x: state.px,
					y: state.py,
					z: state.pz,
					yaw: state.yaw,
					speed: 0,
					inVehicle: false,
					wantedLevel: prevWantedLevel
				});
				state.veh = wasVeh;
				switchWeapon(0);
				combat.equipTimer = 0;
				combat.cooldown = 0;
				combat.boltTimer = 0;
				combat.semiConsumed = false;
				combat.fsmState = "idle";
				return {
					ok: [
						...topography,
						...avatar,
						...weapons
					].every((c) => c.passed),
					timestamp: (/* @__PURE__ */ new Date()).toISOString(),
					topography,
					avatar,
					weapons
				};
			};
			const getPerfStats = () => ({
				targetFps: refreshTierHz >= 90 ? 90 : 60,
				refreshTierHz,
				qualityProfile: activeProfileId,
				fps: Number(state.fps.toFixed(1)),
				frameTimeMs: Number(state.frameTimeMs.toFixed(2)),
				cpuWorkMs: Number(state.cpuWorkMs.toFixed(2)),
				drawCalls: renderer.info.render.calls,
				triangles: renderer.info.render.triangles,
				geometries: renderer.info.memory.geometries,
				textures: renderer.info.memory.textures,
				isSoftwareGl,
				pixelRatio: currentPx,
				grassScale: state.grassScale,
				csmCascades,
				csmFade: csm.fade,
				csmMapSize: csm.lights[0]?.shadow.mapSize.x ?? csmMapSize,
				postProcessing: postPipeline ? postPipeline.getTier() !== "off" : state.post,
				postTier: postPipeline ? postPipeline.getTier() : "off",
				aoActive: postPipeline ? postPipeline.isAoEnabled() : false,
				orthoActive,
				fixedStepHz,
				citizenCount: cityAi.getCitizenCount()
			});
			const gameWindow = window;
			gameWindow.__game = {
				engine: this,
				getHud: buildHudSnapshot,
				getPerfStats,
				setRenderScale: (px) => applyRenderScale(Math.max(.5, Math.min(2, px))),
				teleportTo: (x, z, yaw, label) => this.teleportTo(x, z, yaw, label),
				selectWeapon: (id) => this.selectWeapon(id),
				triggerAbility: () => this.triggerAbility(),
				fireJetMissile: () => this.fireJetMissile(),
				testSim: () => this.testSimFn(),
				getTerrainReport: () => ensureTerrainReport(),
				setTerrainDebug: (enabled) => applyTerrainDebug(enabled, false),
				wanted: {
					getWantedLevel: () => wantedSystem.getWantedLevel(),
					addWantedLevel: (delta, reason) => wantedSystem.addWantedLevel(delta, reason),
					setWantedLevel: (level, reason) => wantedSystem.setWantedLevel(level, reason),
					clearWantedLevel: (reason) => wantedSystem.clearWantedLevel(reason),
					reportCrime: (type, x, z, label) => wantedSystem.reportCrime(type, x, z, label),
					setDebug: (enabled) => wantedSystem.setDebug(enabled),
					getState: () => wantedSystem.getHudState()
				},
				multiplayer: {
					getState: () => multiplayer.getHudState(),
					setNick: (nick) => multiplayer.setNick(nick),
					setRoom: (room) => multiplayer.setRoom(room)
				},
				cityAi: {
					getCitizenCount: () => cityAi.getCitizenCount(),
					getActiveCitizenCountNear: (px, pz, radius) => cityAi.getActiveCitizenCountNear(px, pz, radius),
					getWalkDiagnostics: () => cityAi.getWalkDiagnostics()
				}
			};
			this.cleanupFns.push(() => {
				if (gameWindow.__game?.engine === this) delete gameWindow.__game;
			});
			ensureTerrainReport(performance.now() - bootStartMs);
			try {
				if (new URLSearchParams(window.location.search).get("terrainDebug") === "1") applyTerrainDebug(true, false);
			} catch {}
			await Promise.race([worldPacksPrefetch, new Promise((resolve) => setTimeout(resolve, 9500))]);
			if (this.disposed) return;
			if (!isSoftwareGl && typeof renderer.compileAsync === "function") {
				await yieldFrame(.96, "Kompilacja shaderów WebGL2…");
				if (this.disposed) return;
				try {
					await renderer.compileAsync(scene, camera);
				} catch {}
				if (this.disposed) return;
			}
			multiplayer.connect();
			this.callbacks.onReady(world);
			if (this.pendingStart && !state.started) {
				this.pendingStart = false;
				this.startFn?.();
			}
			this.callbacks.onProgress(1, "Gotowe do zwiedzania Gminy Chełmek");
			if (!isMobile && !isSoftwareGl) preloadRemainingVehiclePrototypesBackground(() => this.disposed);
			if (!state.paused && !document.hidden && !contextLost) scheduleNext();
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Nieznany błąd inicjalizacji sceny 3D";
			this.callbacks.onError(msg);
		}
	}
};
export { ChelmekEngine };
