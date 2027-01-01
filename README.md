# wesnoth-map-diff

> 🗺 Print the diff between two Wesnoth maps

## Setup

1 - Make sure you have Node on your system. If you don't have it, install it. If you are using macOS or Linux, you can install Node using [nvm](https://github.com/nvm-sh/nvm). On Windows, use [nvm-windows](https://github.com/coreybutler/nvm-windows).

2 - Open the terminal in the `wesnoth-map-diff` folder and run the following command to install the project dependencies:

```
npm i
```

3 - Then, run the following command to build it:

```
npm run build:dev
```

4 - Finally, run it using `node ./build/index.js [path for the old map] [path for the new map] [output filename]`. For instance:

```
node ./build/index.js old.map new.map output.png
```

For a newly added map, provide an empty file (or `/dev/null` on Unix) as the old map.
The output shows a blank left side and the new map on the right. The new map file
must not be empty; missing files are reported as errors.

## Contributing

Run tests:

```
npm run test
```

Run lint:

```
npm run lint
```
