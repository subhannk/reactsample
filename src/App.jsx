import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Sample from './pages/Sample'
import Button from './pages/Button'
import 'bootstrap/dist/css/bootstrap.min.css';
import Home from './pages/Home'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     {/* <h1>try react</h1>
      
     <p className="name1">React is a declarative, efficient, and flexible open-source JavaScript library primarily used for building user interfaces or UI components</p> */}

      <Home/>

     <Sample/>
    
     {/* <Button /> */}
     

    </>
  )
}

export default App
