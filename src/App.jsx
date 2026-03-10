import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Clock from './Clock'

function App() {
  const [color, setColor] = useState('Yellow')

  const [text, setText] = useState()
  function handleClick(e){
    setText(e.target.value);
  }

  return (
    <div>
      <h1>Clock Kaise bnaye!</h1>

      {/* <select onChange={(e)=>setColor(e.target.value)} defaultValue="Yellow" >
        <option value="Green">Green</option>
        <option value="Blue">Blue</option>
        <option value="Red">Red</option>
        <option value="Yellow">Yellow</option>
      </select>
      <br />
      <h2>You Selected: {color}</h2> */}

      <input type="text" onChange={handleClick}/>
      <br />
      <h2>You have entered: {text}</h2>
      <br /><br /><br />

      {/* <Clock color={color} /> */}
      <Clock color={text} />
    </div>
  )
}

export default App
