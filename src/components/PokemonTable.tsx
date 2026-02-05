"use client";

import { useState, useMemo } from "react";

import { usePokemonStore } from "@/store/pokemonStore";
import PokemonCard from "./PokemonCard";

import { Pokemon } from "@/types/pokemon";

export default function PokemonTable() {
  const data = usePokemonStore(
    (s) => s.data
  );

  const [openId, setOpenId] =
    useState<number | null>(null);

  const [search, setSearch] =
    useState("");

  /* ===============================
     Filtered Data
  ================================*/
  const filteredData = useMemo(() => {
    if (!search.trim()) return data;

    const q = search.toLowerCase();

    return data.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.type.toLowerCase().includes(q)
    );
  }, [data, search]);

  if (!data.length) {
    return (
      <p className="text-center mt-10 text-gray-400">
        No Pokémon loaded
      </p>
    );
  }

  return (
    <div className="space-y-4">

      {/* Search Bar */}
      <div className="flex justify-center">

        <input
          type="text"
          placeholder="🔍 Search Pokémon (name or type)..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="
            w-full
            max-w-md
            px-4
            py-2
            rounded-lg
            bg-gray-900
            text-white
            border
            border-white/10
            focus:border-cyan-400
            focus:ring-2
            focus:ring-cyan-400/40
            outline-none
            transition
          "
        />
      </div>

      {/* Table */}
      <div className="max-h-[600px] overflow-auto bg-gray-950 rounded-xl shadow-2xl border border-white/10">

        {/* Header */}
        <div className="sticky top-0 z-10 bg-gray-900 flex font-semibold text-cyan-400 border-b border-white/10">

          {Object.keys(data[0]).map(
            (k) => (
              <div
                key={k}
                className="w-40 p-3 uppercase text-xs"
              >
                {k}
              </div>
            )
          )}
        </div>

        {/* Rows */}
        {filteredData.map((p: Pokemon) => {
          const open = openId === p.id;

          return (
            <div key={p.id}>

              {/* Row */}
              <div
                onClick={() =>
                  setOpenId(open ? null : p.id)
                }
                className="
                  flex
                  border-b
                  border-white/5
                  hover:bg-cyan-500/10
                  cursor-pointer
                  transition
                "
              >
                {Object.entries(p).map(
                  ([key, value], i) => (
                    <div
                      key={i}
                      className="w-40 p-3 text-sm text-gray-200"
                    >
                      {key === "sprite" ? (
                        <img
                          src={
                            (value as string) ||
                            "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/0.png"
                          }
                          alt={p.name}
                          className="w-12 h-12 mx-auto"
                        />
                      ) : (
                        String(value)
                      )}
                    </div>
                  )
                )}
              </div>

              {/* Expanded Card */}
              {open && (
                <div className="p-4 bg-gray-900 border-b border-cyan-500/20">
                  <PokemonCard pokemon={p} />
                </div>
              )}
            </div>
          );
        })}

        {/* No Results */}
        {filteredData.length === 0 && (
          <p className="text-center text-gray-400 py-10">
            No Pokémon found 😢
          </p>
        )}
      </div>
    </div>
  );
}
