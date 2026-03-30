import "bootstrap/dist/css/bootstrap.min.css";
import ShoesList from "./pages/ShoesList";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import AddNewShoes from "./pages/AddNewShoes";
import ShoesDetail from "./pages/ShoesDetail";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<ShoesList />}></Route>
        <Route path="/shoes/add" element={<AddNewShoes />}></Route>
        <Route path="/shoes/detail/:id" element={<ShoesDetail />}></Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
