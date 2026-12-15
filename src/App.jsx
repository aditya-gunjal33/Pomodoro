import { useState } from 'react'
import './App.css'
import Timer from './components/timer.jsx'


function App() {

    const [mode, setMode] = useState('focus');
    const duration = mode === 'focus' ? 1500 : 300;

  return (
    <div>
                  <h1>Pomodoro</h1>
     
    <button onClick={() => setMode('focus')}>Focus Mode</button>
    <button onClick={() => setMode('break')}>Break Mode</button>
        <h2>{mode === 'focus' ? "Focus Mode" : "Break Time" }</h2>

     <Timer mode = {duration}/>
    
    
    </div>

  );
}

export default App;
