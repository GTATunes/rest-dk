import GTATUNES_URIS from '../consts/uris';
import type GTATunesRestSDK from './GTATunesRestSDK';
import type { GTATunesURIParams } from '../utils/createGTATunesURL';
import createGTATunesURL from '../utils/createGTATunesURL';
import type { GTATunesURIName } from '../types/gtatunes-rest-sdk';

type URLBuilderOptions<P extends GTATunesURIParams = GTATunesURIParams> = {
    uriParams?: P;
    query?: any;
};

export default class GTATunesURLs {
    /** @deprecated */
    private readonly $: Readonly<ReturnType<typeof this.createURLs>>;

    constructor(protected readonly sdk: GTATunesRestSDK) {
        this.$ = this.createURLs();
    }

    /** @deprecated */
    public get games(): Readonly<(typeof this.$)['games']> {
        return this.$.games;
    }

    /** @deprecated */
    public supportedGames(query?: any): string {
        return this.$.supportedGames(undefined, query);
    }

    public build(
        name: GTATunesURIName,
        options?: URLBuilderOptions
    ): string {
        return this.rawBuild(GTATUNES_URIS[name], options);
    }

    public rawBuild(uri: string, options?: URLBuilderOptions): string {
        return createGTATunesURL({
            uri,
            query: options?.query,
            uriParams: options?.uriParams,
            host: this.sdk.options.host,
            api: this.sdk.options.version
        });
    }

    protected urlFunc<P extends GTATunesURIParams | undefined = GTATunesURIParams | undefined>(uri: string) {
        return (uriParams: P, query?: any) =>
            this.rawBuild(uri, {
                query: query,
                uriParams: uriParams ?? []
            });
    }

    /** @deprecated */
    protected createURLs() {
        const $ = this.urlFunc.bind(this);

        return {
            games: {
                game: $<[game: string]>(GTATUNES_URIS.games.single),
                logo: {
                    full: $<[game: string]>(GTATUNES_URIS.games.full_logo),
                    abbrev: $<[game: string]>(GTATUNES_URIS.games.abbrev_logo)
                },
                segments: {
                    all: $<[game: string]>(GTATUNES_URIS.games.segments.all),
                    single: $<[game: string, segment: string]>(GTATUNES_URIS.games.segments.single),
                    audio: $<[game: string, segment: string]>(GTATUNES_URIS.games.segments.audio)
                },
                stations: {
                    all: $<[game: string]>(GTATUNES_URIS.games.stations.all),
                    single: $<[game: string, station: string]>(GTATUNES_URIS.games.stations.single),
                    icon: $<[game: string, station: string]>(GTATUNES_URIS.games.stations.icon),
                    songs: {
                        all: $<[game: string, station: string]>(GTATUNES_URIS.games.stations.songs.all),
                        single: $<[game: string, station: string, song: string]>(
                            GTATUNES_URIS.games.stations.songs.single
                        ),
                        audio: $<[game: string, station: string, song: string]>(
                            GTATUNES_URIS.games.stations.songs.audio
                        ),
                        cover: $<[game: string, station: string, song: string]>(
                            GTATUNES_URIS.games.stations.songs.cover
                        )
                    },
                    segments: {
                        all: $<[game: string, station: string]>(GTATUNES_URIS.games.stations.segments.all),
                        single: $<[game: string, station: string, segment: string]>(
                            GTATUNES_URIS.games.stations.segments.single
                        ),
                        audio: $<[game: string, station: string, segment: string]>(
                            GTATUNES_URIS.games.stations.segments.audio
                        )
                    }
                }
            },
            supportedGames: $<undefined>(GTATUNES_URIS.supportedGames)
        } as const;
    }
}
