
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function PokemonList() {

  const [pokemons, setPokemons] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [favoritos, setFavoritos] = useState(() => {
    return JSON.parse(localStorage.getItem("favoritos")) || [];
  });

  useEffect(() => {

    fetch("https://pokeapi.co/api/v2/pokemon?limit=151")
      .then(response => response.json())
      .then(data => {

        const requests = data.results.map(pokemon =>
          fetch(pokemon.url).then(response => response.json())
        );

        Promise.all(requests).then(results => {
          setPokemons(results);
        });

      });

  }, []);

  const agregarFavorito = (pokemon) => {

    const existe = favoritos.some(
      favorito => favorito.id === pokemon.id
    );

    if (existe) {
      return;
    }

    const nuevosFavoritos = [...favoritos, pokemon];

    setFavoritos(nuevosFavoritos);

    localStorage.setItem(
      "favoritos",
      JSON.stringify(nuevosFavoritos)
    );

  };


  const filteredPokemons = pokemons.filter(pokemon => {

    const matchesName = pokemon.name.includes(search.toLowerCase());

    const matchesType = selectedType === "all" ||
      pokemon.types.some(tipo => tipo.type.name === selectedType);

    return matchesName && matchesType;

  });

  const displayedPokemons = search || selectedType !== "all"
    ? filteredPokemons
    : filteredPokemons.slice(0, 15);

  return (
    <div className="listado">

      <h1>Pokédex</h1>
      <Link  to="/">
        <button className="boton-regresar">
          Home Pokedex
        </button>
      </Link>

      <input
        className="buscador"
        type="text"
        placeholder="Buscar Pokémon"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <Link to="/favoritos" className="boton-fav">
        Mis Favoritos
      </Link>

      <div className="filtros">

        <button onClick={() => setSelectedType("all")}>
          Todos
        </button>

        <button onClick={() => setSelectedType("fire")}>
          Fuego
        </button>

        <button onClick={() => setSelectedType("water")}>
          Agua
        </button>

        <button onClick={() => setSelectedType("grass")}>
          Planta
        </button>

        <button onClick={() => setSelectedType("electric")}>
          Eléctrico
        </button>

        <button onClick={() => setSelectedType("poison")}>
          Veneno
        </button>

        <button onClick={() => setSelectedType("normal")}>
          Normal
        </button>

        <button onClick={() => setSelectedType("flying")}>
          Volador
        </button>

        <button onClick={() => setSelectedType("bug")}>
          Bicho
        </button>

      </div>

      <div className="pokemon-grid">

      {displayedPokemons.map((pokemon) => (

        <div className="pokemon-item" key={pokemon.id}>

          <Link to={`/pokemon/${pokemon.id}`}>

            <img
              src={pokemon.sprites.front_default}
              alt={pokemon.name}
            />

            <h3>{pokemon.name}</h3>

          </Link>

          <button
            className={`boton-favorito ${
              favoritos.some(f => f.id === pokemon.id) ? "agregado" : ""
            }`}
            onClick={() => agregarFavorito(pokemon)}>
            {favoritos.some(f => f.id === pokemon.id)
              ? "♥ Agregado"
              : "♡ Favorito"}
          </button>

        </div>

  ))}

</div>
    
      {search && filteredPokemons.length === 0 && (
        <p>No se encontraron Pokémon.</p>
      )}

    </div>
  );
}

export default PokemonList;


