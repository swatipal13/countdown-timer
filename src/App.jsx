import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [isStart, setIsStart] = useState(false)
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [timerId, setTimerId] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const handleStart = () => {
    setIsStart(true)
  }

  const handleReset = () => {
    setIsStart(false)
  }

  const handlePause = () =>{
    setIsPaused(!isPaused);
  }

  const handleInput = (e) => {
    console.log(e.target.id, e.target.value)
    const value = e.target.value;
    const id = e.target.id;
    if (id === "hours") {
      setHours(value)
    } else if (id === "minutes") {
      setMinutes(value)
    } else if (id === "seconds") {
      setSeconds(value)
    }
    // else{
    //     setIsPaused(false);
    // }
  }

  const runTimer = () => {

    if (seconds > 0) {
      setSeconds(s => s - 1)
    } else if (minutes > 0) {
      setMinutes(m => m - 1)
      setSeconds(59)
    } else if (hours > 0) {
      setHours(h => h - 1)
      setMinutes(59)
      setSeconds(59)
    }
  }

  const addingZero = (value) => {
    return value < 10 ? `0${value}` : value;
  }

  useEffect(() => {
    let tid
    if (isStart && !isPaused ) {
      tid = setInterval(() => {
        runTimer()
      }, 1000)
      // setTimerId(tid)
      return () => clearInterval(tid)
    }
  }, [isStart, hours, minutes, seconds, isPaused])
  console.log(isStart, hours, minutes, seconds)



  return (
    <>
      <h1 style={{ textAlign: "center" }} >Countdown Timer</h1>
      {
        !isStart && (<div className="start-container">
          <div className="countdown-start">
            <input type='number' onChange={handleInput} id='hours' placeholder='HH' />
            <input type='number' onChange={handleInput} id='minutes' placeholder='MM' />
            <input type='number' onChange={handleInput} id='seconds' placeholder='SS' />
          </div>
          <button className="start-btn" onClick={handleStart}>
            Start
          </button>
        </div>)
      }
      {
        isStart && (<div className="timer-container">
          <div className="timer-start">
            <div>{addingZero(hours)}</div>
            <span>:</span>
            <div>{addingZero(minutes)}</div>
            <span>:</span>
            <div>{addingZero(seconds)}</div>
          </div>
          <div className="action-btn">
            {
              !isPaused ? <button className="pause" onClick={handlePause} > <img src='../public/pause.png' style={{"height": "10px", "width": "10px"}}></img></button>
              : <button className="pause" onClick={handlePause} > <img src='../public/play-buttton.png' style={{"height": "10px", "width": "10px"}}></img></button>
            
            }
            <button className="reset" onClick={handleReset}>Reset</button>
          </div>
        </div>)
      }
    </>
  )
}

export default App
