#!/usr/bin/env node
// mycelium-for-bim2rdt — BIM2RDT site digital twin → spine records.
// Each output is a robot-ready twin element keyed back to its source BIM
// element via ifcGuid, with site zone + work-package edges.
// Logic lives in lib/run.mjs (shared with the desktop app).
import { run } from './lib/run.mjs';

const result = await run();
console.log(JSON.stringify(result, null, 2));
process.exit(result.conformant ? 0 : 1);
