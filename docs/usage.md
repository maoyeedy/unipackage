# Usage

## The page

- It needs a current desktop browser. Extracting straight to a folder works in Chrome and Edge; other browsers save a
  ZIP.
- Search covers paths and `.meta` text, in one package or in all the loaded ones.
- Files with the same content are listed once.

## Offline

Each [release](https://github.com/maoyeedy/unipackage/releases) has the page as a ZIP. Unzip it and serve the folder with
any web server; opening `index.html` from disk does not work.

## Command line

With [Node.js](https://nodejs.org) 24 or later, or [Bun](https://bun.sh):

```sh
npx unipackage inspect path/to/package.unitypackage
npx unipackage extract path/to/package.unitypackage -o out/
```

`npx unipackage help` lists the options.

Exit codes:

- `0`: done.
- `1`: the package could not be read, files already exist, or a file was skipped (the first two cases below).
- `2`: wrong usage.

## What is left out when you extract

Each case is reported.

- Files with an unsafe path, or a name your system cannot store.
- Files whose `.meta` is too large to read.
- All but the last of several entries with the same path, ignoring letter case.
- A `.meta` with an invalid GUID. Its file is still written.
- Project settings, unless you include them. `ProjectSettings/ProjectVersion.txt` is always left out.

The signature of a signed package is not checked.
