import { create } from "zustand";
import { Pokemon } from "@/types/pokemon";

interface Store {
  data: Pokemon[];
  setData: (data: Pokemon[]) => void;
}

export const usePokemonStore = create<Store>(
  (set) => ({
    data: [],

    setData: (data) => set({ data }),
  })
);
