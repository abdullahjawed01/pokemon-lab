"use client";

import { useState } from "react";
import { usePokemonStore } from "@/store/pokemonStore";

const PAGE = 50;

export default function FetchButton() {
  const setData = usePokemonStore(
    (s) => s.setData
  );

  const [loading, setLoading] =
    useState(false);

  const [progress, setProgress] =
    useState(0);

  async function handleFetch() {
    if (loading) return;

    try {
      setLoading(true);
      setProgress(0);

      /* Get count */
      const metaRes = await fetch(
        "https://pokeapi.co/api/v2/pokemon?limit=1"
      );

      const meta = await metaRes.json();

      const total = meta.count;

      const pages = Math.ceil(
        total / PAGE
      );

      const all: any[] = [];

      for (let i = 0; i < pages; i++) {
        const offset = i * PAGE;

        const listRes = await fetch(
          `https://pokeapi.co/api/v2/pokemon?limit=${PAGE}&offset=${offset}`
        );

        const list = await listRes.json();

        const detailed = await Promise.all(
          list.results.map(async (p: any) => {
            const r = await fetch(p.url);
            return r.json();
          })
        );

        const formatted = detailed.map(
          (p: any) => ({
            id: p.id,
            name: p.name,

            // ✅ Sprite fix
            sprite:
              p.sprites.other[
                "official-artwork"
              ]?.front_default ||
              p.sprites.front_default ||
              p.sprites.other.dream_world
                ?.front_default ||
              "",

            type: p.types
              .map((t: any) => t.type.name)
              .join(" / "),

            hp: p.stats[0]?.base_stat ?? 0,
            attack:
              p.stats[1]?.base_stat ?? 0,
            defense:
              p.stats[2]?.base_stat ?? 0,

            spAttack:
              p.stats[3]?.base_stat ?? 0,
            spDefense:
              p.stats[4]?.base_stat ?? 0,

            speed:
              p.stats[5]?.base_stat ?? 0,

            height: p.height,
            weight: p.weight,
          })
        );

        all.push(...formatted);

        setProgress(
          Math.round(((i + 1) / pages) * 100)
        );
      }

      setData(all);
    } catch (e) {
      console.error(e);
      alert("Fetch failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col items-center gap-2">

      <button
        onClick={handleFetch}
        disabled={loading}
        className="
          bg-cyan-600
          hover:bg-cyan-500
          disabled:opacity-50
          text-black
          font-semibold
          px-5 py-2
          rounded-lg
          shadow-lg
        "
      >
        {loading
          ? "Loading..."
          : "Fetch Pokédex"}
      </button>

      {loading && (
        <>
          <div className="w-48 h-2 bg-gray-700 rounded overflow-hidden">
            <div
              className="h-full bg-cyan-400"
              style={{
                width: `${progress}%`,
              }}
            />
          </div>

          <p className="text-xs text-gray-400">
            {progress}%
          </p>
        </>
      )}
    </div>
  );
}
