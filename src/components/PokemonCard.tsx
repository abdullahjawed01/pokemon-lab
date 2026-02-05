"use client";

import { motion } from "framer-motion";
import { Pokemon } from "@/types/pokemon";

export default function PokemonCard({
  pokemon,
}: {
  pokemon: Pokemon;
}) {
  return (
    <motion.div
      initial={{
        scale: 0.6,
        opacity: 0,
        rotateX: 90,
      }}
      animate={{
        scale: 1,
        opacity: 1,
        rotateX: 0,
      }}
      exit={{
        scale: 0.6,
        opacity: 0,
      }}
      transition={{
        duration: 0.4,
        ease: "easeOut",
      }}
      className="
        flex
        gap-4
        bg-gray-900
        text-white
        rounded-xl
        shadow-2xl
        p-4
        border
        border-cyan-500/30
      "
      style={{
        transformStyle: "preserve-3d",
      }}
    >
      {/* Image */}
      <motion.img
        src={
          pokemon.sprite ||
          "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/0.png"
        }
        alt={pokemon.name}
        className="w-28 h-28 bg-gray-800 rounded-lg"
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2 }}
      />

      {/* Info */}
      <div className="space-y-1">

        <motion.h2
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.25 }}
          className="text-xl font-bold capitalize text-cyan-400"
        >
          {pokemon.name}
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
          className="space-y-1 text-sm"
        >
          <p>Type: {pokemon.type}</p>
          <p>HP: {pokemon.hp}</p>
          <p>Attack: {pokemon.attack}</p>
          <p>Defense: {pokemon.defense}</p>
          <p>Speed: {pokemon.speed}</p>

          <p className="text-gray-400">
            Height: {pokemon.height} | Weight:{" "}
            {pokemon.weight}
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}
