import { useEffect, useState } from "react";
import ProjectRender from "../components/ProjectRender";
import {
  loadProjects,
  selectFolder,
  openFolder,
  openProject,
  readFileName,
} from "@vite-electron-builder/preload";
import { PlusCircleIcon } from "lucide-react";
import Empty from "../components/Empty";
import Loading from "../components/Loading";
import { v4 } from "uuid";

function App() {
  const [loading, setLoading] = useState(false);
  const [workspaces, setWorkspaces] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (workspaces.length > 0) {
      localStorage.setItem("workspaces", JSON.stringify(workspaces));
    }
  }, [workspaces]);

  useEffect(() => {
    const workspaces = JSON.parse(localStorage.getItem("workspaces"));

    if (workspaces) {
      setWorkspaces(workspaces);
    }

    readFileName(setMessage);
  }, []);

  async function addWorkspace() {
    const folders = await selectFolder();

    if (folders.length === 0) return;

    setLoading(true);
    for (const folder of folders) {
      const projects = await loadProjects(folder);
      setWorkspaces([
        ...workspaces,
        {
          id: v4(),
          folder,
          projects,
        },
      ]);
      setLoading(false);
    }
  }

  function goToFolder(path) {
    openFolder(path);
  }

  function goToCode(path) {
    openProject(path);
  }

  function removeProject(id, idWorkspace) {
    setLoading(true);

    const workspacesCopy = [...workspaces];
    const indexWorkspace = workspacesCopy.findIndex(
      (item) => item.id === idWorkspace
    );

    if (indexWorkspace < 0) {
      setTimeout(() => setLoading(false), 50);
      return;
    }

    const index = workspacesCopy[indexWorkspace].projects.findIndex(
      (item) => item.id === id
    );

    if (index < 0) {
      setTimeout(() => setLoading(false), 50);
      return;
    }

    workspacesCopy[indexWorkspace].projects[index].deleted = true;

    const hasActive = workspacesCopy[indexWorkspace].projects.some(
      (item) => item.deleted === false
    );

    if (!hasActive) {
      removeWorkspace(idWorkspace);
      return;
    }

    setWorkspaces(workspacesCopy);
    setTimeout(() => setLoading(false), 50);
    // setTimeout(() => setLoading(false), 100);
  }

  function removeWorkspace(id) {
    setLoading(true);
    const workspacesFilter = workspaces.filter((item) => item.id !== id);

    if (workspacesFilter.length === 0) localStorage.removeItem("workspaces");

    setWorkspaces(workspacesFilter);
    setTimeout(() => setLoading(false), 50);
  }

  function isEmpty() {
    return !loading && workspaces.length === 0;
  }

  function isLoading() {
    return loading === true;
  }

  return (
    <div className="">
      <h1 className="text-4xl mb-4 flex items-center">
        Meus Projetos
        <span
          onClick={() => addWorkspace()}
          className="text-xs mt-3 ml-2 cursor-pointer hover:text-indigo-500"
          title="Adicionar pasta"
        >
          <PlusCircleIcon />
        </span>
      </h1>

      {isEmpty() && <Empty />}
      {isLoading() && <Loading message={message} />}
      {!isLoading() && (
        <div>
          {workspaces.map((workspace) => (
            <ProjectRender
              key={workspace.id}
              workspace={workspace}
              projects={workspace.projects}
              openFolder={goToFolder}
              removeProject={removeProject}
              removeFolder={removeWorkspace}
              openCode={goToCode}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
