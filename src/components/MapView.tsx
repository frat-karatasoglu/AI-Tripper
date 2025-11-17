import { useMemo } from "react";
import { Map, Placemark, Polyline, YMaps } from "@pbe/react-yandex-maps";

type TravelMode = "walk" | "drive";

interface Place {
    id: string;
    name: string;
    lat: number;
    lon: number;
}

interface RouteInfo {
    mode: TravelMode;
    polyline: [number, number][];
}

const mockPlaces: Place[] = [
    { id: "p1", name: "Galata Kulesi", lat: 41.0256, lon: 28.9744 },
    { id: "p2", name: "Pera Müzesi", lat: 41.0315, lon: 28.977 },
    { id: "p3", name: "Karaköy Kahvesi", lat: 41.0222, lon: 28.9765 },
];

const mockRoute: RouteInfo = {
    mode: "walk",
    polyline: mockPlaces.map((p) => [p.lat, p.lon]),
};

export default function MapView() {
    const center = useMemo(() => {
        if (!mockPlaces.length) return [41.0151, 28.9795];
        const lat =
            mockPlaces.reduce((sum, place) => sum + place.lat, 0) / mockPlaces.length;
        const lon =
            mockPlaces.reduce((sum, place) => sum + place.lon, 0) / mockPlaces.length;
        return [lat, lon];
    }, []);

    return (
        <YMaps query={{ apikey: import.meta.env.VITE_YANDEX_API_KEY }}>
            <Map
                defaultState={{ center, zoom: 13 }}
                className="h-[520px] w-full rounded-3xl"
            >
                {mockPlaces.map((place) => (
                    <Placemark
                        key={place.id}
                        geometry={[place.lat, place.lon]}
                        properties={{
                            balloonContent: place.name,
                        }}
                    />
                ))}

                <Polyline
                    geometry={mockRoute.polyline}
                    options={{
                        strokeColor: mockRoute.mode === "walk" ? "#2f855a" : "#3182ce",
                        strokeWidth: 4,
                        strokeOpacity: 0.8,
                    }}
                />
            </Map>
        </YMaps>
    );
}
