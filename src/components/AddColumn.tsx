"use client";

import { useState } from "react";
import { usePokemonStore } from "@/store/pokemonStore";

export default function AddColumn() {
  const [name, setName] = useState("");
  const [type, setType] = useState("");

  const add =
    usePokemonStore((s) => s.addColumn);

  const handleAdd = () => {
    if (!name || !type) return;

    add(name, type);

    setName("");
    setType("");
  };

  return (
    <div className="flex gap-2">
      <input
        value={name}
        placeholder="Column"
        onChange={(e) =>
          setName(e.target.value)
        }
        className="border px-1 rounded-xl"
      />

      <select
      className="cursor-pointer border rounded-xl mx-2 px-2 "
        value={type}
        onChange={(e) =>
          setType(e.target.value)
        }
      >
        <option  value="">Type</option>
        <option value="text">
          Text
        </option>
        <option value="number">
          Number
        </option>
        <option value="boolean">
          Boolean
        </option>
      </select>

      <button
        onClick={handleAdd}
        className="cursor-pointer bg-purple-600/80 hover:bg-purple-500 text-white px-3 rounded "
      >
        Add
      </button>
    </div>
  );
}
