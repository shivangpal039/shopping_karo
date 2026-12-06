import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./Login.jsx";
import Register from "./Register.jsx";
import {Dashboard} from "./Dashboard.jsx";

<<<<<<< HEAD
import { Loading } from "./component/Loading.jsx";

=======
>>>>>>> 2fd0472cb1bc40a0fff3d4e47e9b9b90feafd6cf
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard/>} />
<<<<<<< HEAD

        <Route path="/loading" element={<Loading/>}/>

=======
>>>>>>> 2fd0472cb1bc40a0fff3d4e47e9b9b90feafd6cf
      </Routes>
    </BrowserRouter>
  );
}

export default App;