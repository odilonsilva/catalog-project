import { CircleAlertIcon } from "lucide-react";

export default function Empty() {
  return (
    <div className="h-screen">
      <div className="flex flex-col shadow-md justify-center items-center h-full bg-[var(--foreground-color)] rounded-md">
        <CircleAlertIcon width={48} height={48} />
        <h2 className="m-4 text-2xl font-semibold">
          Nenhum projeto disponível
        </h2>
        Adicione uma pasta para visualizar os projetos
      </div>
    </div>
  );
}
