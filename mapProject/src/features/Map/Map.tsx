import { MapContainer, TileLayer } from "react-leaflet";
import type { LatLngExpression } from 'leaflet';
import "leaflet/dist/leaflet.css";

const center: LatLngExpression = [19.4326, -99.1332];

export default function MapLeaflet() {
    return (
        <MapContainer
            center={center}
            zoom={6}
            scrollWheelZoom={true}
            style={{ height: "100vh", width: "100%" }}
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>'
                url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                subdomains="abcd"
                maxZoom={19}
            />

        </MapContainer>
    )
}


