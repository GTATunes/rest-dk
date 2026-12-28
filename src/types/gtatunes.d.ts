export namespace GTATunes {
    type GameKey = 'vc' | 'iii' | 'sa' | 'iv' | 'v' | 'vi';
    type GameSong = SanAndreas.Stations.Song | III.Stations.Song | ViceCity.Stations.Song | VI.Stations.Song;
    type GameStation = SanAndreas.Stations.Station | III.Stations.Station | ViceCity.Stations.Station | VI.Stations.Station;

    namespace Storage {
        type FileType = 'image' | 'audio' | 'json';

        type File = {
            /**
             * File name (e.g. "full_logo")
             */
            name: string;
            /**
             * File extension (e.g. "png")
             */
            extension: string;
            /**
             * Name with extension (e.g. "full_logo.png")
             */
            full_name: string;
            type: FileType;
            path: string;
        };

        type Directory = {
            name: string;
            path: string;
            files: File[];
            directories: Directory[];
        };
    }

    namespace Image {
        type Size = 'mini' | 'small' | 'medium' | 'large' | 'big' | number;
        type PredefinedSize = Exclude<Size, number>;
        type Format = 'png' | 'jpeg' | 'webp';
        type Map = Record<PredefinedSize, string>;
    }

    type Game = {
        $type: 'gtatunes.game';
        key: GameKey;
        long_name: string;
        short_name: string;
        full_logo: Image.Map;
        abbrev_logo: Image.Map;
    };

    type SupportedGame = {
        $type: 'gtatunes.supported-game';
        key: GameKey;
        name: string;
        available: boolean;
    };

    /** @experimental */
    type PlayableObject = {
        id: string;
        audio_path: string;
        duration_ms: number;
    }

    namespace SanAndreas {
        type Segment = {
            $type: 'gtatunes.sa.segment';
            id: string;
            /** @deprecated Use id instead */
            key: string;
            name: string;
            type: 'advert';
            audio_path: string;
            duration_ms: number;
        };

        namespace Stations {
            type WeatherType =
                | 'evening'
                | 'fog'
                | 'morning'
                | 'night'
                | 'rain'
                | 'smog'
                | 'sunny'
                | 'storm';

            type SegmentType =
                | 'weather'
                | 'bridge_announcement'
                | 'caller'
                | 'dj_talk'
                | 'station_jingle'
                | 'story';

            type Station = {
                $type: 'gtatunes.sa.station';
                id: string;
                /** @deprecated Use id instead */
                key: string;
                name: string;
                songs: Song[];
                segments: Segment[];
                icon: Image.Map;
            };

            type Song = {
                $type: 'gtatunes.sa.song';
                id: string;
                /** @deprecated Use id instead */
                key: string;
                name: string;
                artists: string[];
                year: number;
                intro_count: number;
                outro_count: number;
                audio_path: string;
                /**
                 * @internal
                 * @deprecated Use duration_ms
                 **/
                duration: number;
                duration_ms: number;
            };

            type Segment<Type extends SegmentType = SegmentType> = {
                $type: 'gtatunes.sa.station.segment';
                id: string;
                /** @deprecated Use id instead */
                key: string;
                name: string;
                type: Type;
                weather_type: Type extends 'weather' ? WeatherType : undefined;
                audio_path: string;
                duration_ms: number;
            };
        }
    }

    namespace III {
        namespace Stations {
            type Station = {
                $type: 'gtatunes.iii.station';
                id: string;
                /** @deprecated Use id instead */
                key: string;
                name: string;
                songs: Song[];
                segments: Segment[];
                icon: Image.Map;
            };

            type Song = {
                $type: 'gtatunes.iii.song';
                id: string;
                name: string;
                artists: string[];
                year: number;
                audio_path: string;
                /** @deprecated Use duration_ms instead */
                duration: number;
                duration_ms: number;
            };
        }
    }

    namespace ViceCity {
        namespace Stations {
            type Station = {
                $type: 'gtatunes.vc.station';
                id: string;
                /** @deprecated Use id instead */
                key: string;
                name: string;
                songs: Song[];
                segments: Segment[];
                icon: Image.Map;
            };

            type Song = {
                $type: 'gtatunes.vc.song';
                id: string;
                name: string;
                artists: string[];
                year: number;
                audio_path: string;
                /** @deprecated Use duration_ms instead */
                duration: number;
                duration_ms: number;
            };
        }
    }

    namespace VI {
        namespace Stations {
            type Station = {
                $type: 'gtatunes.vi.station';
                id: string;
                /** @deprecated Use id instead */
                key: string;
                name: string;
                songs: Song[];
                icon: Image.Map;
            };

            type Song = {
                $type: 'gtatunes.vi.song';
                id: string;
                name: string;
                artists: string[];
                cover: Image.Map;
                youtube_id: string | null;
                spotify_id: string | null;
                year?: number;
                audio_path: string;
                /** @deprecated Use duration_ms instead */
                duration: number;
                duration_ms: number;
            };
        }
    }
}