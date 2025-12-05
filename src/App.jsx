import { Routes, Route, Navigate } from "react-router-dom";
import ListPage from "./components/pages/ListPage";
import DetailPage from "./components/pages/DetailPage";
import UpdatePage from "./components/pages/UpdatePage";

export default function App() {
  return (
    <Routes>
      {/* /로 들어오면 /list로 보냄 */}
      <Route path="/" element={<Navigate to="/list" replace />} />
      <Route path="/list" element={<ListPage />} />
      <Route path="/detail" element={<DetailPage />} />
      <Route path="/update" element={<UpdatePage />} />
    </Routes>
  );
}
