
import './App.css'
import Card from './components/Card';
import Body from './components/Body';
import BodyCard from './components/BodyCard';
import { Suspense, useState } from 'react';
import Navbar from './components/Navbar';



const data = async () => {
  let x = await fetch("./data.json");
  return x.json();
}
const getdata = data();

function App() {
  const [getbtn, setGetbtn] = useState([]);
  console.log(getbtn);
  
  return (
    <> 
      <Navbar></Navbar>
      <Card></Card>
      <Body></Body>
      <Suspense fallback={<span className="flex items-center mx-auto items-center loading loading-dots loading-xl"></span>}>
        <BodyCard
          getdata={getdata} 
          getbtn={getbtn}
          setGetbtn={setGetbtn}
        ></BodyCard>
      </Suspense> 
    </>
  )
}

export default App
