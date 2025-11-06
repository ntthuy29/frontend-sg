import { BrowserRouter, Routes, Route } from "react-router-dom"; // <-- Thêm Navigate


import { lazy, Suspense } from "react";
const LazyDashboardPage = lazy(() => import("./page/dashboard/page"));
const LazyLoginPage = lazy(() => import("./page/login/page"));
function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div>Loading...</div>}>
        
        <Routes>
          <Route path="/" element={<LazyDashboardPage />} />
          <Route path="/login" element={<LazyLoginPage />} />
          <Route path="/dashboard" element={<LazyDashboardPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;