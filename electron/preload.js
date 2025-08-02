const { contextBridge, ipcRenderer } = require("electron");

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld("electronAPI", {
  // File operations
  selectFile: () => ipcRenderer.invoke("select-file"),

  // Credential management
  saveCredentials: (credentials) =>
    ipcRenderer.invoke("save-credentials", credentials),
  loadCredentials: () => ipcRenderer.invoke("load-credentials"),

  // App events
  onNewPost: (callback) => ipcRenderer.on("new-post", callback),
  onOpenSettings: (callback) => ipcRenderer.on("open-settings", callback),

  // Remove listeners
  removeAllListeners: (channel) => ipcRenderer.removeAllListeners(channel),
});
