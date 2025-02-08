import { useState, useEffect } from "react";

export default function ModalRemoveItem({
  title,
  itemId,
  removerItem,
  showModal,
  cancelAction,
  additionalId,
}) {
  const [visibility, setVisibility] = useState("opacity-0 -z-10");

  function hideModal() {
    setVisibility("opacity-0 -z-10");
    cancelAction();
  }

  function showRemoveWorkspace() {
    setVisibility("opacity-100 z-1");
  }

  useEffect(() => {
    if (showModal) showRemoveWorkspace();
  }, [showModal]);

  return (
    <div
      className={`top-0 left-0 absolute backdrop-blur-xl w-full h-full flex items-center justify-center transition-all ${visibility}`}
    >
      <div className="flex flex-col border gap-2 bg-[var(--foreground-color)] p-4 shadow-md rounded-md">
        Remover
        <div className="text-sm font-semibold">{title}?</div>
        <div className="mt-2 flex gap-2">
          <button
            className="p-3 bg-indigo-300 cursor-pointer border hover:border-indigo-900 hover:bg-indigo-200 text-black font-semibold rounded-sm"
            onClick={() => hideModal()}
          >
            Cancelar
          </button>
          <button
            className="p-3 bg-[var(--bg-color)] cursor-pointer border border-transparent hover:border-indigo-300 rounded-sm"
            onClick={() => removerItem(itemId, additionalId)}
          >
            Confirmar
          </button>
        </div>
      </div>
    </div>
  );
}
