import type { TourismItem } from '../types/tourism';

export interface ProximityResult {
  restaurants: (TourismItem & { distanceKm: number })[];
  hospital: (TourismItem & { distanceKm: number }) | null;
  transport: (TourismItem & { distanceKm: number }) | null;
}

/**
 * Asynchronous inference integration module for the Python ML Backend.
 */
export async function getStadiumProximity(
  stadiumCoords: [number, number],
  items: TourismItem[]
): Promise<ProximityResult | null> {
  try {
    // 1. Preprocess items for transport payload
    const payloadItems = items
      .filter(item => item.coordinates && item.coordinates.length === 2)
      .map(item => ({
        id: item.id,
        category: item.category,
        coordinates: item.coordinates
      }));

    if (payloadItems.length === 0) return null;

    // 2. Perform tensor routing on Backend
    const response = await fetch('http://localhost:8000/proximity', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        target_coords: stadiumCoords,
        items: payloadItems
      })
    });

    if (!response.ok) {
      console.error('Failed inference on backend', await response.text());
      return null;
    }

    const mlInference = await response.json();

    // 3. Hydrate IDs back to rich UI components
    const hydrate = (inferredData: any) => {
      if (!inferredData) return null;
      const original = items.find(i => i.id === inferredData.id);
      if (!original) return null;
      return { ...original, distanceKm: inferredData.distanceKm };
    };

    return {
      restaurants: (mlInference.restaurants || []).map(hydrate).filter(Boolean),
      hospital: hydrate(mlInference.hospital),
      transport: hydrate(mlInference.transport)
    };
  } catch (error) {
    console.error('Error connecting to ML backend:', error);
    return null;
  }
}
