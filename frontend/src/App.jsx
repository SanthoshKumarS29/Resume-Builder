import './App.css'
import MainRoutes from './routes/MainRoutes'
import Navbar from './components/constant-files/Navbar'
import Footer from './components/constant-files/Footer'

function App() {


  return (
    <>
      <div className='max-w-7xl mx-auto'>
        <Navbar />
        <div>
          <MainRoutes />
        </div>
        <Footer />
      </div>
    </>
  )
}

export default App
