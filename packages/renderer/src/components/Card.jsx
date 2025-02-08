import { Code2Icon, FolderOpenIcon, Trash2Icon } from "lucide-react";
import ModalRemoveItem from "./ModalRemoveItem";
import { useState } from "react";

export default function Card({
  project,
  workspaceId,
  openCode,
  openFolder,
  removeProject,
}) {
  const [showModal, setShowModal] = useState(false);

  function cancelAction() {
    setShowModal(false);
  }

  return (
    <div className="card relative" key={project.id}>
      <div className="h-[150px] relative">
        <img
          src={project.thumb || project.thumbLanguage}
          alt="thumb"
          className="w-full h-full rounded-md"
        />
        {project.thumb && (
          <img
            src={project.thumbLanguage}
            alt="thumb"
            className="w-8 h-8 absolute bottom-0 right-0"
          />
        )}
      </div>
      <div className="text-xl font-bold">{project.name}</div>
      <div className="font-sm max-w-xs">{project.description}</div>
      <div className="card-options">
        <div className="p-5 rounded border bg-[var(--foreground-color)]">
          <h3 className="text-xl font-bold">{project.name}</h3>
          <hr className="mt-3 mb-3" />
          <div
            className="card-options-itens"
            onClick={() => openFolder(project.path)}
          >
            <FolderOpenIcon /> Abrir pasta
          </div>
          <div
            className="card-options-itens"
            onClick={() => openCode(project.path)}
          >
            <Code2Icon /> Abrir Projeto
          </div>
          <div
            className="card-options-itens"
            onClick={() => setShowModal(true)}
          >
            <Trash2Icon /> Remover
          </div>
        </div>
      </div>
      <ModalRemoveItem
        key={project.id}
        title={project.name}
        itemId={project.id}
        additionalId={workspaceId}
        showModal={showModal}
        removerItem={removeProject}
        cancelAction={cancelAction}
      />
    </div>
  );
}
