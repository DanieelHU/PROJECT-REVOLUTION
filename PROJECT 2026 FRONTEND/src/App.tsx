import './App.css';
import { BrowserRouter, Routes, Route } from "react-router";
import HomeLayout from './layouts/HomeLayout';
import Home from './pages/Home';
import { ThemeProvider } from "./context/ThemeProvider";
import Simulation from './pages/Simulation';

function App() {

  return (
    <>
      <ThemeProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<HomeLayout />}>
              <Route index element={<Home />} />
              <Route path={"simulation"} element={<Simulation />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </>
  )
}

export default App
