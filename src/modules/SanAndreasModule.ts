import type { GTATunes } from '../types/gtatunes';
import GTATunesSDKModule from './GTATunesSDKModule';

export default class SanAndreasModule extends GTATunesSDKModule {
    getGame() {
        return this.sdk.$fetch<GTATunes.Game>(this.sdk.urls.games.game(['sa']));
    }

    getStations() {
        return this.sdk.$fetch<GTATunes.SanAndreas.Stations.Station[]>(this.sdk.urls.games.stations.all(['sa']));
    }

    getStation(station: string) {
        return this.sdk.$fetch<GTATunes.SanAndreas.Stations.Station>(
            this.sdk.urls.games.stations.single(['sa', station])
        );
    }

    getSongs(station: string) {
        return this.sdk.$fetch<GTATunes.SanAndreas.Stations.Song[]>(
            this.sdk.urls.games.stations.songs.all(['sa', station])
        );
    }

    getSong(station: string, song: string) {
        return this.sdk.$fetch<GTATunes.SanAndreas.Stations.Song>(
            this.sdk.urls.games.stations.songs.single(['sa', station, song])
        );
    }

    getGameSegments() {
        return this.sdk.$fetch<GTATunes.SanAndreas.Segment[]>(this.sdk.urls.games.segments.all(['sa']));
    }

    getGameSegment(segment: string) {
        return this.sdk.$fetch<GTATunes.SanAndreas.Segment>(this.sdk.urls.games.segments.single(['sa', segment]));
    }

    getStationSegments(station: string) {
        return this.sdk.$fetch<GTATunes.SanAndreas.Stations.Segment[]>(
            this.sdk.urls.games.stations.segments.all(['sa', station])
        );
    }

    getStationSegment(station: string, segment: string) {
        return this.sdk.$fetch<GTATunes.SanAndreas.Stations.Segment>(
            this.sdk.urls.games.stations.segments.single(['sa', station, segment])
        );
    }
}
