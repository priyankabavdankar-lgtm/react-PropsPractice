import { useState } from 'react'
import './App.css'
import {Name} from './Component/Name.jsx'

function App() {
  const [count, setCount] = useState(0)

  const l = ["Mumbai","Pune","Banglore","Chennai"];
  const descr = ["Mumbai is the capital of India", "Pune is the Study University of India", "Banglore is the southern city of India", "Chennai is the famous for scenery"]
  
  return (
    <>
  
     < Name names = {l} desc = {descr} />


    </>
  )
}

export default App
