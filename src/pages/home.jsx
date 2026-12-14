import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">
      <h1>Pokédex</h1>
      <img src='https://static.vecteezy.com/system/resources/previews/056/419/045/non_2x/pokemon-go-pokeball-pokeball-pokeball-pokeball-pokeball-free-png.png'/>
      <Link to="/pokemons" className="boton-home">
        Ver Pokémon
      </Link>
    </div>
  );
}

export default Home;