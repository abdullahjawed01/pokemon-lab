"use client";

import Papa from "papaparse";
import { usePokemonStore } from "@/store/pokemonStore";

export default function UploadCSV() {
  const setData = usePokemonStore(
    (s) => s.setData
  );

  const handleFile = (file: File) => {
    Papa.parse(file, {
      header: true,
      worker: true,

      complete: (res) => {
        setData(res.data as any);
      },
    });
  };

  return (
    <input
    className="pt-2 cursor-pointer"
      type="file"
      accept=".csv"
      
      onChange={(e) =>
        e.target.files &&
        handleFile(e.target.files[0])
      }
    />
  );
}
