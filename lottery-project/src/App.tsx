import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppProvider } from "./contexts/AppContext";
import Home from "./pages/Home";
import PickWinner from "./pages/PickWinner";

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pick-winner" element={<PickWinner />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
