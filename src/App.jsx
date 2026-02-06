import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import PhoneBook from './components/Phonebook'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <PhoneBook></PhoneBook>

    </div>
  )
}

export default App
