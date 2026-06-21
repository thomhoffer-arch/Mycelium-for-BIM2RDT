// Electron main process — creates the window and runs the BIM2RDT connector
// on demand, returning the spine result to the renderer.
const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const { pathToFileURL } = require('url');

function createWindow() {
  const win = new BrowserWindow({
    width: 960,
    height: 760,
    title: 'BIM2RDT Connector',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });
  win.loadFile('index.html');
}

// core.mjs is ESM (and pulls in mycelium-sdk, also ESM), so load it via a
// dynamic import of an absolute file URL — robust whether running from source
// or from a packaged app.
ipcMain.handle('run-connector', async () => {
  try {
    const coreUrl = pathToFileURL(path.join(__dirname, 'core.mjs')).href;
    const { run } = await import(coreUrl);
    return await run();
  } catch (err) {
    return { error: String((err && err.stack) || err) };
  }
});

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
