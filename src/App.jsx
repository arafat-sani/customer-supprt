import { Suspense, useState } from 'react'
import { ToastContainer} from 'react-toastify';
import './App.css'
import Cardsection from './assets/components/Cardsection'
import Footer from './assets/components/Footer'
import Navbar from './assets/components/Navbar'
import Progress from './assets/components/Progress'


const fetchData=fetch('/data.json') .then(res=>res.json())



function App() {
   const [card,setcard]=useState([]);
   const [res,setres]=useState([]);


  return (
    <>
      <Navbar></Navbar>
      <Progress card={card} res={res}></Progress>
      <Suspense fallback={<h1>Loading....</h1>
      }>
        <Cardsection card={card} setcard={setcard} res={res} setres={setres}  fetchData={fetchData}></Cardsection>
      </Suspense>
      <Footer></Footer>
       <ToastContainer />
     
    </>
  )
}

export default App
