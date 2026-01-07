import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ClosedPage from "./pages/ClosedPage";

function App() {
  return (
     
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<ClosedPage />} />
      </Routes>
   
  );
}

export default App;
