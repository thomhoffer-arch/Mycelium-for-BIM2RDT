# mycelium-for-bim2rdt

A [Mycelium](https://connectivespine.org) connector for **BIM2RDT** — Building Information Models to Robot-Ready Site Digital Twins.

Emits Connective Spine v0.1 records that join robot-ready twin elements back to their source BIM via `ifcGuid`, tagged with site zones and work packages.

## Install

```sh
npm install
```

## Run

```sh
node connector.mjs
```

Should print `"conformant": true` for every record.

## What it emits

Each record carries:

- `source: "bim2rdt"`
- `ifcGuid` — joins back to the source BIM element
- `classification` — NL-SfB / Uniclass / OmniClass code
- `workPackage` — WBS reference
- `zone` — site region the robot operates in
- `freshness.confidence: "derived"` — output is computed from BIM input

## Wire it to a real BIM2RDT pipeline

Replace `fetchSource()` in `connector.mjs` with a call to your BIM2RDT pipeline (REST endpoint, MCP server, JSON dump). Keep the field shape — the spine adapter will normalise and conformance-check the rest.

## Reference

- [BIM2RDT paper (arxiv)](https://arxiv.org/pdf/2509.20705)
- [Mycelium spec](https://connectivespine.org/spec/)
- [mycelium-sdk on npm](https://www.npmjs.com/package/mycelium-sdk)

## License

Apache-2.0
