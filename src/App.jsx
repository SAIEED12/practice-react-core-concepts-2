import { useState } from 'react'
import './App.css'
import Counter from './Counter'
import Decrease from './Decrease'
import Reset from './Reset'

function App() {
const[count,setCount] = useState(0)

  return (
    <>
      <h1>Practice Tasks</h1>
      <h3>Count: {count}</h3>
      <Counter setCount={setCount} count={count}></Counter>
      <Decrease setCount={setCount} count={count}></Decrease>
      <Reset setCount={setCount} count={count}></Reset>
    </>
  )
}

export default App
