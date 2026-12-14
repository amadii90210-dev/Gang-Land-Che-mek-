import { B as InstancedMesh, L as IcosahedronGeometry, P as Group, Pt as RingGeometry, Rt as ShaderMaterial, Tt as Points, Wt as SphereGeometry, b as CylinderGeometry, ct as MeshBasicMaterial, d as BufferGeometry, ft as MeshPhysicalMaterial, g as Color, l as BoxGeometry, pt as MeshStandardMaterial, rn as Vector3, st as Mesh, u as BufferAttribute, yt as Object3D } from "./three-core-NqyHJwaY.js";
import { s as gaussianRandom } from "./chelmekData-_NQFbWnH.js";
// src/game/chelmekWeapons.ts
var WEAPON_SPECS = [
	{
		id: 0,
		slotKey: "1",
		name: "VIS-100 M1 Chełmek Tactical",
		shortName: "VIS-100",
		caliber: "9×19mm",
		magSize: 15,
		fireInterval: .16,
		reloadTime: 1.3,
		range: 120,
		spreadBase: .004,
		recoil: .45,
		autoFire: false,
		ballistics: "hitscan_drag",
		muzzleSpeed: 365,
		damage: 58,
		noiseRadius: 48,
		casingKind: "brass"
	},
	{
		id: 1,
		slotKey: "2",
		name: "PM-06 Glauberyt Custom CQB",
		shortName: "PM-06",
		caliber: "9×19mm",
		magSize: 25,
		fireInterval: .094,
		reloadTime: 1.55,
		range: 110,
		spreadBase: .011,
		recoil: .28,
		autoFire: true,
		ballistics: "hitscan_drag",
		muzzleSpeed: 340,
		damage: 38,
		noiseRadius: 44,
		perlinRecoil: true,
		casingKind: "brass"
	},
	{
		id: 2,
		slotKey: "3",
		name: "MSBS GROT C16 FB-M2",
		shortName: "GROT C16",
		caliber: "5.56×45mm",
		magSize: 30,
		fireInterval: .086,
		reloadTime: 1.7,
		range: 280,
		spreadBase: .0045,
		recoil: .34,
		autoFire: true,
		ballistics: "hybrid_35m",
		muzzleSpeed: 890,
		damage: 48,
		noiseRadius: 68,
		casingKind: "brass"
	},
	{
		id: 3,
		slotKey: "4",
		name: "Beryl M762 Heavy Assault",
		shortName: "Beryl 762",
		caliber: "7.62×39mm",
		magSize: 30,
		fireInterval: .1,
		reloadTime: 1.85,
		range: 320,
		spreadBase: .006,
		recoil: .48,
		autoFire: true,
		ballistics: "projectile",
		muzzleSpeed: 715,
		damage: 64,
		noiseRadius: 76,
		penetratesWood: true,
		casingKind: "brass"
	},
	{
		id: 4,
		slotKey: "5",
		name: "KS-12 / M590 Breacher",
		shortName: "KS-12",
		caliber: "12/76 GA",
		magSize: 8,
		fireInterval: .65,
		reloadTime: .42,
		range: 75,
		spreadBase: .038,
		recoil: 1.15,
		autoFire: false,
		ballistics: "hitscan_drag",
		muzzleSpeed: 380,
		damage: 24,
		noiseRadius: 72,
		pellets: 8,
		shellByShell: true,
		casingKind: "red12ga"
	},
	{
		id: 5,
		slotKey: "6",
		name: "MSBS GROT 7.62N DMR",
		shortName: "GROT DMR",
		caliber: "7.62×51mm",
		magSize: 10,
		fireInterval: .32,
		reloadTime: 1.9,
		range: 550,
		spreadBase: .0012,
		recoil: .72,
		autoFire: false,
		ballistics: "projectile",
		muzzleSpeed: 840,
		damage: 115,
		noiseRadius: 82,
		hasPiP: true,
		casingKind: "brass"
	},
	{
		id: 6,
		slotKey: "7",
		name: "WKW Wilk / Bor Alex-338",
		shortName: "WKW .338",
		caliber: ".338 LM",
		magSize: 5,
		fireInterval: .45,
		reloadTime: 2.4,
		range: 900,
		spreadBase: 5e-4,
		recoil: 1.35,
		autoFire: false,
		ballistics: "projectile",
		muzzleSpeed: 910,
		damage: 220,
		noiseRadius: 110,
		boltCycleTime: .85,
		coriolisWind: true,
		casingKind: "brass"
	},
	{
		id: 7,
		slotKey: "8",
		name: "UKM-2000P ZMT Support LMG",
		shortName: "UKM-2000",
		caliber: "7.62×51mm",
		magSize: 100,
		fireInterval: .095,
		reloadTime: 3.2,
		range: 420,
		spreadBase: .013,
		recoil: .56,
		autoFire: true,
		ballistics: "projectile",
		muzzleSpeed: 820,
		damage: 58,
		noiseRadius: 88,
		bipodCapable: true,
		casingKind: "brass"
	},
	{
		id: 8,
		slotKey: "9",
		name: "HK MP7A2 Recon Suppressed",
		shortName: "MP7A2 SD",
		caliber: "4.6×30mm",
		magSize: 40,
		fireInterval: .068,
		reloadTime: 1.45,
		range: 135,
		spreadBase: .0065,
		recoil: .19,
		autoFire: true,
		ballistics: "hitscan_drag",
		muzzleSpeed: 320,
		damage: 36,
		noiseRadius: 22,
		suppressed: true,
		casingKind: "brass"
	},
	{
		id: 9,
		slotKey: "0",
		name: "RGP-40 Tactical Launcher",
		shortName: "RGP-40",
		caliber: "40×46mm",
		magSize: 6,
		fireInterval: .68,
		reloadTime: 2.5,
		range: 135,
		spreadBase: .007,
		recoil: 1.25,
		autoFire: false,
		ballistics: "grenade",
		muzzleSpeed: 42,
		damage: 210,
		noiseRadius: 84,
		casingKind: "brass40"
	}
];
var MAT_STEEL = new MeshStandardMaterial({
	color: "#464d56",
	roughness: .3,
	metalness: .86
});
var MAT_DARK = new MeshStandardMaterial({
	color: "#1d2126",
	roughness: .44,
	metalness: .72
});
var MAT_POLY = new MeshStandardMaterial({
	color: "#15181c",
	roughness: .8,
	metalness: .1
});
var MAT_FDE = new MeshStandardMaterial({
	color: "#8f7958",
	roughness: .64,
	metalness: .22
});
var MAT_OLIVE = new MeshStandardMaterial({
	color: "#424e38",
	roughness: .62,
	metalness: .26
});
var MAT_WOOD = new MeshStandardMaterial({
	color: "#6b3e24",
	roughness: .72,
	metalness: .06
});
var MAT_OPTIC = new MeshPhysicalMaterial({
	color: "#0e1b24",
	roughness: .08,
	metalness: .25,
	clearcoat: 1
});
var MAT_BRASS = new MeshStandardMaterial({
	color: "#d49d44",
	roughness: .3,
	metalness: .85
});
function addAnchor(parent, x, y, z) {
	const o = new Object3D();
	o.position.set(x, y, z);
	parent.add(o);
	return o;
}
function createPistolVis100() {
	const g = new Group();
	const grip = new Mesh(new BoxGeometry(.032, .115, .044), MAT_POLY);
	grip.position.set(0, -.048, -.025);
	grip.rotation.x = .26;
	grip.castShadow = true;
	const frame = new Mesh(new BoxGeometry(.03, .028, .175), MAT_POLY);
	frame.position.set(0, .012, .055);
	frame.castShadow = true;
	const slide = new Group();
	slide.position.set(0, .034, .05);
	const slideBody = new Mesh(new BoxGeometry(.031, .032, .19), MAT_DARK);
	slideBody.castShadow = true;
	const rmr = new Mesh(new BoxGeometry(.026, .018, .036), MAT_STEEL);
	rmr.position.set(0, .024, -.045);
	const rmrGlass = new Mesh(new BoxGeometry(.022, .014, .004), MAT_OPTIC);
	rmrGlass.position.set(0, .026, -.032);
	slide.add(slideBody, rmr, rmrGlass);
	const barrel = new Mesh(new CylinderGeometry(.008, .008, .18, 8), MAT_STEEL);
	barrel.rotation.x = Math.PI / 2;
	barrel.position.set(0, .032, .075);
	g.add(grip, frame, slide, barrel);
	return {
		mesh: g,
		muzzle: addAnchor(g, 0, .032, .175),
		leftGrip: addAnchor(g, 0, -.055, -.015),
		ejectionPort: addAnchor(g, .022, .042, .045),
		animPart: slide,
		animType: "slide",
		animRestZ: .05
	};
}
function createSmgPm06() {
	const g = new Group();
	const grip = new Mesh(new BoxGeometry(.034, .11, .042), MAT_POLY);
	grip.position.set(0, -.048, -.02);
	grip.rotation.x = .2;
	const mag = new Mesh(new BoxGeometry(.025, .17, .036), MAT_DARK);
	mag.position.set(0, -.078, -.018);
	mag.rotation.x = .2;
	const body = new Mesh(new BoxGeometry(.046, .058, .25), MAT_DARK);
	body.position.set(0, .024, .06);
	body.castShadow = true;
	const barrel = new Mesh(new CylinderGeometry(.01, .01, .16, 8), MAT_STEEL);
	barrel.rotation.x = Math.PI / 2;
	barrel.position.set(0, .028, .23);
	const stockBar = new Mesh(new BoxGeometry(.024, .02, .17), MAT_STEEL);
	stockBar.position.set(0, .024, -.14);
	const bolt = new Mesh(new BoxGeometry(.024, .014, .03), MAT_BRASS);
	bolt.position.set(.026, .036, .07);
	const foregrip = new Mesh(new CylinderGeometry(.014, .015, .09, 8), MAT_POLY);
	foregrip.position.set(0, -.028, .16);
	g.add(grip, mag, body, barrel, stockBar, bolt, foregrip);
	return {
		mesh: g,
		muzzle: addAnchor(g, 0, .028, .315),
		leftGrip: addAnchor(g, -.01, -.03, .16),
		ejectionPort: addAnchor(g, .028, .034, .07),
		animPart: bolt,
		animType: "slide",
		animRestZ: .07
	};
}
function createRifleGrotC16() {
	const g = new Group();
	const grip = new Mesh(new BoxGeometry(.034, .11, .042), MAT_POLY);
	grip.position.set(0, -.048, -.025);
	grip.rotation.x = .25;
	const upper = new Mesh(new BoxGeometry(.048, .064, .42), MAT_FDE);
	upper.position.set(0, .03, .12);
	upper.castShadow = true;
	const handguard = new Mesh(new BoxGeometry(.046, .056, .26), MAT_DARK);
	handguard.position.set(0, .03, .31);
	const barrel = new Mesh(new CylinderGeometry(.01, .01, .22, 10), MAT_STEEL);
	barrel.rotation.x = Math.PI / 2;
	barrel.position.set(0, .034, .52);
	const mag = new Mesh(new BoxGeometry(.026, .17, .058), MAT_POLY);
	mag.position.set(0, -.075, .11);
	mag.rotation.x = -.15;
	const stock = new Mesh(new BoxGeometry(.038, .088, .22), MAT_FDE);
	stock.position.set(0, .015, -.19);
	const holo = new Mesh(new BoxGeometry(.034, .036, .065), MAT_DARK);
	holo.position.set(0, .08, .1);
	const bolt = new Mesh(new BoxGeometry(.018, .014, .04), MAT_STEEL);
	bolt.position.set(.028, .034, .13);
	g.add(grip, upper, handguard, barrel, mag, stock, holo, bolt);
	return {
		mesh: g,
		muzzle: addAnchor(g, 0, .034, .64),
		leftGrip: addAnchor(g, -.015, .015, .31),
		ejectionPort: addAnchor(g, .03, .034, .14),
		animPart: bolt,
		animType: "slide",
		animRestZ: .13
	};
}
function createRifleBeryl762() {
	const g = new Group();
	const grip = new Mesh(new BoxGeometry(.034, .11, .042), MAT_POLY);
	grip.position.set(0, -.048, -.025);
	grip.rotation.x = .24;
	const receiver = new Mesh(new BoxGeometry(.044, .062, .27), MAT_DARK);
	receiver.position.set(0, .028, .07);
	receiver.castShadow = true;
	const handguard = new Mesh(new BoxGeometry(.042, .052, .22), MAT_WOOD);
	handguard.position.set(0, .026, .29);
	const barrel = new Mesh(new CylinderGeometry(.011, .012, .26, 10), MAT_STEEL);
	barrel.rotation.x = Math.PI / 2;
	barrel.position.set(0, .032, .49);
	const gasTube = new Mesh(new CylinderGeometry(.008, .008, .19, 8), MAT_STEEL);
	gasTube.rotation.x = Math.PI / 2;
	gasTube.position.set(0, .05, .32);
	const mag = new Mesh(new BoxGeometry(.028, .2, .06), MAT_DARK);
	mag.position.set(0, -.088, .12);
	mag.rotation.x = -.32;
	const stock = new Mesh(new BoxGeometry(.036, .084, .23), MAT_POLY);
	stock.position.set(0, .012, -.17);
	stock.rotation.x = -.07;
	const bolt = new Mesh(new BoxGeometry(.026, .012, .035), MAT_STEEL);
	bolt.position.set(.026, .038, .11);
	g.add(grip, receiver, handguard, barrel, gasTube, mag, stock, bolt);
	return {
		mesh: g,
		muzzle: addAnchor(g, 0, .032, .63),
		leftGrip: addAnchor(g, -.015, .014, .3),
		ejectionPort: addAnchor(g, .028, .036, .11),
		animPart: bolt,
		animType: "slide",
		animRestZ: .11
	};
}
function createShotgunKs12() {
	const g = new Group();
	const grip = new Mesh(new BoxGeometry(.038, .115, .048), MAT_POLY);
	grip.position.set(0, -.045, -.03);
	grip.rotation.x = .28;
	const receiver = new Mesh(new BoxGeometry(.048, .068, .24), MAT_DARK);
	receiver.position.set(0, .028, .06);
	receiver.castShadow = true;
	const barrel = new Mesh(new CylinderGeometry(.015, .016, .5, 10), MAT_STEEL);
	barrel.rotation.x = Math.PI / 2;
	barrel.position.set(0, .044, .4);
	const magTube = new Mesh(new CylinderGeometry(.014, .014, .44, 10), MAT_DARK);
	magTube.rotation.x = Math.PI / 2;
	magTube.position.set(0, .015, .37);
	const pump = new Mesh(new BoxGeometry(.046, .046, .17), MAT_POLY);
	pump.position.set(0, .012, .31);
	const stock = new Mesh(new BoxGeometry(.038, .088, .24), MAT_POLY);
	stock.position.set(0, .008, -.17);
	stock.rotation.x = -.1;
	g.add(grip, receiver, barrel, magTube, pump, stock);
	return {
		mesh: g,
		muzzle: addAnchor(g, 0, .044, .66),
		leftGrip: addAnchor(g, -.012, .008, .31),
		ejectionPort: addAnchor(g, .028, .034, .08),
		animPart: pump,
		animType: "pump",
		animRestZ: .31
	};
}
function createDmrGrot762() {
	const g = new Group();
	const grip = new Mesh(new BoxGeometry(.034, .11, .044), MAT_POLY);
	grip.position.set(0, -.048, -.025);
	grip.rotation.x = .24;
	const receiver = new Mesh(new BoxGeometry(.048, .068, .48), MAT_FDE);
	receiver.position.set(0, .03, .16);
	receiver.castShadow = true;
	const barrel = new Mesh(new CylinderGeometry(.011, .012, .34, 10), MAT_STEEL);
	barrel.rotation.x = Math.PI / 2;
	barrel.position.set(0, .034, .56);
	const mag = new Mesh(new BoxGeometry(.03, .13, .068), MAT_DARK);
	mag.position.set(0, -.055, .11);
	const stock = new Mesh(new BoxGeometry(.04, .095, .25), MAT_FDE);
	stock.position.set(0, .016, -.2);
	const scopeBody = new Mesh(new CylinderGeometry(.022, .019, .26, 12), MAT_DARK);
	scopeBody.rotation.x = Math.PI / 2;
	scopeBody.position.set(0, .086, .12);
	const scopeLens = new Mesh(new CylinderGeometry(.02, .02, .01, 12), MAT_OPTIC);
	scopeLens.rotation.x = Math.PI / 2;
	scopeLens.position.set(0, .086, .25);
	const bolt = new Mesh(new BoxGeometry(.022, .012, .045), MAT_STEEL);
	bolt.position.set(.028, .035, .12);
	g.add(grip, receiver, barrel, mag, stock, scopeBody, scopeLens, bolt);
	return {
		mesh: g,
		muzzle: addAnchor(g, 0, .034, .74),
		leftGrip: addAnchor(g, -.014, .012, .34),
		ejectionPort: addAnchor(g, .029, .036, .13),
		animPart: bolt,
		animType: "slide",
		animRestZ: .12
	};
}
function createSniperWkwWilk() {
	const g = new Group();
	const grip = new Mesh(new BoxGeometry(.036, .11, .046), MAT_POLY);
	grip.position.set(0, -.046, -.01);
	grip.rotation.x = .2;
	const chassis = new Mesh(new BoxGeometry(.052, .072, .56), MAT_OLIVE);
	chassis.position.set(0, .026, .04);
	chassis.castShadow = true;
	const barrel = new Mesh(new CylinderGeometry(.014, .016, .62, 12), MAT_STEEL);
	barrel.rotation.x = Math.PI / 2;
	barrel.position.set(0, .042, .58);
	const brake = new Mesh(new BoxGeometry(.036, .028, .075), MAT_DARK);
	brake.position.set(0, .042, .91);
	const mag = new Mesh(new BoxGeometry(.032, .095, .088), MAT_DARK);
	mag.position.set(0, -.042, -.1);
	const scope = new Mesh(new CylinderGeometry(.026, .021, .32, 12), MAT_DARK);
	scope.rotation.x = Math.PI / 2;
	scope.position.set(0, .092, .14);
	const boltHandle = new Group();
	boltHandle.position.set(.03, .042, -.02);
	const boltKnob = new Mesh(new CylinderGeometry(.008, .01, .048, 8), MAT_STEEL);
	boltKnob.rotation.z = Math.PI / 2;
	boltHandle.add(boltKnob);
	g.add(grip, chassis, barrel, brake, mag, scope, boltHandle);
	return {
		mesh: g,
		muzzle: addAnchor(g, 0, .042, .96),
		leftGrip: addAnchor(g, -.016, .01, .28),
		ejectionPort: addAnchor(g, .032, .042, -.01),
		animPart: boltHandle,
		animType: "bolt",
		animRestZ: -.02
	};
}
function createLmgUkm2000() {
	const g = new Group();
	const grip = new Mesh(new BoxGeometry(.038, .115, .046), MAT_POLY);
	grip.position.set(0, -.048, -.025);
	grip.rotation.x = .22;
	const receiver = new Mesh(new BoxGeometry(.068, .084, .38), MAT_DARK);
	receiver.position.set(0, .034, .11);
	receiver.castShadow = true;
	const ammoBox = new Mesh(new BoxGeometry(.086, .135, .12), MAT_OLIVE);
	ammoBox.position.set(.04, -.055, .11);
	const barrel = new Mesh(new CylinderGeometry(.014, .016, .48, 10), MAT_STEEL);
	barrel.rotation.x = Math.PI / 2;
	barrel.position.set(0, .042, .52);
	const carryHandle = new Mesh(new BoxGeometry(.022, .02, .14), MAT_POLY);
	carryHandle.position.set(0, .098, .32);
	const stock = new Mesh(new BoxGeometry(.042, .09, .24), MAT_POLY);
	stock.position.set(0, .018, -.19);
	const bipodLegs = new Group();
	bipodLegs.position.set(0, .005, .52);
	for (const sx of [-1, 1]) {
		const leg = new Mesh(new CylinderGeometry(.006, .006, .24, 6), MAT_STEEL);
		leg.position.set(sx * .028, 0, -.11);
		leg.rotation.x = Math.PI / 2;
		bipodLegs.add(leg);
	}
	const bolt = new Mesh(new BoxGeometry(.024, .015, .04), MAT_STEEL);
	bolt.position.set(.038, .046, .14);
	g.add(grip, receiver, ammoBox, barrel, carryHandle, stock, bipodLegs, bolt);
	return {
		mesh: g,
		muzzle: addAnchor(g, 0, .042, .77),
		leftGrip: addAnchor(g, -.02, .002, .34),
		ejectionPort: addAnchor(g, .04, .038, .15),
		animPart: bolt,
		animType: "slide",
		animRestZ: .14,
		bipodLegs
	};
}
function createMp7Suppressed() {
	const g = new Group();
	const grip = new Mesh(new BoxGeometry(.034, .11, .042), MAT_POLY);
	grip.position.set(0, -.048, -.015);
	grip.rotation.x = .2;
	const mag = new Mesh(new BoxGeometry(.026, .18, .036), MAT_DARK);
	mag.position.set(0, -.088, -.015);
	mag.rotation.x = .2;
	const body = new Mesh(new BoxGeometry(.044, .062, .28), MAT_POLY);
	body.position.set(0, .026, .06);
	body.castShadow = true;
	const suppressor = new Mesh(new CylinderGeometry(.018, .018, .21, 12), MAT_DARK);
	suppressor.rotation.x = Math.PI / 2;
	suppressor.position.set(0, .032, .3);
	const reflex = new Mesh(new BoxGeometry(.028, .026, .05), MAT_DARK);
	reflex.position.set(0, .072, .08);
	const foregrip = new Mesh(new BoxGeometry(.026, .075, .028), MAT_POLY);
	foregrip.position.set(0, -.026, .16);
	const bolt = new Mesh(new BoxGeometry(.02, .012, .03), MAT_STEEL);
	bolt.position.set(.024, .04, .07);
	g.add(grip, mag, body, suppressor, reflex, foregrip, bolt);
	return {
		mesh: g,
		muzzle: addAnchor(g, 0, .032, .415),
		leftGrip: addAnchor(g, -.01, -.026, .16),
		ejectionPort: addAnchor(g, .026, .038, .07),
		animPart: bolt,
		animType: "slide",
		animRestZ: .07
	};
}
function createLauncherRgp40() {
	const g = new Group();
	const grip = new Mesh(new BoxGeometry(.04, .12, .05), MAT_POLY);
	grip.position.set(0, -.05, -.03);
	grip.rotation.x = .22;
	const receiver = new Mesh(new BoxGeometry(.068, .082, .22), MAT_OLIVE);
	receiver.position.set(0, .03, .04);
	receiver.castShadow = true;
	const drum = new Mesh(new CylinderGeometry(.064, .064, .13, 12), MAT_DARK);
	drum.rotation.x = Math.PI / 2;
	drum.position.set(0, .034, .13);
	drum.castShadow = true;
	const barrel = new Mesh(new CylinderGeometry(.034, .034, .32, 14), MAT_DARK);
	barrel.rotation.x = Math.PI / 2;
	barrel.position.set(0, .044, .34);
	barrel.castShadow = true;
	const muzzleRing = new Mesh(new CylinderGeometry(.04, .04, .036, 14), MAT_BRASS);
	muzzleRing.rotation.x = Math.PI / 2;
	muzzleRing.position.set(0, .044, .49);
	const foregrip = new Mesh(new CylinderGeometry(.018, .02, .11, 10), MAT_POLY);
	foregrip.position.set(0, -.035, .29);
	const stock = new Mesh(new BoxGeometry(.042, .075, .22), MAT_OLIVE);
	stock.position.set(0, .016, -.16);
	stock.rotation.x = -.08;
	const sight = new Mesh(new BoxGeometry(.024, .026, .09), MAT_DARK);
	sight.position.set(0, .084, .09);
	g.add(grip, receiver, drum, barrel, muzzleRing, foregrip, stock, sight);
	return {
		mesh: g,
		muzzle: addAnchor(g, 0, .044, .52),
		leftGrip: addAnchor(g, -.01, -.035, .29),
		ejectionPort: addAnchor(g, .04, .034, .13),
		animPart: drum,
		animType: "drum",
		animRestZ: .13
	};
}
function createWeaponPack() {
	const group = new Group();
	const models = [
		createPistolVis100(),
		createSmgPm06(),
		createRifleGrotC16(),
		createRifleBeryl762(),
		createShotgunKs12(),
		createDmrGrot762(),
		createSniperWkwWilk(),
		createLmgUkm2000(),
		createMp7Suppressed(),
		createLauncherRgp40()
	];
	for (const m of models) {
		m.mesh.visible = false;
		group.add(m.mesh);
	}
	models[0].mesh.visible = true;
	const flashMat = new MeshBasicMaterial({
		color: "#ffd77a",
		transparent: true,
		opacity: .92,
		depthWrite: false
	});
	const flashMesh = new Mesh(new SphereGeometry(.075, 8, 6), flashMat);
	flashMesh.scale.set(.9, .9, 2.2);
	flashMesh.visible = false;
	group.add(flashMesh);
	let activeId = 0;
	let flashTimer = 0;
	let cycleTimer = 0;
	let cycleDuration = .12;
	let drumAngle = 0;
	return {
		group,
		setActive: (id) => {
			activeId = id;
			for (let i = 0; i < models.length; i++) models[i].mesh.visible = id === i;
			if (id === null) {
				flashMesh.visible = false;
				flashTimer = 0;
			}
		},
		getMuzzleWorldPos: (out) => {
			models[activeId ?? 0].muzzle.getWorldPosition(out);
			return out;
		},
		getLeftHandGripWorldPos: (out) => {
			models[activeId ?? 0].leftGrip.getWorldPosition(out);
			return out;
		},
		getEjectionWorldPos: (out) => {
			models[activeId ?? 0].ejectionPort.getWorldPosition(out);
			return out;
		},
		setBipod: (deployed) => {
			const legs = models[7].bipodLegs;
			if (!legs) return;
			for (let i = 0; i < legs.children.length; i++) {
				const leg = legs.children[i];
				if (deployed) {
					leg.rotation.x = .12;
					leg.position.set((i === 0 ? -1 : 1) * .09, -.11, 0);
					leg.rotation.z = (i === 0 ? -1 : 1) * .35;
				} else {
					leg.rotation.x = Math.PI / 2;
					leg.position.set((i === 0 ? -1 : 1) * .028, 0, -.11);
					leg.rotation.z = 0;
				}
			}
		},
		triggerFlash: () => {
			const idx = activeId ?? 0;
			const spec = WEAPON_SPECS[idx];
			const m = models[idx].muzzle;
			flashMesh.position.copy(m.position);
			flashMesh.rotation.z = Math.random() * Math.PI * 2;
			const s = spec.suppressed ? .38 : idx === 9 ? 1.55 : idx === 6 || idx === 4 ? 1.45 : .95;
			flashMat.color.set(spec.suppressed ? "#b8d8ff" : "#ffd77a");
			flashMat.opacity = spec.suppressed ? .45 : .92;
			flashMesh.scale.set(s, s, s * 2.1);
			flashMesh.visible = true;
			flashTimer = spec.suppressed ? .028 : .048;
		},
		triggerCycle: (duration) => {
			cycleDuration = Math.max(.05, duration);
			cycleTimer = cycleDuration;
			if (models[activeId ?? 0].animType === "drum") drumAngle += Math.PI / 3;
		},
		stepFlash: (dt) => {
			if (flashTimer > 0) {
				flashTimer -= dt;
				if (flashTimer <= 0) flashMesh.visible = false;
			}
			if (cycleTimer > 0 && activeId !== null) {
				cycleTimer = Math.max(0, cycleTimer - dt);
				const m = models[activeId];
				if (m.animPart) {
					const p = 1 - cycleTimer / cycleDuration;
					const pulse = Math.sin(p * Math.PI);
					if (m.animType === "slide") m.animPart.position.z = (m.animRestZ ?? 0) - pulse * .042;
					else if (m.animType === "pump") m.animPart.position.z = (m.animRestZ ?? 0) - pulse * .075;
					else if (m.animType === "bolt") {
						m.animPart.rotation.z = pulse * .85;
						m.animPart.position.z = (m.animRestZ ?? 0) - Math.max(0, Math.sin(p * Math.PI)) * .055;
					} else if (m.animType === "drum") m.animPart.rotation.z += (drumAngle - m.animPart.rotation.z) * Math.min(1, dt * 14);
				}
			}
		}
	};
}
var _fxMid = new Vector3();
var _fxDir = new Vector3();
var _fxUp = new Vector3(0, 1, 0);
var _shellDummy = new Object3D();
var _shellColBrass = new Color("#d8a646");
var _shellColRed = new Color("#c82820");
var _shellCol40 = new Color("#9a7b38");
var WeaponFxPool = class {
	constructor() {
		this.group = new Group();
		this.tracers = [];
		this.tracerCursor = 0;
		this.bullets = [];
		this.grenades = [];
		this.blasts = [];
		this.blastCursor = 0;
		this.smokePuffs = [];
		this.smokeCursor = 0;
		this.shells = [];
		this.shellCursor = 0;
		this.maxSparks = 112;
		this.sparkPos = new Float32Array(this.maxSparks * 3);
		this.sparkLife = new Float32Array(this.maxSparks);
		this.sparks = [];
		this.sparkCursor = 0;
		this.sparkDirty = false;
		const tracerGeo = new CylinderGeometry(.022, .022, 1, 8);
		for (let i = 0; i < 40; i++) {
			const mat = new MeshBasicMaterial({
				color: "#ffe49e",
				transparent: true,
				opacity: .9,
				depthWrite: false
			});
			const mesh = new Mesh(tracerGeo, mat);
			mesh.visible = false;
			this.group.add(mesh);
			this.tracers.push({
				mesh,
				mat,
				life: 0,
				maxLife: .08
			});
		}
		for (let i = 0; i < 64; i++) this.bullets.push({
			active: false,
			weaponId: 2,
			x: 0,
			y: 0,
			z: 0,
			vx: 0,
			vy: 0,
			vz: 0,
			damage: 0,
			distTraveled: 0,
			maxRange: 300,
			penetratesWood: false,
			coriolisWind: false,
			drag: .001
		});
		const gBodyGeo = new CylinderGeometry(.06, .06, .14, 10);
		const gCapGeo = new SphereGeometry(.06, 10, 8);
		const gBodyMat = new MeshStandardMaterial({
			color: "#37482f",
			roughness: .55,
			metalness: .35
		});
		const gCapMat = new MeshStandardMaterial({
			color: "#eab308",
			roughness: .35,
			metalness: .7
		});
		for (let i = 0; i < 8; i++) {
			const g = new Group();
			const body = new Mesh(gBodyGeo, gBodyMat);
			body.rotation.x = Math.PI / 2;
			body.castShadow = true;
			const cap = new Mesh(gCapGeo, gCapMat);
			cap.position.z = .07;
			g.add(body, cap);
			g.visible = false;
			this.group.add(g);
			this.grenades.push({
				mesh: g,
				active: false,
				x: 0,
				y: 0,
				z: 0,
				vx: 0,
				vy: 0,
				vz: 0,
				life: 0
			});
		}
		const fireGeo = new SphereGeometry(1, 14, 10);
		const ringGeo = new RingGeometry(.68, 1, 24);
		ringGeo.rotateX(-Math.PI / 2);
		for (let i = 0; i < 6; i++) {
			const fireMat = new MeshBasicMaterial({
				color: "#ff8a2b",
				transparent: true,
				opacity: .85,
				depthWrite: false
			});
			const fireMesh = new Mesh(fireGeo, fireMat);
			fireMesh.visible = false;
			const ringMat = new MeshBasicMaterial({
				color: "#ffd28a",
				transparent: true,
				opacity: .75,
				side: 2,
				depthWrite: false
			});
			const ringMesh = new Mesh(ringGeo, ringMat);
			ringMesh.visible = false;
			this.group.add(fireMesh, ringMesh);
			this.blasts.push({
				fireMesh,
				fireMat,
				ringMesh,
				ringMat,
				life: 0,
				maxLife: .45
			});
		}
		const puffGeo = new IcosahedronGeometry(.95, 1);
		for (let i = 0; i < 32; i++) {
			const mat = new MeshStandardMaterial({
				color: "#2b2d30",
				roughness: .96,
				transparent: true,
				opacity: .65,
				depthWrite: false
			});
			const mesh = new Mesh(puffGeo, mat);
			mesh.visible = false;
			this.group.add(mesh);
			this.smokePuffs.push({
				mesh,
				mat,
				vx: 0,
				vy: 0,
				vz: 0,
				life: 0,
				maxLife: 2.2,
				baseScale: 1
			});
		}
		const shellGeo = new CylinderGeometry(.008, .008, .032, 6);
		const shellMat = new MeshStandardMaterial({
			color: "#ffffff",
			roughness: .28,
			metalness: .85
		});
		this.shellInstanced = new InstancedMesh(shellGeo, shellMat, 48);
		this.shellInstanced.frustumCulled = false;
		this.shellInstanced.count = 0;
		for (let i = 0; i < 48; i++) {
			this.shells.push({
				active: false,
				x: 0,
				y: 0,
				z: 0,
				vx: 0,
				vy: 0,
				vz: 0,
				rx: 0,
				ry: 0,
				rz: 0,
				vrx: 0,
				vrz: 0,
				life: 0,
				kind: "brass"
			});
			this.shellInstanced.setColorAt(i, _shellColBrass);
		}
		this.group.add(this.shellInstanced);
		for (let i = 0; i < this.maxSparks; i++) this.sparks.push({
			x: 0,
			y: 0,
			z: 0,
			vx: 0,
			vy: 0,
			vz: 0,
			life: 0
		});
		this.sparkGeo = new BufferGeometry();
		this.sparkGeo.setAttribute("position", new BufferAttribute(this.sparkPos, 3));
		this.sparkGeo.setAttribute("aLife", new BufferAttribute(this.sparkLife, 1));
		const sparkMat = new ShaderMaterial({
			transparent: true,
			depthWrite: false,
			vertexShader: `attribute float aLife; varying float vLife;
void main() {
  vLife = aLife;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = aLife > 0.01 ? clamp(150.0 / max(-mv.z, 1.0), 2.0, 24.0) : 0.0;
  gl_Position = projectionMatrix * mv;
}`,
			fragmentShader: `varying float vLife;
void main() {
  if (vLife <= 0.01) discard;
  float r = length(gl_PointCoord - 0.5);
  if (r > 0.5) discard;
  vec3 col = mix(vec3(1.0, 0.35, 0.08), vec3(1.0, 0.92, 0.55), vLife);
  gl_FragColor = vec4(col, vLife * (1.0 - smoothstep(0.15, 0.5, r)));
}`
		});
		const sparkPts = new Points(this.sparkGeo, sparkMat);
		sparkPts.frustumCulled = false;
		this.group.add(sparkPts);
	}
	spawnTracer(ax, ay, az, bx, by, bz, isHeavy) {
		const item = this.tracers[this.tracerCursor++ % this.tracers.length];
		_fxDir.set(bx - ax, by - ay, bz - az);
		const len = _fxDir.length();
		if (len < .12) return;
		_fxDir.divideScalar(len);
		_fxMid.set((ax + bx) * .5, (ay + by) * .5, (az + bz) * .5);
		item.mesh.position.copy(_fxMid);
		item.mesh.quaternion.setFromUnitVectors(_fxUp, _fxDir);
		item.mesh.scale.set(isHeavy ? 1.45 : .9, len, isHeavy ? 1.45 : .9);
		item.mat.blending = 1;
		item.mat.color.set(isHeavy ? "#ffcf70" : "#fff0b3");
		item.mat.opacity = .92;
		item.maxLife = isHeavy ? .1 : .07;
		item.life = item.maxLife;
		item.mesh.visible = true;
	}
	spawnEnergyBeam(ax, ay, az, bx, by, bz, radiusMul, outerHex, coreHex, lifeSec) {
		_fxDir.set(bx - ax, by - ay, bz - az);
		const len = _fxDir.length();
		if (len < .12) return;
		_fxDir.divideScalar(len);
		_fxMid.set((ax + bx) * .5, (ay + by) * .5, (az + bz) * .5);
		const outer = this.tracers[this.tracerCursor++ % this.tracers.length];
		outer.mesh.position.copy(_fxMid);
		outer.mesh.quaternion.setFromUnitVectors(_fxUp, _fxDir);
		outer.mesh.scale.set(radiusMul * 2.2, len, radiusMul * 2.2);
		outer.mat.blending = 2;
		outer.mat.color.set(outerHex);
		outer.mat.opacity = .82;
		outer.maxLife = lifeSec;
		outer.life = lifeSec;
		outer.mesh.visible = true;
		const core = this.tracers[this.tracerCursor++ % this.tracers.length];
		core.mesh.position.copy(_fxMid);
		core.mesh.quaternion.setFromUnitVectors(_fxUp, _fxDir);
		core.mesh.scale.set(radiusMul * .85, len, radiusMul * .85);
		core.mat.blending = 2;
		core.mat.color.set(coreHex);
		core.mat.opacity = .98;
		core.maxLife = lifeSec * .85;
		core.life = lifeSec * .85;
		core.mesh.visible = true;
	}
	spawnBullet(weaponId, x, y, z, vx, vy, vz, damage, maxRange, penetratesWood, coriolisWind) {
		for (let i = 0; i < this.bullets.length; i++) {
			const b = this.bullets[i];
			if (!b.active) {
				b.active = true;
				b.weaponId = weaponId;
				b.x = x;
				b.y = y;
				b.z = z;
				b.vx = vx;
				b.vy = vy;
				b.vz = vz;
				b.damage = damage;
				b.distTraveled = 0;
				b.maxRange = maxRange;
				b.penetratesWood = penetratesWood;
				b.coriolisWind = coriolisWind;
				b.drag = weaponId === 6 ? 32e-5 : 75e-5;
				return;
			}
		}
	}
	spawnShellCasing(x, y, z, rightX, rightZ, kind) {
		const s = this.shells[this.shellCursor++ % this.shells.length];
		s.active = true;
		s.x = x;
		s.y = y;
		s.z = z;
		const ejectSpd = 1.9 + Math.random() * 1.1;
		s.vx = rightX * ejectSpd + (Math.random() - .5) * .5;
		s.vy = 2.1 + Math.random() * .9;
		s.vz = rightZ * ejectSpd + (Math.random() - .5) * .5;
		s.rx = Math.random() * 6.28;
		s.ry = Math.random() * 6.28;
		s.rz = Math.random() * 6.28;
		s.vrx = (Math.random() - .5) * 18;
		s.vrz = (Math.random() - .5) * 18;
		s.life = 2.6;
		s.kind = kind;
	}
	spawnImpactSparks(x, y, z, count, speed) {
		for (let i = 0; i < count; i++) {
			const idx = this.sparkCursor++ % this.maxSparks;
			const s = this.sparks[idx];
			const ang = Math.random() * Math.PI * 2;
			const elev = .2 + Math.random() * .9;
			const spd = speed * (.45 + Math.random() * .75);
			s.x = x;
			s.y = y;
			s.z = z;
			s.vx = Math.cos(ang) * Math.cos(elev) * spd;
			s.vy = Math.sin(elev) * spd + 1.5;
			s.vz = Math.sin(ang) * Math.cos(elev) * spd;
			s.life = .35 + Math.random() * .4;
		}
		this.sparkDirty = true;
	}
	spawnExplosion(x, y, z) {
		const b = this.blasts[this.blastCursor++ % this.blasts.length];
		b.fireMesh.position.set(x, y + .5, z);
		b.fireMesh.scale.setScalar(.8);
		b.fireMat.opacity = .92;
		b.fireMesh.visible = true;
		b.ringMesh.position.set(x, y + .12, z);
		b.ringMesh.scale.setScalar(.6);
		b.ringMat.opacity = .85;
		b.ringMesh.visible = true;
		b.maxLife = .48;
		b.life = b.maxLife;
		for (let i = 0; i < 6; i++) {
			const p = this.smokePuffs[this.smokeCursor++ % this.smokePuffs.length];
			p.mesh.position.set(x + gaussianRandom() * .7, y + .4 + Math.random() * .6, z + gaussianRandom() * .7);
			p.vx = gaussianRandom() * 1.4;
			p.vy = 2.2 + Math.random() * 2.1;
			p.vz = gaussianRandom() * 1.4;
			p.maxLife = 1.6 + Math.random() * .9;
			p.life = p.maxLife;
			p.baseScale = .75 + Math.random() * .7;
			p.mesh.scale.setScalar(p.baseScale);
			p.mat.opacity = .65;
			p.mesh.visible = true;
		}
		this.spawnImpactSparks(x, y + .4, z, 28, 16);
	}
	launchGrenade(x, y, z, vx, vy, vz) {
		for (const g of this.grenades) if (!g.active) {
			g.active = true;
			g.x = x;
			g.y = y;
			g.z = z;
			g.vx = vx;
			g.vy = vy;
			g.vz = vz;
			g.life = 3.5;
			g.mesh.position.set(x, y, z);
			g.mesh.visible = true;
			return;
		}
	}
	step(dt, windX, windZ, groundYFn, checkBulletStep, checkGrenadeHit, onExplode) {
		for (const t of this.tracers) {
			if (t.life <= 0) continue;
			t.life -= dt;
			if (t.life <= 0) t.mesh.visible = false;
			else t.mat.opacity = t.life / t.maxLife * .88;
		}
		for (const p of this.smokePuffs) {
			if (p.life <= 0) continue;
			p.life -= dt;
			if (p.life <= 0) p.mesh.visible = false;
			else {
				const k = 1 - p.life / p.maxLife;
				p.mesh.position.x += (p.vx + windX * .25) * dt;
				p.mesh.position.y += p.vy * dt;
				p.mesh.position.z += (p.vz + windZ * .25) * dt;
				p.vy *= Math.exp(-.9 * dt);
				p.mesh.scale.setScalar(p.baseScale * (1 + k * 2.6));
				p.mat.opacity = (1 - k) * .56;
			}
		}
		for (const b of this.blasts) {
			if (b.life <= 0) continue;
			b.life -= dt;
			if (b.life <= 0) {
				b.fireMesh.visible = false;
				b.ringMesh.visible = false;
			} else {
				const k = 1 - b.life / b.maxLife;
				b.fireMesh.scale.setScalar(.8 + k * 7.2);
				b.fireMat.opacity = (1 - k) * (1 - k) * .9;
				b.ringMesh.scale.setScalar(.8 + k * 12.5);
				b.ringMat.opacity = (1 - k) * .72;
			}
		}
		for (const b of this.bullets) {
			if (!b.active) continue;
			const px = b.x;
			const py = b.y;
			const pz = b.z;
			const spd = Math.hypot(b.vx, b.vy, b.vz);
			const dragFactor = Math.max(.75, 1 - b.drag * spd * dt);
			b.vx *= dragFactor;
			b.vz *= dragFactor;
			b.vy -= 9.81 * dt;
			if (b.coriolisWind) {
				b.vx += (windX * .45 - b.vz * 14e-5) * dt;
				b.vz += (windZ * .45 + b.vx * 14e-5) * dt;
			}
			b.x += b.vx * dt;
			b.y += b.vy * dt;
			b.z += b.vz * dt;
			const stepDist = Math.hypot(b.x - px, b.y - py, b.z - pz);
			b.distTraveled += stepDist;
			this.spawnTracer(px, py, pz, b.x, b.y, b.z, b.weaponId === 6 || b.weaponId === 5);
			if (b.distTraveled >= b.maxRange || checkBulletStep(px, py, pz, b)) b.active = false;
		}
		for (const g of this.grenades) {
			if (!g.active) continue;
			const px = g.x;
			const py = g.y;
			const pz = g.z;
			g.vy -= 14.5 * dt;
			g.x += g.vx * dt;
			g.y += g.vy * dt;
			g.z += g.vz * dt;
			g.life -= dt;
			g.mesh.position.set(g.x, g.y, g.z);
			g.mesh.rotation.x += 11 * dt;
			g.mesh.rotation.z += 7 * dt;
			if (g.life <= 0 || checkGrenadeHit(px, py, pz, g)) {
				g.active = false;
				g.mesh.visible = false;
				onExplode(g.x, g.y, g.z);
			}
		}
		let shellCount = 0;
		for (let i = 0; i < this.shells.length; i++) {
			const s = this.shells[i];
			if (!s.active) continue;
			s.life -= dt;
			if (s.life <= 0) {
				s.active = false;
				continue;
			}
			s.vy -= 16 * dt;
			s.x += s.vx * dt;
			s.y += s.vy * dt;
			s.z += s.vz * dt;
			s.rx += s.vrx * dt;
			s.rz += s.vrz * dt;
			const gy = groundYFn(s.x, s.z, s.y + .5) + .015;
			if (s.y <= gy) {
				s.y = gy;
				s.vy = Math.abs(s.vy) > .7 ? Math.abs(s.vy) * .34 : 0;
				s.vx *= .55;
				s.vz *= .55;
				s.vrx *= .5;
				s.vrz *= .5;
			}
			_shellDummy.position.set(s.x, s.y, s.z);
			_shellDummy.rotation.set(s.rx, s.ry, s.rz);
			const scaleMul = s.kind === "brass40" ? 2.4 : s.kind === "red12ga" ? 1.55 : 1;
			_shellDummy.scale.set(scaleMul, scaleMul * 1.1, scaleMul);
			_shellDummy.updateMatrix();
			this.shellInstanced.setMatrixAt(shellCount, _shellDummy.matrix);
			this.shellInstanced.setColorAt(shellCount, s.kind === "red12ga" ? _shellColRed : s.kind === "brass40" ? _shellCol40 : _shellColBrass);
			shellCount++;
		}
		this.shellInstanced.count = shellCount;
		if (shellCount > 0) {
			this.shellInstanced.instanceMatrix.needsUpdate = true;
			if (this.shellInstanced.instanceColor) this.shellInstanced.instanceColor.needsUpdate = true;
		}
		let anySparks = false;
		for (let i = 0; i < this.maxSparks; i++) {
			const s = this.sparks[i];
			if (s.life <= 0) {
				this.sparkLife[i] = 0;
				continue;
			}
			anySparks = true;
			s.life = Math.max(0, s.life - dt);
			s.vy -= 16 * dt;
			s.x += s.vx * dt;
			s.y += s.vy * dt;
			s.z += s.vz * dt;
			const o = i * 3;
			this.sparkPos[o] = s.x;
			this.sparkPos[o + 1] = s.y;
			this.sparkPos[o + 2] = s.z;
			this.sparkLife[i] = Math.min(1, s.life * 2.2);
		}
		if (anySparks || this.sparkDirty) {
			this.sparkGeo.attributes.position.needsUpdate = true;
			this.sparkGeo.attributes.aLife.needsUpdate = true;
			this.sparkDirty = anySparks;
		}
	}
	clearProjectiles() {
		for (let i = 0; i < this.bullets.length; i++) this.bullets[i].active = false;
		for (let i = 0; i < this.grenades.length; i++) {
			this.grenades[i].active = false;
			this.grenades[i].mesh.visible = false;
		}
	}
};
export { WeaponFxPool as n, createWeaponPack as r, WEAPON_SPECS as t };
