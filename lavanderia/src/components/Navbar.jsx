import { useState } from "react";
import './Navbar.css'

export default function Navbar(){

    const [open, setOpen] = useState(false)
    
        function toogleMenu(){
            setOpen(!open)
        }

        const menuClasses = open ? "menu open" : "menu";

    return(
        <nav className="nav">
            <h1 className="logo">Lavanderia Clean</h1>
            <div className="hamburger" onClick={toogleMenu}>
                <span></span>
                <span></span>
                <span></span>
            </div>

            <ul className={menuClasses}>
                <li>Home</li>
                <li>Serviços</li>
                <li>Contato</li>
            </ul>
        </nav>
    );
}