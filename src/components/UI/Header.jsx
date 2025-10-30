import { NavLink } from 'react-router-dom';
import '../style.css';
const Header = () =>{  
    return(
        <header>
            <h1>React Data Navigator</h1>
            <div>
                <NavLink to="/" className={({isActive})=> isActive ? "active" : ""}>Home</NavLink>
                <NavLink to="/characters" className={({isActive})=> isActive ? "active" : ""}>Characters</NavLink>
                <NavLink to="/locations" className={({isActive})=> isActive ? "active":""}>Locations</NavLink>
                <NavLink to="episodes" className={({isActive})=> isActive ? "active":""}>Episodes</NavLink>
            </div>
        </header>
    )
}
export default Header;