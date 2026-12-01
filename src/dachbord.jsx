import {useState} from "react"
import {} from "react"
function Dashbord(){
    const [show,setShow] = useState("")
    return(
        <div>
            <button onclick={() => setShow=("utillisateur") }>Utilisateur</button>
            <button onClick={() => setShow=("posts")}>Posts</button>
            <button onClick={() => setShow=("comments")}>Comments</button>
            <button onClick={() => setShow=("todos")}>Todos</button>
            <BrowserRoutes>
            <nav>
        <Link to="/Utilisateur">Utilisateur</Link>
        <Link to="/Posts">Posts</Link>
        <Link to="/Todos">Todos</Link>
        <Link to="/Comments">Comments</Link>
        </nav>
          <Routes>
            <Route path="/" element={<Utilisateur/>} />
            <Route path="/" element={<Posts/>} />
            <Route path="/" element={<Todos/>} />
            <Route path="/" element={<Comments/>} />
              </Routes>
            </BrowserRoutes>
            
        </div>
    )
}
export default Dashbord;
