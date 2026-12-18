import { Logger } from '../src/logger';
import { resolvers } from '../src/schema/neo/resolvers';
import type { ContextType } from '../src/types';
import type { Sdk } from '../.mesh';

describe('nearEarthObjects resolver', () => {
  test('calls Mesh and flattens asteroid buckets into the public shape', async () => {
    const args = { startDate: '2025-01-01', endDate: '2025-01-02' };
    const meshSDK: Sdk = {
      GetNeoFeed: jest.fn().mockResolvedValue({
        getNEOFeed: {
          element_count: 2,
          near_earth_objects: {
            '2025-01-01': [
              {
                id: '1',
                name: 'Asteroid One',
                is_potentially_hazardous_asteroid: true,
                estimated_diameter: {
                  kilometers: {
                    estimated_diameter_min: 0.1,
                    estimated_diameter_max: 0.2,
                  },
                },
                close_approach_data: [
                  {
                    close_approach_date: '2025-01-01',
                    relative_velocity: { kilometers_per_hour: '1000' },
                    miss_distance: { kilometers: '2000' },
                  },
                ],
              },
            ],
            '2025-01-02': [
              {
                id: '2',
                name: 'Asteroid Two',
                is_potentially_hazardous_asteroid: false,
                estimated_diameter: {
                  kilometers: {
                    estimated_diameter_min: 0.3,
                    estimated_diameter_max: 0.4,
                  },
                },
                close_approach_data: [
                  {
                    close_approach_date: '2025-01-02',
                    relative_velocity: { kilometers_per_hour: '3000' },
                    miss_distance: { kilometers: '4000' },
                  },
                ],
              },
            ],
          },
        },
      }),
    };
    const context: ContextType = {
      requestId: 'test-request',
      logger: new Logger(),
      request: new Request('http://localhost'),
      client: 'test-client',
      meshSDK,
    };

    const result = await resolvers.Query.nearEarthObjects(null, args, context);

    expect(meshSDK.GetNeoFeed).toHaveBeenCalledWith(args);
    expect(result).toEqual({
      elementCount: 2,
      objects: [
        {
          id: '1',
          name: 'Asteroid One',
          isPotentiallyHazardousAsteroid: true,
          estimatedDiameterMinKm: 0.1,
          estimatedDiameterMaxKm: 0.2,
          closeApproachDate: '2025-01-01',
          relativeVelocityKph: '1000',
          missDistanceKm: '2000',
        },
        {
          id: '2',
          name: 'Asteroid Two',
          isPotentiallyHazardousAsteroid: false,
          estimatedDiameterMinKm: 0.3,
          estimatedDiameterMaxKm: 0.4,
          closeApproachDate: '2025-01-02',
          relativeVelocityKph: '3000',
          missDistanceKm: '4000',
        },
      ],
    });
  });
});
