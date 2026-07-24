import { Outlet, Link } from "react-router";

import copa from "./images/copa.png"
import logo from "./images/logo.png"

function Layout() {
  
  return ( 
    <>
        <img src={logo} alt="logo" />
        <div className="flex flex-col justify-center items-center">
        <img className="copa" src={copa} alt="copa"/>
        </div>
        <nav className='bg-[#531e68] text-white text-2xl flex justify-around p-4 my-5'>
            <Link to='/'>Clasificados</Link>
            <Link to='/players'>Jugadores</Link>
        </nav>
        <Outlet />
    </>
  )
}

export default Layout