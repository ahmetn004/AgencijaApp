import { BrowserRouter, Routes, Route } from "react-router-dom";
import TourPage from "./Page/TourPage";
import HomePage from "./Page/HomePage";
import AdminPage from "./Page/AdminPage";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/admin" element={<AdminPage />} />value
        <Route path="/tour/:id" element={<TourPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
