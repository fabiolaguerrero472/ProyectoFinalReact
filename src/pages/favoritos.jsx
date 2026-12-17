import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Favoritos() {

  const [favoritos, setFavoritos] = useState([]);

  const [notas, setNotas] = useState(() => {
    try {
      const guardadas = JSON.parse(
        localStorage.getItem("notasPokemon")
      );

      if (Array.isArray(guardadas)) {
        return guardadas;
      }

      if (typeof guardadas === "string" && guardadas.trim()) {
        return [{
          id: crypto.randomUUID(),
          texto: guardadas
        }];
      }

      return [];
    } catch {
      const anterior = localStorage.getItem("notasPokemon");

      return anterior?.trim()
        ? [{ id: crypto.randomUUID(), texto: anterior }]
        : [];
    }
  });

  const [nuevaNota, setNuevaNota] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const guardados =
      JSON.parse(localStorage.getItem("favoritos")) || [];

    setFavoritos(guardados);
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "notasPokemon",
      JSON.stringify(notas)
    );
  }, [notas]);

  const eliminarFavorito = (id) => {

    const nuevosFavoritos = favoritos.filter(
      pokemon => pokemon.id !== id
    );

    setFavoritos(nuevosFavoritos);

    localStorage.setItem(
      "favoritos",
      JSON.stringify(nuevosFavoritos)
    );
  };

  const agregarNota = (e) => {
    e.preventDefault();

    if (nuevaNota.trim() === "") {
      setError("No puedes agregar una nota vacía.");
      return;
    }

    const nota = {
      id: crypto.randomUUID(),
      texto: nuevaNota.trim()
    };

    setNotas([...notas, nota]);

    setNuevaNota("");
    setError("");
  };

  const eliminarNota = (id) => {

    const nuevasNotas = notas.filter(
      nota => nota.id !== id
    );

    setNotas(nuevasNotas);
  };


  return (
    <div className="favoritos">

      <h1>Mis Pokémon favoritos</h1>

      <Link
        to="/pokemons"
        className="boton-regresar"
      >
        Volver al listado
      </Link>

      <div className="pokemon-grid">

        {favoritos.length > 0 ? (

          favoritos.map(pokemon => (

            <div
              className="pokemon-item"
              key={pokemon.id}
            >

              <Link to={`/pokemon/${pokemon.id}`}>

                <img
                  src={pokemon.sprites.front_default}
                  alt={pokemon.name}
                />

                <h3>{pokemon.name}</h3>

              </Link>

              <button
                onClick={() => eliminarFavorito(pokemon.id)}
              >
                Quitar de favoritos
              </button>

            </div>

          ))

        ) : (

          <p>Aún no tienes Pokémon favoritos.</p>

        )}

      </div>


      <div className="notas">

        <h2>Mis notas Pokémon</h2>

        <form onSubmit={agregarNota} noValidate>

          <input
            id="nuevaNota"
            type="text"
            placeholder="Escribe una nueva nota..."
            value={nuevaNota}
            onChange={(e) => {
              setNuevaNota(e.target.value);
              setError("");
            }}
          />

          <button type="submit">
            Agregar nota
          </button>

        </form>


        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}


        <h3>Listado de notas</h3>

        {notas.length > 0 ? (

          <ul className="lista-notas">

            {notas.map(nota => (

              <li key={nota.id} className="nota-item">

                <span>{nota.texto}</span>

                <button
                  type="button"
                  onClick={() => eliminarNota(nota.id)}
                >
                  Eliminar
                </button>

              </li>

            ))}

          </ul>

        ) : (

          <p>No tienes notas registradas.</p>

        )}

      </div>

    </div>
  );
}

export default Favoritos;