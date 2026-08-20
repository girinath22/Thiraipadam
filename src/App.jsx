import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Films from "./pages/Films";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/films" element={<Films />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;