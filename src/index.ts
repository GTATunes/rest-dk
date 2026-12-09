import GTATunesRestSDK from './sdk/GTATunesRestSDK';
import type { GTATunesRestSDKOptions } from './types/gtatunes-rest-sdk';

export default function createGTATunesRestSDK(options?: GTATunesRestSDKOptions) {
    return new GTATunesRestSDK(options);
}
