import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/home";
import PokemonList from "./pages/listado";
import PokemonDetail from "./pages/detalle";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/pokemons"
          element={<PokemonList />}
        />

        <Route
          path="/pokemon/:id"
          element={<PokemonDetail />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;