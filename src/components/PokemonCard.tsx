import { Pokemon } from '../types';

// Tell TypeScript this component requires a valid Pokemon object
interface Props {
  pokemon: Pokemon;
}

export default function PokemonCard({ pokemon }: Props) {
  return (
    <div style={{ border: '2px solid #ccc', padding: '20px', borderRadius: '10px', textAlign: 'center' }}>
      <h2>{pokemon.name.toUpperCase()}</h2>
      <img src={pokemon.imageUrl} alt={pokemon.name} style={{ width: '150px', height: '150px' }} />
      <p><strong>Height:</strong> {pokemon.height}</p>
      <p><strong>Weight:</strong> {pokemon.weight}</p>
    </div>
  );
}
