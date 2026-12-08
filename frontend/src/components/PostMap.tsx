import React, { useEffect, useRef, useState } from 'react';


type GoogleMapsApi = {
  maps: {
    Map: new (
      element: HTMLElement,
      options: {
        center: { lat: number; lng: number };
        zoom: number;
        mapTypeControl: boolean;
        streetViewControl: boolean;
        fullscreenControl: boolean;
      }
    ) => unknown;
    Marker: new (options: {
      map: unknown;
      position: { lat: number; lng: number };
      title: string;
    }) => unknown;
  };
};

declare global {
  interface Window {
    google?: GoogleMapsApi;
  }
}

let mapsPromise: Promise<GoogleMapsApi> | null = null;

function loadGoogleMaps(apiKey: string): Promise<GoogleMapsApi> {
  if (window.google) {
    return Promise.resolve(window.google);
  }

  if (mapsPromise) {
    return mapsPromise;
  }

  mapsPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');

    script.src =
      `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(apiKey)}`;
    script.async = true;
    script.defer = true;

    script.onload = () => {
      if (window.google) {
        resolve(window.google);
      } else {
        mapsPromise = null;
        reject(new Error('Google Maps failed to initialize.'));
      }
    };

    script.onerror = () => {
      mapsPromise = null;
      reject(new Error('Unable to load Google Maps.'));
    };

    document.head.appendChild(script);
  });

  return mapsPromise;
}

type PostMapProps = {
  latitude: number;
  longitude: number;
  locationLabel: string | null;
};

export const PostMap = ({
  latitude,
  longitude,
  locationLabel,
}: PostMapProps) => {
  const mapElement = useRef<HTMLDivElement>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function initializeMap() {
      const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

      if (!apiKey) {
        setError('Google Maps API key is missing.');
        return;
      }

      if (
        !Number.isFinite(latitude) ||
        !Number.isFinite(longitude) ||
        latitude < -90 ||
        latitude > 90 ||
        longitude < -180 ||
        longitude > 180
      ) {
        setError('Invalid location coordinates.');
        return;
      }

      try {
        const google = await loadGoogleMaps(apiKey);

        if (cancelled || !mapElement.current) return;

        const position = {
          lat: latitude,
          lng: longitude,
        };

        const map = new google.maps.Map(mapElement.current, {
          center: position,
          zoom: 16,
          mapTypeControl: false,
          streetViewControl: false,
          fullscreenControl: true,
        });

        new google.maps.Marker({
          map,
          position,
          title: locationLabel || 'Post location',
        });
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : 'Failed to display map.'
          );
        }
      }
    }

    void initializeMap();

    return () => {
      cancelled = true;
    };
  }, [latitude, longitude, locationLabel]);

  if (error) {
    return <p role="alert">{error}</p>;
  }

  return (
    <div
      ref={mapElement}
      aria-label={`Map showing ${locationLabel || 'post location'}`}
      style={{
        width: '100%',
        height: '220px',
        borderRadius: '8px',
        marginTop: '12px',
      }}
    />
  );
};
