import type { GTATunes } from '../types/gtatunes';
import GTATunesSDKModule from './GTATunesSDKModule';

export default class ViceCityModule extends GTATunesSDKModule {
    getGame() {
        return this.sdk.$fetch<GTATunes.Game>(this.sdk.urls.games.game(['vc']));
    }

    getStations() {
        return this.sdk.$fetch<GTATunes.ViceCity.Stations.Station[]>(this.sdk.urls.games.stations.all(['vc']));
    }

    getStation(station: string) {
        return this.sdk.$fetch<GTATunes.ViceCity.Stations.Station>(
            this.sdk.urls.games.stations.single(['vc', station])
        );
    }

    getSongs(station: string) {
        return this.sdk.$fetch<GTATunes.ViceCity.Stations.Song[]>(
            this.sdk.urls.games.stations.songs.all(['vc', station])
        );
    }

    getSong(station: string, song: string) {
        return this.sdk.$fetch<GTATunes.ViceCity.Stations.Song>(
            this.sdk.urls.games.stations.songs.single(['vc', station, song])
        );
    }
}
