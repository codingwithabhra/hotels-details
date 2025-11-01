import { useState } from 'react'
import './App.css'
import Hotels from './components/Hotels'
import HotelbyTitle from './components/HotelbyTitle'
import AddHotelData from './components/AddHotelData'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Hotels />
      <HotelbyTitle hotelName = "Taz Hotel" />
      <AddHotelData />
    </>
  )
}

export default App
