import { useState } from 'react'
import './App.css'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className=''>
       <Section1/>
       <Section2/>
    </div>
  )
}

export default App
