import { useState } from "react";
import PlaceCard from "./PlaceCard";
import type { Place } from "../type";

const mockPlaces: Place[] = [
    {
        id: "p1",
        name: "Galata Kulesi",
        description: "Şehrin panoramik manzarasını sunan ikonik yapı.",
        interest: "history",
        lat: 41.0256,
        lon: 28.9744,
    },
    {
        id: "p2",
        name: "Pera Müzesi",
        description: "Sanat koleksiyonları ve modern sergiler.",
        interest: "museum",
        lat: 41.0315,
        lon: 28.977,
    },
    {
        id: "p3",
        name: "Karaköy Kahvesi",
        description: "Yerel kavrulmuş kahveler ve tatlılar.",
        interest: "cafe",
        lat: 41.0222,
        lon: 28.9765,
    },
];

export default function PlaceList() {
    const [highlighted, setHighlighted] = useState<string | null>(null);

    return (
        <section className="space-y-4 rounded-3xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-slate-800">
                    Önerilen Duraklar
                </h2>
                <span className="text-sm text-slate-500">
                    {mockPlaces.length} mekan
                </span>
            </div>

            <div className="space-y-3">
                {mockPlaces.map((place) => (
                    <PlaceCard
                        key={place.id}
                        place={place}
                        isActive={highlighted === place.id}
                        onHover={setHighlighted}
                    />
                ))}
            </div>
        </section>
    );
}
