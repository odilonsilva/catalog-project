import { sha256sum } from "./nodeCrypto.js";
import { versions } from "./versions.js";
import { ipcRenderer } from "electron";

function send(channel: string, message: string) {
  return ipcRenderer.invoke(channel, message);
}

async function selectFolder() {
  const folders = await ipcRenderer.invoke("select-folder");
  return folders;
}

async function loadProjects(dir: string) {
  const projects = await ipcRenderer.invoke("load-projects", dir);
  return projects;
}

function openFolder(dir: string) {
  ipcRenderer.invoke("open-folder", dir);
}

function openProject(dir: string) {
  ipcRenderer.invoke("open-project", dir);
}

function readFileName(callback: Function) {
  ipcRenderer.on("filename", (event, data) => callback(data));
}

export {
  sha256sum,
  versions,
  send,
  loadProjects,
  selectFolder,
  openFolder,
  openProject,
  readFileName,
};
