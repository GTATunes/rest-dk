import type { GTATunes } from '../types/gtatunes';
import GTATunesSDKModule from './GTATunesSDKModule';

export default class IIIModule extends GTATunesSDKModule {
    getGame() {
        return this.sdk.$fetch<GTATunes.Game>(this.sdk.urls.games.game(['iii']));
    }

    getStations() {
        return this.sdk.$fetch<GTATunes.III.Stations.Station[]>(this.sdk.urls.games.stations.all(['iii']));
    }

    getStation(station: string) {
        return this.sdk.$fetch<GTATunes.III.Stations.Station>(this.sdk.urls.games.stations.single(['iii', station]));
    }

    getSongs(station: string) {
        return this.sdk.$fetch<GTATunes.III.Stations.Song[]>(this.sdk.urls.games.stations.songs.all(['iii', station]));
    }

    getSong(station: string, song: string) {
        return this.sdk.$fetch<GTATunes.III.Stations.Song>(
            this.sdk.urls.games.stations.songs.single(['iii', station, song])
        );
    }
}
