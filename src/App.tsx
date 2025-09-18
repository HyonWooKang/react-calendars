import "./App.css";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import ReactCalendar from "./pages/ReactCalendar";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/reactcalendar" element={<ReactCalendar />} />
      </Routes>
    </>
  );
}

export default App;
