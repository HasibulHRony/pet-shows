import { Suspense } from 'react'
import './App.css'
import PetCardContainer from './Components/PetCardContainer'
import NavBar from './Components/NavBar'
import Footer from './Components/Footer'
function App() {
  const petDataPromise = fetch('/petData.json')
    .then(res => res.json())

  return (
    <>
      <nav>
        <NavBar></NavBar>
      </nav>
      <main className='min-h-[calc(100vh-106px)]'>
        <Suspense fallback={<p>Loading...</p>}>
          <PetCardContainer petDataPromise={petDataPromise}></PetCardContainer>
        </Suspense>
      </main>
      <footer>
        <Footer></Footer>
      </footer>
    </>
  )
}

export default App
