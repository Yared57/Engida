import { useContext } from "react"
import "./navbar.css"
import { Link, useNavigate } from "react-router-dom"
import { AuthContext } from "../../context/AuthContext"
import { SearchContext } from "../../context/SearchContext"

const Navbar = () => {
  const navigate=useNavigate()
  const { user,dispatch } = useContext(AuthContext)
  const handleClick=()=>{
     dispatch({type:"LOGOUT"})
      navigate("/login");
  } 
  return (
    <div className="navbar">
      <div className="navContainer">
        <Link to="/" style={{ color: "inherit", textDecoration: "none" }}>
          <span className="logo">እንግዳ</span>
        </Link>

        {user ? (
          <div className="navUser">
            <div className="userIconContainer">
              <svg viewBox="0 0 24 24" fill="currentColor" className="defaultAvatar">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
              </svg>
            </div>
            <span className="username">
              {user.Data?.username || user.username}
            </span>
            <button onClick={handleClick}> Sign Out</button>
          </div>
        ) : (
          <div className="navItems">
            <Link to="/register"><button className="navButton">Register</button></Link>
            <Link to="/login"><button className="navButton">Login</button></Link>
          </div>
        )}
      </div>
    </div>
  )
}

export default Navbar