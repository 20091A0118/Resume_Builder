import React from 'react'
import { Link } from 'react-router-dom'
import { Outlet } from 'react-router-dom'
import Data from './Data'
import Temp2 from './Temp2'
import Temp1 from './Temp1'
import Temp3 from './Temp3'
import Temp4 from './Temp4'
import ShowData from './ShowData'
const Product = () => {
  return (
    <div>
        {/* <input type='search' placeholder='search'/>
        <nav>
            <Link to="new">New</Link>
            <Link to="best">Best</Link>
        </nav>
        <Outlet/> */}
        {/* <Data/> */}
        <ShowData/>
        <Temp1/>
        <Temp2/>
        <Temp3/>
        <Temp4/>
        
    </div>
  )
}

export default Product