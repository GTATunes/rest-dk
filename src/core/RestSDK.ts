import type { GenericModuleMap } from './types';

export default interface RestSDK<Modules extends GenericModuleMap<any>> {
    get m(): Readonly<Modules>;
}
