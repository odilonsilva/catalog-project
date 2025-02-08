import { exec } from "child_process";
import { BrowserWindow, dialog } from "electron";
import { promises as fs } from "fs";
import * as path from "path";
import { v4 } from "uuid";

interface Project {
  id: string;
  path: string;
  file: string;
  name: string;
  thumb: string;
  thumbLanguage: string;
  description: string;
  language: string;
  deleted: boolean;
}

let dirBase: string;
let projectsMap: Map<string, Project> = new Map();

export async function selectFolder() {
  const result = await dialog.showOpenDialog({
    properties: ["openDirectory"],
  });
  return result.filePaths;
}

async function findFiles(
  dir: string,
  fileList: string[],
  fileListExclude: string[]
): Promise<void> {
  const files = await fs.readdir(dir);

  for (const file of files) {
    try {
      const filePath = path.join(dir, file);
      const stat = await fs.stat(filePath);

      if (stat.isDirectory()) {
        const ignore = fileListExclude.some((item) => filePath.includes(item));
        if (!ignore) await findFiles(filePath, fileList, fileListExclude);
      } else {
        const item = fileList.some((item) => filePath.includes(item));

        if (!item) continue;

        let projectName = filePath
          .substring(
            IsDirBaseRoot() ? dirBase.length : dirBase.length + 1,
            filePath.length - file.length - 1
          )
          .split("\\")[0];

        const project: Project = {
          id: v4(),
          path: IsDirBaseRoot()
            ? `${dirBase}${projectName}`
            : `${dirBase}\\${projectName}`,
          file,
          name: projectName,
          thumb: await setThumb(`${dirBase}\\${projectName}`, projectName),
          thumbLanguage: await setThumbLanguage(setLanguage(filePath)),
          description: await fillDescription(
            `${dirBase}\\${projectName}`,
            setLanguage(filePath)
          ),
          language: setLanguage(filePath),
          deleted: false,
        };
        projectsMap.set(projectName, project);
        sendFileName(filePath);
      }
    } catch (error) {
      continue;
    }
  }
}

function IsDirBaseRoot(): boolean {
  const pathLevel = dirBase.split("\\");

  return pathLevel.length === 2 && pathLevel[1] === "";
}

function setLanguage(filePath: string): string {
  const ext = path.extname(filePath);
  switch (ext) {
    case ".html":
      return "html";
    case ".jsx":
    case ".tsx":
      return "react";
    case ".js":
    case ".json":
      return "javascript";
    case ".ts":
      return "typescript";
    case ".php":
      return "php";
    case ".py":
      return "python";
    case ".csproj":
    case ".cs":
    case ".cshtml":
      return "csharp";
    case ".cpp":
      return "cpp";
    default:
      return "unknown";
  }
}

async function setThumb(path: string, projectName: string): Promise<string> {
  const pathBase = "packages\\renderer\\public\\cache";
  const thumbOutput = `${pathBase}\\${projectName}_preview.png`;
  const thumbOutputRender = `cache\\${projectName}_preview.png`;
  try {
    await fs.access(pathBase);
  } catch (error) {
    fs.mkdir(pathBase);
  }

  let thumb = `${path}\\preview.png`;
  try {
    await fs.access(thumb);
    await fs.copyFile(thumb, thumbOutput);
    return thumbOutputRender;
  } catch (error) {}

  try {
    thumb = `${path}\\preview2.png`;
    await fs.access(thumb);

    await fs.copyFile(thumb, thumbOutput);
    return thumbOutputRender;
  } catch (error) {
    return "";
  }
}

async function setThumbLanguage(language: string): Promise<string> {
  try {
    const thumbImported = await import(
      `./assets/${language.toLowerCase()}.svg`
    );
    return thumbImported.default;
  } catch (error) {
    console.log(error);
    return "";
  }
}

async function fillDescription(
  path: string,
  language: string
): Promise<string> {
  let filePath;
  if (
    language === "javascript" ||
    language === "typescript" ||
    language === "react"
  )
    filePath = `${path}\\package.json`;
  else if (language === "php") filePath = `${path}\\composer.json`;
  else if (language === "python") filePath = `${path}\\requirements.txt`;
  else if (language === "csharp") filePath = `${path}\\*.csproj`;
  else if (language === "cpp") filePath = `${path}\\*.cpp`;
  else return "";
  // console.log("path", path, language, filePath);

  try {
    await fs.access(filePath);
    const data = await fs.readFile(filePath, "utf8");
    // console.log(`data`, data);
    const json = JSON.parse(data);

    if (
      language === "javascript" ||
      language === "react" ||
      language === "typescript"
    )
      return json.description;
    else if (language === "php") return json.description;
    else if (language === "python") return json;
    else if (language === "csharp") return json;

    return "";
  } catch (error) {
    return "";
  }
}

export async function loadProjects(dir: string): Promise<Array<object>> {
  dirBase = dir;
  projectsMap.clear();
  const projects: Array<object> = [];
  await findFiles(
    dir,
    [
      ".json",
      ".js",
      ".ts",
      ".jsx",
      ".tsx",
      ".php",
      ".html",
      ".py",
      ".csproj",
      ".cpp",
      ".cs",
      ".nuxt",
      ".next",
    ],
    [
      "node_modules",
      "dist",
      "build",
      "vendor",
      ".git",
      ".github",
      ".vscode",
      ".vs",
      ".expo",
      "bin",
      "maven",
      "assets",
      "css",
      "obj",
      "$RECYCLE.BIN",
    ]
  );

  projectsMap.forEach(async (value, key) => projects.push(value));
  return projects;
}

export function openFolder(dir: string): void {
  exec(`explorer.exe "${dir}"`, (error) =>
    console.error(`erro ao abrir ${dir}`, error)
  );
}

export function openProject(dir: string): void {
  exec(`code "${dir}"`, (error) =>
    console.error(`erro ao abrir ${dir}`, error)
  );
}

export function sendFileName(message: string): void {
  const window = BrowserWindow.getAllWindows()[0];

  if (!window) return;

  window.webContents.send("filename", message);
}
