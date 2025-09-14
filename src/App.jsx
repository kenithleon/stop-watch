import './App.css';
import { useEffect, useState } from 'react';

function App() {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() =>{
    let interval;
    if (running){
      interval = setInterval(() => {
        setTime((prevTime) => prevTime + 10);
      },10);  
    } else if (!running) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  },[running]);

  return (
   <div className='flex flex-col items-center justify-center py-10'>
   <h1 className='text-6xl text-center font-bold pb-4'>STOPWATCH</h1>
   <div className='font-semibold text-4xl pt-8'>
    <span >{("0" + Math.floor((time / 60000) % 60)).slice(-2)}:</span>
    <span>{("0" + Math.floor((time / 1000) % 60)).slice(-2)}:</span>
    <span>{("0" + ((time / 60000) % 100)).slice(-2)}</span>
   </div>
   <div className=' flex flex-row justify-between gap-12 font-extrabold text-3xl pt-10'>
    {running ? ( <button
    className='border rounded-lg py-1 px-2 text-red-600 '
    onClick={() => { setRunning(false) }}>STOP</button>) : 
    (
      <button
      className='border rounded-lg py-1 px-2 text-green-600'
      onClick={() => { setRunning(true) }}
      >
        START
        </button>
    ) }
    
     
       <button
       className='text-blue-700 border rounded-lg py-1 px-2'
       onClick={() => { setTime(0) }}>RESET</button>

   </div>
   </div>
  );
}

export default App;
