# UniPackage

See what's inside a `.unitypackage` before you import it.

![A package open in UniPackage: the file tree on the left, a model's preview and .meta on the right](docs/images/unipackage.png)

## Start

**Web app:** <https://maoyeedy.github.io/unipackage/>. Nothing to install, and your files never leave your PC.

It also compares two packages, searches all the open ones, and saves the files you want.

**Command line**, for scripts and CI:

```sh
npx unipackage inspect file.unitypackage
```

Offline use, all commands and details: [`docs/usage.md`](docs/usage.md).

## Development

See [`docs/DEVELOPMENT.md`](docs/DEVELOPMENT.md).

<sub>Inspired by [package-extractor](https://github.com/peraperavrc/package-extractor) by peraperavrc. Not affiliated with Unity Technologies.</sub>
