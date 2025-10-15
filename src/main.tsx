import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import NavBar from './components/navbar'
import Menu from './components/menu'
import './index.css'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <div className='flex flex-row w-full h-screen bg-primary-1'>
    <NavBar />
    <Menu />
    </div>
  </StrictMode>,
)
