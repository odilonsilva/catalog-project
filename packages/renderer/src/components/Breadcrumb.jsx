import { FolderCodeIcon, Trash2Icon } from "lucide-react";

export default function Breadcrumb({ folderName, qtdItems, setShowModal }) {
  return (
    <div className="flex justify-between gap-2 mb-2">
      <div className="breadcrumb">
        <FolderCodeIcon width={20} height={20} />
        <span className="">{folderName.replaceAll("\\", " > ")}</span>
        <button
          className="opacity-0 cursor-pointer"
          onClick={() => setShowModal(true)}
        >
          <Trash2Icon width={20} height={20} />
        </button>
      </div>
      <div className="">{qtdItems} itens</div>
    </div>
  );
}
