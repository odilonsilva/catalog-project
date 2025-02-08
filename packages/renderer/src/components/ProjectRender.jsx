import { useEffect, useState } from "react";
import React from "react";
import { SearchIcon } from "lucide-react";
import ModalRemoveItem from "./ModalRemoveItem";
import Card from "./Card";
import Breadcrumb from "./Breadcrumb";

export default function ProjectRender({
  workspace,
  projects,
  openFolder,
  removeProject,
  removeFolder,
  openCode,
}) {
  const [projectFiltered, setProjectFiltered] = useState([]);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const projectFiltered = projects.filter((item) => !item.deleted);
    setProjectFiltered(projectFiltered);
  }, []);

  function filterProjects(term) {
    const filtered = projects.filter(
      (project) =>
        project.name.toLowerCase().includes(term) ||
        project.description?.toLowerCase().includes(term) ||
        project.language.toLowerCase().includes(term)
    );
    setProjectFiltered(filtered);
  }

  function cancelAction() {
    setShowModal(false);
  }

  return (
    <div className="bg-[var(--foreground-color)] shadow-md border border-color-default rounded-md p-4 mb-4 relative">
      <Breadcrumb
        folderName={workspace.folder}
        qtdItems={projectFiltered.length}
        setShowModal={setShowModal}
      />

      <div className="w-full flex justify-center mb-4">
        <div className="flex w-1/3 border rounded-2xl p-2 gap-2 shadow-md focus-within::border-2">
          <SearchIcon />
          <input
            type="text"
            placeholder="Buscar projeto"
            className="w-full -mt-2 -mb-1.5 outline-0 focus:border-b focus:border-indigo-300"
            onChange={(e) => {
              filterProjects(e.target.value);
            }}
          />
        </div>
      </div>

      <div className="gap-3 flex flex-wrap items-center text-center transition-all transition-500">
        {projectFiltered.map((project) => (
          <Card
            key={project.id}
            openCode={openCode}
            openFolder={openFolder}
            project={project}
            workspaceId={workspace.id}
            removeProject={removeProject}
          />
        ))}
      </div>
      <ModalRemoveItem
        title={workspace.folder}
        itemId={workspace.id}
        showModal={showModal}
        removerItem={removeFolder}
        cancelAction={cancelAction}
      />
    </div>
  );
}
