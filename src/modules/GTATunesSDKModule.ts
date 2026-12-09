import RestSDKModule from '../core/RestSDKModule';
import type GTATunesRestSDK from '../sdk/GTATunesRestSDK';

export default abstract class GTATunesSDKModule extends RestSDKModule<GTATunesRestSDK> {
    constructor(private readonly _sdk: GTATunesRestSDK) {
        super();
    }

    protected get sdk() {
        return this._sdk;
    }
}
