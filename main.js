const path = require("path");
const { app, BrowserWindow, ipcMain, Menu } = require("electron");

let mainWindow = null;
let closeGuardEnabled = false;
let isQuitting = false;

app.commandLine.appendSwitch("autoplay-policy", "no-user-gesture-required");

function createAppMenu() {
  const menu = Menu.buildFromTemplate([
    {
      label: app.name,
      submenu: [
        { role: "about" },
        { type: "separator" },
        { role: "quit" }
      ]
    },
    {
      label: "View",
      submenu: [
        { role: "reload" },
        { role: "forceReload" },
        { role: "toggleDevTools" }
      ]
    }
  ]);

  Menu.setApplicationMenu(menu);
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 920,
    minWidth: 1180,
    minHeight: 760,
    backgroundColor: "#050806",
    title: "gameofevil",
    autoHideMenuBar: false,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false
    }
  });

  mainWindow.loadFile(path.join(__dirname, "src", "index.html"));

  mainWindow.on("close", (event) => {
    if (closeGuardEnabled && !isQuitting) {
      event.preventDefault();
      mainWindow.webContents.send("app:close-denied");
    }
  });
}

app.on("before-quit", () => {
  isQuitting = true;
});

ipcMain.on("game:set-close-guard", (_event, enabled) => {
  closeGuardEnabled = Boolean(enabled);
});

ipcMain.handle("app:quit", () => {
  isQuitting = true;
  app.quit();
});

app.whenReady().then(() => {
  createAppMenu();
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
