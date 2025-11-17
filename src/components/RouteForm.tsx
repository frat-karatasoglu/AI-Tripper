import { useState } from "react";
import type { TravelMode } from "../type";

const INTEREST_OPTIONS = [
    { id: "museum", label: "Müze" },
    { id: "cafe", label: "Kafe" },
    { id: "park", label: "Park" },
    { id: "art", label: "Sanat" },
    { id: "history", label: "Tarih" },
];

export default function RouteForm() {
    const [city, setCity] = useState("İstanbul");
    const [interests, setInterests] = useState<string[]>(["museum"]);
    const [stops, setStops] = useState(4);
    const [mode, setMode] = useState<TravelMode>("walk");

    const toggleInterest = (id: string) => {
        setInterests((prev) =>
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
        );
    };

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        console.log({ city, interests, stops, mode });
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-6 rounded-3xl bg-white p-6 shadow-xl"
        >
            <div className="space-y-1">
                <label className="text-sm font-semibold text-slate-700">
                    Şehir
                    <span className="ml-1 text-xs text-slate-500">
                        (Hedeflediğin destinasyon)
                    </span>
                </label>
                <input
                    type="text"
                    value={city}
                    onChange={(event) => setCity(event.target.value)}
                    className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-base focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                    placeholder="İstanbul"
                />
            </div>

            <div className="space-y-2">
                <div className="flex items-center justify-between">
                    <label className="text-sm font-semibold text-slate-700">
                        İlgi Alanları
                    </label>
                    <span className="text-xs text-slate-500">
                        Kaydırarak silebilirsin
                    </span>
                </div>
                <div className="flex flex-wrap gap-2">
                    {INTEREST_OPTIONS.map((interest) => (
                        <button
                            type="button"
                            key={interest.id}
                            onClick={() => toggleInterest(interest.id)}
                            className={`rounded-full border px-4 py-1 text-sm transition ${interests.includes(interest.id)
                                ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                                : "border-slate-200 text-slate-500 hover:border-slate-300"
                                }`}
                        >
                            {interest.label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="space-y-1">
                <label className="flex items-center justify-between text-sm font-semibold text-slate-700">
                    Durak Sayısı
                    <span className="text-xs text-slate-500">{stops} durak</span>
                </label>
                <input
                    type="range"
                    min={3}
                    max={10}
                    value={stops}
                    onChange={(event) => setStops(Number(event.target.value))}
                    className="w-full accent-emerald-500"
                />
            </div>

            <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">
                    Seyahat Modu
                </label>
                <div className="grid grid-cols-2 gap-2">
                    {(["walk", "drive"] satisfies TravelMode[]).map((option) => (
                        <button
                            type="button"
                            key={option}
                            onClick={() => setMode(option)}
                            className={`rounded-2xl border px-4 py-2 text-sm font-semibold transition ${mode === option
                                ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                                : "border-slate-200 text-slate-500 hover:border-slate-300"
                                }`}
                        >
                            {option === "walk" ? "Yürüyüş" : "Araç"}
                        </button>
                    ))}
                </div>
            </div>

            <button
                type="submit"
                className="w-full rounded-2xl bg-emerald-500 py-3 text-base font-semibold text-white shadow-lg shadow-emerald-500/30 transition hover:bg-emerald-600"
            >
                Rota Oluştur
            </button>
        </form>
    );
}
