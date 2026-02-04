import { create } from "zustand";
import { Pokemon } from "@/types/pokemon";

interface Store {
  data: Pokemon[];

  setData: (data: Pokemon[]) => void;

  updateCell: (
    id: number,
    key: string,
    value: string | number | boolean
  ) => void;

  addColumn: (name: string, type: string) => void;
}

export const usePokemonStore = create<Store>((set) => ({
  data: [],

  setData: (data) => set({ data }),

  updateCell: (id, key, value) =>
    set((state) => ({
      data: state.data.map((p) =>
        p.id === id ? { ...p, [key]: value } : p
      ),
    })),

  addColumn: (name, type) =>
    set((state) => ({
      data: state.data.map((p) => ({
        ...p,
        [name]:
          type === "number"
            ? 0
            : type === "boolean"
            ? false
            : "",
      })),
    })),
}));
