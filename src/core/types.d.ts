import type { RestSDKModule } from './RestSDKModule';

type GenericModuleMap<SDK extends RestSDK<any>> = Record<string, RestSDKModule<SDK>>;
