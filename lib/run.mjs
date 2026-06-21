// Shared BIM2RDT connector core — used by both the CLI (connector.mjs)
// and the desktop app (desktop/). Single source of truth for the adapter
// config and the source fetch.
import { runAdapter } from 'mycelium-sdk';

export const config = {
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

export async function fetchSource() {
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

// Run the adapter and return the full spine result object.
export async function run() {
  return runAdapter(config, { fetchSource });
}
