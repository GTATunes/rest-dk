#!/bin/bash
npx vite build &&
    npx tsc -p tsconfig.build.json &&
    cp -r ./src/types ./dist/types