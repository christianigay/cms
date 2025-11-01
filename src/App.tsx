import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./layouts/Layout";
import Dashboard from "./pages/Dashboard";
import Videos from "./pages/Videos";
import CreateVideo from "./pages/CreateVideo";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/videos" element={<Videos />} />
          <Route path="/videos/new" element={<CreateVideo />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
