import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import PickWinner from "./pages/PickWinner";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pick-winner" element={<PickWinner />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
