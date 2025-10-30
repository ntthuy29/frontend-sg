import { BrowserRouter, Routes, Route } from "react-router-dom"; // <-- Thêm Navigate
import Page from "./page/login/page";
import DashboardPage from "./page/dashboard/page";

function App() {
  return (
    <BrowserRouter>
      <Routes>


        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/login" element={<Page />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;