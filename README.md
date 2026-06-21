# mycelium-for-bim2rdt

A [Mycelium](https://connectivespine.org) connector for **BIM2RDT** — Building Information Models to Robot-Ready Site Digital Twins.

Emits Connective Spine v0.1 records that join robot-ready twin elements back to their source BIM via `ifcGuid`, tagged with site zones and work packages.

## Two ways to use it

1. **Desktop app** — a double-click app (Windows / macOS / Linux) that runs the connector and shows the output in a window. No Node install needed. See [Desktop app](#desktop-app).
2. **CLI** — run it from a terminal or wire it into a pipeline. See [CLI](#cli).

## Desktop app

Download the installer for your OS from the [Releases page](https://github.com/thomhoffer-arch/Mycelium-for-BIM2RDT/releases):

| OS | File | How to run |
| --- | --- | --- |
| Windows | `BIM2RDT Connector Setup x.y.z.exe` | Double-click to install, then launch from the Start menu / desktop shortcut. |
| macOS | `BIM2RDT Connector-x.y.z.dmg` | Open the `.dmg`, drag the app to Applications, then open it. |
| Linux | `BIM2RDT Connector-x.y.z.AppImage` | `chmod +x` then double-click / run it. |

> **Unsigned builds:** these installers are not yet code-signed.
> - **macOS:** the first launch is blocked by Gatekeeper — right-click the app → **Open** → **Open**, or run `xattr -dr com.apple.quarantine "/Applications/BIM2RDT Connector.app"`.
> - **Windows:** SmartScreen may warn — click **More info** → **Run anyway**.

### Build the installers yourself

Installers are built on native runners by [`.github/workflows/release.yml`](.github/workflows/release.yml). Push a version tag to produce a Release with all three:

```sh
git tag v0.1.0
git push origin v0.1.0
```

You can also trigger the workflow manually from the Actions tab, or build locally for your current OS:

```sh
cd desktop
npm install
npm run dist      # output lands in desktop/dist/
```

## CLI

### Install

```sh
npm install
```

### Run

```sh
npm install
```

## Run

```sh
node connector.mjs
```

Should print `"conformant": true` for every record.

Or, after `npm install -g .`, run it as a command:

```sh
bim2rdt-connector
```

## What it emits

Each record carries:

- `source: "bim2rdt"`
- `ifcGuid` — joins back to the source BIM element
- `classification` — NL-SfB / Uniclass / OmniClass code
- `workPackage` — WBS reference
- `zone` — site region the robot operates in
- `freshness.confidence: "derived"` — output is computed from BIM input

## Wire it to a real BIM2RDT pipeline

Replace `fetchSource()` in [`lib/run.mjs`](lib/run.mjs) with a call to your BIM2RDT pipeline (REST endpoint, MCP server, JSON dump). Keep the field shape — the spine adapter will normalise and conformance-check the rest. Both the CLI and the desktop app share this single source of truth.

## Reference

- [BIM2RDT paper (arxiv)](https://arxiv.org/pdf/2509.20705)
- [Mycelium spec](https://connectivespine.org/spec/)
- [mycelium-sdk on npm](https://www.npmjs.com/package/mycelium-sdk)

## License

Apache-2.0
