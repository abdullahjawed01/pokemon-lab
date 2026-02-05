"use client";

import Papa from "papaparse";
import { usePokemonStore } from "@/store/pokemonStore";

export default function ExportButton() {
  const handleExport = () => {
    const data =
      usePokemonStore.getState().data;

    const csv = Papa.unparse(data);

    const blob = new Blob([csv]);

    const url =
      URL.createObjectURL(blob);

    const a =
      document.createElement("a");

    a.href = url;
    a.download = "pokemon.csv";
    a.click();

    URL.revokeObjectURL(url);
  };

  return (
    <button
      onClick={handleExport}
      className="cursor-pointer bg-emerald-600/80 hover:bg-emerald-500 text-white px-3 py-2 rounded-xl"
    >
      Export CSV
    </button>
  );
}
