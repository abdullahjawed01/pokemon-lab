export interface Pokemon {
  id: number;
  name: string;
  sprite: string;

  type: string;

  hp: number;
  attack: number;
  defense: number;

  spAttack: number;
  spDefense: number;

  speed: number;

  height: number;
  weight: number;
}
