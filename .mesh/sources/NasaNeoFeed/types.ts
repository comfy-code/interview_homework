// @ts-nocheck

import type { InContextSdkMethod } from '@graphql-mesh/types';

export namespace NasaNeoFeedTypes {
  export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  /** The `String` scalar type represents textual data, represented as UTF-8 character sequences. The String type is most often used by GraphQL to represent free-form human-readable text. */
  String: { input: string; output: string; }
  /** The `Boolean` scalar type represents `true` or `false`. */
  Boolean: { input: boolean; output: boolean; }
  /** The `Int` scalar type represents non-fractional signed whole numeric values. Int can represent values between -(2^31) and 2^31 - 1. */
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  /** The `JSON` scalar type represents JSON values as specified by [ECMA-404](http://www.ecma-international.org/publications/files/ECMA-ST/ECMA-404.pdf). */
  JSON: { input: any; output: any; }
  URLPathTemplate: { input: unknown; output: unknown; }
  JSONSelection: { input: unknown; output: unknown; }
};

export type Query = {
  getNEOFeed?: Maybe<query_getNEOFeed>;
};


export type QuerygetNEOFeedArgs = {
  startDate?: InputMaybe<Scalars['String']['input']>;
  endDate?: InputMaybe<Scalars['String']['input']>;
};

export type query_getNEOFeed = {
  element_count?: Maybe<Scalars['Int']['output']>;
  near_earth_objects?: Maybe<Scalars['JSON']['output']>;
};

export type ConnectHTTP = {
  GET?: InputMaybe<Scalars['URLPathTemplate']['input']>;
  HEAD?: InputMaybe<Scalars['URLPathTemplate']['input']>;
  POST?: InputMaybe<Scalars['URLPathTemplate']['input']>;
  PUT?: InputMaybe<Scalars['URLPathTemplate']['input']>;
  PATCH?: InputMaybe<Scalars['URLPathTemplate']['input']>;
  DELETE?: InputMaybe<Scalars['URLPathTemplate']['input']>;
  headers?: InputMaybe<Array<HTTPHeaderMapping>>;
  body?: InputMaybe<Scalars['JSONSelection']['input']>;
  queryParams?: InputMaybe<Scalars['JSONSelection']['input']>;
};

export type HTTPHeaderMapping = {
  name: Scalars['String']['input'];
  value?: InputMaybe<Scalars['String']['input']>;
  from?: InputMaybe<Scalars['String']['input']>;
};

export type ConnectorErrors = {
  message?: InputMaybe<Scalars['JSONSelection']['input']>;
  extensions?: InputMaybe<Scalars['JSONSelection']['input']>;
};

export type BatchSettings = {
  maxSize?: InputMaybe<Scalars['Int']['input']>;
};

export type SourceHTTP = {
  baseURL: Scalars['String']['input'];
  headers?: InputMaybe<Array<HTTPHeaderMapping>>;
  queryParams?: InputMaybe<Scalars['JSONSelection']['input']>;
};

  export type QuerySdk = {
      
  getNEOFeed: InContextSdkMethod<Query['getNEOFeed'], QuerygetNEOFeedArgs, BaseMeshContext>
  };

  export type MutationSdk = {
    
  };

  export type SubscriptionSdk = {
    
  };

  export type Context = {
      ["NasaNeoFeed"]: { Query: QuerySdk, Mutation: MutationSdk, Subscription: SubscriptionSdk },
      
    };
}
