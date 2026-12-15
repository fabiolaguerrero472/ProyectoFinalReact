
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const traduccionesTipos = {
  normal: "Normal",
  fire: "Fuego",
  water: "Agua",
  grass: "Planta",
  electric: "Eléctrico",
  ice: "Hielo",
  fighting: "Lucha",
  poison: "Veneno",
  ground: "Tierra",
  flying: "Volador",
  psychic: "Psíquico",
  bug: "Bicho",
  rock: "Roca",
  ghost: "Fantasma",
  dragon: "Dragón",
  dark: "Siniestro",
  steel: "Acero",
  fairy: "Hada"
};

function PokemonDetail() {
  const { id } = useParams();
  const [pokemon, setPokemon] = useState(null);

  useEffect(() => {
    fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
      .then(res => res.json())
      .then(data => setPokemon(data));
  }, [id]);

  if (!pokemon) return <h2>Cargando...</h2>;

  return (
    <div className="detalle">
      <div className="pokemon-detalle">
        <h1>{pokemon.name}</h1>

        <img className="imagen-detalle"
          src={pokemon.sprites.front_default}
          alt={pokemon.name}
        />
        <div className="informacion">
          <p>Altura: {(pokemon.height / 10).toFixed(1)} m</p>
          <p>Peso: {(pokemon.weight / 10).toFixed(1)} kg</p>
        </div>
        
        <h2>Tipo</h2>
        <ul className="tipos-detalle">
          {pokemon.types.map(tipo => (
            <li key={tipo.type.name}>
              {traduccionesTipos[tipo.type.name]}
            </li>
          ))}
        </ul>
        <Link to="/pokemons">
        <button className="boton-regresar2">
          Regresar al Listado
        </button>
      </Link>
      </div>
    
    </div>
    
  );
}

export default PokemonDetail;
