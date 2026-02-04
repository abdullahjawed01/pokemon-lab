export interface Pokemon {
  id: number;
  name: string;
  sprite: string;
  types: string;

  hp: number;
  attack: number;
  defense: number;
  spAttack: number;
  spDefense: number;
  speed: number;

  [key: string]: string | number | boolean;
}
