import { useEffect, useRef } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

const Globe = () => {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const points = [
    { lng: -74.5, lat: 40, title: "Point 1" },
    { lng: -74.6, lat: 40.1, title: "Point 2" }
  ];
  
  useEffect(() => {
    mapboxgl.accessToken = 'pk.eyJ1IjoiYW5pcnVkaGstdGVjaCIsImEiOiJjbWhhbXkwMjUxYzljMmxwcWo1bzdhNHZjIn0.REEBtlza9Uya2q3rQboqeQ';

    mapRef.current = new mapboxgl.Map({
      container: mapContainerRef.current!,
      style: 'mapbox://styles/mapbox/standard',
      center: [-74.5, 40],
      zoom: 9
    });

    mapRef.current.on('load', () => {
      points.forEach(point => {
        new mapboxgl.Marker()
          .setLngLat([point.lng, point.lat])
          .setPopup(new mapboxgl.Popup({ offset: 25 }).setText(point.title))
          .addTo(mapRef.current!);
      });
    });

    return () => mapRef.current?.remove();
  }, []);

  return <div ref={mapContainerRef} style={{ height: '100vh', width: '100vw' }} />;
};

export default Globe;