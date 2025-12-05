import { Routes, Route, Navigate } from "react-router-dom";
import ListPage from "./components/pages/ListPage";
import DetailPage from "./components/pages/DetailPage";
import UpdatePage from "./components/pages/UpdatePage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/list" replace />} />
      <Route path="/list" element={<ListPage />} />
      <Route path="/detail" element={<DetailPage />} />
      <Route path="/update" element={<UpdatePage />} />
    </Routes>
  );
}

export default App;
