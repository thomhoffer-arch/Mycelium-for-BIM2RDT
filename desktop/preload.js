// Exposes a minimal, safe bridge to the renderer.
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('bim2rdt', {
  run: () => ipcRenderer.invoke('run-connector'),
});
