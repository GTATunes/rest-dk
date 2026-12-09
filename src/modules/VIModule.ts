import type { GTATunes } from '../types/gtatunes';
import GTATunesSDKModule from './GTATunesSDKModule';

export default class VIModule extends GTATunesSDKModule {
    getGame() {
        return this.sdk.$fetch<GTATunes.Game>(this.sdk.urls.games.game(['vi']));
    }

    getStations() {
        return this.sdk.$fetch<GTATunes.VI.Stations.Station[]>(this.sdk.urls.games.stations.all(['vi']));
    }

    getStation(station: string) {
        return this.sdk.$fetch<GTATunes.VI.Stations.Station>(this.sdk.urls.games.stations.single(['vi', station]));
    }

    getSongs(station: string) {
        return this.sdk.$fetch<GTATunes.VI.Stations.Song[]>(this.sdk.urls.games.stations.songs.all(['vi', station]));
    }

    getSong(station: string, song: string) {
        return this.sdk.$fetch<GTATunes.VI.Stations.Song>(
            this.sdk.urls.games.stations.songs.single(['vi', station, song])
        );
    }
}
