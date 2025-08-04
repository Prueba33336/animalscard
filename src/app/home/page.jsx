import Carousell from '@/components/Carousell/Carousell'
import CollectiblesPath from '@/components/CollectiblesPath/CollectiblesPath'
import HeroBanner from '@/components/HeroBanner/HeroBanner'
import LoginForm from '@/components/LoginForm/LoginForm'
import Navbar from '@/components/Navbar/NavBar'
import React from 'react'

const page = () => {
  return (
    <div>
        <Navbar/>
        <div>
            <HeroBanner/>
        </div>

<CollectiblesPath/>
<Carousell/>
<div>
   
    <h1 style={{textAlign:"center"
    ,color:"white",fontSize:"30px"}}>Inicia sesion para comprar,administrar e intercambiar tus cartas</h1>

<LoginForm />
    
    </div>
    </div>
  )
}

export default page