const GTATUNES_URIS = {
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
    supportedGames: '/gtatunes/supported-games'
} as const;

export default GTATUNES_URIS;
