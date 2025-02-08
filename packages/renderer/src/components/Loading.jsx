import { LoaderCircleIcon } from "lucide-react";

export default function Loading({ message }) {
  return (
    <div className="flex flex-col text-xl items-center justify-center show-md bg-[var(--foreground-color)] rounded-md h-screen p-4">
      <div className="animate-spin">
        <LoaderCircleIcon width={60} height={60} />
      </div>
      Carregando
      <div className="text-sm">{message}</div>
    </div>
  );
}
