// @ts-nocheck
import { GraphQLResolveInfo, SelectionSetNode, FieldNode, GraphQLScalarType, GraphQLScalarTypeConfig } from 'graphql';
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
import { gql } from '@graphql-mesh/utils';

import type { GetMeshOptions } from '@graphql-mesh/runtime';
import type { YamlConfig } from '@graphql-mesh/types';
import { defaultImportFn, handleImport } from '@graphql-mesh/utils';
import { MemPubSub } from '@graphql-hive/pubsub';
import { AsyncDisposableStack } from '@whatwg-node/disposablestack';
import { Logger } from '@graphql-hive/logger';
import type { MeshResolvedSource } from '@graphql-mesh/runtime';
import type { MeshTransform, MeshPlugin } from '@graphql-mesh/types';
import { printWithCache } from '@graphql-mesh/utils';
import { createMeshHTTPHandler, MeshHTTPHandler } from '@graphql-mesh/http';
import { getMesh, type ExecuteMeshFn, type SubscribeMeshFn, type MeshContext as BaseMeshContext, type MeshInstance } from '@graphql-mesh/runtime';
import { MeshStore, FsStoreStorageAdapter } from '@graphql-mesh/store';
import { path as pathModule } from '@graphql-mesh/cross-helpers';
import type { ImportFn } from '@graphql-mesh/types';
import { fakePromise, fakeRejectPromise } from '@whatwg-node/promise-helpers';
import type { NasaNeoFeedTypes } from './sources/NasaNeoFeed/types';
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

export type WithIndex<TObject> = TObject & Record<string, any>;
export type ResolversObject<TObject> = WithIndex<TObject>;

export type ResolverTypeWrapper<T> = Promise<T> | T;


export type ResolverWithResolve<TResult, TParent, TContext, TArgs> = {
  resolve: ResolverFn<TResult, TParent, TContext, TArgs>;
};

export type LegacyStitchingResolver<TResult, TParent, TContext, TArgs> = {
  fragment: string;
  resolve: ResolverFn<TResult, TParent, TContext, TArgs>;
};

export type NewStitchingResolver<TResult, TParent, TContext, TArgs> = {
  selectionSet: string | ((fieldNode: FieldNode) => SelectionSetNode);
  resolve: ResolverFn<TResult, TParent, TContext, TArgs>;
};
export type StitchingResolver<TResult, TParent, TContext, TArgs> = LegacyStitchingResolver<TResult, TParent, TContext, TArgs> | NewStitchingResolver<TResult, TParent, TContext, TArgs>;
export type Resolver<TResult, TParent = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>, TArgs = Record<PropertyKey, never>> =
  | ResolverFn<TResult, TParent, TContext, TArgs>
  | ResolverWithResolve<TResult, TParent, TContext, TArgs>
  | StitchingResolver<TResult, TParent, TContext, TArgs>;

export type ResolverFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => Promise<TResult> | TResult;

export type SubscriptionSubscribeFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => AsyncIterable<TResult> | Promise<AsyncIterable<TResult>>;

export type SubscriptionResolveFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => TResult | Promise<TResult>;

export interface SubscriptionSubscriberObject<TResult, TKey extends string, TParent, TContext, TArgs> {
  subscribe: SubscriptionSubscribeFn<{ [key in TKey]: TResult }, TParent, TContext, TArgs>;
  resolve?: SubscriptionResolveFn<TResult, { [key in TKey]: TResult }, TContext, TArgs>;
}

export interface SubscriptionResolverObject<TResult, TParent, TContext, TArgs> {
  subscribe: SubscriptionSubscribeFn<any, TParent, TContext, TArgs>;
  resolve: SubscriptionResolveFn<TResult, any, TContext, TArgs>;
}

export type SubscriptionObject<TResult, TKey extends string, TParent, TContext, TArgs> =
  | SubscriptionSubscriberObject<TResult, TKey, TParent, TContext, TArgs>
  | SubscriptionResolverObject<TResult, TParent, TContext, TArgs>;

export type SubscriptionResolver<TResult, TKey extends string, TParent = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>, TArgs = Record<PropertyKey, never>> =
  | ((...args: any[]) => SubscriptionObject<TResult, TKey, TParent, TContext, TArgs>)
  | SubscriptionObject<TResult, TKey, TParent, TContext, TArgs>;

export type TypeResolveFn<TTypes, TParent = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>> = (
  parent: TParent,
  context: TContext,
  info: GraphQLResolveInfo
) => Maybe<TTypes> | Promise<Maybe<TTypes>>;

export type IsTypeOfResolverFn<T = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>> = (obj: T, context: TContext, info: GraphQLResolveInfo) => boolean | Promise<boolean>;

export type NextResolverFn<T> = () => Promise<T>;

export type DirectiveResolverFn<TResult = Record<PropertyKey, never>, TParent = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>, TArgs = Record<PropertyKey, never>> = (
  next: NextResolverFn<TResult>,
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => TResult | Promise<TResult>;





/** Mapping between all available schema types and the resolvers types */
export type ResolversTypes = ResolversObject<{
  Query: ResolverTypeWrapper<Record<PropertyKey, never>>;
  query_getNEOFeed: ResolverTypeWrapper<query_getNEOFeed>;
  Int: ResolverTypeWrapper<Scalars['Int']['output']>;
  JSON: ResolverTypeWrapper<Scalars['JSON']['output']>;
  ConnectHTTP: ConnectHTTP;
  URLPathTemplate: ResolverTypeWrapper<Scalars['URLPathTemplate']['output']>;
  HTTPHeaderMapping: HTTPHeaderMapping;
  JSONSelection: ResolverTypeWrapper<Scalars['JSONSelection']['output']>;
  ConnectorErrors: ConnectorErrors;
  BatchSettings: BatchSettings;
  SourceHTTP: SourceHTTP;
  String: ResolverTypeWrapper<Scalars['String']['output']>;
  Boolean: ResolverTypeWrapper<Scalars['Boolean']['output']>;
}>;

/** Mapping between all available schema types and the resolvers parents */
export type ResolversParentTypes = ResolversObject<{
  Query: Record<PropertyKey, never>;
  query_getNEOFeed: query_getNEOFeed;
  Int: Scalars['Int']['output'];
  JSON: Scalars['JSON']['output'];
  ConnectHTTP: ConnectHTTP;
  URLPathTemplate: Scalars['URLPathTemplate']['output'];
  HTTPHeaderMapping: HTTPHeaderMapping;
  JSONSelection: Scalars['JSONSelection']['output'];
  ConnectorErrors: ConnectorErrors;
  BatchSettings: BatchSettings;
  SourceHTTP: SourceHTTP;
  String: Scalars['String']['output'];
  Boolean: Scalars['Boolean']['output'];
}>;

export type connectDirectiveArgs = {
  source?: Maybe<Scalars['String']['input']>;
  http?: Maybe<ConnectHTTP>;
  selection: Scalars['JSONSelection']['input'];
  entity?: Maybe<Scalars['Boolean']['input']>;
  errors?: Maybe<ConnectorErrors>;
  isSuccess?: Maybe<Scalars['JSONSelection']['input']>;
  batch?: Maybe<BatchSettings>;
};

export type connectDirectiveResolver<Result, Parent, ContextType = MeshContext, Args = connectDirectiveArgs> = DirectiveResolverFn<Result, Parent, ContextType, Args>;

export type sourceDirectiveArgs = {
  name: Scalars['String']['input'];
  http: SourceHTTP;
  errors?: Maybe<ConnectorErrors>;
  isSuccess?: Maybe<Scalars['JSONSelection']['input']>;
};

export type sourceDirectiveResolver<Result, Parent, ContextType = MeshContext, Args = sourceDirectiveArgs> = DirectiveResolverFn<Result, Parent, ContextType, Args>;

export type linkDirectiveArgs = {
  url: Scalars['String']['input'];
  import?: Maybe<Array<Maybe<Scalars['String']['input']>>>;
};

export type linkDirectiveResolver<Result, Parent, ContextType = MeshContext, Args = linkDirectiveArgs> = DirectiveResolverFn<Result, Parent, ContextType, Args>;

export type QueryResolvers<ContextType = MeshContext, ParentType extends ResolversParentTypes['Query'] = ResolversParentTypes['Query']> = ResolversObject<{
  getNEOFeed?: Resolver<Maybe<ResolversTypes['query_getNEOFeed']>, ParentType, ContextType, Partial<QuerygetNEOFeedArgs>>;
}>;

export type query_getNEOFeedResolvers<ContextType = MeshContext, ParentType extends ResolversParentTypes['query_getNEOFeed'] = ResolversParentTypes['query_getNEOFeed']> = ResolversObject<{
  element_count?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  near_earth_objects?: Resolver<Maybe<ResolversTypes['JSON']>, ParentType, ContextType>;
}>;

export interface JSONScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['JSON'], any> {
  name: 'JSON';
}

export interface URLPathTemplateScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['URLPathTemplate'], any> {
  name: 'URLPathTemplate';
}

export interface JSONSelectionScalarConfig extends GraphQLScalarTypeConfig<ResolversTypes['JSONSelection'], any> {
  name: 'JSONSelection';
}

export type Resolvers<ContextType = MeshContext> = ResolversObject<{
  Query?: QueryResolvers<ContextType>;
  query_getNEOFeed?: query_getNEOFeedResolvers<ContextType>;
  JSON?: GraphQLScalarType;
  URLPathTemplate?: GraphQLScalarType;
  JSONSelection?: GraphQLScalarType;
}>;

export type DirectiveResolvers<ContextType = MeshContext> = ResolversObject<{
  connect?: connectDirectiveResolver<any, any, ContextType>;
  source?: sourceDirectiveResolver<any, any, ContextType>;
  link?: linkDirectiveResolver<any, any, ContextType>;
}>;

export type MeshInContextSDK = NasaNeoFeedTypes.Context;

export type MeshContext = BaseMeshContext & MeshInContextSDK;


const baseDir = (() => {
  return pathModule.join(typeof __dirname === 'string' ? __dirname : '/', '..');
})();

const importFn: ImportFn = <T>(moduleId: string) => {
  const relativeModuleId = (pathModule.isAbsolute(moduleId) ? pathModule.relative(baseDir, moduleId) : moduleId).split('\\').join('/').replace(baseDir + '/', '');
  switch(relativeModuleId) {
    case ".mesh/sources/NasaNeoFeed/schemaWithAnnotations":
      return import("./sources/NasaNeoFeed/schemaWithAnnotations") as T;
    
    default:
      return fakeRejectPromise(new Error(`Cannot find module '${relativeModuleId}'.`));
  }
};

const rootStore = new MeshStore('.mesh', new FsStoreStorageAdapter({
  cwd: baseDir,
  importFn,
  fileType: "ts",
}), {
  readonly: true,
  validate: false
});

export const rawServeConfig: YamlConfig.Config['serve'] = undefined as any
export async function getMeshOptions(): Promise<GetMeshOptions> {
const pubsub = new MemPubSub();
const disposables = new AsyncDisposableStack();
const sourcesStore = rootStore.child('sources');
const log = new Logger({ prefix: "" });
const MeshCache = await import("@graphql-mesh/cache-localforage").then(handleImport);
  const cache = new MeshCache({
      ...{},
      importFn,
      log,
    })
const fetchFn = await import('@whatwg-node/fetch').then(m => m?.fetch || m);
const sources: MeshResolvedSource[] = [];
const transforms: MeshTransform[] = [];
const additionalEnvelopPlugins: MeshPlugin<any>[] = [];
const nasaNeoFeedTransforms = [];
const additionalTypeDefs = [] as any[];
const NasaNeoFeedHandler = await import("@graphql-mesh/json-schema").then(handleImport);
const nasaNeoFeedHandler = new NasaNeoFeedHandler({
              name: "NasaNeoFeed",
              config: {"endpoint":"https://api.nasa.gov/neo/rest/v1","queryParams":{"api_key":"DEMO_KEY"},"operations":[{"type":"Query","field":"getNEOFeed","path":"/feed?start_date={args.startDate}&end_date={args.endDate}","method":"GET","responseSchema":"./json-schemas/neo.feed.schema.json","responseTypeName":"NasaNeoFeedResponse","argTypeMap":{"startDate":{"type":"string"},"endDate":{"type":"string"}}}]},
              baseDir,
              cache,
              pubsub,
              store: sourcesStore.child("NasaNeoFeed"), log: log.child({ source: "NasaNeoFeed" }),
              importFn,
            });
sources[0] = {
          name: 'NasaNeoFeed',
          handler: nasaNeoFeedHandler,
          transforms: nasaNeoFeedTransforms
        }
const additionalResolvers = [] as any[]
const Merger = await import("@graphql-mesh/merger-bare").then(handleImport);
const merger = new Merger({
        cache,
        pubsub, log: log.child({ merger: "bare" }),
        store: rootStore.child("bare")
      })
const documentHashMap = {
        "87e91b9befbb698a9810d6dda0011a264ffa66b6651bf7bb10ab57222de03fdc": GetNeoFeedDocument
      }
const usePersistedOperations = await import('@graphql-yoga/plugin-persisted-operations').then(m => m?.usePersistedOperations);
additionalEnvelopPlugins.push(usePersistedOperations({
        getPersistedOperation(key) {
          return documentHashMap[key];
        },
        allowArbitraryOperations: true,
        ...{}
      }))

  return {
    sources,
    transforms,
    additionalTypeDefs,
    additionalResolvers,
    cache,
    pubsub,
    disposables,
    merger,
    log,
    additionalEnvelopPlugins,
    get documents() {
      return [
      {
        document: GetNeoFeedDocument,
        get rawSDL() {
          return printWithCache(GetNeoFeedDocument);
        },
        location: 'GetNeoFeedDocument.graphql',
        sha256Hash: '87e91b9befbb698a9810d6dda0011a264ffa66b6651bf7bb10ab57222de03fdc'
      }
    ];
    },
    fetchFn,
  };
}

export function createBuiltMeshHTTPHandler<TServerContext = {}>(): MeshHTTPHandler<TServerContext> {
  return createMeshHTTPHandler<TServerContext>({
    baseDir,
    getBuiltMesh: getBuiltMesh,
    rawServeConfig: undefined,
  })
}


let meshInstance$: Promise<MeshInstance> | undefined;

export const pollingInterval = null;

export function getBuiltMesh(): Promise<MeshInstance> {
  if (meshInstance$ == null) {
    if (pollingInterval) {
      setInterval(() => {
        getMeshOptions()
        .then(meshOptions => getMesh(meshOptions))
        .then(newMesh =>
          meshInstance$.then(oldMesh => {
            oldMesh.destroy()
            meshInstance$ = fakePromise(newMesh)
          })
        ).catch(err => {
          console.error("Mesh polling failed so the existing version will be used:", err);
        });
      }, pollingInterval)
    }
    meshInstance$ = getMeshOptions().then(meshOptions => getMesh(meshOptions)).then(mesh => {
      mesh.deferDispose(() => {
        meshInstance$ = undefined;
      });
      return mesh;
    }).catch((err) => {
      meshInstance$ = undefined;
      return fakeRejectPromise(err);
    });
  }
  return meshInstance$;
}

export const execute: ExecuteMeshFn = (...args) => getBuiltMesh().then(({ execute }) => execute(...args));

export const subscribe: SubscribeMeshFn = (...args) => getBuiltMesh().then(({ subscribe }) => subscribe(...args));
export function getMeshSDK<TGlobalContext = any, TOperationContext = any>(globalContext?: TGlobalContext) {
  const sdkRequester$ = getBuiltMesh().then(({ sdkRequesterFactory }) => sdkRequesterFactory(globalContext));
  return getSdk<TOperationContext, TGlobalContext>((...args) => sdkRequester$.then(sdkRequester => sdkRequester(...args)));
}
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type GetNeoFeedQueryVariables = Exact<{
  startDate?: string | null | undefined;
  endDate?: string | null | undefined;
}>;


export type GetNeoFeedQuery = { getNEOFeed: { element_count: number | null, near_earth_objects: any } | null };


export const GetNeoFeedDocument = gql`
    query GetNeoFeed($startDate: String, $endDate: String) {
  getNEOFeed(startDate: $startDate, endDate: $endDate) {
    element_count
    near_earth_objects
  }
}
    ` as unknown as DocumentNode<GetNeoFeedQuery, GetNeoFeedQueryVariables>;


export type Requester<C = {}> = <R, V>(doc: DocumentNode, vars?: V, options?: C) => Promise<R> | AsyncIterable<R>
export function getSdk<C>(requester: Requester<C>) {
  return {
    GetNeoFeed(variables?: GetNeoFeedQueryVariables, options?: C): Promise<GetNeoFeedQuery> {
      return requester<GetNeoFeedQuery, GetNeoFeedQueryVariables>(GetNeoFeedDocument, variables, options) as Promise<GetNeoFeedQuery>;
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;