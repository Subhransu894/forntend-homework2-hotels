import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Hotels from './components/Hotels'
import HotelByTitle from './components/HotelByTitle'
import AddHotelForm from './components/AddHotelForm'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <AddHotelForm/>
      <Hotels/>
      <HotelByTitle hotelName={"Lake View"} />
    </>
  )
}

export default App
