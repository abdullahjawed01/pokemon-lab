import { Pokemon } from "@/types/pokemon";

interface Props {
  pokemon: Pokemon;
}

export default function PokemonDetails({
  pokemon,
}: Props) {
  return (
    <div className="text-center">

      <h2 className="text-xl font-bold capitalize">
        {pokemon.name}
      </h2>

      <img
        src={pokemon.sprite}
        className="mx-auto my-3 w-32"
      />

      <p className="text-gray-600 mb-2">
        {pokemon.types}
      </p>

      <div className="grid grid-cols-2 gap-2 text-sm">

        <Stat label="HP" value={pokemon.hp} />
        <Stat label="Attack" value={pokemon.attack} />
        <Stat label="Defense" value={pokemon.defense} />
        <Stat label="Sp. Atk" value={pokemon.spAttack} />
        <Stat label="Sp. Def" value={pokemon.spDefense} />
        <Stat label="Speed" value={pokemon.speed} />

      </div>
    </div>
  );
}

function Stat({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  return (
    <div className="bg-gray-100 p-2 rounded">
      <strong>{label}</strong>: {value}
    </div>
  );
}
