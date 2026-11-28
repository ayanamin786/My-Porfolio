import { Route, Routes} from "react-router-dom"
import HomePage from "../pages/Home"
import About from "../pages/About"
import Services from "../pages/Services"
import Skills from "../pages/Skills"
import Projects from "../pages/Projects";
import AdminLogin from "../pages/AdminLogin";
import AdminProjects from "../pages/AdminProjects";
import ProtectedRoute from "../Components/ProtectedRoute";
import Contact from "../pages/Contact";
import AdminContacts from "../pages/AdminContacts";
import NotFound from "./Error404";

const Navigation = () => {
return(


<Routes>
   <Route path="/" element={<HomePage/>} />
    <Route path="/about" element={<About/>} />
    <Route path="/services" element={<Services/>} />
    <Route path="/skills" element={<Skills/>} />
  <Route path="*" element={<NotFound/>} />
  <Route path="/projects" element={<Projects />} />

<Route path="/admin/login" element={<AdminLogin />} />

<Route
  path="/admin"
  element={
    <ProtectedRoute>
      <AdminProjects />
    </ProtectedRoute>
  }
/>

<Route path="/contact" element={<Contact />} />

<Route
  path="/admin/contacts"
  element={
    <ProtectedRoute>
      <AdminContacts />
    </ProtectedRoute>
  }
/>

</Routes>


)
}
export default Navigation
