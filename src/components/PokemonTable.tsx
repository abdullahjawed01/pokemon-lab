"use client";

import {
  useReactTable,
  getCoreRowModel,
  flexRender,
} from "@tanstack/react-table";

import { useVirtualizer } from "@tanstack/react-virtual";

import { usePokemonStore } from "@/store/pokemonStore";

import {
  useRef,
  useMemo,
  useState,
  useCallback,
  useEffect,
} from "react";

import Modal from "./Modal";
import PokemonDetails from "./PokemonDetails";
import SpritePreview from "./SpritePreview";

import { Pokemon } from "@/types/pokemon";

export default function PokemonTable() {
  /* ===============================
     Store
  ================================*/
  const data = usePokemonStore((s) => s.data);

  const updateCell =
    usePokemonStore.getState().updateCell;

  /* ===============================
     State
  ================================*/
  const [selected, setSelected] =
    useState<Pokemon | null>(null);

  const [limit, setLimit] = useState(50);

  const parentRef =
    useRef<HTMLDivElement>(null);

  /* ===============================
     Visible Data
  ================================*/
  const visibleData = useMemo(() => {
    return data.slice(0, limit);
  }, [data, limit]);

  /* ===============================
     Stable Update
  ================================*/
  const handleUpdate = useCallback(
    (
      id: number,
      key: string,
      value: string
    ) => {
      updateCell(id, key, value);
    },
    []
  );

  /* ===============================
     Columns (Memo Once)
  ================================*/
  const columns = useMemo(() => {
    if (!visibleData.length) return [];

    const keys = Object.keys(
      visibleData[0]
    );

    return keys.map((key) => {
      if (key === "sprite") {
        return {
          accessorKey: key,
          header: "Sprite",

          cell: ({ row }: any) => (
            <SpritePreview
              src={row.original.sprite}
              name={row.original.name}
            />
          ),
        };
      }

      return {
        accessorKey: key,
        header: key,

        cell: ({ row, getValue }: any) => (
          <input
            defaultValue={getValue() ?? ""}
            onBlur={(e) =>
              handleUpdate(
                row.original.id,
                key,
                e.target.value
              )
            }
            onClick={() =>
              setSelected(row.original)
            }
            className="bg-black/40 border border-white/10 text-gray-100 px-2 py-1 rounded focus:ring-2 focus:ring-cyan-500 outline-none w-full"
          />
        ),
      };
    });
  }, [visibleData]);

  /* ===============================
     Table
  ================================*/
  const table = useReactTable({
    data: visibleData,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const rows = table.getRowModel().rows;

  /* ===============================
     Virtualizer
  ================================*/
  const virtualizer = useVirtualizer({
    count: rows.length,

    getScrollElement: () =>
      parentRef.current,

    estimateSize: () => 45,

    overscan: 8,
  });

  /* ===============================
     Empty
  ================================*/
  if (!data.length) {
    return (
      <p className="text-center text-gray-400 mt-10">
        No Pokémon loaded
      </p>
    );
  }

  /* ===============================
     Render
  ================================*/
  return (
    <>
      {/* Modal */}
      <Modal
        open={!!selected}
        onClose={() => setSelected(null)}
      >
        {selected && (
          <PokemonDetails pokemon={selected} />
        )}
      </Modal>

      {/* Table */}
      <div
        ref={parentRef}
        className="h-600px overflow-auto rounded-xl bg-black/40 border border-white/10 shadow-2xl backdrop-blur"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex bg-black/70 border-b border-white/10 text-cyan-400 font-semibold text-sm">
          {table
            .getHeaderGroups()[0]
            ?.headers.map((header) => (
              <div
                key={header.id}
                className="w-40 p-2"
              >
                {flexRender(
                  header.column.columnDef
                    .header,
                  header.getContext()
                )}
              </div>
            ))}
        </div>

        {/* Rows */}
        {virtualizer
          .getVirtualItems()
          .map((v) => {
            const row = rows[v.index];

            return (
              <div
                key={row.id}
                className="flex border-b border-white/5 hover:bg-cyan-500/10 transition cursor-pointer"
                onClick={() =>
                  setSelected(row.original)
                }
              >
                {row
                  .getVisibleCells()
                  .map((cell) => (
                    <div
                      key={cell.id}
                      className="w-40 p-2 text-sm text-gray-200"
                    >
                      {flexRender(
                        cell.column.columnDef
                          .cell,
                        cell.getContext()
                      )}
                    </div>
                  ))}
              </div>
            );
          })}
      </div>

      {/* Show More */}
      {limit < data.length && (
        <div className="text-center mt-4">
          <button
            onClick={() =>
              setLimit((l) => l + 50)
            }
            className="bg-cyan-600/80 hover:bg-cyan-500 text-black font-semibold px-5 py-2 rounded-lg shadow-lg hover:shadow-cyan-500/40 transition"
          >
            Show More
          </button>

          <p className="text-sm text-gray-500 mt-2">
            Showing{" "}
            {Math.min(limit, data.length)} of{" "}
            {data.length}
          </p>
        </div>
      )}
    </>
  );
}
