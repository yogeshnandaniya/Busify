import { BrowserRouter, Route, Routes } from "react-router-dom"
import PublicRoutes from "./PublicRoutes/PublicRoutes"
import Registration from "./PublicRoutes/Registration"
import ProtectedRoutes from "./ProtectedRoutes/ProtectedRoutes"
import Login from "./PublicRoutes/Login"
import Book from "./ProtectedRoutes/Book"
import About from "./ProtectedRoutes/About"
import Home from "./ProtectedRoutes/Home"


function App() {
 

  return (
    <>
      <BrowserRouter>
      <Routes>

        <Route element={<PublicRoutes/>}>
        <Route path="/login" element={<Login/>}/>
        <Route path="/registration" element={<Registration/>}/>
        </Route>

        <Route element={<ProtectedRoutes/>}>
        <Route path="/" element={<Home/>}/>
        <Route path="/book" element={<Book/>}/>
        <Route path="/about" element={<About/>}/>
        
        </Route>

      </Routes>
      </BrowserRouter>
      
    </>
  )
}

export default App
