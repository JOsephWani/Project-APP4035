import logo from '../assets/image.png'
import './Nav.css'
import {Link} from 'react-router'
export default function Nav(){

    return(
        <nav className ="navBar">
        <img src={logo} alt="logo" className = "logo" />
        <ul className = "topMenu">
            <Link to = '/'>Home </Link>
            <Link to = '/Services'>About us</Link>
            <Link to = '/signup'>Sign up </Link>
            <Link to="/login">Log In</Link>
            <Link to="/register">Register Student</Link>

        </ul>
        </nav>
    )
}