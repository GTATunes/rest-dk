import type RestSDK from '../core/RestSDK';
import GTATunesURLs from './GTATunesURLs';
import SanAndreasModule from '../modules/SanAndreasModule';
import type { GTATunesRestSDKModules, GTATunesRestSDKOptions } from '../types/gtatunes-rest-sdk';
import { $fetch } from 'ofetch';
import type { GTATunes } from '../types/gtatunes';
import IIIModule from '../modules/IIIModule';
import ViceCityModule from '../modules/ViceCityModule';
import VIModule from '../modules/VIModule';

export default class GTATunesRestSDK implements RestSDK<GTATunesRestSDKModules> {
    private _m: GTATunesRestSDKModules;
    public readonly options: Required<GTATunesRestSDKOptions>;
    public readonly urls: GTATunesURLs;
    public readonly $fetch: typeof $fetch;

    constructor(options?: GTATunesRestSDKOptions) {
        // --- DEFAULTS --- //
        options ??= {};
        options.host ??= 'https://cmdstr.dev';
        options.version ??= 1;
        // ---------------- //

        this.options = options as Required<GTATunesRestSDKOptions>;

        this._m = {
            sa: new SanAndreasModule(this),
            iii: new IIIModule(this),
            vc: new ViceCityModule(this),
            vi: new VIModule(this)
        };

        this.urls = new GTATunesURLs(this);
        this.$fetch = this.createOFetch();
    }

    private createOFetch(): typeof $fetch {
        return $fetch.create({
            agent: 'GTATunes REST SDK'
        });
    }

    supportedGames() {
        return this.$fetch<GTATunes.SupportedGame[]>(this.urls.supportedGames());
    }

    get m() {
        return this._m;
    }
}
