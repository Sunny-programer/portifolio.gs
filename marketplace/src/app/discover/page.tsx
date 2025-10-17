"use client";
import dynamic from "next/dynamic";
import { useEffect, useMemo, useState } from "react";
const MapContainer = dynamic(() => import("react-leaflet").then(m => m.MapContainer), { ssr: false });
const TileLayer = dynamic(() => import("react-leaflet").then(m => m.TileLayer), { ssr: false });
const Marker = dynamic(() => import("react-leaflet").then(m => m.Marker), { ssr: false });
const Circle = dynamic(() => import("react-leaflet").then(m => m.Circle), { ssr: false });
const Popup = dynamic(() => import("react-leaflet").then(m => m.Popup), { ssr: false });
import "leaflet/dist/leaflet.css";

type Farmer = {
  id: string;
  businessName: string;
  city: string | null;
  latitude: number | null;
  longitude: number | null;
  deliveryRadiusKm: number | null;
  products: { id: string; name: string; priceCents: number; unit: string; category: string | null; imageUrl: string | null }[];
  avgRating: number | null;
  reviewsCount: number;
};

export default function DiscoverPage() {
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(false);
  const [farmers, setFarmers] = useState<Farmer[]>([]);

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function load() {
    setLoading(true);
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (city) params.set("city", city);
    if (category) params.set("category", category);
    const res = await fetch(`/api/discovery/farmers?${params.toString()}`);
    const data = await res.json();
    setFarmers(data);
    setLoading(false);
  }

  const center = useMemo(() => {
    const withCoords = farmers.find((f) => f.latitude && f.longitude);
    return withCoords ? [withCoords.latitude as number, withCoords.longitude as number] : [20, 0];
  }, [farmers]);

  return (
    <div className="max-w-6xl mx-auto p-6 grid md:grid-cols-[360px_1fr] gap-6 min-h-screen">
      <div>
        <h1 className="text-2xl font-semibold mb-4">Find local producers</h1>
        <div className="space-y-3 mb-4">
          <input className="w-full border rounded px-3 py-2" placeholder="Search (e.g., tomatoes, eggs, dairy)" value={query} onChange={(e) => setQuery(e.target.value)} />
          <input className="w-full border rounded px-3 py-2" placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} />
          <input className="w-full border rounded px-3 py-2" placeholder="Category (e.g., vegetables, fruit)" value={category} onChange={(e) => setCategory(e.target.value)} />
          <button onClick={load} className="w-full bg-black text-white rounded py-2" disabled={loading}>
            {loading ? "Searching..." : "Search"}
          </button>
        </div>
        <ul className="space-y-4">
          {farmers.map((f) => (
            <li key={f.id} className="border rounded p-3">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium">{f.businessName}</h3>
                  <p className="text-sm text-gray-600">{f.city ?? "Unknown location"}</p>
                </div>
                {f.avgRating && (
                  <span className="text-sm">{f.avgRating.toFixed(1)} ⭐ ({f.reviewsCount})</span>
                )}
              </div>
              <div className="flex flex-wrap gap-2 mt-2 text-sm text-gray-700">
                {f.products.map((p) => (
                  <span key={p.id} className="bg-gray-100 rounded px-2 py-1">
                    {p.name} - ${(p.priceCents / 100).toFixed(2)}/{p.unit}
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="h-[70vh]">
        <MapContainer center={center as any} zoom={6} style={{ height: "100%", width: "100%" }}>
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="&copy; OpenStreetMap contributors" />
          {farmers
            .filter((f) => typeof f.latitude === "number" && typeof f.longitude === "number")
            .map((f) => (
              <Marker key={f.id} position={[f.latitude as number, f.longitude as number] as any}>
                <Popup>
                  <div className="min-w-56">
                    <div className="font-medium">{f.businessName}</div>
                    <div className="text-sm text-gray-600">{f.city ?? "Unknown location"}</div>
                    <div className="text-sm mt-1">
                      {f.products.slice(0, 3).map((p) => (
                        <div key={p.id}>
                          {p.name} - ${(p.priceCents / 100).toFixed(2)}/{p.unit}
                        </div>
                      ))}
                    </div>
                  </div>
                </Popup>
              </Marker>
            ))}
          {farmers
            .filter((f) => typeof f.latitude === "number" && typeof f.longitude === "number" && typeof f.deliveryRadiusKm === "number")
            .map((f) => (
              <Circle key={`${f.id}-radius`} center={[f.latitude as number, f.longitude as number] as any} radius={(f.deliveryRadiusKm as number) * 1000} pathOptions={{ color: "#22c55e" }} />
            ))}
        </MapContainer>
      </div>
    </div>
  );
}
