# @gtatunes/rest-dk

GTATunes REST API Developer Kit.

## Installation

Add the following package definition to your `package.json`:

```json
{
    "dependencies": {
        "@gtatunes/rest-dk": "github:gtatunes/rest-dk#v0.0.4-prerelease"
    }
}
```

```bash
npm install @gtatunes/rest-dk # soon™
```

## API Types

All API types are exposed through [`src/types/gtatunes.d.ts`](https://github.com/GTATunes/rest-dk/blob/main/src/types/gtatunes.d.ts).

It is not recommended to copy these types directly into your project, as they may change in future releases.

## Setup

You can get started by using the `createGTATunesRestSDK` function exposed by the package's entry point.

```ts
const rest = createGTATunesRestSDK({
    host: 'https://cmdstr.dev', // GTATunes API host
    version: 1 // API version
});
```

## SDK Modules

The SDK exposes modules for each supported game through the `m` property.

| Game | Module Key | Available |
|---|---|---|
| [III](https://github.com/GTATunes/rest-dk/blob/main/src/modules/IIIModule.ts) | `iii` | **Yes** |
| [Vice City](https://github.com/GTATunes/rest-dk/blob/main/src/modules/ViceCityModule.ts) | `vc` | **Yes** |
| [San Andreas](https://github.com/GTATunes/rest-dk/blob/main/src/modules/SanAndreasModule.ts) | `sa` | **Yes** |
| ~~V~~ | ~~`v`~~ | **No** |
| ~~IV~~ | ~~`iv`~~ | **No** |
| [VI](https://github.com/GTATunes/rest-dk/blob/main/src/modules/VIModule.ts) | `vi` | **Yes** |

## URLs

The SDK exposes a `urls` property for building GTATunes resource URLs.

### build

The `build` method allows you to construct a URI using a key defined in the `uris` constant.

```ts
rest.urls.build(
    'games.full_logo', // See "src/consts/uris.ts"
    {
        query: { // Query parameters
            size: 'large'
        },
        uriParams: ['sa'] // URI parameters
    }
);
```

### rawBuild

The `rawBuild` method allows you to construct your own URI instead of using one of the predefined URI keys.

```ts
rest.urls.rawBuild(
    '/gtatunes/games/:game/full_logo',
    {
        query: { // Query parameters
            size: 'large'
        },
        uriParams: ['sa'] // URI parameters
    }
);
```

*With the default values defined in the setup example, both URL-building examples would produce the following URL:*

```text
https://cmdstr.dev/api/v1/gtatunes/games/sa/full_logo?size=large
```

### URI Parameters and Query Parameters

The `query` option is used to define **query parameters** (e.g., `?size=large` in this case).

The `uriParams` option is used to define **URI parameters**. Any segment of a URI containing a `:varName` placeholder is considered a URI parameter.

The value of `uriParams` must be an array containing the parameter values in the same order as their corresponding placeholders appear in the URI.

For example, given the following URI:

```text
/gtatunes/games/:game/stations/:station/songs/:song
```

The corresponding `uriParams` would be:

```ts
['sa', 'master_sounds', '01a1f186-f989-767b-929d-648f6f5f2244']
```

These parameters would output the following URL, with the default host and apiVersion from the setup:

```text
https://cmdstr.dev/api/v1/gtatunes/games/sa/stations/master_sounds/songs/01a1f186-f989-767b-929d-648f6f5f2244
```

## Examples

### List GTA San Andreas Stations & Songs

```ts
const rest = createGTATunesRestSDK();
const stations = await rest.m.sa.getStations();

for (const station of stations) {
    console.log(
        `  ${station.name}\n`
    );

    for (const song of station.songs) {
        console.log(
            `| ${song.name}\n` +
            `| ${song.artists.join(', ')}\n` +
            `| ${song.duration_ms / 1000}s\n` +
            '|'
        );
    }

    console.log();
}
```