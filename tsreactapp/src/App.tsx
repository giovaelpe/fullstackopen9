import { useState } from 'react'
import './App.css'

interface SaludosName {
  name: string
}

function Saludos(props: SaludosName) {
  return <h1>hola {props.name}</h1>
}

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>
        <Saludos name="giovanni" />
      </h1>
    </>
  )
}

export default App
