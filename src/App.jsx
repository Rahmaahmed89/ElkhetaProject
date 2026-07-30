//import Home from "./pages/home/home";
//import Login from "./pages/Login/Login";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login/Login";
import Home from "./pages/Home/Home";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/home" element={<Home />} />
    </Routes> );
 // return <Login />;

}

export default App;