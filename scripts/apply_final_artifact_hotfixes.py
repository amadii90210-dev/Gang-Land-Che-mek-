#!/usr/bin/env python3
"""Apply guarded geometry hotfixes to the preserved Chełmek Explore dist artifact.

This is an artifact-level patcher, not recovered application source code. It intentionally
fails if the expected production-bundle snippets or map payload have changed.
"""

from __future__ import annotations

import base64
import gzip
import hashlib
import json
import math
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"
ENGINE = DIST / "assets" / "chelmekEngine-BnsjoO4I.js"
WORLD_MAP = DIST / "assets" / "world-map-data-Deg91p2Q.js"
SERVICE_WORKER = DIST / "sw.js"

MOTOR_ROAD_KINDS = {
    "primary",
    "secondary",
    "tertiary",
    "trunk",
    "residential",
    "unclassified",
    "living_street",
    "service",
    "track",
}

BATA_CHIMNEY_PATCH = r"""
{
const __bataChimneyGroup=new b();
__bataChimneyGroup.name=`BATA_CHIMNEY_ARTIFACT_HOTFIX_V1`;
const __bataBrick=new he({color:0xffffff,roughness:.94,metalness:.01});
const __bataTrim=new he({color:0xc2b8a4,roughness:.9,metalness:.02});
const __bataDark=new he({color:0x282522,roughness:.96,metalness:.02});
const __bataFrustum=(rb,rt,height,segments,material,y,repeatY)=>{
const geometry=new ee();
const positions=new Float32Array((segments+1)*6);
const uvs=new Float32Array((segments+1)*4);
const indices=[];
for(let i=0;i<=segments;i++){
const angle=i/segments*Math.PI*2;
for(let row=0;row<2;row++){
const radius=row?rt:rb,index=i*2+row;
positions[index*3]=Math.cos(angle)*radius;
positions[index*3+1]=row*height;
positions[index*3+2]=Math.sin(angle)*radius;
uvs[index*2]=i/segments*5;
uvs[index*2+1]=row*repeatY;
}
}
for(let i=0;i<segments;i++){
const lower=i*2,next=lower+2;
indices.push(lower,lower+1,next,next,lower+1,next+1);
}
geometry.setAttribute(`position`,new be(positions,3));
geometry.setAttribute(`uv`,new be(uvs,2));
geometry.setIndex(indices);
geometry.computeVertexNormals();
const mesh=new H(geometry,material);
mesh.position.y=y;
mesh.castShadow=true;
mesh.receiveShadow=true;
__bataChimneyGroup.add(mesh);
return mesh;
};
__bataFrustum(4.6,4.05,3.5,24,__bataBrick,0,1.1);
__bataFrustum(4.05,2.35,36,32,__bataBrick,3.5,12.8);
__bataFrustum(2.76,2.68,.7,32,__bataTrim,32.1,.25);
__bataFrustum(2.62,2.55,.65,32,__bataTrim,33.05,.25);
__bataFrustum(2.48,2.62,1.1,32,__bataBrick,39.5,.4);
const __bataTop=new ee();
const __bataTopPositions=[0,0,0],__bataTopUvs=[.5,.5],__bataTopIndices=[];
for(let i=0;i<=32;i++){
const angle=i/32*Math.PI*2;
__bataTopPositions.push(Math.cos(angle)*2.1,0,Math.sin(angle)*2.1);
__bataTopUvs.push(.5+Math.cos(angle)*.5,.5+Math.sin(angle)*.5);
if(i>0)__bataTopIndices.push(0,i+1,i);
}
__bataTop.setAttribute(`position`,new be(new Float32Array(__bataTopPositions),3));
__bataTop.setAttribute(`uv`,new be(new Float32Array(__bataTopUvs),2));
__bataTop.setIndex(__bataTopIndices);
__bataTop.computeVertexNormals();
const __bataOpening=new H(__bataTop,__bataDark);
__bataOpening.position.y=40.6;
__bataChimneyGroup.add(__bataOpening);
const __bataSmoke=[];
for(let i=0;i<4;i++){
const material=new he({color:0x62686b,roughness:1,transparent:true,opacity:.12,depthWrite:false});
const puff=new H(new D(1,12,8),material);
puff.userData.gtaoIgnore=true;
__bataChimneyGroup.add(puff);
__bataSmoke.push({mesh:puff,material,index:i});
}
const __bataX=-168.9,__bataZ=-43.5;
__bataChimneyGroup.position.set(__bataX,Rn(__bataX,__bataZ,1e9)+6.5,__bataZ);
L.add(__bataChimneyGroup);
let __bataBrickTexture=null,__bataImage=new Image();
__bataImage.onload=()=>{
if(this.disposed)return;
__bataBrickTexture=new ChimneyCanvasTexture(__bataImage);
__bataBrickTexture.colorSpace=`srgb`;
__bataBrickTexture.wrapS=__bataBrickTexture.wrapT=1000;
__bataBrickTexture.anisotropy=Math.min(8,v.capabilities.getMaxAnisotropy());
__bataBrickTexture.needsUpdate=true;
__bataBrick.map=__bataBrickTexture;
__bataBrick.needsUpdate=true;
};
__bataImage.onerror=()=>console.error(`[ChelmekEngine] Failed to load local Bata chimney brick texture.`);
__bataImage.src=new URL(`./tex_brick_facade_1796678363207-DA8r6q_i.jpg`,import.meta.url).href;
let __bataSmokeRaf=0;
const __bataAnimateSmoke=()=>{
if(this.disposed)return;
const time=performance.now()*.001;
for(const puff of __bataSmoke){
const phase=(time*.095+puff.index*.25)%1;
puff.mesh.position.set(Math.sin(time*.22+puff.index)*.35,40.8+phase*6,Math.cos(time*.18+puff.index)*.28);
puff.mesh.scale.setScalar(.65+phase*1.55);
puff.material.opacity=(1-phase)*.15;
}
__bataSmokeRaf=requestAnimationFrame(__bataAnimateSmoke);
};
__bataSmokeRaf=requestAnimationFrame(__bataAnimateSmoke);
this.cleanupFns.push(()=>{
cancelAnimationFrame(__bataSmokeRaf);
L.remove(__bataChimneyGroup);
__bataChimneyGroup.traverse(object=>object.geometry?.dispose());
__bataBrickTexture?.dispose();
__bataBrick.dispose();
__bataTrim.dispose();
__bataDark.dispose();
for(const puff of __bataSmoke)puff.material.dispose();
});
}
"""


def read_text_preserve_lines(path: Path) -> str:
    with path.open("r", encoding="utf-8", newline="") as handle:
        return handle.read()


def write_text_preserve_lines(path: Path, text: str) -> None:
    with path.open("w", encoding="utf-8", newline="") as handle:
        handle.write(text)


def replace_once_or_already(text: str, old: str, new: str, label: str) -> tuple[str, bool]:
    count = text.count(old)
    if count == 1:
        return text.replace(old, new, 1), True
    if count == 0 and new in text:
        return text, False
    raise SystemExit(f"ERROR: expected one known {label} snippet (found {count}).")


def point_segment_distance(px: float, pz: float, a: tuple[float, float], b: tuple[float, float]) -> tuple[float, float]:
    dx, dz = b[0] - a[0], b[1] - a[1]
    denominator = dx * dx + dz * dz
    t = 0.0 if denominator == 0 else max(0.0, min(1.0, ((px - a[0]) * dx + (pz - a[1]) * dz) / denominator))
    x, z = a[0] + t * dx, a[1] + t * dz
    return math.hypot(px - x, pz - z), t


def point_polyline_distance(px: float, pz: float, polyline: list[tuple[float, float]]) -> float:
    if len(polyline) == 1:
        return math.hypot(px - polyline[0][0], pz - polyline[0][1])
    return min(point_segment_distance(px, pz, a, b)[0] for a, b in zip(polyline, polyline[1:]))


def segment_intersection(
    a: tuple[float, float],
    b: tuple[float, float],
    c: tuple[float, float],
    d: tuple[float, float],
) -> tuple[float, float] | None:
    rx, rz = b[0] - a[0], b[1] - a[1]
    sx, sz = d[0] - c[0], d[1] - c[1]
    denominator = rx * sz - rz * sx
    if abs(denominator) < 1e-9:
        return None
    qx, qz = c[0] - a[0], c[1] - a[1]
    t = (qx * sz - qz * sx) / denominator
    u = (qx * rz - qz * rx) / denominator
    if -1e-7 <= t <= 1.0000001 and -1e-7 <= u <= 1.0000001:
        return a[0] + t * rx, a[1] + t * rz
    return None


def crossing_line_points(road: dict) -> list[tuple[float, float]]:
    coords = road.get("p", [])
    if len(coords) < 4 or len(coords) % 2:
        return []
    return list(zip(coords[::2], coords[1::2]))


def decode_world_map() -> tuple[dict, str]:
    text = read_text_preserve_lines(WORLD_MAP)
    match = re.fullmatch(r"var e=`([^`]*)`;export\{e as t\};\s*", text)
    if not match:
        raise SystemExit("ERROR: world-map module no longer matches the expected embedded gzip format.")
    payload = match.group(1)
    try:
        data = json.loads(gzip.decompress(base64.b64decode(payload, validate=True)))
    except (ValueError, OSError, json.JSONDecodeError) as exc:
        raise SystemExit(f"ERROR: cannot decode world-map payload: {exc}") from exc
    if not isinstance(data, dict) or not isinstance(data.get("roads"), list) or not isinstance(data.get("points"), list):
        raise SystemExit("ERROR: world-map payload has an unexpected structure.")
    return data, text


def missing_crossing_points(data: dict) -> list[dict[str, float | str]]:
    crossings = [road for road in data["roads"] if road.get("ft") == "crossing"]
    existing_points = [point for point in data["points"] if point.get("k") == "crossing"]
    motor_roads = [
        (road, crossing_line_points(road))
        for road in data["roads"]
        if road.get("k") in MOTOR_ROAD_KINDS
    ]
    additions: list[dict[str, float | str]] = []

    for crossing in crossings:
        path = crossing_line_points(crossing)
        if len(path) < 2:
            continue
        if any(point_polyline_distance(point["x"], point["z"], path) <= 5.0 for point in existing_points):
            continue

        intersections: list[tuple[float, float]] = []
        for _, road_path in motor_roads:
            for a, b in zip(path, path[1:]):
                for c, d in zip(road_path, road_path[1:]):
                    point = segment_intersection(a, b, c, d)
                    if point is not None and all(math.hypot(point[0] - other[0], point[1] - other[1]) > 0.25 for other in intersections):
                        intersections.append(point)

        if len(intersections) != 1:
            raise SystemExit(
                "ERROR: a crossing footway without a nearby crossing point does not have exactly one "
                f"unambiguous road-centerline intersection (found {len(intersections)})."
            )
        x, z = round(intersections[0][0], 1), round(intersections[0][1], 1)
        if point_polyline_distance(x, z, path) > 0.15:
            raise SystemExit("ERROR: rounded crossing center is not on its mapped footway.")
        if any(point_polyline_distance(point["x"], point["z"], path) <= 5.0 for point in existing_points):
            raise SystemExit("ERROR: refusing to add a crossing center that duplicates an existing point.")
        additions.append({"x": x, "z": z, "k": "crossing"})
        existing_points.append(additions[-1])

    if additions and len(additions) != 7:
        raise SystemExit(f"ERROR: expected 7 missing crossing centers in the pinned build; found {len(additions)}.")
    if not additions and any(
        not any(point_polyline_distance(point["x"], point["z"], crossing_line_points(road)) <= 5.0 for point in existing_points)
        for road in crossings
    ):
        raise SystemExit("ERROR: map data is neither the expected original nor the fully patched artifact.")
    return additions


def encode_world_map(data: dict) -> str:
    raw = json.dumps(data, separators=(",", ":"), ensure_ascii=False, allow_nan=False).encode("utf-8")
    payload = base64.b64encode(gzip.compress(raw, compresslevel=9, mtime=0)).decode("ascii")
    return f"var e=`{payload}`;export{{e as t}};"


def update_precache_revision(sw_text: str, url: str, artifact: Path) -> str:
    digest = hashlib.md5(artifact.read_bytes()).hexdigest()
    pattern = re.compile(
        r'("url"\s*:\s*"' + re.escape(url) + r'",\s*"revision"\s*:\s*)(?:null|"[a-f0-9]{32}")'
    )
    updated, count = pattern.subn(lambda match: match.group(1) + f'"{digest}"', sw_text)
    if count != 1:
        raise SystemExit(f"ERROR: expected exactly one Workbox entry for {url}; found {count}.")
    return updated


def ensure_precache_revision(sw_text: str, url: str, artifact: Path) -> str:
    digest = hashlib.md5(artifact.read_bytes()).hexdigest()
    pattern = re.compile(
        r'("url"\s*:\s*"' + re.escape(url) + r'",\s*"revision"\s*:\s*)(?:null|"[a-f0-9]{32}")'
    )
    updated, count = pattern.subn(lambda match: match.group(1) + f'"{digest}"', sw_text)
    if count == 1:
        return updated
    if count != 0:
        raise SystemExit(f"ERROR: expected at most one Workbox entry for {url}; found {count}.")
    marker = "workbox.precacheAndRoute(["
    if sw_text.count(marker) != 1:
        raise SystemExit("ERROR: cannot locate the unique Workbox precache manifest.")
    entry = json.dumps({"url": url, "revision": digest}, separators=(",", ":")) + ","
    return sw_text.replace(marker, marker + entry, 1)


def main() -> None:
    engine_text = read_text_preserve_lines(ENGINE)
    engine_changes = 0

    engine_text, changed = replace_once_or_already(
        engine_text,
        "y/=x,b/=x;let S=-b*i,C=y*i,w=p+S*t.half",
        "y/=x,b/=x;let miter=1;if(s>0&&s<r-1){let dx=p-h,dz=m-g,len=Math.hypot(dx,dz)||1;dx/=len,dz/=len;miter=1/Math.max(.5,dx*y+dz*b)}let S=-b*i*miter,C=y*i*miter,w=p+S*t.half",
        "sidewalk miter",
    )
    engine_changes += int(changed)

    engine_text, changed = replace_once_or_already(
        engine_text,
        "h=s*1.8,g=c*1.8,_=n.hu(d,f)+a.yoff+.01;u.at(d,f).quad(d+p-h,_,f+m-g,d-p-h,_,f-m-g,d-p+h,_,f-m+g,d+p+h,_,f+m+g,0,1,0,0,0,1,1,W.ZEBRA,xo)",
        "h=s*1.8,g=c*1.8,x0=d+p-h,z0=f+m-g,x1=d-p-h,z1=f-m-g,x2=d-p+h,z2=f-m+g,x3=d+p+h,z3=f+m+g,y0=n.hu(x0,z0)+a.yoff+.015,y1=n.hu(x1,z1)+a.yoff+.015,y2=n.hu(x2,z2)+a.yoff+.015,y3=n.hu(x3,z3)+a.yoff+.015;u.at(d,f).quad(x0,y0,z0,x1,y1,z1,x2,y2,z2,x3,y3,z3,0,1,0,0,0,1,1,W.ZEBRA,xo)",
        "crosswalk terrain conformity",
    )
    engine_changes += int(changed)

    for old, new, label in (
        ("mn?7500:22e3", "mn?14e3:36e3", "vehicle total triangle budget"),
        ("mn?420:1100", "mn?600:1400", "vehicle wheel triangle cap"),
        ("mn?1600:4800", "mn?4e3:10e3", "vehicle mesh triangle cap"),
    ):
        engine_text, changed = replace_once_or_already(engine_text, old, new, label)
        engine_changes += int(changed)

    engine_text, changed = replace_once_or_already(
        engine_text,
        'zt as Ee}from"./three-core-CtpHVYLo.js"',
        'zt as Ee,f as ChimneyCanvasTexture}from"./three-core-CtpHVYLo.js"',
        "Bata chimney canvas texture import",
    )
    engine_changes += int(changed)

    chimney_anchor = "this.cleanupFns.push(()=>{for(let e of zi)e.dispose();for(let e of Bi)e.dispose()});let Ui="
    chimney_replacement = (
        "this.cleanupFns.push(()=>{for(let e of zi)e.dispose();for(let e of Bi)e.dispose()});"
        + BATA_CHIMNEY_PATCH
        + "let Ui="
    )
    engine_text, changed = replace_once_or_already(
        engine_text,
        chimney_anchor,
        chimney_replacement,
        "Bata chimney model",
    )
    engine_changes += int(changed)

    data, original_map_text = decode_world_map()
    additions = missing_crossing_points(data)
    if additions:
        data["points"].extend(additions)
        map_text = encode_world_map(data)
    else:
        map_text = original_map_text

    if engine_changes:
        write_text_preserve_lines(ENGINE, engine_text)
    if additions:
        write_text_preserve_lines(WORLD_MAP, map_text)

    sw_text = read_text_preserve_lines(SERVICE_WORKER)
    sw_text = update_precache_revision(sw_text, "assets/chelmekEngine-BnsjoO4I.js", ENGINE)
    sw_text = update_precache_revision(sw_text, "assets/world-map-data-Deg91p2Q.js", WORLD_MAP)
    sw_text = ensure_precache_revision(
        sw_text,
        "assets/tex_brick_facade_1796678363207-DA8r6q_i.jpg",
        DIST / "assets" / "tex_brick_facade_1796678363207-DA8r6q_i.jpg",
    )
    write_text_preserve_lines(SERVICE_WORKER, sw_text)

    print(f"Engine hotfix snippets applied: {engine_changes} (0 means already present).")
    print(f"Missing crossing centers added: {len(additions)} (0 means already present).")
    print("Bata chimney model added at the mapped Kolonia Fabryczna Bata footprint.")
    print("Updated Workbox MD5 revisions for the engine and map payload.")


if __name__ == "__main__":
    main()
