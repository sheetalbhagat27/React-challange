import  { useState } from 'react'
import Signin from '../Components/Signin'
import Signup from '../Components/Singup'

const Authlayout = () => {
    const [ toggle, setToggle] = useState(true)
  return (
    <div>

      {toggle ? <Signin setToggle={setToggle}/> : <Signup setToggle={setToggle}/>}
    </div>
  )
}

export default Authlayout