import { useQuery } from "@tanstack/react-query";
import axios from "axios";

async function fetchAll() {
  let url =
    "https://pokeapi.co/api/v2/pokemon?limit=100";

  const list: any[] = [];

  while (url) {
    const res = await axios.get(url);

    list.push(...res.data.results);

    url = res.data.next;
  }

  return list;
}

export function usePokemonQuery() {
  return useQuery({
    queryKey: ["pokemon"],
    queryFn: fetchAll,
  });
}
