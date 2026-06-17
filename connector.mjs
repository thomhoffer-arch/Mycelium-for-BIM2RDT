#!/usr/bin/env node
// mycelium-for-bim2rdt — BIM2RDT site digital twin → spine records.
// Each output is a robot-ready twin element keyed back to its source BIM
// element via ifcGuid, with site zone + work-package edges.
import { runAdapter } from 'mycelium-sdk';

const config = {
  source: 'bim2rdt',
  identity: {
    uniqueId: 'bim2rdt:{twinId}',
    projectKey: '{project}',
    localIdField: 'twinId',
  },
  freshness: {
    revisionId: '{computedAt}',
    asOf: '{computedAt}',
    confidence: 'derived',
  },
};

async function fetchSource() {
  // Replace with a real BIM2RDT pipeline call (REST, MCP, JSON dump).
  return [
    {
      twinId: 'RDT-0001',
      project: 'horizons',
      ifcGuid: '2gggggkxlCpDtTxkxkxkxl',
      classification: [{ system: 'NL-SfB', code: '23.22' }],
      workPackage: 'WP-BALCONY-L3',
      zone: { kind: 'siteRegion', id: 'Horizons_B_Onderbouw', name: 'B – onderbouw' },
      computedAt: '2026-06-17T09:00:00Z',
    },
  ];
}

const result = await runAdapter(config, { fetchSource });
console.log(JSON.stringify(result, null, 2));
process.exit(result.conformant ? 0 : 1);
