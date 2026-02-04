import { Outlet } from 'react-router-dom'
import Nav from './Nav'
import Chatbot from './Chatbot'
import Footer from './Footer'

export default function Layout() {
  return (
    <>
      <Nav />
      <main>
        <Outlet />
      </main>
      <Footer />
      <Chatbot />
    </>
  )
}
