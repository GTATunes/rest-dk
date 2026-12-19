import qs from 'qs';

function createUrl<P extends GTATunesURIParams>(uri: string, parameters: P, query: any = undefined): string {
    let index = 0;
    const isParamArray = Array.isArray(parameters);

    uri = uri.replace(/:([A-Za-z0-9_]+)/g, (_, name: string) => {
        let value: string | undefined;

        if (isParamArray) {
            value = parameters[index++];
        } else {
            value = parameters[name];
        }

        if (value === undefined) {
            throw new Error(`Missing URL parameter: ${name}`);
        }

        return encodeURIComponent(value);
    });

    if (query) {
        const queryGroups: string[] = [];
        let otherQuery = query;

        if (typeof query === 'object' && !Array.isArray(query)) {
            const { filters, sort, ...rest } = query;
            otherQuery = rest;

            for (const [key, value] of Object.entries({ filters, sort })) {
                const encoded = qs.stringify({ [key]: value }, { arrayFormat: 'indices' });

                if (encoded) {
                    queryGroups.push(encoded);
                }
            }
        }

        const encodedOtherQuery = qs.stringify(otherQuery, {
            arrayFormat: 'repeat'
        });

        if (encodedOtherQuery) {
            queryGroups.push(encodedOtherQuery);
        }

        if (queryGroups.length) {
            const JOIN_CHAR = uri.includes('?') ? '&' : '?'

            uri += `${JOIN_CHAR}${queryGroups.join('&')}`;
        }
    }

    return uri;
}

export type GTATunesURIParams = string[];

export type CreateGTATunesURLOptions = {
    host: string;
    api?: number;
    uri: string;
    uriParams?: GTATunesURIParams;
    query?: any;
};

export default function (options: CreateGTATunesURLOptions): string {
    let prefix = options.host;

    const API_PREFIX = `/api/v${options.api}`;

    if (options.api && !options.uri.startsWith(API_PREFIX)) {
        prefix += `/api/v${options.api}`;
    }

    return prefix + createUrl(options.uri, options.uriParams ?? [], options.query);
}
