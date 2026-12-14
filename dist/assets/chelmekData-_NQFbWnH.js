import { t as CHELMEK_MAP_GZIP_B64 } from "./world-map-data-DNKJVWRp.js";
// src/game/chelmekData.ts
var WORLD_BOUNDS = {
	x0: -2600,
	x1: 2800,
	z0: -4140,
	z1: 4200
};
var GEO_ORIGIN = {
	lat: 50.1003348,
	lon: 19.2542585,
	mPerLat: 111132,
	mPerLon: 71414
};
function worldToLatLon(x, z) {
	return {
		lat: GEO_ORIGIN.lat - z / GEO_ORIGIN.mPerLat,
		lon: GEO_ORIGIN.lon + x / GEO_ORIGIN.mPerLon
	};
}
var CHELMEK_LANDMARKS = [
	{
		id: "centrum",
		name: "Centrum Chełmka & PKP",
		sub: "ul. Krakowska / Stacja Kolejowa",
		x: -18,
		z: 48,
		yaw: .4
	},
	{
		id: "skala",
		name: "Wzgórze Skała (293 m)",
		sub: "Wieża widokowa rtm. W. Pileckiego",
		x: -1042,
		z: 56,
		yaw: -.8
	},
	{
		id: "bata",
		name: "Kolonia Fabryczna Bata",
		sub: "Zabytkowe osiedle, kawiarnie i park",
		x: -165,
		z: -42,
		yaw: 1.5
	},
	{
		id: "moksir",
		name: "Park Rodzinny & MOKSiR",
		sub: "Place zabaw, korty i Urząd Miejski",
		x: 375,
		z: -195,
		yaw: 3.1
	},
	{
		id: "stawy",
		name: "Stawy & Fabry Kafka",
		sub: "Staw Oko / Koło, ogródek nad wodą",
		x: -18,
		z: -955,
		yaw: 2.8
	},
	{
		id: "most",
		name: "Most Galicyjski (Przemsza)",
		sub: "Rzeka Przemsza / granica z Chełmem Małym",
		x: -2010,
		z: 272,
		yaw: -1.3
	},
	{
		id: "nowopole",
		name: "Nowopole & Paprotnik",
		sub: "Wschodnia część miasta, sklepy i osiedla",
		x: 685,
		z: 28,
		yaw: -1.5
	},
	{
		id: "gorzow_centrum",
		name: "Sołectwo Gorzów — Centrum",
		sub: "ul. Oświęcimska / Kościół w Gorzowie",
		x: -1480,
		z: 2260,
		yaw: .2
	},
	{
		id: "gorzow_pkp",
		name: "PKP Gorzów Chrzanowski",
		sub: "Przejazd kolejowy i nasyp linii nr 93",
		x: -480,
		z: 2150,
		yaw: 2.4
	},
	{
		id: "bobrek_centrum",
		name: "Sołectwo Bobrek — Centrum",
		sub: "Południowo-wschodnia część gminy Chełmek",
		x: -290,
		z: 3780,
		yaw: 1.1
	},
	{
		id: "bobrek_park",
		name: "Bobrek — Park Zamkowy & Pałac",
		sub: "Zabytkowy zespół pałacowo-parkowy",
		x: 240,
		z: 3420,
		yaw: -.6
	},
	{
		id: "dzieckowice",
		name: "Zbiornik Dziećkowice (Północ)",
		sub: "Przystań Yacht Club Opty i dolina Przemszy",
		x: -2480,
		z: -2860,
		yaw: 1.8
	}
];
function inflateRawDeflate(src, startOffset) {
	let bytePos = startOffset;
	let bitBuf = 0;
	let bitCnt = 0;
	const needBits = (n) => {
		while (bitCnt < n) {
			if (bytePos >= src.length) throw new Error("Unexpected EOF in deflate stream");
			bitBuf |= src[bytePos++] << bitCnt;
			bitCnt += 8;
		}
	};
	const readBits = (n) => {
		if (n === 0) return 0;
		needBits(n);
		const val = bitBuf & (1 << n) - 1;
		bitBuf >>>= n;
		bitCnt -= n;
		return val;
	};
	const buildTree = (lengths, count) => {
		const counts = /* @__PURE__ */ new Int32Array(16);
		for (let i = 0; i < count; i++) counts[lengths[i]]++;
		counts[0] = 0;
		const offsets = /* @__PURE__ */ new Int32Array(16);
		let left = 1;
		for (let len = 1; len <= 15; len++) {
			left <<= 1;
			left -= counts[len];
			if (left < 0) throw new Error("Invalid Huffman tree");
			offsets[len] = len === 1 ? 0 : offsets[len - 1] + counts[len - 1];
		}
		const symbols = new Int32Array(count);
		for (let sym = 0; sym < count; sym++) {
			const len = lengths[sym];
			if (len !== 0) symbols[offsets[len]++] = sym;
		}
		return {
			counts,
			symbols
		};
	};
	const decodeSym = (tree) => {
		let code = 0;
		let first = 0;
		let index = 0;
		for (let len = 1; len <= 15; len++) {
			code |= readBits(1);
			const cnt = tree.counts[len];
			if (code - cnt < first) return tree.symbols[index + (code - first)];
			index += cnt;
			first += cnt;
			first <<= 1;
			code <<= 1;
		}
		throw new Error("Invalid Huffman symbol");
	};
	const LEN_BASE = [
		3,
		4,
		5,
		6,
		7,
		8,
		9,
		10,
		11,
		13,
		15,
		17,
		19,
		23,
		27,
		31,
		35,
		43,
		51,
		59,
		67,
		83,
		99,
		115,
		131,
		163,
		195,
		227,
		258
	];
	const LEN_EXTRA = [
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		1,
		1,
		1,
		1,
		2,
		2,
		2,
		2,
		3,
		3,
		3,
		3,
		4,
		4,
		4,
		4,
		5,
		5,
		5,
		5,
		0
	];
	const DIST_BASE = [
		1,
		2,
		3,
		4,
		5,
		7,
		9,
		13,
		17,
		25,
		33,
		49,
		65,
		97,
		129,
		193,
		257,
		385,
		513,
		769,
		1025,
		1537,
		2049,
		3073,
		4097,
		6145,
		8193,
		12289,
		16385,
		24577
	];
	const DIST_EXTRA = [
		0,
		0,
		0,
		0,
		1,
		1,
		2,
		2,
		3,
		3,
		4,
		4,
		5,
		5,
		6,
		6,
		7,
		7,
		8,
		8,
		9,
		9,
		10,
		10,
		11,
		11,
		12,
		12,
		13,
		13
	];
	const CL_ORDER = [
		16,
		17,
		18,
		0,
		8,
		7,
		9,
		6,
		10,
		5,
		11,
		4,
		12,
		3,
		13,
		2,
		14,
		1,
		15
	];
	const fixedLitLens = /* @__PURE__ */ new Int32Array(288);
	for (let i = 0; i <= 143; i++) fixedLitLens[i] = 8;
	for (let i = 144; i <= 255; i++) fixedLitLens[i] = 9;
	for (let i = 256; i <= 279; i++) fixedLitLens[i] = 7;
	for (let i = 280; i <= 287; i++) fixedLitLens[i] = 8;
	const fixedLitTree = buildTree(fixedLitLens, 288);
	const fixedDistTree = buildTree((/* @__PURE__ */ new Int32Array(32)).fill(5), 32);
	let out = new Uint8Array(Math.max(1024, src.length * 4));
	let outLen = 0;
	const ensureOut = (extra) => {
		if (outLen + extra <= out.length) return;
		let nextCap = out.length * 2;
		while (nextCap < outLen + extra) nextCap *= 2;
		const next = new Uint8Array(nextCap);
		next.set(out.subarray(0, outLen));
		out = next;
	};
	let bfinal = 0;
	do {
		bfinal = readBits(1);
		const btype = readBits(2);
		if (btype === 0) {
			bitBuf = 0;
			bitCnt = 0;
			const len = src[bytePos] | src[bytePos + 1] << 8;
			bytePos += 4;
			ensureOut(len);
			out.set(src.subarray(bytePos, bytePos + len), outLen);
			outLen += len;
			bytePos += len;
		} else if (btype === 1 || btype === 2) {
			let litTree = fixedLitTree;
			let distTree = fixedDistTree;
			if (btype === 2) {
				const hlit = readBits(5) + 257;
				const hdist = readBits(5) + 1;
				const hclen = readBits(4) + 4;
				const clLens = /* @__PURE__ */ new Int32Array(19);
				for (let i = 0; i < hclen; i++) clLens[CL_ORDER[i]] = readBits(3);
				const clTree = buildTree(clLens, 19);
				const total = hlit + hdist;
				const lens = new Int32Array(total);
				let idx = 0;
				while (idx < total) {
					const sym = decodeSym(clTree);
					if (sym < 16) lens[idx++] = sym;
					else {
						let rep = 0;
						let val = 0;
						if (sym === 16) {
							val = lens[idx - 1];
							rep = 3 + readBits(2);
						} else if (sym === 17) rep = 3 + readBits(3);
						else rep = 11 + readBits(7);
						for (let k = 0; k < rep; k++) lens[idx++] = val;
					}
				}
				litTree = buildTree(lens.subarray(0, hlit), hlit);
				distTree = buildTree(lens.subarray(hlit, total), hdist);
			}
			while (true) {
				const sym = decodeSym(litTree);
				if (sym < 256) {
					ensureOut(1);
					out[outLen++] = sym;
				} else if (sym === 256) break;
				else {
					const lenIdx = sym - 257;
					const length = LEN_BASE[lenIdx] + readBits(LEN_EXTRA[lenIdx]);
					const distSym = decodeSym(distTree);
					const dist = DIST_BASE[distSym] + readBits(DIST_EXTRA[distSym]);
					ensureOut(length);
					for (let i = 0; i < length; i++) {
						out[outLen] = out[outLen - dist];
						outLen++;
					}
				}
			}
		} else throw new Error("Invalid DEFLATE block type");
	} while (!bfinal);
	return out.subarray(0, outLen);
}
function gunzipFallback(bytes) {
	if (bytes.length < 18 || bytes[0] !== 31 || bytes[1] !== 139 || bytes[2] !== 8) throw new Error("Nieprawidłowy nagłówek danych mapy");
	const flg = bytes[3];
	let pos = 10;
	if (flg & 4) {
		const xlen = bytes[pos] | bytes[pos + 1] << 8;
		pos += 2 + xlen;
	}
	if (flg & 8) {
		while (pos < bytes.length && bytes[pos] !== 0) pos++;
		pos++;
	}
	if (flg & 16) {
		while (pos < bytes.length && bytes[pos] !== 0) pos++;
		pos++;
	}
	if (flg & 2) pos += 2;
	const inflated = inflateRawDeflate(bytes, pos);
	return new TextDecoder("utf-8").decode(inflated);
}
async function loadChelmekWorld() {
	const bin = atob(CHELMEK_MAP_GZIP_B64);
	const bytes = new Uint8Array(bin.length);
	for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
	let jsonText = "";
	if (typeof DecompressionStream !== "undefined" && typeof Blob !== "undefined" && "stream" in Blob.prototype) try {
		const ds = new DecompressionStream("gzip");
		const stream = new Blob([bytes]).stream().pipeThrough(ds);
		const timerPromise = new Promise((_, reject) => setTimeout(() => reject(/* @__PURE__ */ new Error("DecompressionStream timeout")), 3e3));
		jsonText = await Promise.race([new Response(stream).text(), timerPromise]);
	} catch {
		jsonText = gunzipFallback(bytes);
	}
	else jsonText = gunzipFallback(bytes);
	return JSON.parse(jsonText);
}
var CHELMEK_CALIBRATION_POINTS = [
	{
		id: "przemsza_stawy",
		name: "Dolina Przemszy i Stawy",
		x: -18,
		z: -955,
		expectedMinM: 229,
		expectedMaxM: 236,
		targetM: 232
	},
	{
		id: "kolonia_bata",
		name: "Kolonia Bata / Plac Kilińskiego",
		x: -165,
		z: -42,
		expectedMinM: 240,
		expectedMaxM: 251,
		targetM: 245
	},
	{
		id: "wzgorze_skala",
		name: "Wzgórze Skała",
		x: -1042,
		z: 56,
		expectedMinM: 288,
		expectedMaxM: 298,
		targetM: 293.4
	}
];
function gaussianRandom() {
	let u = 0;
	let v = 0;
	while (u <= 1e-7) u = Math.random();
	while (v <= 1e-7) v = Math.random();
	return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}
function hashNoise(x, y = 0, z = 0) {
	let a = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(z | 0, 0x4bf19f61) | 0;
	a = Math.imul(a ^ a >>> 13, 0x41c64e6d);
	a ^= a >>> 16;
	a = Math.imul(a, 0x85ebca77);
	a ^= a >>> 13;
	return (a >>> 0) / 4294967296;
}
function smoothNoise2D(x, y, seed) {
	const xi = Math.floor(x);
	const yi = Math.floor(y);
	const fx = x - xi;
	const fy = y - yi;
	const u = fx * fx * (3 - 2 * fx);
	const v = fy * fy * (3 - 2 * fy);
	const n00 = hashNoise(xi, yi, seed);
	const n10 = hashNoise(xi + 1, yi, seed);
	const n01 = hashNoise(xi, yi + 1, seed);
	const n11 = hashNoise(xi + 1, yi + 1, seed);
	return (n00 + (n10 - n00) * u) * (1 - v) + (n01 + (n11 - n01) * u) * v;
}
function polyArea(p) {
	let area = 0;
	const n = p.length;
	for (let i = 0; i < n; i += 2) {
		const j = (i + 2) % n;
		area += p[i] * p[j + 1] - p[j] * p[i + 1];
	}
	return area / 2;
}
function polyCentroid(p) {
	let a = 0;
	let cx = 0;
	let cz = 0;
	const n = p.length;
	for (let i = 0; i < n; i += 2) {
		const j = (i + 2) % n;
		const cross = p[i] * p[j + 1] - p[j] * p[i + 1];
		a += cross;
		cx += (p[i] + p[j]) * cross;
		cz += (p[i + 1] + p[j + 1]) * cross;
	}
	if (Math.abs(a) < 1e-6) {
		let sx = 0;
		let sz = 0;
		for (let i = 0; i < n; i += 2) {
			sx += p[i];
			sz += p[i + 1];
		}
		return [sx / (n / 2), sz / (n / 2)];
	}
	return [cx / (3 * a), cz / (3 * a)];
}
function pointInPoly(x, z, p) {
	let inside = false;
	const n = p.length;
	for (let i = 0, j = n - 2; i < n; j = i, i += 2) {
		const xi = p[i];
		const zi = p[i + 1];
		const xj = p[j];
		const zj = p[j + 1];
		if (zi > z !== zj > z && x < (xj - xi) * (z - zi) / (zj - zi) + xi) inside = !inside;
	}
	return inside;
}
var lastSegT = 0;
function distToSeg(px, pz, ax, az, bx, bz) {
	const dx = bx - ax;
	const dz = bz - az;
	const lenSq = dx * dx + dz * dz;
	let t = lenSq > 0 ? ((px - ax) * dx + (pz - az) * dz) / lenSq : 0;
	if (t < 0) t = 0;
	else if (t > 1) t = 1;
	lastSegT = t;
	return Math.hypot(px - (ax + dx * t), pz - (az + dz * t));
}
function minOrientedBox(p) {
	let best = null;
	let minArea = 1e400;
	const n = p.length;
	for (let i = 0; i < n; i += 2) {
		const j = (i + 2) % n;
		let ux = p[j] - p[i];
		let uz = p[j + 1] - p[i + 1];
		const d = Math.hypot(ux, uz);
		if (d < .01) continue;
		ux /= d;
		uz /= d;
		let minU = 1e400;
		let maxU = -1e400;
		let minV = 1e400;
		let maxV = -1e400;
		for (let k = 0; k < n; k += 2) {
			const pu = p[k] * ux + p[k + 1] * uz;
			const pv = -p[k] * uz + p[k + 1] * ux;
			if (pu < minU) minU = pu;
			if (pu > maxU) maxU = pu;
			if (pv < minV) minV = pv;
			if (pv > maxV) maxV = pv;
		}
		const area = (maxU - minU) * (maxV - minV);
		if (area < minArea) {
			minArea = area;
			const cu = (minU + maxU) / 2;
			const cv = (minV + maxV) / 2;
			let halfA = (maxU - minU) / 2;
			let halfB = (maxV - minV) / 2;
			let ax = ux;
			let az = uz;
			const cx = cu * ux - cv * uz;
			const cz = cu * uz + cv * ux;
			if (halfB > halfA) {
				const tmp = halfA;
				halfA = halfB;
				halfB = tmp;
				ax = -uz;
				az = ux;
			}
			best = {
				cx,
				cz,
				ux: ax,
				uz: az,
				a: halfA,
				b: halfB,
				area
			};
		}
	}
	return best || {
		cx: p[0],
		cz: p[1],
		ux: 1,
		uz: 0,
		a: .5,
		b: .5,
		area: 1
	};
}
function insetPoly(p, offset) {
	const n = p.length;
	const out = [];
	for (let i = 0; i < n; i += 2) {
		const prev = (i - 2 + n) % n;
		const next = (i + 2) % n;
		let dx1 = p[i] - p[prev];
		let dz1 = p[i + 1] - p[prev + 1];
		let dx2 = p[next] - p[i];
		let dz2 = p[next + 1] - p[i + 1];
		const l1 = Math.hypot(dx1, dz1) || 1;
		const l2 = Math.hypot(dx2, dz2) || 1;
		dx1 /= l1;
		dz1 /= l1;
		dx2 /= l2;
		dz2 /= l2;
		const nx1 = -dz1;
		const nz1 = dx1;
		const nx2 = -dz2;
		const nz2 = dx2;
		let denom = 1 + nx1 * nx2 + nz1 * nz2;
		if (denom < .35) denom = .35;
		out.push(p[i] + offset * (nx1 + nx2) / denom, p[i + 1] + offset * (nz1 + nz2) / denom);
	}
	return out;
}
function subdivideLine(p, step) {
	const out = [p[0], p[1]];
	for (let i = 2; i < p.length; i += 2) {
		const ax = p[i - 2];
		const az = p[i - 1];
		const bx = p[i];
		const bz = p[i + 1];
		const dist = Math.hypot(bx - ax, bz - az);
		const n = Math.max(1, Math.ceil(dist / step));
		for (let k = 1; k <= n; k++) out.push(ax + (bx - ax) * k / n, az + (bz - az) * k / n);
	}
	return out;
}
var SpatialSegmentGrid = class {
	constructor(cell) {
		this.map = /* @__PURE__ */ new Map();
		this.s = [];
		this.nd = 0;
		this.nt = 0;
		this.cell = cell;
	}
	add(ax, az, bx, bz, val) {
		const idx = this.s.length / 5;
		this.s.push(ax, az, bx, bz, val);
		const c = this.cell;
		const x0 = Math.floor(Math.min(ax, bx) / c);
		const x1 = Math.floor(Math.max(ax, bx) / c);
		const z0 = Math.floor(Math.min(az, bz) / c);
		const z1 = Math.floor(Math.max(az, bz) / c);
		for (let gx = x0; gx <= x1; gx++) for (let gz = z0; gz <= z1; gz++) {
			const key = (gx + 32768) * 65536 + (gz + 32768);
			let arr = this.map.get(key);
			if (!arr) {
				arr = [];
				this.map.set(key, arr);
			}
			arr.push(idx);
		}
	}
	near(px, pz, radius, cb) {
		const c = this.cell;
		const x0 = Math.floor((px - radius) / c);
		const x1 = Math.floor((px + radius) / c);
		const z0 = Math.floor((pz - radius) / c);
		const z1 = Math.floor((pz + radius) / c);
		for (let gx = x0; gx <= x1; gx++) for (let gz = z0; gz <= z1; gz++) {
			const arr = this.map.get((gx + 32768) * 65536 + (gz + 32768));
			if (arr) for (let i = 0; i < arr.length; i++) cb(arr[i]);
		}
	}
	nearest(px, pz, maxDist) {
		let bestIdx = -1;
		let bestDist = maxDist;
		let bestT = 0;
		const s = this.s;
		this.near(px, pz, maxDist, (segIdx) => {
			const off = segIdx * 5;
			const d = distToSeg(px, pz, s[off], s[off + 1], s[off + 2], s[off + 3]);
			if (d < bestDist) {
				bestDist = d;
				bestIdx = segIdx;
				bestT = lastSegT;
			}
		});
		this.nd = bestDist;
		this.nt = bestT;
		return bestIdx;
	}
};
export { subdivideLine as _, WORLD_BOUNDS as a, hashNoise as c, loadChelmekWorld as d, minOrientedBox as f, smoothNoise2D as g, polyCentroid as h, SpatialSegmentGrid as i, insetPoly as l, polyArea as m, CHELMEK_LANDMARKS as n, distToSeg as o, pointInPoly as p, GEO_ORIGIN as r, gaussianRandom as s, CHELMEK_CALIBRATION_POINTS as t, lastSegT as u, worldToLatLon as v };
