"use client";

import { usePokemonQuery } from "@/hooks/usePokemonQuery";
import { usePokemonStore } from "@/store/pokemonStore";

export default function FetchButton() {
  const { data, isLoading } = usePokemonQuery();

  const setData = usePokemonStore(
    (s) => s.setData
  );

  const handleFetch = async () => {
    if (!data) return;

    const detailed = await Promise.all(
      data.map(async (p: any) => {
        const res = await fetch(p.url);
        const json = await res.json();

        return {
          id: json.id,
          name: json.name,
          sprite:
            json.sprites.front_default,
          types: json.types
            .map((t: any) => t.type.name)
            .join(" / "),

          hp: json.stats[0].base_stat,
          attack: json.stats[1].base_stat,
          defense: json.stats[2].base_stat,
          spAttack:
            json.stats[3].base_stat,
          spDefense:
            json.stats[4].base_stat,
          speed: json.stats[5].base_stat,
        };
      })
    );

    setData(detailed);
  };

  return (
    <button
      onClick={handleFetch}
      className="bg-cyan-600/80 hover:bg-cyan-500 text-black font-semibold px-4 py-2 rounded-lg shadow-lg hover:shadow-cyan-500/30 transition"

    >
      {isLoading
        ? "Loading..."
        : "Fetch Pokedex"}
    </button>
  );
}
