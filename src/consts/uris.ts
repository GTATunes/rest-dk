const GTATUNES_URIS = {
    /** @deprecated */
    games: {
        single: '/gtatunes/games/:game',
        full_logo: '/gtatunes/games/:game/full_logo',
        abbrev_logo: '/gtatunes/games/:game/abbrev_logo',
        segments: {
            all: '/gtatunes/games/:game/segments',
            single: '/gtatunes/games/:game/segments/:segment',
            audio: '/gtatunes/games/:game/segments/:segment/audio'
        },
        stations: {
            all: '/gtatunes/games/:game/stations',
            single: '/gtatunes/games/:game/stations/:station',
            icon: '/gtatunes/games/:game/stations/:station/icon',
            songs: {
                all: '/gtatunes/games/:game/stations/:station/songs',
                single: '/gtatunes/games/:game/stations/:station/songs/:song',
                audio: '/gtatunes/games/:game/stations/:station/songs/:song/audio',
                /** only available for GTA VI */
                cover: '/gtatunes/games/:game/stations/:station/songs/:song/cover'
            },
            segments: {
                all: '/gtatunes/games/:game/stations/:station/segments',
                single: '/gtatunes/games/:game/stations/:station/segments/:segment',
                audio: '/gtatunes/games/:game/stations/:station/segments/:segment/audio'
            }
        }
    },
    supportedGames: '/gtatunes/supported-games',
    'games.all': '/gtatunes/games',
    'games.single': '/gtatunes/games/:game',
    'games.full_logo': '/gtatunes/games/:game/full_logo',
    'games.abbrev_logo': '/gtatunes/games/:game/abbrev_logo',
    'games.segments.all': '/gtatunes/games/:game/segments',
    'games.segments.single': '/gtatunes/games/:game/segments/:segment',
    'games.segments.audio': '/gtatunes/games/:game/segments/:segment/audio',
    'games.stations.all': '/gtatunes/games/:game/stations',
    'games.stations.single': '/gtatunes/games/:game/stations/:station',
    'games.stations.icon': '/gtatunes/games/:game/stations/:station/icon',
    'games.stations.songs.all': '/gtatunes/games/:game/stations/:station/songs',
    'games.stations.songs.single': '/gtatunes/games/:game/stations/:station/songs/:song',
    'games.stations.songs.audio': '/gtatunes/games/:game/stations/:station/songs/:song/audio',
    /** only available for GTA VI */
    'games.stations.songs.cover': '/gtatunes/games/:game/stations/:station/songs/:song/cover',
    'games.stations.segments.all': '/gtatunes/games/:game/stations/:station/segments',
    'games.stations.segments.single': '/gtatunes/games/:game/stations/:station/segments/:segment',
    'games.stations.segments.audio': '/gtatunes/games/:game/stations/:station/segments/:segment/audio'
} as const;

export default GTATUNES_URIS;
