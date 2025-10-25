import Header from './Header/Header'
import { Outlet } from 'react-router-dom'
import Footer from './Footer/Footer'

function Layout() {
  return (
    <div>
      <Header/>
      <div className='mt-[250px] xl:mt-[190px]'>
      <Outlet/>
      </div>
      <Footer/>
    </div>
  )
}

export default Layout