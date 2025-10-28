import { useEffect, useRef } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

const Globe = () => {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);

  useEffect(() => {
    mapboxgl.accessToken = 'pk.eyJ1IjoiYW5pcnVkaGstdGVjaCIsImEiOiJjbWhhbXkwMjUxYzljMmxwcWo1bzdhNHZjIn0.REEBtlza9Uya2q3rQboqeQ';

    mapRef.current = new mapboxgl.Map({
      container: mapContainerRef.current!,
      style: 'mapbox://styles/mapbox/standard',
      center: [-74.5, 40],
      zoom: 9
    });

    return () => mapRef.current?.remove();
  }, []);

  return <div ref={mapContainerRef} style={{ height: '100vh', width: '100vw' }} />;
};

export default Globe;