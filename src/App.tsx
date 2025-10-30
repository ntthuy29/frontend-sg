import { BrowserRouter, Routes, Route } from "react-router-dom";
import Page from "./page/login/page";
import DashboardPage from "./page/dashboard/page";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Page />} />
        <Route path="/dashboard" element={<DashboardPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
