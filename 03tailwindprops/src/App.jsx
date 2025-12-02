import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/card'

function App() {
  const [count, setCount] = useState(0)
  const myObj = {
    name : "Dinesh kumar jangir",
    Age : 22
  }

  return (
    <>
      <h1 className='bg-red-700 text-black p-4 rounded-4xl'>Tailwind Test</h1>
      <Card userName = "Chai aur code" someObj = {myObj} btntext = 'Click me'/>
      <Card userName= "Dinesh kumar jangir" btntext = 'Visit me'/>

    </>
  )
}

export default App
