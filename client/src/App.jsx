import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./Login.jsx";
import Register from "./Register.jsx";
import {Dashboard} from "./Dashboard.jsx";

import { Loading } from "./component/Loading.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard/>} />

        <Route path="/loading" element={<Loading/>}/>

      </Routes>
    </BrowserRouter>
  );
}

export default App;