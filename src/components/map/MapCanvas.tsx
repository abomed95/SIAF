"use client";
import "maplibre-gl/dist/maplibre-gl.css";
import { Map as MlMap, Marker, NavigationControl, Popup, setWorkerUrl } from "maplibre-gl";
import { useEffect, useRef } from "react";
import type { MapPoint } from "./types";

setWorkerUrl("/vendor/maplibre-gl-worker.mjs");

const COLORS: Record<string, string> = {
  parcelles: "#0e6b70",
  logements: "#7a5a24",
  mixte: "#1e2428",
};

/**
 * Carte MapLibre GL + tuiles raster OpenStreetMap.
 * ⚠️ Production : tile.openstreetmap.org est réservé à un usage modéré (politique OSMF).
 * Pour un trafic réel, utiliser un fournisseur de tuiles (MapTiler, Stadia…) ou auto-héberger.
 */
export default function MapCanvas({
  points,
  visibleTypes,
  label,
  approxLabel,
  onError,
}: {
  points: MapPoint[];
  visibleTypes: Set<string>;
  label: string;
  approxLabel: string;
  onError: () => void;
}) {
  const container = useRef<HTMLDivElement>(null);
  const markers = useRef<{ marker: Marker; point: MapPoint }[]>([]);
  const mapRef = useRef<MlMap | null>(null);

  useEffect(() => {
    if (!container.current) return;
    let map: MlMap;
    try {
      map = new MlMap({
        container: container.current,
        style: {
          version: 8,
          sources: {
            osm: {
              type: "raster",
              tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"],
              tileSize: 256,
              maxzoom: 19,
              attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
            },
          },
          layers: [{ id: "osm", type: "raster", source: "osm" }],
        },
        center: [43.135, 11.575],
        zoom: 11.3,
        cooperativeGestures: true,
      });
    } catch {
      onError();
      return;
    }
    mapRef.current = map;
    map.addControl(new NavigationControl({ showCompass: false }), "top-right");
    map.on("error", (e) => {
      if (!map.loaded() && String(e.error?.message ?? "").includes("WebGL")) onError();
    });

    for (const p of points) {
      const el = document.createElement("button");
      el.type = "button";
      el.className = "siaf-marqueur";
      el.style.cssText = `width:22px;height:22px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:${COLORS[p.type] ?? "#0e6b70"};border:3px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.4);cursor:pointer;${p.approx ? "outline:2px dashed #a8471f;outline-offset:2px;" : ""}`;
      el.setAttribute("aria-label", p.name);

      // Contenu de la bulle construit avec textContent (pas d'injection HTML).
      const box = document.createElement("div");
      box.style.cssText = "font:14px/1.4 system-ui,sans-serif;min-width:180px";
      const title = document.createElement("a");
      title.href = p.href;
      title.textContent = p.name;
      title.style.cssText = "font-weight:600;color:#0e6b70;text-decoration:underline";
      const meta = document.createElement("p");
      meta.textContent = `${p.typeLabel} · ${p.statusLabel}`;
      meta.style.margin = "4px 0 0";
      box.append(title, meta);
      if (p.approx) {
        const note = document.createElement("p");
        note.textContent = approxLabel;
        note.style.cssText = "margin:4px 0 0;color:#a8471f;font-size:13px";
        box.append(note);
      }

      const marker = new Marker({ element: el, anchor: "bottom" })
        .setLngLat(p.coords)
        .setPopup(new Popup({ offset: 18 }).setDOMContent(box))
        .addTo(map);
      markers.current.push({ marker, point: p });
    }

    // Ancre d'URL (#nagad) : centrer la carte sur le projet et ouvrir sa bulle.
    const hash = decodeURIComponent(window.location.hash.slice(1));
    const target = markers.current.find((m) => m.point.slug === hash);
    if (target) {
      map.once("load", () => {
        map.flyTo({ center: target.point.coords, zoom: 13 });
        target.marker.togglePopup();
      });
    }

    return () => {
      markers.current = [];
      map.remove();
    };
  }, [points, approxLabel, onError]);

  useEffect(() => {
    for (const { marker, point } of markers.current) {
      marker.getElement().style.display = visibleTypes.has(point.type) ? "" : "none";
    }
  }, [visibleTypes]);

  return (
    <div
      ref={container}
      role="region"
      aria-label={label}
      className="h-[min(70svh,560px)] w-full rounded-lg border border-ligne bg-sel-200"
    />
  );
}
