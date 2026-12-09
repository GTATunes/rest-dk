import type RestSDK from './RestSDK';

export default abstract class RestSDKModule<SDK extends RestSDK<any>> {
    protected abstract get sdk(): SDK;
}
