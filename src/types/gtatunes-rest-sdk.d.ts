import type IIIModule from '../modules/IIIModule';
import type SanAndreasModule from '../modules/SanAndreasModule';
import type ViceCityModule from '../modules/ViceCityModule';
import type VIModule from '../modules/VIModule';

export type GTATunesRestSDKModules = {
    sa: SanAndreasModule;
    iii: IIIModule;
    vc: ViceCityModule;
    vi: VIModule;
};

export type GTATunesRestSDKOptions = {
    host?: string;
    version?: 1;
};
