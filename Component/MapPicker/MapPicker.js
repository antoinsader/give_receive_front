import React, { useState, useEffect } from 'react';
import mapboxgl from 'mapbox-gl';

const MapPicker = () => {
  const [lng, setLng] = useState(0);
  const [lat, setLat] = useState(0);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition((position) => {
      setLng(position.coords.longitude);
      setLat(position.coords.latitude);
    });
  }, []);

  useEffect(() => {
    mapboxgl.accessToken = 'your_access_token';
    const map = new mapboxgl.Map({
      container: 'map',
      style: 'mapbox://styles/mapbox/streets-v11',
      center: [lng, lat],
      zoom: 14
    });

    const marker = new mapboxgl.Marker({
      draggable: true
    })
      .setLngLat([lng, lat])
      .addTo(map);

    function onDragEnd() {
      const lngLat = marker.getLngLat();
      setLng(lngLat.lng);
      setLat(lngLat.lat);
    }

    marker.on('dragend', onDragEnd);
  }, [lng, lat]);

  return (
    <div id="map" style={{ width: '100vw', height: '100vh' }} />
  );
};

export default MapPicker;
