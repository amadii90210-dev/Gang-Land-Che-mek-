import { i as createGlbCharacterRig, p as resolvePublicAssetUrl } from "./index-DwlxFq4P.js";
import { At as RGBAFormat, Ct as PlaneGeometry, Ft as SRGBColorSpace, Jt as Texture, Kt as Sprite, Nt as RepeatWrapping, Ot as Quaternion, P as Group, Rt as ShaderMaterial, S as DataTexture, Wt as SphereGeometry, X as LinearFilter, Yt as TextureLoader, Z as LinearMipmapLinearFilter, Zt as TorusGeometry, b as CylinderGeometry, c as Box3, ct as MeshBasicMaterial, en as UnsignedByteType, f as CanvasTexture, ft as MeshPhysicalMaterial, g as Color, h as ClampToEdgeWrapping, it as MathUtils, l as BoxGeometry, nn as Vector2, nt as LoadingManager, ot as Matrix4, pt as MeshStandardMaterial, qt as SpriteMaterial, rn as Vector3, st as Mesh, u as BufferAttribute, v as ConeGeometry, wt as PointLight, x as DataArrayTexture, yt as Object3D } from "./three-core-NqyHJwaY.js";
import { f as FBXLoader } from "./three-extras-CckFTcYd.js";
import { c as hashNoise } from "./chelmekData-_NQFbWnH.js";
resolvePublicAssetUrl("assets/models/iron-man/iron-man.fbx");
var IRON_MAN_MANIFEST_URL = resolvePublicAssetUrl("assets/models/iron-man/manifest.json");
var IRON_MAN_TEX_DIR = resolvePublicAssetUrl("assets/models/iron-man/textures/");
var STRIP_NAMES = /* @__PURE__ */ new Set([
	"Lamp",
	"Lamp001",
	"Lamp.001",
	"Camera",
	"Sphere",
	"concrete",
	"WGTS_rig",
	"metarig",
	"Empty"
]);
var _tmpMatA = new Matrix4();
var _tmpMatB = new Matrix4();
var _tmpPos = new Vector3();
var _tmpQuat = new Quaternion();
var _tmpScale = new Vector3();
function isValidFbxBuffer(buf) {
	if (buf.byteLength < 27) return false;
	const bytes = new Uint8Array(buf, 0, Math.min(64, buf.byteLength));
	let header = "";
	for (let i = 0; i < bytes.length; i++) header += String.fromCharCode(bytes[i]);
	return header.startsWith("Kaydara FBX Binary") || header.trimStart().startsWith("; FBX");
}
function restoreExactBindPose(fbxRoot) {
	const boneBindWorld = /* @__PURE__ */ new Map();
	fbxRoot.traverse((obj) => {
		const sm = obj;
		if (!sm.isSkinnedMesh || !sm.skeleton) return;
		const { bones, boneInverses } = sm.skeleton;
		for (let i = 0; i < bones.length; i++) if (bones[i] && boneInverses[i] && !boneBindWorld.has(bones[i])) boneBindWorld.set(bones[i], boneInverses[i].clone().invert());
	});
	if (boneBindWorld.size === 0) return;
	fbxRoot.updateMatrixWorld(true);
	const traverseTopDown = (node) => {
		const targetWorld = boneBindWorld.get(node);
		if (targetWorld && node.parent) {
			node.parent.updateMatrixWorld(true);
			_tmpMatA.copy(node.parent.matrixWorld).invert();
			_tmpMatB.multiplyMatrices(_tmpMatA, targetWorld);
			_tmpMatB.decompose(_tmpPos, _tmpQuat, _tmpScale);
			node.position.copy(_tmpPos);
			node.quaternion.copy(_tmpQuat);
			node.scale.copy(_tmpScale);
			node.updateMatrixWorld(true);
		}
		for (let i = 0; i < node.children.length; i++) traverseTopDown(node.children[i]);
	};
	traverseTopDown(fbxRoot);
	fbxRoot.traverse((obj) => {
		const sm = obj;
		if (sm.isSkinnedMesh && sm.skeleton) sm.skeleton.update();
	});
}
function makeGlowSpriteTex() {
	const c = document.createElement("canvas");
	c.width = 64;
	c.height = 64;
	const ctx = c.getContext("2d");
	if (ctx) {
		const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 32);
		g.addColorStop(0, "rgba(255, 255, 255, 1)");
		g.addColorStop(.28, "rgba(130, 240, 255, 0.92)");
		g.addColorStop(.62, "rgba(30, 175, 255, 0.42)");
		g.addColorStop(1, "rgba(0, 110, 255, 0)");
		ctx.fillStyle = g;
		ctx.fillRect(0, 0, 64, 64);
	}
	const tex = new CanvasTexture(c);
	tex.colorSpace = SRGBColorSpace;
	return tex;
}
/**
* Reusable GLSL Mach-diamond supersonic plasma jet thruster plume.
* Shared by Iron Man Mark VII boots/palms and twin-engine jet aircraft afterburners.
*/
function createMachJetPlume(baseRadius = .068, baseLength = .78, opts = {}) {
	const boostHueShift = opts.boostHueShift ?? 1;
	const intensityBoost = opts.intensityBoost ?? 1;
	const group = new Group();
	const outerGeo = new CylinderGeometry(baseRadius * .56, baseRadius * 1.18, baseLength, 16, 10, true);
	outerGeo.translate(0, -baseLength * .5, 0);
	const coreGeo = new CylinderGeometry(baseRadius * .34, baseRadius * .62, baseLength * .64, 14, 8, true);
	coreGeo.translate(0, -baseLength * .32, 0);
	const ringGeo = new TorusGeometry(baseRadius * .44, baseRadius * .14, 8, 16);
	ringGeo.rotateX(Math.PI * .5);
	const uniforms = {
		uTime: { value: 0 },
		uPower: { value: 0 },
		uBoost: { value: 0 },
		uBoostHue: { value: boostHueShift },
		uGain: { value: intensityBoost }
	};
	const makePlumeShader = (isInnerCore) => new ShaderMaterial({
		uniforms: {
			...uniforms,
			uInner: { value: isInnerCore ? 1 : 0 }
		},
		transparent: true,
		depthWrite: false,
		blending: 2,
		side: 2,
		vertexShader: `
        uniform float uTime;
        uniform float uPower;
        uniform float uBoost;
        uniform float uInner;
        varying vec2 vUv;
        varying vec3 vNormV;
        varying vec3 vViewV;
        varying float vAngle;
        void main() {
          vUv = uv;
          float axial = 1.0 - uv.y;
          vAngle = atan(position.z, position.x);
          vec3 p = position;
          float pulse = sin(axial * 20.0 - uTime * 46.0 + vAngle * 2.0) * 0.065;
          float shockFlare = sin(axial * 14.0) * 0.04;
          float radialScale = 1.0 + (pulse + shockFlare * (0.5 + 0.5 * uBoost)) * axial * (1.0 - uInner * 0.35);
          p.xz *= radialScale * (0.9 + uBoost * 0.22);
          p.y *= 0.85 + uPower * 0.25 + uBoost * 0.55;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          vNormV = normalize(normalMatrix * normal);
          vViewV = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }
      `,
		fragmentShader: `
        uniform float uTime;
        uniform float uPower;
        uniform float uBoost;
        uniform float uBoostHue;
        uniform float uGain;
        uniform float uInner;
        varying vec2 vUv;
        varying vec3 vNormV;
        varying vec3 vViewV;
        varying float vAngle;
        void main() {
          float axial = clamp(1.0 - vUv.y, 0.0, 1.0);
          float fresnel = pow(clamp(abs(dot(normalize(vNormV), normalize(vViewV))), 0.0, 1.0), uInner > 0.5 ? 0.9 : 1.55);
          float throat = smoothstep(0.0, 0.05, axial);
          float tailFade = pow(max(0.0, 1.0 - axial), uInner > 0.5 ? 1.55 : 1.18);
          float machWave = max(0.0, cos((axial * 4.4 - 0.14) * 6.2831853));
          float machDiamonds = pow(machWave, 5.0) * smoothstep(0.02, 0.14, axial) * (1.0 - smoothstep(0.55, 0.96, axial));
          float turb = 0.78 + 0.22 * sin(axial * 32.0 - uTime * 58.0 + vAngle * 3.0) * cos(axial * 21.0 - uTime * 41.0);

          vec3 colThroat = vec3(1.0, 0.99, 0.95);
          vec3 colCyan = vec3(0.24, 0.78, 1.0);
          vec3 colBoostAmber = vec3(1.0, 0.62, 0.18);
          vec3 bodyCol = mix(colCyan, colBoostAmber, clamp(uBoost * 0.65 * uBoostHue, 0.0, 0.78));
          vec3 tipCol = mix(vec3(0.05, 0.38, 0.92), vec3(0.95, 0.34, 0.08), clamp(uBoost * 0.7 * uBoostHue, 0.0, 0.85));

          vec3 col = mix(bodyCol, tipCol, smoothstep(0.25, 0.95, axial));
          col = mix(col, colThroat, smoothstep(0.32, 0.0, axial) * 0.9 + machDiamonds * 0.88 + uInner * 0.45);

          float density = throat * tailFade * fresnel * turb * (0.62 + machDiamonds * 1.15);
          float alpha = clamp(density * uPower * (uInner > 0.5 ? 1.35 : 0.95) * uGain, 0.0, 0.98);
          gl_FragColor = vec4(col * (1.15 + machDiamonds * 0.85 + uBoost * 0.35), alpha);
        }
      `
	});
	const outerMat = makePlumeShader(false);
	const coreMat = makePlumeShader(true);
	const ringMat = new MeshBasicMaterial({
		color: "#dff8ff",
		transparent: true,
		opacity: 0,
		blending: 2,
		depthWrite: false
	});
	const outerMesh = new Mesh(outerGeo, outerMat);
	const coreMesh = new Mesh(coreGeo, coreMat);
	const nozzleRing = new Mesh(ringGeo, ringMat);
	outerMesh.renderOrder = 8;
	coreMesh.renderOrder = 9;
	nozzleRing.renderOrder = 9;
	outerMesh.frustumCulled = false;
	coreMesh.frustumCulled = false;
	group.add(outerMesh, coreMesh, nozzleRing);
	group.visible = false;
	return {
		group,
		update: (power, boost, time) => {
			const p = MathUtils.clamp(power, 0, 1.35);
			const b = MathUtils.clamp(boost, 0, 1);
			group.visible = p > .025;
			if (!group.visible) return;
			for (const m of [outerMat, coreMat]) {
				m.uniforms.uTime.value = time;
				m.uniforms.uPower.value = p;
				m.uniforms.uBoost.value = b;
			}
			const flicker = .92 + .08 * Math.sin(time * 47);
			ringMat.opacity = Math.min(.95, p * .85 * flicker);
			ringMat.color.setHex(b > .55 && boostHueShift > .5 ? 0xffe4b8 : 0xdff8ff);
			nozzleRing.scale.setScalar(.85 + p * .3 + b * .25);
		},
		dispose: () => {
			outerGeo.dispose();
			coreGeo.dispose();
			ringGeo.dispose();
			outerMat.dispose();
			coreMat.dispose();
			ringMat.dispose();
		}
	};
}
function buildProceduralMark7Armor(lowPerf) {
	const g = new Group();
	g.name = "iron_man_procedural_mark85";
	const crimsonMat = new MeshPhysicalMaterial({
		color: "#981417",
		roughness: .24,
		metalness: .86,
		clearcoat: .56,
		clearcoatRoughness: .15,
		envMapIntensity: 1.18,
		ior: 1.56,
		specularIntensity: .88
	});
	const goldMat = new MeshPhysicalMaterial({
		color: "#e5b84b",
		roughness: .22,
		metalness: .9,
		clearcoat: .56,
		clearcoatRoughness: .14,
		envMapIntensity: 1.22,
		ior: 1.58,
		specularIntensity: .9
	});
	const titaniumMat = new MeshStandardMaterial({
		color: "#252c35",
		roughness: .44,
		metalness: .78,
		envMapIntensity: 1.05
	});
	const silverMat = new MeshStandardMaterial({
		color: "#d4dbe4",
		roughness: .24,
		metalness: .88,
		envMapIntensity: 1.18
	});
	const reactorMat = new MeshStandardMaterial({
		color: "#cffafe",
		emissive: "#38bdf8",
		emissiveIntensity: 2.1,
		roughness: .12,
		metalness: .05
	});
	const thrusterNozzleMat = new MeshStandardMaterial({
		color: "#181b20",
		roughness: .42,
		metalness: .84,
		envMapIntensity: 1.05
	});
	const addPart = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, parent = g) => {
		const m = new Mesh(geo, mat);
		m.position.set(x, y, z);
		if (rx !== 0 || ry !== 0 || rz !== 0) m.rotation.set(rx, ry, rz);
		m.castShadow = !lowPerf;
		m.receiveShadow = true;
		parent.add(m);
		return m;
	};
	const headNode = new Group();
	headNode.name = "ironman_head";
	headNode.position.set(0, 1.74, .01);
	g.add(headNode);
	addPart(new SphereGeometry(.128, 16, 14), crimsonMat, 0, .015, -.012, 0, 0, 0, headNode);
	addPart(new BoxGeometry(.145, .038, .09), crimsonMat, 0, .075, .035, -.15, 0, 0, headNode);
	addPart(new BoxGeometry(.155, .095, .08), goldMat, 0, .02, .065, -.07, 0, 0, headNode);
	addPart(new BoxGeometry(.045, .11, .07), crimsonMat, -.075, -.01, .045, 0, .12, 0, headNode);
	addPart(new BoxGeometry(.045, .11, .07), crimsonMat, .075, -.01, .045, 0, -.12, 0, headNode);
	addPart(new BoxGeometry(.115, .065, .08), goldMat, 0, -.085, .068, .16, 0, 0, headNode);
	addPart(new BoxGeometry(.046, .013, .02), reactorMat, -.044, .024, .112, 0, 0, .12, headNode);
	addPart(new BoxGeometry(.046, .013, .02), reactorMat, .044, .024, .112, 0, 0, -.12, headNode);
	addPart(new CylinderGeometry(.038, .038, .02, 12), goldMat, -.125, 0, 0, 0, 0, Math.PI / 2, headNode);
	addPart(new CylinderGeometry(.038, .038, .02, 12), goldMat, .125, 0, 0, 0, 0, Math.PI / 2, headNode);
	addPart(new CylinderGeometry(.068, .082, .12, 12), titaniumMat, 0, 1.6, 0);
	addPart(new TorusGeometry(.115, .025, 8, 18), crimsonMat, 0, 1.56, .01, Math.PI / 2, 0, 0);
	const torsoNode = new Group();
	torsoNode.name = "ironman_torso";
	g.add(torsoNode);
	addPart(new BoxGeometry(.44, .36, .28), crimsonMat, 0, 1.37, .02, .05, 0, 0, torsoNode);
	addPart(new BoxGeometry(.17, .04, .06), silverMat, -.12, 1.51, .08, 0, 0, .14, torsoNode);
	addPart(new BoxGeometry(.17, .04, .06), silverMat, .12, 1.51, .08, 0, 0, -.14, torsoNode);
	addPart(new BoxGeometry(.165, .12, .05), goldMat, -.115, 1.44, .155, -.12, .16, 0, torsoNode);
	addPart(new BoxGeometry(.165, .12, .05), goldMat, .115, 1.44, .155, -.12, -.16, 0, torsoNode);
	addPart(new CylinderGeometry(.076, .084, .028, 18), titaniumMat, 0, 1.41, .158, Math.PI / 2, 0, 0, torsoNode);
	addPart(new CylinderGeometry(.058, .062, .034, 18), silverMat, 0, 1.41, .166, Math.PI / 2, 0, 0, torsoNode);
	addPart(new CylinderGeometry(.044, .044, .04, 18), reactorMat, 0, 1.41, .174, Math.PI / 2, 0, 0, torsoNode);
	const chestAnchor = new Object3D();
	chestAnchor.name = "ironman_chest_anchor";
	chestAnchor.position.set(0, 1.41, .22);
	torsoNode.add(chestAnchor);
	addPart(new BoxGeometry(.3, .32, .1), crimsonMat, 0, 1.4, -.15, -.06, 0, 0, torsoNode);
	addPart(new BoxGeometry(.075, .24, .05), goldMat, -.085, 1.42, -.185, -.08, 0, 0, torsoNode);
	addPart(new BoxGeometry(.075, .24, .05), goldMat, .085, 1.42, -.185, -.08, 0, 0, torsoNode);
	addPart(new CylinderGeometry(.032, .022, .04, 10), thrusterNozzleMat, -.085, 1.28, -.19, -Math.PI / 2, 0, 0, torsoNode);
	addPart(new CylinderGeometry(.032, .022, .04, 10), thrusterNozzleMat, .085, 1.28, -.19, -Math.PI / 2, 0, 0, torsoNode);
	addPart(new CylinderGeometry(.18, .16, .24, 14), titaniumMat, 0, 1.13, .01, 0, 0, 0, torsoNode);
	for (let i = 0; i < 3; i++) {
		const ry = 1.2 - i * .065;
		addPart(new BoxGeometry(.28, .048, .19), crimsonMat, 0, ry, .035, 0, 0, 0, torsoNode);
		addPart(new BoxGeometry(.07, .048, .2), goldMat, 0, ry, .04, 0, 0, 0, torsoNode);
	}
	addPart(new BoxGeometry(.06, .18, .12), goldMat, -.16, 1.13, .02, 0, 0, .1, torsoNode);
	addPart(new BoxGeometry(.06, .18, .12), goldMat, .16, 1.13, .02, 0, 0, -.1, torsoNode);
	addPart(new BoxGeometry(.34, .15, .24), crimsonMat, 0, .95, .01, 0, 0, 0, torsoNode);
	addPart(new BoxGeometry(.12, .14, .16), crimsonMat, 0, .93, .06, .14, 0, 0, torsoNode);
	addPart(new CylinderGeometry(.065, .065, .05, 12), goldMat, -.18, .96, .02, 0, 0, Math.PI / 2, torsoNode);
	addPart(new CylinderGeometry(.065, .065, .05, 12), goldMat, .18, .96, .02, 0, 0, Math.PI / 2, torsoNode);
	const createArm = (side) => {
		const armNode = new Group();
		armNode.name = side > 0 ? "ironman_arm_left" : "ironman_arm_right";
		armNode.position.set(side * .27, 1.48, .01);
		g.add(armNode);
		addPart(new SphereGeometry(.088, 12, 10), titaniumMat, 0, 0, 0, 0, 0, 0, armNode);
		addPart(new SphereGeometry(.115, 14, 10, 0, Math.PI * 2, 0, Math.PI * .65), crimsonMat, side * .035, .03, 0, 0, 0, side * -.22, armNode);
		addPart(new BoxGeometry(.13, .06, .15), goldMat, side * .055, .06, 0, 0, 0, side * .25, armNode);
		addPart(new TorusGeometry(.1, .016, 6, 14), silverMat, side * .035, .01, 0, Math.PI / 2, 0, 0, armNode);
		addPart(new CylinderGeometry(.065, .058, .24, 12), crimsonMat, 0, -.14, 0, 0, 0, 0, armNode);
		addPart(new BoxGeometry(.05, .2, .06), goldMat, side * -.04, -.14, .01, 0, 0, 0, armNode);
		addPart(new CylinderGeometry(.055, .055, .06, 12), titaniumMat, 0, -.28, 0, 0, 0, Math.PI / 2, armNode);
		addPart(new BoxGeometry(.08, .06, .08), crimsonMat, 0, -.28, -.04, 0, 0, 0, armNode);
		addPart(new CylinderGeometry(.068, .054, .26, 12), crimsonMat, 0, -.43, .01, .04, 0, 0, armNode);
		addPart(new BoxGeometry(.04, .18, .04), silverMat, 0, -.42, .055, 0, 0, 0, armNode);
		addPart(new BoxGeometry(.03, .16, .08), goldMat, side * .052, -.43, .01, 0, 0, 0, armNode);
		addPart(new CylinderGeometry(.056, .056, .03, 12), goldMat, 0, -.56, .01, 0, 0, 0, armNode);
		addPart(new BoxGeometry(.085, .09, .07), crimsonMat, 0, -.62, .015, 0, 0, 0, armNode);
		for (let f = 0; f < 4; f++) {
			const fx = (f - 1.5) * .019;
			addPart(new BoxGeometry(.016, .06, .02), silverMat, fx, -.69, .015, 0, 0, 0, armNode);
		}
		addPart(new CylinderGeometry(.032, .024, .018, 12), silverMat, 0, -.62, .038, Math.PI / 2, 0, 0, armNode);
		addPart(new SphereGeometry(.022, 10, 10), reactorMat, 0, -.62, .045, 0, 0, 0, armNode);
		const palmAnchor = new Object3D();
		palmAnchor.name = side > 0 ? "ironman_left_palm_anchor" : "ironman_right_palm_anchor";
		palmAnchor.position.set(0, -.62, .05);
		armNode.add(palmAnchor);
		return {
			armNode,
			palmAnchor
		};
	};
	const leftArmData = createArm(1);
	const rightArmData = createArm(-1);
	const createLeg = (side) => {
		const legNode = new Group();
		legNode.name = side > 0 ? "ironman_leg_left" : "ironman_leg_right";
		legNode.position.set(side * .15, .9, .01);
		g.add(legNode);
		addPart(new SphereGeometry(.082, 12, 10), titaniumMat, 0, 0, 0, 0, 0, 0, legNode);
		addPart(new CylinderGeometry(.098, .08, .44, 14), crimsonMat, 0, -.22, .01, 0, 0, side * -.05, legNode);
		addPart(new BoxGeometry(.12, .32, .06), goldMat, 0, -.21, .075, 0, 0, side * -.05, legNode);
		addPart(new BoxGeometry(.04, .22, .08), crimsonMat, side * .082, -.22, .01, 0, 0, 0, legNode);
		addPart(new CylinderGeometry(.072, .072, .08, 12), titaniumMat, 0, -.45, .01, 0, 0, Math.PI / 2, legNode);
		addPart(new BoxGeometry(.12, .11, .085), goldMat, 0, -.45, .07, 0, 0, 0, legNode);
		addPart(new ConeGeometry(.05, .07, 4), crimsonMat, 0, -.45, .11, -Math.PI / 2, 0, 0, legNode);
		addPart(new CylinderGeometry(.082, .066, .4, 12), crimsonMat, 0, -.68, .005, 0, 0, 0, legNode);
		addPart(new BoxGeometry(.065, .34, .05), goldMat, 0, -.68, .068, 0, 0, 0, legNode);
		addPart(new CylinderGeometry(.025, .025, .28, 8), silverMat, 0, -.68, -.065, 0, 0, 0, legNode);
		addPart(new SphereGeometry(.062, 10, 8), titaniumMat, 0, -.88, .01, 0, 0, 0, legNode);
		addPart(new BoxGeometry(.13, .1, .25), crimsonMat, 0, -.93, .04, 0, 0, 0, legNode);
		addPart(new BoxGeometry(.12, .07, .1), goldMat, 0, -.94, .13, 0, 0, 0, legNode);
		addPart(new BoxGeometry(.135, .035, .26), titaniumMat, 0, -.985, .04, 0, 0, 0, legNode);
		addPart(new CylinderGeometry(.042, .054, .03, 12), thrusterNozzleMat, 0, -.995, .01, 0, 0, 0, legNode);
		addPart(new SphereGeometry(.025, 10, 8), reactorMat, 0, -.995, .01, 0, 0, 0, legNode);
		return legNode;
	};
	const leftLegNode = createLeg(1);
	const rightLegNode = createLeg(-1);
	return {
		group: g,
		headNode,
		torsoNode,
		leftArmNode: leftArmData.armNode,
		rightArmNode: rightArmData.armNode,
		leftLegNode,
		rightLegNode,
		chestAnchor,
		leftPalmAnchor: leftArmData.palmAnchor,
		rightPalmAnchor: rightArmData.palmAnchor
	};
}
function buildRoughnessFromSpecularTex(specTex) {
	const img = specTex?.image;
	if (!img || typeof document === "undefined") return null;
	const w = img.naturalWidth || img.width || 0;
	const h = img.naturalHeight || img.height || 0;
	if (w < 4 || h < 4) return null;
	try {
		const canvas = document.createElement("canvas");
		canvas.width = w;
		canvas.height = h;
		const ctx = canvas.getContext("2d", { willReadFrequently: true });
		if (!ctx) return null;
		ctx.drawImage(img, 0, 0, w, h);
		const imgData = ctx.getImageData(0, 0, w, h);
		const d = imgData.data;
		for (let i = 0; i < d.length; i += 4) {
			const lum = (.299 * d[i] + .587 * d[i + 1] + .114 * d[i + 2]) / 255;
			const rough = Math.round(255 * MathUtils.clamp(.72 - lum * .48, .22, .74));
			d[i] = rough;
			d[i + 1] = rough;
			d[i + 2] = rough;
			d[i + 3] = 255;
		}
		ctx.putImageData(imgData, 0, 0);
		const roughTex = new CanvasTexture(canvas);
		roughTex.colorSpace = "";
		roughTex.anisotropy = 4;
		roughTex.userData.persistentCache = true;
		roughTex.needsUpdate = true;
		return roughTex;
	} catch {
		return null;
	}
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
var cachedFbxAssetsPromise = null;
function loadCachedFbxAssets() {
	if (cachedFbxAssetsPromise) return cachedFbxAssetsPromise;
	cachedFbxAssetsPromise = (async () => {
		try {
			if (typeof window === "undefined" || typeof fetch !== "function") return null;
			const mRes = await fetch(IRON_MAN_MANIFEST_URL, { cache: "no-cache" });
			if (!mRes.ok) return null;
			if (!(mRes.headers.get("content-type") || "").toLowerCase().includes("json")) return null;
			const manifest = await mRes.json();
			if (!manifest?.enabled || !manifest.file) return null;
			const fbxUrl = manifest.file.startsWith("/") ? resolvePublicAssetUrl(manifest.file) : resolvePublicAssetUrl(`assets/models/iron-man/${manifest.file}`);
			const fbxRes = await fetch(fbxUrl);
			if (!fbxRes.ok) return null;
			if ((fbxRes.headers.get("content-type") || "").toLowerCase().includes("text/html")) return null;
			const buffer = await fbxRes.arrayBuffer();
			if (!isValidFbxBuffer(buffer)) return null;
			const texLoader = new TextureLoader();
			const loadOptTex = (url, isSRGB) => new Promise((resolve) => {
				texLoader.load(url, (tex) => {
					tex.colorSpace = isSRGB ? SRGBColorSpace : "";
					tex.anisotropy = 4;
					tex.needsUpdate = true;
					resolve(tex);
				}, void 0, () => resolve(null));
			});
			const [emissiveTex, specTex, normalTex] = await Promise.all([
				loadOptTex(`${IRON_MAN_TEX_DIR}M-COC_iOS_HERO_Tony_Stark_Iron_Man_Mark_VII_Body_E.png`, true),
				loadOptTex(`${IRON_MAN_TEX_DIR}M-COC_iOS_HERO_Tony_Stark_Iron_Man_Mark_VII_Body_S.png`, false),
				loadOptTex(`${IRON_MAN_TEX_DIR}M-COC_iOS_HERO_Tony_Stark_Iron_Man_Mark_VII_Body_N.png`, false)
			]);
			if (emissiveTex) emissiveTex.userData.persistentCache = true;
			if (specTex) specTex.userData.persistentCache = true;
			if (normalTex) normalTex.userData.persistentCache = true;
			return {
				buffer,
				emissiveTex,
				specTex,
				roughTex: buildRoughnessFromSpecularTex(specTex),
				normalTex
			};
		} catch {
			return null;
		}
	})();
	return cachedFbxAssetsPromise;
}
function bindRigifyBone(fbxRoot, name) {
	const bone = fbxRoot.getObjectByName(name);
	if (!bone) return null;
	const worldQ = new Quaternion();
	bone.getWorldQuaternion(worldQ);
	const invWorldQ = worldQ.clone().invert();
	return {
		bone,
		bindQuat: bone.quaternion.clone(),
		localAxisX: new Vector3(1, 0, 0).applyQuaternion(invWorldQ).normalize(),
		localAxisY: new Vector3(0, 1, 0).applyQuaternion(invWorldQ).normalize(),
		localAxisZ: new Vector3(0, 0, 1).applyQuaternion(invWorldQ).normalize()
	};
}
var _qRotX = new Quaternion();
var _qRotY = new Quaternion();
var _qRotZ = new Quaternion();
var _vAnchor = new Vector3();
function rotateBoundBone(ctrl, pitchX, yawY, rollZ) {
	if (!ctrl) return;
	ctrl.bone.quaternion.copy(ctrl.bindQuat);
	if (Math.abs(yawY) > 1e-4) {
		_qRotY.setFromAxisAngle(ctrl.localAxisY, yawY);
		ctrl.bone.quaternion.multiply(_qRotY);
	}
	if (Math.abs(rollZ) > 1e-4) {
		_qRotZ.setFromAxisAngle(ctrl.localAxisZ, rollZ);
		ctrl.bone.quaternion.multiply(_qRotZ);
	}
	if (Math.abs(pitchX) > 1e-4) {
		_qRotX.setFromAxisAngle(ctrl.localAxisX, pitchX);
		ctrl.bone.quaternion.multiply(_qRotX);
	}
}
function createIronManVisualRig(lowPerf, textures) {
	const root = new Group();
	root.name = "iron_man_root";
	const visualPivot = new Group();
	visualPivot.name = "iron_man_visual_pivot";
	root.add(visualPivot);
	const shadowMat = new MeshBasicMaterial({
		map: textures?.contactShadowMap ?? null,
		color: "#000000",
		transparent: true,
		opacity: textures?.contactShadowMap ? .64 : .28,
		depthWrite: false
	});
	const shadowMesh = new Mesh(new PlaneGeometry(1.12, 1.12), shadowMat);
	shadowMesh.rotation.x = -Math.PI / 2;
	shadowMesh.position.y = .014;
	root.add(shadowMesh);
	const armor = buildProceduralMark7Armor(lowPerf);
	visualPivot.add(armor.group);
	let fallbackArmorGroup = armor.group;
	const chestAnchor = new Object3D();
	chestAnchor.name = "ironman_chest_anchor";
	chestAnchor.position.set(0, 1.41, .22);
	visualPivot.add(chestAnchor);
	const leftPalmAnchor = new Object3D();
	leftPalmAnchor.name = "ironman_left_palm_anchor";
	leftPalmAnchor.position.set(.28, .88, .08);
	visualPivot.add(leftPalmAnchor);
	const rightPalmAnchor = new Object3D();
	rightPalmAnchor.name = "ironman_right_palm_anchor";
	rightPalmAnchor.position.set(-.28, .88, .08);
	visualPivot.add(rightPalmAnchor);
	const glowTex = makeGlowSpriteTex();
	const makeSprite = (scale) => {
		const mat = new SpriteMaterial({
			map: glowTex,
			color: "#bfefff",
			transparent: true,
			opacity: .75,
			blending: 2,
			depthWrite: false
		});
		const sp = new Sprite(mat);
		sp.scale.set(scale, scale, 1);
		return {
			sp,
			mat
		};
	};
	const chestGlow = makeSprite(.18);
	chestAnchor.add(chestGlow.sp);
	const chestUnibeamCoreMat = new MeshBasicMaterial({
		color: "#e0fbff",
		transparent: true,
		opacity: 0,
		blending: 2,
		depthWrite: false
	});
	const chestUnibeamCore = new Mesh(new SphereGeometry(.068, 12, 10), chestUnibeamCoreMat);
	chestAnchor.add(chestUnibeamCore);
	const leftPalmGlow = makeSprite(.14);
	leftPalmAnchor.add(leftPalmGlow.sp);
	const rightPalmGlow = makeSprite(.14);
	rightPalmAnchor.add(rightPalmGlow.sp);
	const makeBootJet = (sx) => {
		const jetPivot = new Group();
		jetPivot.position.set(sx * .21, .025, -.015);
		const plume = createMachJetPlume(.068, .82, {
			boostHueShift: .82,
			intensityBoost: 1.05
		});
		const flare = makeSprite(.28);
		flare.mat.opacity = 0;
		jetPivot.add(plume.group, flare.sp);
		jetPivot.visible = false;
		visualPivot.add(jetPivot);
		return {
			jetPivot,
			plume,
			flare,
			defaultX: sx * .21
		};
	};
	const bootJetL = makeBootJet(1);
	const bootJetR = makeBootJet(-1);
	const palmJetL = createMachJetPlume(.036, .42, {
		boostHueShift: .4,
		intensityBoost: .9
	});
	palmJetL.group.position.set(0, -.02, .01);
	leftPalmAnchor.add(palmJetL.group);
	const palmJetR = createMachJetPlume(.036, .42, {
		boostHueShift: .4,
		intensityBoost: .9
	});
	palmJetR.group.position.set(0, -.02, .01);
	rightPalmAnchor.add(palmJetR.group);
	const chestLight = new PointLight("#6be6ff", 1.2, 4.8, 1.8);
	chestAnchor.add(chestLight);
	const leftHandLight = new PointLight("#67e8f9", 0, 3.8, 1.8);
	leftPalmAnchor.add(leftHandLight);
	const rightHandLight = new PointLight("#67e8f9", 0, 3.8, 1.8);
	rightPalmAnchor.add(rightHandLight);
	const bootThrusterLight = new PointLight("#38bdf8", 0, 5.5, 1.8);
	bootThrusterLight.position.set(0, -.18, -.02);
	visualPivot.add(bootThrusterLight);
	let fbxModelGroup = null;
	let fbxHasWeightedLimbs = false;
	let fbxBones = null;
	let loaded = true;
	let disposed = false;
	const syncAnchorToBone = (anchor, bone, fwdOffset = 0) => {
		if (!bone || !fbxModelGroup) return;
		bone.getWorldPosition(_vAnchor);
		visualPivot.worldToLocal(_vAnchor);
		_vAnchor.z += fwdOffset;
		anchor.position.copy(_vAnchor);
	};
	(async () => {
		try {
			const assets = await loadCachedFbxAssets();
			if (!assets || disposed) return;
			const manager = new LoadingManager();
			manager.setURLModifier((url) => {
				const clean = url.split("?")[0];
				if (clean.toLowerCase().endsWith(".png") && !clean.includes("/textures/")) return `${IRON_MAN_TEX_DIR}${clean.split(/[/\\]/).pop() || clean}`;
				return url;
			});
			const fbxObj = new FBXLoader(manager).parse(assets.buffer.slice(0), IRON_MAN_TEX_DIR);
			if (disposed) {
				disposeObjectTree(fbxObj);
				return;
			}
			const toRemove = [];
			fbxObj.traverse((child) => {
				if (child === fbxObj) return;
				const n = child.name || "";
				if (STRIP_NAMES.has(n) || n.startsWith("WGT-rig_") || child.isLight || child.isCamera) toRemove.push(child);
			});
			for (const node of toRemove) {
				node.parent?.remove(node);
				disposeObjectTree(node);
			}
			fbxObj.traverse((child) => {
				const sm = child;
				if (sm.isSkinnedMesh && sm.geometry) normalizeSkinWeightsToMax4(sm.geometry);
			});
			restoreExactBindPose(fbxObj);
			fbxObj.updateMatrixWorld(true);
			const skBox = new Box3();
			const tmpV = new Vector3();
			fbxObj.traverse((child) => {
				const sm = child;
				if (sm.isSkinnedMesh && sm.geometry?.attributes?.position) {
					const posAttr = sm.geometry.attributes.position;
					for (let i = 0; i < posAttr.count; i++) {
						tmpV.fromBufferAttribute(posAttr, i);
						sm.applyBoneTransform(i, tmpV);
						tmpV.applyMatrix4(sm.matrixWorld);
						skBox.expandByPoint(tmpV);
					}
				}
			});
			const box = skBox.isEmpty() ? new Box3().setFromObject(fbxObj) : skBox;
			const size = new Vector3();
			const center = new Vector3();
			box.getSize(size);
			box.getCenter(center);
			const uniformScale = 1.92 / Math.max(.001, size.y);
			const modelWrapper = new Group();
			modelWrapper.name = "iron_man_original_model";
			modelWrapper.scale.setScalar(uniformScale);
			modelWrapper.position.set(-center.x * uniformScale, -box.min.y * uniformScale, -center.z * uniformScale);
			const reactorEmitMat = new MeshStandardMaterial({
				color: "#dff8ff",
				emissive: "#38bdf8",
				emissiveIntensity: 2,
				roughness: .14,
				metalness: .08
			});
			fbxObj.traverse((child) => {
				const m = child;
				if (!m.isMesh) return;
				m.castShadow = !lowPerf;
				m.receiveShadow = true;
				m.frustumCulled = false;
				const upgradedMats = (Array.isArray(m.material) ? m.material : [m.material]).map((om) => {
					const pMat = om;
					if (!pMat) return reactorEmitMat;
					if (pMat.name.includes("Material.002") || !pMat.map) {
						pMat.dispose();
						return reactorEmitMat;
					}
					if (pMat.map) {
						pMat.map.colorSpace = SRGBColorSpace;
						pMat.map.anisotropy = 4;
					}
					const nMap = pMat.normalMap ?? assets.normalTex ?? null;
					if (nMap) {
						nMap.colorSpace = "";
						nMap.anisotropy = 4;
					}
					const physMat = new MeshPhysicalMaterial({
						name: pMat.name,
						color: new Color("#eaecee"),
						map: pMat.map ?? null,
						normalMap: nMap,
						normalScale: new Vector2(1.15, 1.15),
						emissiveMap: assets.emissiveTex,
						emissive: assets.emissiveTex ? new Color("#38bdf8") : new Color("#000000"),
						emissiveIntensity: assets.emissiveTex ? 1.85 : 0,
						metalnessMap: assets.specTex,
						metalness: assets.specTex ? .86 : .82,
						roughnessMap: assets.roughTex,
						roughness: assets.roughTex ? 1 : .28,
						clearcoat: .56,
						clearcoatRoughness: .15,
						envMapIntensity: 1.18,
						ior: 1.56,
						specularIntensity: .88
					});
					pMat.dispose();
					return physMat;
				});
				m.material = Array.isArray(m.material) ? upgradedMats : upgradedMats[0];
			});
			modelWrapper.add(fbxObj);
			modelWrapper.updateMatrixWorld(true);
			fbxHasWeightedLimbs = false;
			fbxObj.traverse((child) => {
				const sm = child;
				if (!sm.isSkinnedMesh || !sm.skeleton || !sm.geometry) return;
				const idxArm = sm.skeleton.bones.findIndex((b) => b.name === "DEF-upper_armL");
				if (idxArm < 0) return;
				const si = sm.geometry.getAttribute("skinIndex");
				const sw = sm.geometry.getAttribute("skinWeight");
				if (!si || !sw) return;
				for (let i = 0; i < si.count; i++) for (let k = 0; k < si.itemSize; k++) if (si.array[i * si.itemSize + k] === idxArm && sw.array[i * si.itemSize + k] > .02) {
					fbxHasWeightedLimbs = true;
					return;
				}
			});
			fbxBones = {
				spine: bindRigifyBone(fbxObj, "DEF-spine002"),
				chest: bindRigifyBone(fbxObj, "DEF-spine003"),
				head: bindRigifyBone(fbxObj, "DEF-spine005"),
				upperArmL: bindRigifyBone(fbxObj, "DEF-upper_armL"),
				forearmL: bindRigifyBone(fbxObj, "DEF-forearmL"),
				upperArmR: bindRigifyBone(fbxObj, "DEF-upper_armR"),
				forearmR: bindRigifyBone(fbxObj, "DEF-forearmR"),
				thighL: bindRigifyBone(fbxObj, "DEF-thighL"),
				shinL: bindRigifyBone(fbxObj, "DEF-shinL"),
				thighR: bindRigifyBone(fbxObj, "DEF-thighR"),
				shinR: bindRigifyBone(fbxObj, "DEF-shinR"),
				handL: fbxObj.getObjectByName("DEF-handL") ?? null,
				handR: fbxObj.getObjectByName("DEF-handR") ?? null,
				footL: fbxObj.getObjectByName("DEF-footL") ?? null,
				footR: fbxObj.getObjectByName("DEF-footR") ?? null,
				chestBone: fbxObj.getObjectByName("DEF-spine003") ?? null
			};
			visualPivot.add(modelWrapper);
			fbxModelGroup = modelWrapper;
			if (fallbackArmorGroup) {
				visualPivot.remove(fallbackArmorGroup);
				disposeObjectTree(fallbackArmorGroup);
				fallbackArmorGroup = null;
			}
			loaded = true;
		} catch {}
	})();
	return {
		root,
		visualPivot,
		shadowMesh,
		chestAnchor,
		leftPalmAnchor,
		rightPalmAnchor,
		headNode: armor.headNode,
		leftArmNode: armor.leftArmNode,
		rightArmNode: armor.rightArmNode,
		leftLegNode: armor.leftLegNode,
		rightLegNode: armor.rightLegNode,
		hasExternalModel: () => fbxModelGroup !== null,
		applyBonePose: (pose) => {
			if (fbxBones && fbxModelGroup) {
				rotateBoundBone(fbxBones.spine, pose.spinePitch * .5, 0, 0);
				rotateBoundBone(fbxBones.chest, pose.spinePitch * .5, 0, 0);
				rotateBoundBone(fbxBones.head, pose.headPitch, pose.headYaw, 0);
				if (fbxHasWeightedLimbs) {
					rotateBoundBone(fbxBones.upperArmL, pose.armLeftPitch, 0, pose.armLeftRoll);
					rotateBoundBone(fbxBones.forearmL, pose.forearmLeftBend, 0, 0);
					rotateBoundBone(fbxBones.upperArmR, pose.armRightPitch, 0, pose.armRightRoll);
					rotateBoundBone(fbxBones.forearmR, pose.forearmRightBend, 0, 0);
					rotateBoundBone(fbxBones.thighL, pose.legLeftPitch, 0, pose.legLeftRoll);
					rotateBoundBone(fbxBones.shinL, pose.shinLeftBend, 0, 0);
					rotateBoundBone(fbxBones.thighR, pose.legRightPitch, 0, pose.legRightRoll);
					rotateBoundBone(fbxBones.shinR, pose.shinRightBend, 0, 0);
				}
				visualPivot.updateMatrixWorld(true);
				syncAnchorToBone(chestAnchor, fbxBones.chestBone, .16);
				syncAnchorToBone(leftPalmAnchor, fbxBones.handL, .04);
				syncAnchorToBone(rightPalmAnchor, fbxBones.handR, .04);
			} else if (fallbackArmorGroup) {
				visualPivot.updateMatrixWorld(true);
				armor.chestAnchor.getWorldPosition(_vAnchor);
				visualPivot.worldToLocal(_vAnchor);
				chestAnchor.position.copy(_vAnchor);
				armor.leftPalmAnchor.getWorldPosition(_vAnchor);
				visualPivot.worldToLocal(_vAnchor);
				leftPalmAnchor.position.copy(_vAnchor);
				armor.rightPalmAnchor.getWorldPosition(_vAnchor);
				visualPivot.worldToLocal(_vAnchor);
				rightPalmAnchor.position.copy(_vAnchor);
			}
		},
		getFootOffsets: () => {
			if (!fbxBones || !fbxModelGroup) return null;
			let yL = 0;
			let yR = 0;
			if (fbxBones.footL) {
				fbxBones.footL.getWorldPosition(_vAnchor);
				yL = _vAnchor.y;
			}
			if (fbxBones.footR) {
				fbxBones.footR.getWorldPosition(_vAnchor);
				yR = _vAnchor.y;
			}
			return [yL, yR];
		},
		chestLight,
		leftHandLight,
		rightHandLight,
		setFlightVfx: (flightMix, boost, time) => {
			const f = MathUtils.clamp(flightMix, 0, 1);
			const b = MathUtils.clamp(boost, 0, 1);
			const active = f > .03;
			bootJetL.jetPivot.visible = active;
			bootJetR.jetPivot.visible = active;
			if (active) {
				if (fbxBones && fbxModelGroup) {
					if (fbxBones.footL) {
						fbxBones.footL.getWorldPosition(_vAnchor);
						visualPivot.worldToLocal(_vAnchor);
						bootJetL.jetPivot.position.set(_vAnchor.x, _vAnchor.y - .05, _vAnchor.z - .02);
					}
					if (fbxBones.footR) {
						fbxBones.footR.getWorldPosition(_vAnchor);
						visualPivot.worldToLocal(_vAnchor);
						bootJetR.jetPivot.position.set(_vAnchor.x, _vAnchor.y - .05, _vAnchor.z - .02);
					}
				} else {
					bootJetL.jetPivot.position.set(bootJetL.defaultX, .025, -.015);
					bootJetR.jetPivot.position.set(bootJetR.defaultX, .025, -.015);
				}
				const flicker = .9 + .1 * Math.sin(time * 42);
				const radScale = (.88 + b * .35) * f;
				const lenScale = (.82 + b * .95) * f * flicker;
				for (const jet of [bootJetL, bootJetR]) {
					jet.jetPivot.scale.set(radScale, lenScale, radScale);
					jet.plume.update(f * (.78 + b * .55), b, time);
					jet.flare.mat.opacity = Math.min(.95, f * (.72 + b * .25) * flicker);
					jet.flare.mat.color.setHex(b > .55 ? 0xffe4b8 : 0xbfefff);
				}
				bootThrusterLight.intensity = f * (3.8 + b * 7.2) * flicker;
				bootThrusterLight.color.setHex(b > .6 ? 9688575 : 3718648);
			} else {
				bootJetL.plume.update(0, 0, time);
				bootJetR.plume.update(0, 0, time);
				bootThrusterLight.intensity = 0;
			}
			const palmPow = f > .05 ? f * (.48 + b * .42) : 0;
			palmJetL.update(palmPow, b * .65, time);
			palmJetR.update(palmPow, b * .65, time + .17);
			shadowMat.opacity = (textures?.contactShadowMap ? .64 : .28) * Math.max(0, 1 - f * 1.15);
			shadowMesh.visible = shadowMat.opacity > .02;
		},
		setCombatVfx: (leftInt, rightInt, unibeamInt, time) => {
			const pulse = .92 + .08 * Math.sin(time * 12);
			const l = MathUtils.clamp(leftInt, 0, 1.5);
			const r = MathUtils.clamp(rightInt, 0, 1.5);
			const u = MathUtils.clamp(unibeamInt, 0, 1.5);
			leftPalmGlow.mat.opacity = l > .02 ? Math.min(.95, .14 + l * .85) : 0;
			leftPalmGlow.sp.scale.setScalar(.08 + l * .32);
			leftHandLight.intensity = l > .02 ? .35 + l * 16 : 0;
			rightPalmGlow.mat.opacity = r > .02 ? Math.min(.95, .14 + r * .85) : 0;
			rightPalmGlow.sp.scale.setScalar(.08 + r * .32);
			rightHandLight.intensity = r > .02 ? .35 + r * 16 : 0;
			const chestIdle = .28 * pulse;
			chestGlow.mat.opacity = Math.min(.95, chestIdle + u * .68);
			chestGlow.sp.scale.setScalar(.12 * pulse + u * .48);
			chestUnibeamCoreMat.opacity = Math.min(.96, u * .95);
			chestUnibeamCore.scale.setScalar(.75 + u * 1.45);
			chestLight.intensity = .65 * pulse + u * 28 + Math.max(l, r) * 3.5;
		},
		setShadowOpacity: (opacity) => {
			shadowMat.opacity = opacity;
			shadowMesh.visible = opacity > .02;
		},
		isLoaded: () => loaded,
		dispose: () => {
			disposed = true;
			bootJetL.plume.dispose();
			bootJetR.plume.dispose();
			palmJetL.dispose();
			palmJetR.dispose();
			if (fallbackArmorGroup) {
				disposeObjectTree(fallbackArmorGroup);
				fallbackArmorGroup = null;
			}
			if (fbxModelGroup) {
				disposeObjectTree(fbxModelGroup);
				fbxModelGroup = null;
			}
			glowTex.dispose();
			disposeObjectTree(root);
		}
	};
}
function disposeObjectTree(root) {
	const disposedTex = /* @__PURE__ */ new Set();
	const disposedMat = /* @__PURE__ */ new Set();
	const disposedGeo = /* @__PURE__ */ new Set();
	root.traverse((obj) => {
		const mesh = obj;
		if (!mesh.isMesh) return;
		if (mesh.geometry && !disposedGeo.has(mesh.geometry)) {
			disposedGeo.add(mesh.geometry);
			mesh.geometry.dispose();
		}
		const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
		for (const m of mats) {
			if (!m || disposedMat.has(m)) continue;
			disposedMat.add(m);
			const record = m;
			for (const k of Object.keys(record)) {
				const v = record[k];
				if (v && typeof v === "object" && v.isTexture) {
					const tex = v;
					if (!disposedTex.has(tex) && !tex.userData?.persistentCache) {
						disposedTex.add(tex);
						tex.dispose();
					}
				}
			}
			m.dispose();
		}
	});
}
// src/game/chelmekIronManRig.ts
var _footL = new Vector3();
var _footR = new Vector3();
function createDetailedIronManRig(lowPerf, textures) {
	const g = new Group();
	g.name = "ironman_rig_root";
	const visual = createIronManVisualRig(lowPerf, textures);
	g.add(visual.root);
	const weaponMount = new Group();
	weaponMount.visible = false;
	visual.visualPivot.add(weaponMount);
	const footMarkerL = new Object3D();
	footMarkerL.position.set(.21, 0, .04);
	visual.visualPivot.add(footMarkerL);
	const footMarkerR = new Object3D();
	footMarkerR.position.set(-.21, 0, .04);
	visual.visualPivot.add(footMarkerR);
	let curFlightMix = 0;
	let curPitchRad = 0;
	let curBankRad = 0;
	let curSpeedNorm = 0;
	let curBoost = 0;
	let curFlightTime = 0;
	let curLeftFx = 0;
	let curRightFx = 0;
	let curUnibeamFx = 0;
	return {
		g,
		weaponMount,
		characterId: "ironman",
		inspectMeta: {
			hasSssSkin: false,
			morphCount: 0,
			hasTwoLayerEyes: false,
			hasHairCards: false,
			isMech: true,
			hasTransformRig: false,
			getFootWorldY: () => {
				const fbxFeet = visual.getFootOffsets();
				if (fbxFeet) return fbxFeet;
				footMarkerL.getWorldPosition(_footL);
				footMarkerR.getWorldPosition(_footR);
				return [_footL.y, _footR.y];
			}
		},
		pose: (walkPhase, walkMix, sprintMix, time, aimMix = 0, aimPitch = 0, recoil = 0) => {
			if (curFlightMix > .04) {
				const hoverBob = Math.sin(time * 3.1) * .065 * (1 - Math.min(.7, curSpeedNorm));
				const forwardPitch = (.18 + .88 * curSpeedNorm + .14 * curBoost) * curFlightMix + curPitchRad * .65 * curFlightMix;
				const turnRoll = -curBankRad * curFlightMix;
				const flightLeanY = Math.sin(time * 2.2) * .03 * curFlightMix;
				visual.visualPivot.position.set(0, hoverBob * curFlightMix, -recoil * .06);
				visual.visualPivot.rotation.set(MathUtils.clamp(forwardPitch, -.55, 1.32), flightLeanY, MathUtils.clamp(turnRoll, -.78, .78));
				const isAiming = aimMix > .1 || curRightFx > .1 || curLeftFx > .1;
				const streamRotX = .76 + curSpeedNorm * .35 + curBoost * .18;
				const lPitch = isAiming ? -1.42 + aimPitch * .75 : streamRotX;
				const rPitch = isAiming ? -1.42 + aimPitch * .75 : streamRotX;
				const lRoll = isAiming ? -.18 : -.34;
				const rRoll = isAiming ? .18 : .34;
				const legTrailing = .2 + curSpeedNorm * .22 + Math.sin(time * 3.5) * .04;
				if (visual.hasExternalModel()) visual.applyBonePose({
					headPitch: -.52 * curFlightMix + aimPitch * .25,
					headYaw: turnRoll * .18,
					spinePitch: -.12 * curFlightMix,
					armLeftPitch: lPitch,
					armLeftRoll: lRoll,
					armRightPitch: rPitch,
					armRightRoll: rRoll,
					forearmLeftBend: isAiming ? -.08 : -.22,
					forearmRightBend: isAiming ? -.08 : -.22,
					legLeftPitch: legTrailing,
					legLeftRoll: -.04,
					legRightPitch: legTrailing,
					legRightRoll: .04,
					shinLeftBend: .16 + curSpeedNorm * .12,
					shinRightBend: .16 + curSpeedNorm * .12
				});
				else {
					if (visual.leftArmNode && visual.rightArmNode && visual.leftLegNode && visual.rightLegNode) {
						if (isAiming) {
							visual.rightArmNode.rotation.set(-Math.PI / 2 + aimPitch * .75, -.08, .12);
							visual.leftArmNode.rotation.set(-Math.PI / 2 + aimPitch * .75, .08, -.12);
						} else {
							visual.leftArmNode.rotation.set(streamRotX, .05, .18);
							visual.rightArmNode.rotation.set(streamRotX, -.05, -.18);
						}
						visual.leftLegNode.rotation.set(legTrailing, 0, .06);
						visual.rightLegNode.rotation.set(legTrailing, 0, -.06);
					}
					visual.applyBonePose({
						headPitch: 0,
						headYaw: 0,
						spinePitch: 0,
						armLeftPitch: 0,
						armLeftRoll: 0,
						armRightPitch: 0,
						armRightRoll: 0,
						forearmLeftBend: 0,
						forearmRightBend: 0,
						legLeftPitch: 0,
						legLeftRoll: 0,
						legRightPitch: 0,
						legRightRoll: 0,
						shinLeftBend: 0,
						shinRightBend: 0
					});
				}
				visual.setFlightVfx(curFlightMix, curBoost, curFlightTime || time);
				visual.setCombatVfx(curLeftFx, curRightFx, curUnibeamFx, time);
				return;
			}
			const strideSin = Math.sin(walkPhase);
			const stepBob = Math.abs(Math.cos(walkPhase)) * (.042 + .036 * sprintMix) * walkMix;
			const idleBreath = Math.sin(time * 2.1) * .008 * (1 - walkMix);
			const walkLeanX = (.055 + .13 * sprintMix) * walkMix;
			const walkSwayZ = strideSin * .038 * walkMix;
			const walkYawY = Math.cos(walkPhase) * .052 * walkMix;
			const aimTiltX = aimMix * (-.04 + aimPitch * .18) - recoil * .09;
			visual.visualPivot.position.set(0, stepBob + idleBreath, -recoil * .045);
			visual.visualPivot.rotation.set(walkLeanX + aimTiltX, MathUtils.lerp(walkYawY, -.06, aimMix), walkSwayZ);
			const rArmAim = Math.max(aimMix, curRightFx);
			const lArmAim = curLeftFx;
			const walkArmL = -strideSin * (.45 + .18 * sprintMix) * walkMix;
			const walkArmR = strideSin * (.45 + .18 * sprintMix) * walkMix;
			if (visual.hasExternalModel()) {
				const legSwing = strideSin * (.52 + .16 * sprintMix) * walkMix;
				const shinBendL = Math.max(0, -strideSin) * (.62 + .24 * sprintMix) * walkMix;
				const shinBendR = Math.max(0, strideSin) * (.62 + .24 * sprintMix) * walkMix;
				visual.applyBonePose({
					headPitch: aimPitch * .45 * Math.max(aimMix, rArmAim, lArmAim) + Math.sin(time * 1.4) * .025 * (1 - walkMix),
					headYaw: Math.sin(time * .85) * .04 * (1 - walkMix) * (1 - aimMix),
					spinePitch: walkLeanX * .45,
					armLeftPitch: MathUtils.lerp(walkArmL, -1.42 + aimPitch * .8, lArmAim) - recoil * .15 * lArmAim,
					armLeftRoll: MathUtils.lerp(-.52 + Math.sin(time * 2.1) * .015, -.2, lArmAim),
					armRightPitch: MathUtils.lerp(walkArmR, -1.42 + aimPitch * .8, rArmAim) - recoil * .15 * rArmAim,
					armRightRoll: MathUtils.lerp(.52 - Math.sin(time * 2.1) * .015, .2, rArmAim),
					forearmLeftBend: MathUtils.lerp(-.22 - (.28 + .18 * sprintMix) * walkMix, -.08, lArmAim),
					forearmRightBend: MathUtils.lerp(-.22 - (.28 + .18 * sprintMix) * walkMix, -.08, rArmAim),
					legLeftPitch: legSwing,
					legLeftRoll: -.03,
					legRightPitch: -legSwing,
					legRightRoll: .03,
					shinLeftBend: shinBendL,
					shinRightBend: shinBendR
				});
			} else {
				if (visual.leftArmNode && visual.rightArmNode && visual.leftLegNode && visual.rightLegNode) {
					visual.leftLegNode.rotation.set(strideSin * (.55 + .15 * sprintMix) * walkMix, 0, .04);
					visual.rightLegNode.rotation.set(-strideSin * (.55 + .15 * sprintMix) * walkMix, 0, -.04);
					visual.leftArmNode.rotation.set(MathUtils.lerp(walkArmL, -Math.PI / 2 + aimPitch * .8, lArmAim), .04, -.1);
					visual.rightArmNode.rotation.set(MathUtils.lerp(walkArmR, -Math.PI / 2 + aimPitch * .8, rArmAim), -.04, .1);
				}
				visual.applyBonePose({
					headPitch: 0,
					headYaw: 0,
					spinePitch: 0,
					armLeftPitch: 0,
					armLeftRoll: 0,
					armRightPitch: 0,
					armRightRoll: 0,
					forearmLeftBend: 0,
					forearmRightBend: 0,
					legLeftPitch: 0,
					legLeftRoll: 0,
					legRightPitch: 0,
					legRightRoll: 0,
					shinLeftBend: 0,
					shinRightBend: 0
				});
			}
			visual.setFlightVfx(0, 0, time);
			visual.setCombatVfx(curLeftFx, curRightFx, curUnibeamFx, time);
		},
		ride: () => {
			curFlightMix = 0;
			visual.visualPivot.position.set(0, -.12, 0);
			visual.visualPivot.rotation.set(.24, 0, 0);
			if (visual.hasExternalModel()) visual.applyBonePose({
				headPitch: 0,
				headYaw: 0,
				spinePitch: -.06,
				armLeftPitch: -.82,
				armLeftRoll: -.42,
				armRightPitch: -.82,
				armRightRoll: .42,
				forearmLeftBend: -.45,
				forearmRightBend: -.45,
				legLeftPitch: -1.18,
				legLeftRoll: -.08,
				legRightPitch: -1.18,
				legRightRoll: .08,
				shinLeftBend: 1.05,
				shinRightBend: 1.05
			});
			visual.setFlightVfx(0, 0, 0);
			visual.setCombatVfx(0, 0, 0, 0);
		},
		setJacket: () => {},
		setFlightState: (flightMix, pitchRad, bankRad, speedNorm, boost, time) => {
			curFlightMix = MathUtils.clamp(flightMix, 0, 1);
			curPitchRad = pitchRad;
			curBankRad = bankRad;
			curSpeedNorm = MathUtils.clamp(speedNorm, 0, 1.2);
			curBoost = MathUtils.clamp(boost, 0, 1);
			curFlightTime = time;
		},
		setRepulsorFx: (leftInt, rightInt, unibeamInt, time = 0) => {
			curLeftFx = leftInt;
			curRightFx = rightInt;
			curUnibeamFx = unibeamInt;
			visual.setCombatVfx(leftInt, rightInt, unibeamInt, time);
		},
		getRepulsorWorldPos: (side, out) => {
			(side > 0 ? visual.leftPalmAnchor : visual.rightPalmAnchor).getWorldPosition(out);
			return out;
		},
		getUnibeamWorldPos: (out) => {
			visual.chestAnchor.getWorldPosition(out);
			return out;
		},
		setAbilityFx: (intensity, time = 0) => {
			const pulse = intensity > .01 ? Math.max(curUnibeamFx, intensity * .4) : curUnibeamFx;
			visual.setCombatVfx(curLeftFx, curRightFx, pulse, time);
		},
		dispose: () => {
			visual.dispose();
		}
	};
}
// src/game/chelmekCharacterRigs.ts
/**
* Wspólna fabryka 3 grywalnych postaci 3D (Neo, Wonder Woman, Iron Man).
*/
function createPlayableCharacterRig(characterId, textures, uniforms) {
	if (characterId === "ironman") return createDetailedIronManRig(false, textures);
	return createGlbCharacterRig(characterId === "wonderwoman" ? "wonderwoman" : "neo", textures, uniforms);
}
// src/assets/images/tex_asphalt_road_1796678361688.jpg
var tex_asphalt_road_1796678361688_default = new URL("tex_asphalt_road_1796678361688-BQhrC_-Y.jpg", import.meta.url).href;
// src/assets/images/tex_brick_facade_1796678363207.jpg
var tex_brick_facade_1796678363207_default = new URL("tex_brick_facade_1796678363207-DA8r6q_i.jpg", import.meta.url).href;
// src/assets/images/tex_roof_tiles_1796678364284.jpg
var tex_roof_tiles_1796678364284_default = new URL("tex_roof_tiles_1796678364284-DoxghFVm.jpg", import.meta.url).href;
// src/assets/images/tex_meadow_grass_1796678366056.jpg
var tex_meadow_grass_1796678366056_default = new URL("tex_meadow_grass_1796678366056-C6ZPu7xx.jpg", import.meta.url).href;
// src/game/chelmekTextures.ts
var TexLayer = {
	PLASTER: 0,
	H_WIN: 1,
	H_DOOR: 2,
	B_WIN: 3,
	SHOP: 4,
	SHOP_DOOR: 5,
	IND: 6,
	IND_GATE: 7,
	BRICK: 8,
	BRICK_WIN: 9,
	GARAGE: 10,
	WOOD: 11,
	CIVIC_WIN: 12,
	CHURCH_WIN: 13,
	CONCRETE: 14,
	ROOF_TILE: 15,
	ROOF_FLAT: 16,
	ROOF_SHEET: 17,
	ASPHALT: 18,
	ASPHALT_C: 19,
	ASPHALT_E: 20,
	PAVING: 21,
	DIRT: 22,
	GRAVEL: 23,
	ZEBRA: 24,
	RAIL: 25,
	CYCLE: 26,
	PLANKS: 27,
	PARKING: 28,
	STEPS: 29,
	FENCE_WOOD: 30,
	FENCE_METAL: 31,
	BALLAST: 32,
	FENCE_SLAT: 33,
	FENCE_STONE: 34,
	FENCE_HEDGE: 35,
	COUNT: 36
};
function rgbGray(v) {
	const g = Math.max(0, Math.min(255, Math.round(v)));
	return `rgb(${g},${g},${g})`;
}
function tileNoise(size, freq, seed) {
	const n = Math.max(2, Math.round(freq));
	const grid = new Float32Array(n * n);
	for (let i = 0; i < grid.length; i++) grid[i] = hashNoise(i, seed, 91);
	const out = new Float32Array(size * size);
	for (let y = 0; y < size; y++) {
		const gy = y / size * n;
		const y0 = Math.floor(gy);
		const fy = gy - y0;
		const sy = fy * fy * (3 - 2 * fy);
		const row0 = y0 % n * n;
		const row1 = (y0 + 1) % n * n;
		for (let x = 0; x < size; x++) {
			const gx = x / size * n;
			const x0 = Math.floor(gx);
			const fx = gx - x0;
			const sx = fx * fx * (3 - 2 * fx);
			const ix0 = x0 % n;
			const ix1 = (x0 + 1) % n;
			const a = grid[row0 + ix0];
			const b = grid[row0 + ix1];
			const c = grid[row1 + ix0];
			const d = grid[row1 + ix1];
			out[y * size + x] = (a + (b - a) * sx) * (1 - sy) + (c + (d - c) * sx) * sy;
		}
	}
	return out;
}
var AtlasPainter = class {
	constructor(size) {
		this.size = size;
		const makeCtx = () => {
			const cv = document.createElement("canvas");
			cv.width = cv.height = size;
			const ctx = cv.getContext("2d", { willReadFrequently: true });
			if (!ctx) throw new Error("2D context unavailable");
			return ctx;
		};
		this.c = makeCtx();
		this.m = makeCtx();
		this.n1 = tileNoise(size, size / 2, 1);
		this.n2 = tileNoise(size, 12, 2);
		this.n3 = tileNoise(size, 4, 3);
	}
	base(r, g, b, k1, k2, k3, alphaMask) {
		const s = this.size;
		const img = this.c.createImageData(s, s);
		const d = img.data;
		for (let i = 0; i < s * s; i++) {
			const factor = 1 + k1 * (this.n1[i] - .5) + k2 * (this.n2[i] - .5) + k3 * (this.n3[i] - .5);
			d[i * 4] = Math.max(0, Math.min(255, r * factor));
			d[i * 4 + 1] = Math.max(0, Math.min(255, g * factor));
			d[i * 4 + 2] = Math.max(0, Math.min(255, b * factor));
			d[i * 4 + 3] = 255;
		}
		this.c.putImageData(img, 0, 0);
		this.m.fillStyle = rgbGray(alphaMask);
		this.m.fillRect(0, 0, s, s);
	}
	rect(x, y, w, h, color, maskVal) {
		const s = this.size;
		this.c.fillStyle = color;
		this.c.fillRect(x * s, y * s, w * s, h * s);
		this.m.fillStyle = rgbGray(maskVal);
		this.m.fillRect(x * s, y * s, w * s, h * s);
	}
	tone(x, y, w, h, color) {
		const s = this.size;
		this.c.fillStyle = color;
		this.c.fillRect(x * s, y * s, w * s, h * s);
	}
	shade(x, y, w, h, alpha) {
		this.tone(x, y, w, h, `rgba(0,0,0,${alpha})`);
	}
	glass(x, y, w, h) {
		const s = this.size;
		const ctx = this.c;
		const grad = ctx.createLinearGradient(0, y * s, 0, (y + h) * s);
		grad.addColorStop(0, "#a6cef0");
		grad.addColorStop(.28, "#5f90bd");
		grad.addColorStop(.66, "#2d4459");
		grad.addColorStop(1, "#182430");
		ctx.fillStyle = grad;
		ctx.fillRect(x * s, y * s, w * s, h * s);
		ctx.save();
		ctx.beginPath();
		ctx.rect(x * s, y * s, w * s, h * s);
		ctx.clip();
		ctx.fillStyle = "rgba(242, 248, 255, 0.30)";
		ctx.beginPath();
		ctx.moveTo((x + w * .04) * s, y * s);
		ctx.lineTo((x + w * .48) * s, y * s);
		ctx.lineTo((x + w * .15) * s, (y + h) * s);
		ctx.lineTo((x - w * .08) * s, (y + h) * s);
		ctx.closePath();
		ctx.fill();
		ctx.fillStyle = "rgba(244, 240, 228, 0.14)";
		ctx.fillRect((x + .01) * s, (y + .01) * s, w * .22 * s, (h - .02) * s);
		ctx.fillStyle = "rgba(18, 24, 32, 0.34)";
		ctx.fillRect((x + .01) * s, (y + h * .56) * s, (w - .02) * s, h * .43 * s);
		ctx.restore();
		this.m.fillStyle = "#000";
		this.m.fillRect(x * s, y * s, w * s, h * s);
	}
	photoTiled(img, tiles, alphaMask, brightness = 1, desat = 0) {
		const s = this.size;
		const step = s / tiles;
		this.c.save();
		if (brightness !== 1 || desat > 0) {
			const sat = Math.max(0, Math.round((1 - desat) * 100));
			const bri = Math.round(brightness * 100);
			this.c.filter = `brightness(${bri}%) saturate(${sat}%)`;
		}
		for (let ty = 0; ty < tiles; ty++) for (let tx = 0; tx < tiles; tx++) this.c.drawImage(img, tx * step, ty * step, step, step);
		this.c.restore();
		this.m.fillStyle = rgbGray(alphaMask);
		this.m.fillRect(0, 0, s, s);
	}
	photoOverlay(img, tiles, alpha, mode = "overlay") {
		const step = this.size / tiles;
		this.c.save();
		this.c.globalAlpha = alpha;
		this.c.globalCompositeOperation = mode;
		for (let ty = 0; ty < tiles; ty++) for (let tx = 0; tx < tiles; tx++) this.c.drawImage(img, tx * step, ty * step, step, step);
		this.c.restore();
	}
	win(x, y, w, h, panes) {
		this.shade(x - .025, y - .025, w + .05, h + .052, .34);
		this.rect(x, y, w, h, "#e8e4d8", 128);
		this.shade(x + .008, y + .008, w - .016, h - .016, .16);
		const pw = (w - .024 * (panes + 1)) / panes;
		for (let i = 0; i < panes; i++) {
			const px = x + .024 + i * (pw + .024);
			this.glass(px, y + .024, pw, h - .048);
			this.rect(px, y + h * .34, pw, .014, "#dcd8cc", 128);
		}
		this.rect(x - .03, y + h, w + .06, .03, "#b8b4a8", 128);
		this.shade(x - .03, y + h + .03, w + .06, .048, .34);
	}
	pack(out, layer) {
		const s = this.size;
		const cd = this.c.getImageData(0, 0, s, s).data;
		const md = this.m.getImageData(0, 0, s, s).data;
		const base = layer * s * s * 4;
		for (let y = 0; y < s; y++) {
			const sy = s - 1 - y;
			for (let x = 0; x < s; x++) {
				const si = (sy * s + x) * 4;
				const di = base + (y * s + x) * 4;
				out[di] = cd[si];
				out[di + 1] = cd[si + 1];
				out[di + 2] = cd[si + 2];
				out[di + 3] = md[si];
			}
		}
	}
};
function paintBrick(p, photos) {
	if (photos?.brick) {
		p.photoTiled(photos.brick, 2, 128, 1.12, 0);
		p.tone(0, .9, 1, .1, "rgba(38, 36, 28, 0.14)");
		return;
	}
	p.base(164, 156, 144, .14, .1, .08, 128);
	const tones = [
		"#964b36",
		"#a4553d",
		"#86422f",
		"#ae5e44",
		"#8f4935",
		"#9d513a",
		"#7c3c2b"
	];
	const rows = 40;
	const cols = 12;
	for (let r = 0; r < rows; r++) for (let c = -1; c < cols; c++) {
		const u = (c + r % 2 * .5) / cols;
		const bw = 1 / cols - .009;
		const bh = 1 / rows - .007;
		p.rect(u + .0045, r / rows + .0035, bw, bh, tones[hashNoise(r, c, 5) * tones.length | 0], 128);
		p.shade(u + .0045, r / rows + bh, bw, .0035, .3);
		if (hashNoise(r, c, 11) > .68) p.shade(u + .0045, r / rows + .0035, bw, bh, .12);
	}
	p.tone(0, .9, 1, .1, "rgba(42, 46, 28, 0.15)");
}
function paintChurchWin(p) {
	const s = p.size;
	const drawArch = (ctx, color) => {
		ctx.fillStyle = color;
		ctx.beginPath();
		ctx.arc(.5 * s, .3 * s, .11 * s, Math.PI, 0);
		ctx.rect(.39 * s, .3 * s, .22 * s, .5 * s);
		ctx.fill();
	};
	drawArch(p.c, "#3d6285");
	drawArch(p.m, "#000");
	p.c.strokeStyle = "#ece6d8";
	p.c.lineWidth = .02 * s;
	p.c.beginPath();
	p.c.arc(.5 * s, .3 * s, .11 * s, Math.PI, 0);
	p.c.lineTo(.61 * s, .8 * s);
	p.c.lineTo(.39 * s, .8 * s);
	p.c.closePath();
	p.c.stroke();
}
function paintLayer(p, layer, photos) {
	const paintPlaster = () => {
		p.base(226, 222, 214, .14, .11, .09, 255);
		if (photos?.asphalt) p.photoOverlay(photos.asphalt, 2, .16, "soft-light");
		p.shade(0, 0, 1, .05, .1);
		p.tone(0, .89, 1, .11, "rgba(64, 58, 46, 0.14)");
		p.tone(0, .05, 1, .014, "rgba(255,255,255,0.09)");
	};
	const paintAsphalt = () => {
		if (photos?.asphalt) {
			p.photoTiled(photos.asphalt, 2, 128, .78, .08);
			p.shade(.17, 0, .17, 1, .09);
			p.shade(.66, 0, .17, 1, .09);
			p.tone(0, 0, .036, 1, "rgba(72, 74, 56, 0.14)");
			p.tone(.964, 0, .036, 1, "rgba(72, 74, 56, 0.14)");
			return;
		}
		p.base(68, 72, 78, .44, .2, .14, 255);
		p.shade(.17, 0, .17, 1, .12);
		p.shade(.66, 0, .17, 1, .12);
		p.tone(0, 0, .045, 1, "rgba(76, 78, 56, 0.18)");
		p.tone(.955, 0, .045, 1, "rgba(76, 78, 56, 0.18)");
		p.shade(0, 0, .025, 1, .14);
		p.shade(.975, 0, .025, 1, .14);
		const s = p.size;
		p.c.strokeStyle = "rgba(28, 30, 34, 0.28)";
		p.c.lineWidth = Math.max(1, s * .0045);
		p.c.beginPath();
		p.c.moveTo(s * .49, 0);
		p.c.lineTo(s * .505, s * .42);
		p.c.lineTo(s * .492, s);
		p.c.stroke();
		p.tone(.046, 0, .012, 1, "rgba(220,218,210,0.08)");
		p.tone(.942, 0, .012, 1, "rgba(220,218,210,0.08)");
	};
	const stripeCol = "#f2efe6";
	switch (layer) {
		case TexLayer.PLASTER:
			paintPlaster();
			break;
		case TexLayer.H_WIN:
			paintPlaster();
			p.win(.28, .23, .44, .42, 2);
			break;
		case TexLayer.H_DOOR:
			paintPlaster();
			p.shade(.31, .22, .38, .78, .26);
			p.rect(.28, .2, .44, .035, "#7c7c76", 128);
			p.rect(.34, .26, .32, .74, "#5a3b26", 128);
			p.rect(.37, .48, .26, .21, "#6c4932", 128);
			p.rect(.37, .73, .26, .21, "#6c4932", 128);
			p.glass(.39, .3, .22, .14);
			p.rect(.6, .62, .022, .065, "#d8c38a", 128);
			p.rect(.28, .965, .44, .035, "#8f8f8a", 128);
			break;
		case TexLayer.B_WIN:
			paintPlaster();
			p.shade(0, 0, 1, .015, .22);
			p.shade(.495, 0, .012, 1, .18);
			p.win(.06, .25, .38, .4, 3);
			p.win(.56, .19, .38, .62, 2);
			p.shade(.51, .835, .47, .045, .26);
			p.rect(.51, .795, .47, .04, "#a8a8a2", 128);
			p.rect(.52, .55, .45, .245, "#ddd8ca", 128);
			for (let i = 0; i < 8; i++) p.shade(.53 + i * .055, .56, .012, .23, .25);
			p.rect(.51, .535, .47, .02, "#5a5e63", 128);
			break;
		case TexLayer.SHOP:
			paintPlaster();
			p.rect(.03, .28, .94, .65, "#2b3036", 128);
			p.glass(.05, .31, .43, .59);
			p.glass(.52, .31, .43, .59);
			p.tone(.07, .58, .39, .03, "rgba(255,255,255,0.24)");
			p.tone(.54, .64, .39, .03, "rgba(255,255,255,0.22)");
			p.rect(0, .92, 1, .08, "#5e5e5a", 128);
			break;
		case TexLayer.SHOP_DOOR:
			paintPlaster();
			p.rect(.03, .18, .94, .75, "#2b3036", 128);
			p.glass(.07, .22, .4, .68);
			p.glass(.53, .22, .4, .68);
			p.rect(.44, .54, .016, .13, "#d8d8d2", 128);
			p.rect(.544, .54, .016, .13, "#d8d8d2", 128);
			p.rect(0, .92, 1, .08, "#5e5e5a", 128);
			break;
		case TexLayer.IND:
		case TexLayer.IND_GATE:
			p.base(218, 222, 226, .05, .06, .06, 255);
			for (let i = 0; i < 24; i++) p.shade(i / 24, 0, .5 / 24, 1, .12);
			p.rect(0, .1, 1, .15, "#3e444a", 128);
			for (let i = 0; i < 4; i++) p.glass(.01 + i * .25, .115, .23, .12);
			p.rect(0, .88, 1, .12, "#7d7d78", 128);
			if (layer === TexLayer.IND_GATE) {
				p.rect(.1, .28, .8, .72, "#8b949c", 128);
				for (let i = 0; i < 11; i++) p.shade(.1, .28 + i * .064, .8, .014, .28);
			}
			break;
		case TexLayer.BRICK:
			paintBrick(p, photos);
			break;
		case TexLayer.BRICK_WIN:
			paintBrick(p, photos);
			p.rect(.25, .18, .5, .045, "#dfd9cc", 128);
			p.win(.28, .23, .44, .42, 2);
			break;
		case TexLayer.GARAGE:
			paintPlaster();
			p.shade(.08, .24, .84, .76, .22);
			p.rect(.1, .26, .8, .74, "#b8bdc2", 128);
			for (let i = 0; i < 9; i++) p.shade(.1, .26 + i * .08, .8, .012, .32);
			break;
		case TexLayer.WOOD:
			p.base(140, 100, 64, .14, .13, .1, 128);
			for (let i = 0; i < 10; i++) {
				p.shade(i / 10, 0, .1, 1, hashNoise(i, 77) * .18);
				p.shade(i / 10, 0, .01, 1, .45);
			}
			break;
		case TexLayer.CIVIC_WIN:
			paintPlaster();
			p.win(.09, .19, .82, .5, 4);
			break;
		case TexLayer.CHURCH_WIN:
			paintPlaster();
			paintChurchWin(p);
			break;
		case TexLayer.CONCRETE:
			if (photos?.asphalt) p.photoTiled(photos.asphalt, 2, 128, 1.56, .55);
			else p.base(178, 176, 170, .12, .1, .08, 128);
			break;
		case TexLayer.ROOF_TILE:
			if (photos?.roof) p.photoTiled(photos.roof, 2, 166, 1.14, 0);
			else {
				p.base(218, 212, 206, .11, .1, .08, 255);
				for (let i = 0; i < 8; i++) {
					p.shade(0, i / 8 + .085, 1, .04, .42);
					p.tone(0, i / 8, 1, .018, "rgba(255,255,255,0.18)");
					for (let j = 0; j < 10; j++) {
						const u = (j + i % 2 * .5) / 10;
						p.shade(u, i / 8, .012, 1 / 8, .34);
						p.tone(u + .014, i / 8 + .012, .012, 1 / 8 - .03, "rgba(255,255,255,0.12)");
						p.shade(u, i / 8, .1, 1 / 8, hashNoise(i, j, 3) * .16);
					}
				}
			}
			break;
		case TexLayer.ROOF_FLAT:
			if (photos?.asphalt) p.photoTiled(photos.asphalt, 2, 128, .96, .18);
			else p.base(82, 85, 90, .24, .16, .12, 128);
			p.shade(0, .5, 1, .012, .34);
			p.shade(.5, 0, .012, 1, .34);
			p.tone(0, .512, 1, .008, "rgba(255,255,255,0.1)");
			break;
		case TexLayer.ROOF_SHEET:
			p.base(210, 214, 218, .07, .06, .06, 255);
			for (let i = 0; i < 8; i++) {
				p.shade(i / 8, 0, .018, 1, .38);
				p.tone(i / 8 + .018, 0, .014, 1, "rgba(255,255,255,0.42)");
			}
			break;
		case TexLayer.ASPHALT:
			paintAsphalt();
			break;
		case TexLayer.ASPHALT_C:
			paintAsphalt();
			p.rect(.485, .24, .03, .52, stripeCol, 128);
			break;
		case TexLayer.ASPHALT_E:
			paintAsphalt();
			p.rect(.486, .24, .028, .52, stripeCol, 128);
			p.rect(.035, 0, .024, 1, stripeCol, 128);
			p.rect(.941, 0, .024, 1, stripeCol, 128);
			break;
		case TexLayer.PAVING:
			p.base(172, 168, 160, .16, .11, .09, 255);
			if (photos?.asphalt) p.photoOverlay(photos.asphalt, 2, .28, "soft-light");
			for (let i = 0; i < 10; i++) {
				p.tone(0, i / 10, 1, .011, "rgba(54, 58, 42, 0.38)");
				p.tone(0, i / 10 + .011, 1, .007, "rgba(255,255,255,0.12)");
				for (let j = 0; j < 10; j++) {
					const u = (j + i % 2 * .5) / 10;
					p.tone(u, i / 10, .01, .1, "rgba(54, 58, 42, 0.32)");
					p.tone(u + .01, i / 10 + .01, .007, .08, "rgba(255,255,255,0.09)");
					p.shade(u + .01, i / 10 + .01, .085, .085, hashNoise(i, j, 13) * .13);
				}
			}
			break;
		case TexLayer.DIRT:
			p.base(124, 106, 78, .24, .18, .14, 128);
			if (photos?.asphalt) p.photoOverlay(photos.asphalt, 2, .3, "soft-light");
			p.shade(.18, 0, .17, 1, .18);
			p.shade(.65, 0, .17, 1, .18);
			if (photos?.grass) {
				const s = p.size;
				p.c.save();
				p.c.globalAlpha = .82;
				p.c.drawImage(photos.grass, 0, 0, photos.grass.width * .2, photos.grass.height, 0, 0, s * .11, s);
				p.c.drawImage(photos.grass, photos.grass.width * .4, 0, photos.grass.width * .2, photos.grass.height, s * .41, 0, s * .18, s);
				p.c.drawImage(photos.grass, photos.grass.width * .8, 0, photos.grass.width * .2, photos.grass.height, s * .89, 0, s * .11, s);
				p.c.restore();
			} else {
				p.tone(.41, 0, .18, 1, "rgba(72, 114, 46, 0.68)");
				p.tone(0, 0, .1, 1, "rgba(68, 110, 44, 0.72)");
				p.tone(.9, 0, .1, 1, "rgba(68, 110, 44, 0.72)");
			}
			break;
		case TexLayer.GRAVEL:
			if (photos?.asphalt) p.photoTiled(photos.asphalt, 2, 128, 1.38, .12);
			else p.base(142, 138, 126, .42, .16, .12, 128);
			p.tone(0, 0, .11, 1, "rgba(74, 108, 48, 0.28)");
			p.tone(.89, 0, .11, 1, "rgba(74, 108, 48, 0.28)");
			break;
		case TexLayer.ZEBRA:
			paintAsphalt();
			for (let i = 0; i < 6; i++) {
				p.rect((2 * i + .5) / 12, .08, 1 / 12, .84, "#f0ede4", 128);
				p.shade((2 * i + .5) / 12, .25, 1 / 12, .18, .08);
				p.shade((2 * i + .5) / 12, .6, 1 / 12, .18, .08);
			}
			break;
		case TexLayer.RAIL:
			p.base(98, 92, 84, .38, .15, .1, 128);
			for (let i = 0; i < 4; i++) {
				p.rect(.1, i / 4 + .06, .8, .12, "#4a3a2c", 128);
				p.shade(.1, i / 4 + .16, .8, .025, .38);
			}
			p.rect(.275, 0, .028, 1, "#a9aeb3", 128);
			p.rect(.697, 0, .028, 1, "#a9aeb3", 128);
			break;
		case TexLayer.CYCLE:
			p.base(114, 66, 56, .22, .12, .08, 128);
			break;
		case TexLayer.PLANKS:
			p.base(142, 110, 76, .14, .11, .09, 128);
			for (let i = 0; i < 10; i++) p.shade(0, i / 10, 1, .015, .45);
			break;
		case TexLayer.PARKING:
			paintAsphalt();
			p.rect(0, 0, 1, .04, stripeCol, 128);
			break;
		case TexLayer.STEPS:
			p.base(152, 150, 144, .1, .08, .07, 128);
			for (let i = 0; i < 8; i++) p.shade(0, i / 8, 1, .04, .42);
			break;
		case TexLayer.FENCE_WOOD:
			p.base(116, 80, 50, .12, .09, .07, 128);
			for (let i = 0; i < 5; i++) {
				p.rect(.12, .08 + i * .135, .88, .105, i % 2 ? "#7b5233" : "#875a38", 128);
				p.shade(.12, .17 + i * .135, .88, .018, .36);
			}
			p.rect(0, .76, 1, .24, "#9a9890", 128);
			p.shade(0, .76, 1, .03, .3);
			p.rect(0, .02, .13, .98, "#8c422f", 128);
			p.rect(0, 0, .145, .045, "#6b6a65", 128);
			break;
		case TexLayer.FENCE_METAL:
			p.base(54, 58, 64, .07, .05, .04, 128);
			for (let i = 0; i < 10; i++) {
				p.rect(.13 + i * .086, .08, .048, .68, "#2e333a", 128);
				p.shade(.13 + i * .086 + .048, .08, .038, .68, .32);
			}
			p.rect(.12, .14, .88, .04, "#24282e", 128);
			p.rect(.12, .68, .88, .04, "#24282e", 128);
			p.rect(0, .75, 1, .25, "#a4a29a", 128);
			p.rect(0, .02, .13, .98, "#9c9a92", 128);
			p.rect(0, 0, .145, .045, "#4a4e54", 128);
			break;
		case TexLayer.BALLAST:
			p.base(118, 112, 104, .38, .22, .18, 128);
			break;
		case TexLayer.FENCE_SLAT:
			p.base(38, 42, 46, .08, .05, .04, 128);
			for (let i = 0; i < 9; i++) {
				p.rect(.12, .08 + i * .076, .88, .054, i % 2 === 0 ? "#2a2e34" : "#333840", 128);
				p.shade(.12, .08 + i * .076 + .045, .88, .009, .42);
			}
			p.rect(0, .76, 1, .24, "#9c9a92", 128);
			p.shade(0, .76, 1, .025, .35);
			p.rect(0, .02, .13, .98, "#26282d", 128);
			p.rect(0, 0, .145, .045, "#1e2024", 128);
			break;
		case TexLayer.FENCE_STONE:
			p.base(140, 134, 124, .24, .16, .12, 128);
			for (let row = 0; row < 6; row++) {
				const ry = .08 + row * .145;
				p.shade(0, ry, 1, .015, .48);
				for (let col = 0; col < 4; col++) {
					const shift = row % 2 * .12;
					p.shade(shift + col * .25, ry, .015, .145, .42);
				}
			}
			p.rect(0, 0, 1, .065, "#b0aca4", 128);
			p.shade(0, .065, 1, .02, .35);
			break;
		case TexLayer.FENCE_HEDGE:
			p.base(46, 78, 38, .28, .22, .16, 128);
			for (let i = 0; i < 40; i++) p.rect(i * 17 % 100 / 100, i * 23 % 100 / 100, .08, .06, i % 2 ? "#3b6230" : "#274420", 128);
			p.shade(0, .85, 1, .15, .55);
			p.shade(0, 0, 1, .06, .25);
	}
}
function loadHtmlImage(src) {
	return new Promise((resolve) => {
		const img = new Image();
		img.decoding = "async";
		img.onload = () => resolve(img);
		img.onerror = () => resolve(null);
		img.src = src;
	});
}
var PHOTO_LAYERS_TO_UPGRADE = [
	TexLayer.PLASTER,
	TexLayer.H_WIN,
	TexLayer.H_DOOR,
	TexLayer.B_WIN,
	TexLayer.SHOP,
	TexLayer.SHOP_DOOR,
	TexLayer.BRICK,
	TexLayer.BRICK_WIN,
	TexLayer.GARAGE,
	TexLayer.CIVIC_WIN,
	TexLayer.CHURCH_WIN,
	TexLayer.CONCRETE,
	TexLayer.ROOF_TILE,
	TexLayer.ROOF_FLAT,
	TexLayer.ASPHALT,
	TexLayer.ASPHALT_C,
	TexLayer.ASPHALT_E,
	TexLayer.PAVING,
	TexLayer.DIRT,
	TexLayer.GRAVEL,
	TexLayer.ZEBRA,
	TexLayer.PARKING
];
function buildFacadeTextureArray(size, anisotropy) {
	const painter = new AtlasPainter(size);
	const data = new Uint8Array(size * size * 4 * TexLayer.COUNT);
	for (let i = 0; i < TexLayer.COUNT; i++) {
		paintLayer(painter, i);
		painter.pack(data, i);
	}
	const tex = new DataArrayTexture(data, size, size, TexLayer.COUNT);
	tex.format = RGBAFormat;
	tex.type = UnsignedByteType;
	tex.colorSpace = SRGBColorSpace;
	tex.wrapS = tex.wrapT = RepeatWrapping;
	tex.minFilter = LinearMipmapLinearFilter;
	tex.magFilter = LinearFilter;
	tex.generateMipmaps = true;
	tex.anisotropy = anisotropy;
	tex.needsUpdate = true;
	let disposed = false;
	const origDispose = tex.dispose.bind(tex);
	tex.dispose = () => {
		disposed = true;
		origDispose();
	};
	Promise.all([
		loadHtmlImage(tex_asphalt_road_1796678361688_default),
		loadHtmlImage(tex_brick_facade_1796678363207_default),
		loadHtmlImage(tex_roof_tiles_1796678364284_default),
		loadHtmlImage(tex_meadow_grass_1796678366056_default)
	]).then(([asphalt, brick, roof, grass]) => {
		if (disposed || !asphalt && !brick && !roof && !grass) return;
		const photos = {
			asphalt: asphalt ?? void 0,
			brick: brick ?? void 0,
			roof: roof ?? void 0,
			grass: grass ?? void 0
		};
		const upPainter = new AtlasPainter(size);
		for (const layer of PHOTO_LAYERS_TO_UPGRADE) {
			paintLayer(upPainter, layer, photos);
			upPainter.pack(data, layer);
		}
		tex.needsUpdate = true;
	});
	return tex;
}
function createPhotoGrassTexture(anisotropy) {
	const readyUniform = { value: 0 };
	const fallbackData = new Uint8Array([
		92,
		138,
		62,
		255
	]);
	const placeholder = new DataTexture(fallbackData, 1, 1, RGBAFormat);
	placeholder.colorSpace = SRGBColorSpace;
	placeholder.needsUpdate = true;
	const tex = new Texture();
	tex.image = placeholder.image;
	tex.colorSpace = SRGBColorSpace;
	tex.wrapS = tex.wrapT = RepeatWrapping;
	tex.minFilter = LinearMipmapLinearFilter;
	tex.magFilter = LinearFilter;
	tex.generateMipmaps = true;
	tex.anisotropy = anisotropy;
	tex.needsUpdate = true;
	let disposed = false;
	loadHtmlImage(tex_meadow_grass_1796678366056_default).then((img) => {
		if (disposed || !img) return;
		const dim = 512;
		const cv = document.createElement("canvas");
		cv.width = cv.height = dim;
		const ctx = cv.getContext("2d");
		if (!ctx) return;
		ctx.filter = "brightness(116%) saturate(112%)";
		ctx.drawImage(img, 0, 0, dim, dim);
		tex.image = cv;
		tex.needsUpdate = true;
		readyUniform.value = 1;
	});
	return {
		texture: tex,
		readyUniform,
		dispose: () => {
			disposed = true;
			tex.dispose();
			placeholder.dispose();
		}
	};
}
function buildTerrainDetailTexture() {
	const size = 512;
	const n1 = tileNoise(size, 176, 11);
	const n2 = tileNoise(size, 42, 12);
	const n3 = tileNoise(size, 11, 13);
	const n4 = tileNoise(size, 256, 17);
	const data = new Uint8Array(size * size * 4);
	for (let i = 0; i < size * size; i++) {
		data[i * 4] = n1[i] * 255;
		data[i * 4 + 1] = n2[i] * 255;
		data[i * 4 + 2] = n3[i] * 255;
		data[i * 4 + 3] = n4[i] * 255;
	}
	const tex = new DataTexture(data, size, size, RGBAFormat);
	tex.wrapS = tex.wrapT = RepeatWrapping;
	tex.minFilter = LinearMipmapLinearFilter;
	tex.magFilter = LinearFilter;
	tex.generateMipmaps = true;
	tex.needsUpdate = true;
	return tex;
}
function buildEntityTextures(anisotropy) {
	const fabC = document.createElement("canvas");
	fabC.width = fabC.height = 256;
	const fabCtx = fabC.getContext("2d");
	fabCtx.fillStyle = "#d4d7cf";
	fabCtx.fillRect(0, 0, 256, 256);
	const fabBC = document.createElement("canvas");
	fabBC.width = fabBC.height = 256;
	const fabBCtx = fabBC.getContext("2d");
	fabBCtx.fillStyle = "#808080";
	fabBCtx.fillRect(0, 0, 256, 256);
	for (let y = 0; y < 256; y += 2) {
		const rip = y % 16 === 0;
		fabCtx.fillStyle = rip ? "rgba(0,0,0,0.14)" : y % 4 === 0 ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.09)";
		fabCtx.fillRect(0, y, 256, 1);
		fabBCtx.fillStyle = rip ? "#b8b8b8" : y % 4 === 0 ? "#a8a8a8" : "#585858";
		fabBCtx.fillRect(0, y, 256, 1);
	}
	for (let x = 0; x < 256; x += 2) {
		const rip = x % 16 === 0;
		fabCtx.fillStyle = rip ? "rgba(0,0,0,0.12)" : x % 4 === 0 ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.08)";
		fabCtx.fillRect(x, 0, 1, 256);
		fabBCtx.fillStyle = rip ? "rgba(230,230,230,0.5)" : x % 4 === 0 ? "rgba(220,220,220,0.35)" : "rgba(40,40,40,0.35)";
		fabBCtx.fillRect(x, 0, 1, 256);
	}
	for (let i = 0; i < 1600; i++) {
		const px = hashNoise(i, 21) * 256;
		const py = hashNoise(i, 22) * 256;
		fabCtx.fillStyle = hashNoise(i, 19) > .5 ? "rgba(255,255,255,0.09)" : "rgba(0,0,0,0.12)";
		fabCtx.fillRect(px, py, 3, 3);
		fabBCtx.fillStyle = hashNoise(i, 19) > .5 ? "rgba(235,235,235,0.24)" : "rgba(25,25,25,0.24)";
		fabBCtx.fillRect(px, py, 2, 2);
	}
	const fabricMap = new CanvasTexture(fabC);
	fabricMap.colorSpace = SRGBColorSpace;
	fabricMap.wrapS = fabricMap.wrapT = RepeatWrapping;
	fabricMap.repeat.set(3, 3);
	fabricMap.anisotropy = anisotropy;
	const fabricBumpMap = new CanvasTexture(fabBC);
	fabricBumpMap.colorSpace = "";
	fabricBumpMap.wrapS = fabricBumpMap.wrapT = RepeatWrapping;
	fabricBumpMap.repeat.set(4, 4);
	fabricBumpMap.anisotropy = anisotropy;
	const lthC = document.createElement("canvas");
	lthC.width = lthC.height = 128;
	const lthCtx = lthC.getContext("2d");
	lthCtx.fillStyle = "#d2c9be";
	lthCtx.fillRect(0, 0, 128, 128);
	const lthBC = document.createElement("canvas");
	lthBC.width = lthBC.height = 128;
	const lthBCtx = lthBC.getContext("2d");
	lthBCtx.fillStyle = "#808080";
	lthBCtx.fillRect(0, 0, 128, 128);
	for (let i = 0; i < 1400; i++) {
		const px = hashNoise(i, 31) * 128;
		const py = hashNoise(i, 32) * 128;
		const r = 1 + hashNoise(i, 33) * 2.2;
		const bright = hashNoise(i, 34) > .5;
		lthCtx.fillStyle = bright ? "rgba(255,250,242,0.12)" : "rgba(25,18,14,0.14)";
		lthCtx.fillRect(px, py, r, r);
		lthBCtx.fillStyle = bright ? "rgba(235,235,235,0.34)" : "rgba(30,30,30,0.36)";
		lthBCtx.fillRect(px, py, r, r);
	}
	const leatherMap = new CanvasTexture(lthC);
	leatherMap.colorSpace = SRGBColorSpace;
	leatherMap.wrapS = leatherMap.wrapT = RepeatWrapping;
	leatherMap.repeat.set(2, 2);
	leatherMap.anisotropy = anisotropy;
	const leatherBumpMap = new CanvasTexture(lthBC);
	leatherBumpMap.colorSpace = "";
	leatherBumpMap.wrapS = leatherBumpMap.wrapT = RepeatWrapping;
	leatherBumpMap.repeat.set(3, 3);
	leatherBumpMap.anisotropy = anisotropy;
	const tireC = document.createElement("canvas");
	tireC.width = tireC.height = 256;
	const tireCtx = tireC.getContext("2d");
	tireCtx.fillStyle = "#292622";
	tireCtx.fillRect(0, 0, 256, 256);
	tireCtx.fillStyle = "#141311";
	const tireBC = document.createElement("canvas");
	tireBC.width = tireBC.height = 256;
	const tireBCtx = tireBC.getContext("2d");
	tireBCtx.fillStyle = "#d4d4d4";
	tireBCtx.fillRect(0, 0, 256, 256);
	tireBCtx.fillStyle = "#262626";
	for (let y = 0; y < 256; y += 20) {
		tireCtx.fillRect(14, y, 96, 9);
		tireCtx.fillRect(146, y + 10, 96, 9);
		tireCtx.fillRect(118, y + 4, 20, 6);
		tireBCtx.fillRect(14, y, 96, 9);
		tireBCtx.fillRect(146, y + 10, 96, 9);
		tireBCtx.fillRect(118, y + 4, 20, 6);
	}
	for (let i = 0; i < 920; i++) {
		const px = hashNoise(i, 83) * 256;
		const py = hashNoise(i, 84) * 256;
		const sz = 1.5 + hashNoise(i, 85) * 4.5;
		tireCtx.fillStyle = hashNoise(i, 86) > .36 ? "rgba(98, 82, 58, 0.28)" : "rgba(18, 16, 14, 0.26)";
		tireCtx.fillRect(px, py, sz, sz);
	}
	const tireMap = new CanvasTexture(tireC);
	tireMap.colorSpace = SRGBColorSpace;
	tireMap.wrapS = tireMap.wrapT = RepeatWrapping;
	tireMap.repeat.set(4, 1);
	tireMap.anisotropy = anisotropy;
	const tireBumpMap = new CanvasTexture(tireBC);
	tireBumpMap.colorSpace = "";
	tireBumpMap.wrapS = tireBumpMap.wrapT = RepeatWrapping;
	tireBumpMap.repeat.set(4, 1);
	tireBumpMap.anisotropy = anisotropy;
	const shadC = document.createElement("canvas");
	shadC.width = shadC.height = 256;
	const shadCtx = shadC.getContext("2d");
	const rad = shadCtx.createRadialGradient(128, 128, 12, 128, 128, 124);
	rad.addColorStop(0, "rgba(6, 8, 9, 0.90)");
	rad.addColorStop(.52, "rgba(6, 8, 9, 0.48)");
	rad.addColorStop(1, "rgba(6, 8, 9, 0.0)");
	shadCtx.fillStyle = rad;
	shadCtx.fillRect(0, 0, 256, 256);
	const contactShadowMap = new CanvasTexture(shadC);
	contactShadowMap.colorSpace = SRGBColorSpace;
	const skinC = document.createElement("canvas");
	skinC.width = skinC.height = 256;
	const skinCtx = skinC.getContext("2d");
	skinCtx.fillStyle = "#d8a68a";
	skinCtx.fillRect(0, 0, 256, 256);
	const skinBC = document.createElement("canvas");
	skinBC.width = skinBC.height = 256;
	const skinBCtx = skinBC.getContext("2d");
	skinBCtx.fillStyle = "#848484";
	skinBCtx.fillRect(0, 0, 256, 256);
	const skinRC = document.createElement("canvas");
	skinRC.width = skinRC.height = 256;
	const skinRCtx = skinRC.getContext("2d");
	skinRCtx.fillStyle = "#929292";
	skinRCtx.fillRect(0, 0, 256, 256);
	for (let i = 0; i < 240; i++) {
		const px = hashNoise(i, 41) * 256;
		const py = hashNoise(i, 42) * 256;
		const radM = 6 + hashNoise(i, 43) * 16;
		const warm = hashNoise(i, 44) > .45;
		skinCtx.fillStyle = warm ? "rgba(196, 102, 82, 0.05)" : "rgba(235, 198, 166, 0.05)";
		skinCtx.beginPath();
		skinCtx.arc(px, py, radM, 0, Math.PI * 2);
		skinCtx.fill();
		skinRCtx.fillStyle = warm ? "rgba(95, 95, 95, 0.12)" : "rgba(165, 165, 165, 0.1)";
		skinRCtx.beginPath();
		skinRCtx.arc(px, py, radM * .7, 0, Math.PI * 2);
		skinRCtx.fill();
	}
	for (let i = 0; i < 4200; i++) {
		const px = hashNoise(i, 51) * 256;
		const py = hashNoise(i, 52) * 256;
		const r = .7 + hashNoise(i, 53) * 1.1;
		skinCtx.fillStyle = hashNoise(i, 54) > .3 ? "rgba(155, 96, 76, 0.09)" : "rgba(255, 236, 222, 0.06)";
		skinCtx.fillRect(px, py, r, r);
		skinBCtx.fillStyle = hashNoise(i, 54) > .35 ? "rgba(38, 38, 38, 0.46)" : "rgba(218, 218, 218, 0.25)";
		skinBCtx.fillRect(px, py, r, r);
		skinRCtx.fillStyle = hashNoise(i, 55) > .4 ? "rgba(188, 188, 188, 0.3)" : "rgba(105, 105, 105, 0.22)";
		skinRCtx.fillRect(px, py, r, r);
	}
	const skinMap = new CanvasTexture(skinC);
	skinMap.colorSpace = SRGBColorSpace;
	skinMap.wrapS = skinMap.wrapT = RepeatWrapping;
	skinMap.repeat.set(2, 2);
	skinMap.anisotropy = anisotropy;
	const skinBumpMap = new CanvasTexture(skinBC);
	skinBumpMap.colorSpace = "";
	skinBumpMap.wrapS = skinBumpMap.wrapT = RepeatWrapping;
	skinBumpMap.repeat.set(3, 3);
	skinBumpMap.anisotropy = anisotropy;
	const skinRoughnessMap = new CanvasTexture(skinRC);
	skinRoughnessMap.colorSpace = "";
	skinRoughnessMap.wrapS = skinRoughnessMap.wrapT = RepeatWrapping;
	skinRoughnessMap.repeat.set(3, 3);
	skinRoughnessMap.anisotropy = anisotropy;
	const irisC = document.createElement("canvas");
	irisC.width = irisC.height = 256;
	const iCtx = irisC.getContext("2d");
	iCtx.fillStyle = "#ece9e4";
	iCtx.fillRect(0, 0, 256, 256);
	for (let i = 0; i < 42; i++) {
		const ang = hashNoise(i, 61) * Math.PI * 2;
		const dist = 76 + hashNoise(i, 62) * 44;
		iCtx.strokeStyle = "rgba(182, 74, 72, 0.16)";
		iCtx.lineWidth = .8;
		iCtx.beginPath();
		iCtx.moveTo(128 + Math.cos(ang) * dist, 128 + Math.sin(ang) * dist);
		iCtx.lineTo(128 + Math.cos(ang + .12) * (dist - 16), 128 + Math.sin(ang + .12) * (dist - 16));
		iCtx.stroke();
	}
	const irisGrad = iCtx.createRadialGradient(128, 128, 12, 128, 128, 52);
	irisGrad.addColorStop(0, "#0a0c10");
	irisGrad.addColorStop(.28, "#0b0d12");
	irisGrad.addColorStop(.32, "#7d633e");
	irisGrad.addColorStop(.55, "#4c6d75");
	irisGrad.addColorStop(.88, "#28414b");
	irisGrad.addColorStop(1, "#1a272e");
	iCtx.fillStyle = irisGrad;
	iCtx.beginPath();
	iCtx.arc(128, 128, 52, 0, Math.PI * 2);
	iCtx.fill();
	for (let i = 0; i < 90; i++) {
		const ang = i / 90 * Math.PI * 2;
		iCtx.strokeStyle = i % 2 === 0 ? "rgba(175, 205, 196, 0.28)" : "rgba(42, 60, 58, 0.35)";
		iCtx.lineWidth = 1.1;
		iCtx.beginPath();
		iCtx.moveTo(128 + Math.cos(ang) * 18, 128 + Math.sin(ang) * 18);
		iCtx.lineTo(128 + Math.cos(ang) * 48, 128 + Math.sin(ang) * 48);
		iCtx.stroke();
	}
	iCtx.fillStyle = "#07080a";
	iCtx.beginPath();
	iCtx.arc(128, 128, 15, 0, Math.PI * 2);
	iCtx.fill();
	const irisMap = new CanvasTexture(irisC);
	irisMap.colorSpace = SRGBColorSpace;
	irisMap.anisotropy = anisotropy;
	const hairC = document.createElement("canvas");
	hairC.width = hairC.height = 256;
	const hCtx = hairC.getContext("2d");
	hCtx.fillStyle = "#2c2019";
	hCtx.fillRect(0, 0, 256, 256);
	const hairAC = document.createElement("canvas");
	hairAC.width = hairAC.height = 256;
	const haCtx = hairAC.getContext("2d");
	haCtx.fillStyle = "#000000";
	haCtx.fillRect(0, 0, 256, 256);
	for (let i = 0; i < 220; i++) {
		const x = hashNoise(i, 71) * 256;
		const w = 1.1 + hashNoise(i, 72) * 2.1;
		const len = 170 + hashNoise(i, 73) * 86;
		const shade = hashNoise(i, 74);
		hCtx.fillStyle = shade > .65 ? "#4c382a" : shade > .25 ? "#2f221a" : "#1b1410";
		hCtx.fillRect(x, 0, w, len);
		const alpha = Math.round((.55 + .45 * hashNoise(i, 75)) * 255);
		haCtx.fillStyle = `rgb(${alpha},${alpha},${alpha})`;
		haCtx.fillRect(x, 0, w, len);
	}
	const hairStrandMap = new CanvasTexture(hairC);
	hairStrandMap.colorSpace = SRGBColorSpace;
	hairStrandMap.wrapS = RepeatWrapping;
	hairStrandMap.wrapT = ClampToEdgeWrapping;
	hairStrandMap.anisotropy = anisotropy;
	const hairAlphaMap = new CanvasTexture(hairAC);
	hairAlphaMap.colorSpace = "";
	hairAlphaMap.wrapS = RepeatWrapping;
	hairAlphaMap.wrapT = ClampToEdgeWrapping;
	hairAlphaMap.anisotropy = anisotropy;
	const phC = document.createElement("canvas");
	phC.width = 512;
	phC.height = 256;
	const phCtx = phC.getContext("2d");
	const phGrad = phCtx.createLinearGradient(0, 0, 0, 256);
	phGrad.addColorStop(0, "#dadde2");
	phGrad.addColorStop(1, "#c7ccd4");
	phCtx.fillStyle = phGrad;
	phCtx.fillRect(0, 0, 512, 256);
	const blueGrad = phCtx.createLinearGradient(0, 0, 0, 256);
	blueGrad.addColorStop(0, "#2c65b8");
	blueGrad.addColorStop(.55, "#1d4d98");
	blueGrad.addColorStop(1, "#143974");
	phCtx.fillStyle = blueGrad;
	phCtx.beginPath();
	phCtx.moveTo(0, 0);
	phCtx.lineTo(54, 0);
	phCtx.lineTo(138, 198);
	phCtx.lineTo(374, 198);
	phCtx.lineTo(458, 0);
	phCtx.lineTo(512, 0);
	phCtx.lineTo(512, 256);
	phCtx.lineTo(0, 256);
	phCtx.closePath();
	phCtx.fill();
	phCtx.fillStyle = "#d4d8de";
	phCtx.beginPath();
	phCtx.moveTo(46, 0);
	phCtx.lineTo(466, 0);
	phCtx.lineTo(382, 186);
	phCtx.lineTo(130, 186);
	phCtx.closePath();
	phCtx.fill();
	phCtx.fillStyle = "#e4e7ec";
	phCtx.fillRect(0, 188, 512, 8);
	phCtx.fillStyle = "#bcc83e";
	phCtx.fillRect(0, 240, 512, 8);
	phCtx.fillStyle = "#1d4c96";
	phCtx.font = "900 54px \"Inter\", \"Segoe UI\", Arial, sans-serif";
	phCtx.textAlign = "center";
	phCtx.textBaseline = "middle";
	phCtx.fillText("POLICJA", 256, 118);
	const phDust = phCtx.createLinearGradient(0, 195, 0, 256);
	phDust.addColorStop(0, "rgba(72, 62, 48, 0.0)");
	phDust.addColorStop(1, "rgba(62, 52, 38, 0.22)");
	phCtx.fillStyle = phDust;
	phCtx.fillRect(0, 195, 512, 61);
	const policeHoodMap = new CanvasTexture(phC);
	policeHoodMap.colorSpace = SRGBColorSpace;
	policeHoodMap.anisotropy = anisotropy;
	const psC = document.createElement("canvas");
	psC.width = 512;
	psC.height = 96;
	const psCtx = psC.getContext("2d");
	const psGrad = psCtx.createLinearGradient(0, 0, 0, 96);
	psGrad.addColorStop(0, "#2e6ac0");
	psGrad.addColorStop(.5, "#1d4d98");
	psGrad.addColorStop(1, "#143872");
	psCtx.fillStyle = psGrad;
	psCtx.fillRect(0, 0, 512, 96);
	psCtx.fillStyle = "#dce0e6";
	psCtx.fillRect(0, 0, 512, 7);
	psCtx.fillRect(0, 89, 512, 7);
	psCtx.fillStyle = "#bcc83e";
	psCtx.fillRect(0, 82, 512, 6);
	psCtx.fillStyle = "rgba(255,255,255,0.18)";
	for (let i = 0; i < 3; i++) {
		const ox = 22 + i * 24;
		psCtx.fillRect(ox, 16, 10, 58);
		psCtx.fillRect(480 - ox, 16, 10, 58);
	}
	psCtx.fillStyle = "#eef1f5";
	psCtx.font = "900 50px \"Inter\", \"Segoe UI\", Arial, sans-serif";
	psCtx.textAlign = "center";
	psCtx.textBaseline = "middle";
	psCtx.fillText("POLICJA", 256, 48);
	const policeSideMap = new CanvasTexture(psC);
	policeSideMap.colorSpace = SRGBColorSpace;
	policeSideMap.anisotropy = anisotropy;
	const plC = document.createElement("canvas");
	plC.width = 256;
	plC.height = 64;
	const plCtx = plC.getContext("2d");
	plCtx.fillStyle = "#d3d4ce";
	plCtx.fillRect(0, 0, 256, 64);
	plCtx.strokeStyle = "#1b1d20";
	plCtx.lineWidth = 4;
	plCtx.strokeRect(2, 2, 252, 60);
	plCtx.fillStyle = "#1b438f";
	plCtx.fillRect(4, 4, 28, 56);
	plCtx.strokeStyle = "#d9b53b";
	plCtx.lineWidth = 1.6;
	plCtx.setLineDash([2, 2.6]);
	plCtx.beginPath();
	plCtx.arc(18, 22, 6.5, 0, Math.PI * 2);
	plCtx.stroke();
	plCtx.setLineDash([]);
	plCtx.fillStyle = "#ebedf0";
	plCtx.font = "800 14px \"Inter\", Arial, sans-serif";
	plCtx.textAlign = "center";
	plCtx.textBaseline = "middle";
	plCtx.fillText("PL", 18, 46);
	plCtx.fillStyle = "#191b1f";
	plCtx.font = "900 35px \"Inter\", \"Segoe UI\", Arial, sans-serif";
	plCtx.fillText("KOS 482K", 142, 34);
	const grimeGrad = plCtx.createLinearGradient(0, 18, 0, 64);
	grimeGrad.addColorStop(0, "rgba(66, 54, 40, 0.04)");
	grimeGrad.addColorStop(1, "rgba(54, 42, 28, 0.46)");
	plCtx.fillStyle = grimeGrad;
	plCtx.fillRect(0, 18, 256, 46);
	for (let i = 0; i < 65; i++) {
		plCtx.fillStyle = "rgba(58, 46, 32, 0.25)";
		plCtx.fillRect(hashNoise(i, 95) * 256, 20 + hashNoise(i, 96) * 44, 2 + hashNoise(i, 97) * 5, 2 + hashNoise(i, 98) * 3);
	}
	const plateMap = new CanvasTexture(plC);
	plateMap.colorSpace = SRGBColorSpace;
	plateMap.anisotropy = anisotropy;
	const gdC = document.createElement("canvas");
	gdC.width = gdC.height = 256;
	const gdCtx = gdC.getContext("2d");
	gdCtx.fillStyle = "#9c9c9c";
	gdCtx.fillRect(0, 0, 256, 256);
	const gdRad = gdCtx.createRadialGradient(128, 138, 26, 128, 128, 146);
	gdRad.addColorStop(0, "#303030");
	gdRad.addColorStop(.55, "#4b4b4b");
	gdRad.addColorStop(.82, "#8b8b8b");
	gdRad.addColorStop(1, "#c8c8c8");
	gdCtx.fillStyle = gdRad;
	gdCtx.fillRect(0, 0, 256, 256);
	for (let i = 0; i < 360; i++) {
		const px = hashNoise(i, 91) * 256;
		const py = hashNoise(i, 92) * 256;
		const r = 4 + hashNoise(i, 93) * 18;
		gdCtx.fillStyle = hashNoise(i, 94) > .38 ? "rgba(218,218,218,0.16)" : "rgba(28,28,28,0.14)";
		gdCtx.beginPath();
		gdCtx.arc(px, py, r, 0, Math.PI * 2);
		gdCtx.fill();
	}
	for (let i = 0; i < 48; i++) {
		const sx = hashNoise(i, 101) * 256;
		const sy = hashNoise(i, 102) * 180;
		const sh = 24 + hashNoise(i, 103) * 68;
		gdCtx.fillStyle = "rgba(210,210,210,0.12)";
		gdCtx.fillRect(sx, sy, 1.5 + hashNoise(i, 104) * 2.5, sh);
	}
	const glassDustMap = new CanvasTexture(gdC);
	glassDustMap.colorSpace = "";
	glassDustMap.wrapS = glassDustMap.wrapT = RepeatWrapping;
	glassDustMap.anisotropy = anisotropy;
	return {
		fabricMap,
		fabricBumpMap,
		leatherMap,
		leatherBumpMap,
		tireMap,
		tireBumpMap,
		contactShadowMap,
		skinMap,
		skinBumpMap,
		skinRoughnessMap,
		irisMap,
		hairStrandMap,
		hairAlphaMap,
		policeHoodMap,
		policeSideMap,
		plateMap,
		glassDustMap,
		dispose: () => {
			fabricMap.dispose();
			fabricBumpMap.dispose();
			leatherMap.dispose();
			leatherBumpMap.dispose();
			tireMap.dispose();
			tireBumpMap.dispose();
			contactShadowMap.dispose();
			skinMap.dispose();
			skinBumpMap.dispose();
			skinRoughnessMap.dispose();
			irisMap.dispose();
			hairStrandMap.dispose();
			hairAlphaMap.dispose();
			policeHoodMap.dispose();
			policeSideMap.dispose();
			plateMap.dispose();
			glassDustMap.dispose();
		}
	};
}
export { createPhotoGrassTexture as a, buildTerrainDetailTexture as i, buildEntityTextures as n, createPlayableCharacterRig as o, buildFacadeTextureArray as r, createMachJetPlume as s, TexLayer as t };
