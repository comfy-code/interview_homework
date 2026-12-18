import { GraphQLError } from 'graphql';
import type { ContextType } from '../../types';
import type {
  NearEarthObjectFeed,
  NearEarthObjectsArgs,
  RawNearEarthObject,
} from './types';

const isRecord = (value: unknown): value is Record<string, unknown> =>
  value !== null && typeof value === 'object' && !Array.isArray(value);

export const resolvers = {
  Query: {
    nearEarthObjects: async (
      _parent: unknown,
      args: NearEarthObjectsArgs,
      context: ContextType
    ): Promise<NearEarthObjectFeed> => {
      const { getNEOFeed: feed } = await context.meshSDK.GetNeoFeed(args);
      if (!feed) {
        throw new GraphQLError('NASA NEO Feed returned no data');
      }

      const buckets: unknown = feed.near_earth_objects;
      if (!isRecord(buckets)) {
        throw new GraphQLError('NASA NEO Feed response has no date-keyed objects');
      }

      const asteroids = Object.values(buckets).flatMap((dailyObjects) => {
        if (!Array.isArray(dailyObjects)) {
          throw new GraphQLError('NASA NEO Feed response contains an invalid date bucket');
        }
        return dailyObjects.map((asteroid) => {
          if (!isRecord(asteroid)) {
            throw new GraphQLError('NASA NEO Feed response contains an invalid asteroid');
          }
          return asteroid as RawNearEarthObject;
        });
      });

      return {
        elementCount: feed.element_count,
        objects: asteroids.map((asteroid) => {
          const closeApproach = asteroid.close_approach_data?.[0];
          return {
            id: asteroid.id ?? null,
            name: asteroid.name ?? null,
            isPotentiallyHazardousAsteroid:
              asteroid.is_potentially_hazardous_asteroid ?? null,
            estimatedDiameterMinKm:
              asteroid.estimated_diameter?.kilometers?.estimated_diameter_min ?? null,
            estimatedDiameterMaxKm:
              asteroid.estimated_diameter?.kilometers?.estimated_diameter_max ?? null,
            closeApproachDate: closeApproach?.close_approach_date ?? null,
            relativeVelocityKph: closeApproach?.relative_velocity?.kilometers_per_hour ?? null,
            missDistanceKm: closeApproach?.miss_distance?.kilometers ?? null,
          };
        }),
      };
    },
  },
};
