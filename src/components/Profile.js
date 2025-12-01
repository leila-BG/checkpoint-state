import React from 'react'
import Cardd from './Cardd'

function Profile({studient,show}) {
    
    
  return (
    <>
    {show?<div>
     {studient.map((el)=><Cardd el={el}/>)}
    </div>:null}
    </>
  )
}

export default Profile
