import React, { useEffect, useState } from 'react';

type CampusBuilding = {
  id: string;
  name: string;
  number: string;
  latitude: number;
  longitude: number;
};

type ArcGISFeature = {
  attributes: {
    BUILDING_NAME?: string;
    BUILDING_NUM_TXT?: string;
    LATITUDE?: number;
    LONGITUDE?: number;
  };
  geometry?: {
    rings?: number[][][];
  };
};

type ArcGISResponse = {
  features?: ArcGISFeature[];
  error?: {
    message?: string;
  };
};

function getCentroid(ring: number[][]) {
  let area = 0;
  let x = 0;
  let y = 0;

  for (let i = 0; i < ring.length - 1; i++) {
    const [x1, y1] = ring[i];
    const [x2, y2] = ring[i + 1];
    const cross = x1 * y2 - x2 * y1;

    area += cross;
    x += (x1 + x2) * cross;
    y += (y1 + y2) * cross;
  }

  if (Math.abs(area) < 0.000000001) {
    const points = ring.slice(0, -1);

    return {
      latitude: points.reduce((sum, point) => sum + point[1], 0) / points.length,
      longitude: points.reduce((sum, point) => sum + point[0], 0) / points.length,
    };
  }

  return {
    latitude: y / (3 * area),
    longitude: x / (3 * area),
  };
}

async function fetchBuildings(
  layerId: number,
  includeGeometry: boolean
): Promise<ArcGISFeature[]> {
  const params = new URLSearchParams({
    where: '1=1',
    outFields: includeGeometry
      ? 'BUILDING_NAME,BUILDING_NUM_TXT'
      : 'BUILDING_NAME,BUILDING_NUM_TXT,LATITUDE,LONGITUDE',
    returnGeometry: String(includeGeometry),
    outSR: '4326',
    f: 'json',
  });

  const url =
    `https://openmaps.uncc.edu/opengis/rest/services/AllCampusNew/MapServer/${layerId}/query?${params}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('Unable to retrieve campus buildings.');
  }

  const data = (await response.json()) as ArcGISResponse;

  if (data.error) {
    throw new Error(data.error.message || 'Campus API error.');
  }

  return data.features ?? [];
}

async function getCampusBuildings(): Promise<CampusBuilding[]> {
  const [academic, administrative, housing] = await Promise.all([
    fetchBuildings(1201, false),
    fetchBuildings(1202, false),
    fetchBuildings(1203, true),
  ]);

  const features = [...academic, ...administrative, ...housing];

  const buildings = features.flatMap((feature) => {
    const name = feature.attributes.BUILDING_NAME?.trim();

    if (!name) return [];

    let latitude = feature.attributes.LATITUDE;
    let longitude = feature.attributes.LONGITUDE;

    if (
      !Number.isFinite(latitude) ||
      !Number.isFinite(longitude)
    ) {
      const ring = feature.geometry?.rings?.[0];

      if (!ring || ring.length < 4) return [];

      const center = getCentroid(ring);
      latitude = center.latitude;
      longitude = center.longitude;
    }

    if (
      !Number.isFinite(latitude) ||
      !Number.isFinite(longitude) ||
      latitude! < -90 ||
      latitude! > 90 ||
      longitude! < -180 ||
      longitude! > 180
    ) {
      return [];
    }

    const number = feature.attributes.BUILDING_NUM_TXT?.trim() ?? '';

    return [{
      id: `${number}-${name}`,
      name,
      number,
      latitude: latitude!,
      longitude: longitude!,
    }];
  });

  const uniqueBuildings = new Map<string, CampusBuilding>();

  for (const building of buildings) {
    uniqueBuildings.set(building.id, building);
  }

  return Array.from(uniqueBuildings.values()).sort((a, b) =>
    a.name.localeCompare(b.name)
  );
}

export const CampusBuildingDropdown = () => {
  const [buildings, setBuildings] = useState<CampusBuilding[]>([]);
  const [selected, setSelected] = useState<CampusBuilding | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function loadBuildings() {
      try {
        const results = await getCampusBuildings();

        if (!cancelled) {
          setBuildings(results);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : 'Unable to load campus buildings.'
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void loadBuildings();

    return () => {
      cancelled = true;
    };
  }, []);

  function handleChange(buildingId: string) {
    const building = buildings.find((item) => item.id === buildingId);
    setSelected(building ?? null);
  }

  return (
    <div>
      <p>
        <label htmlFor="campus-building">Location</label>
        <select
          id="campus-building"
          value={selected?.id ?? ''}
          onChange={(event) => handleChange(event.target.value)}
          required
          disabled={loading || Boolean(error)}
        >
          <option value="">
            {loading ? 'Loading buildings...' : 'Select a campus building'}
          </option>

          {buildings.map((building) => (
            <option key={building.id} value={building.id}>
              {building.name}
              {building.number ? ` (${building.number})` : ''}
            </option>
          ))}
        </select>
      </p>

      {error && <p role="alert">{error}</p>}

      {selected && (
        <p>
          Selected location: <strong>{selected.name}</strong>
        </p>
      )}

      <input
        type="hidden"
        name="location_label"
        value={selected?.name ?? ''}
      />

      <input
        type="hidden"
        name="latitude"
        value={selected?.latitude ?? ''}
      />

      <input
        type="hidden"
        name="longitude"
        value={selected?.longitude ?? ''}
      />
    </div>
  );
};
