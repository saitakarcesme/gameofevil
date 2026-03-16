const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electronAPI", {
  setCloseGuard: (enabled) => ipcRenderer.send("game:set-close-guard", enabled),
  onCloseDenied: (callback) => {
    ipcRenderer.on("app:close-denied", callback);
  },
  quitApp: () => ipcRenderer.invoke("app:quit"),
  platform: process.platform
});
