import React, { useState } from "react";
import Link from "./Link";
import { Menu, X } from "lucide-react";


const navigationData = [
  {
    id: 1,
    name: "Home",
    path: "/"
  },
  {
    id: 2,
    name: "About",
    path: "/about"
  },
  {
    id: 3,
    name: "Services",
    path: "/services"
  },
  {
    id: 4,
    name: "Contact",
    path: "/contact"
  }
];




const NavBar = () => {
    const [open,setOpen] = useState(false);

  const Links =  navigationData.map(route => <Link key={route.id}
                route={route}></Link>)

  return (
    <nav className="flex justify-between mx-10 text-black">
    <span className="flex" onClick={()=>setOpen(!open)}>
        {open ? <X className="md:hidden"></X> : <Menu className="md:hidden"></Menu>}
        <ul className={`md:hidden absolute duration-2000 ${open ? 'top-7' : '-top-50'} left-20 bg-amber-200`}>
            {
                Links
            }
        </ul>
    <h3 className="ml-5">My NavBar</h3>
    </span>
        <ul className="md:flex hidden justify-between mx-10">
            {
            Links
        }
        </ul>


      {/* <ul className="flex">
        {navigationData.map((route) => (
          <li key={route.id} className="mr-10">
            <a href={route.path}>{route.name}</a>
          </li>
        ))}
      </ul> */}

    



      {/* <ul className='flex'>
                <li className='mr-10'><a href="http://">Home</a></li>
                <li className='mr-10'><a href="http://">About</a></li>
                <li className='mr-10'><a href="http://">Blog</a></li>
            </ul> */}

            <button className="btn" type="button">Sign in</button>
    </nav>
  );
};

export default NavBar;
