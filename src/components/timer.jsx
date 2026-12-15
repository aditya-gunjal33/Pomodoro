import { useState , useEffect } from 'react'


function Timer ({mode}){

    const [time , setTime] = useState(mode);
    const [isRunning , setIsRunning] = useState(false);

    useEffect(() =>{
        setTime(mode);
        setIsRunning(false);
    },
    [mode]
    );


    useEffect (() => { 
            if (!isRunning) return ;
        
            const interval = setInterval(() => {
                    setTime( prevtime => {
                        if (prevtime <= 0 ) {
                            setIsRunning(false);
                            return 0;
                        }
                        return prevtime - 1;
                    } );
        }, 1000);

        return () => clearInterval(interval);
    },
        [isRunning]
    )

    function resetTimer() {

        setIsRunning(false);
        setTime(mode);
    }

    const progress = (time/mode)*100;

    return (
        <div>


            <h2>{Math.floor(time/60)}:{String(time%60).padStart(2,'0')}</h2>

            <div
    className="progress-circle"
    style={{
        background: `conic-gradient(#818cf8 ${progress}%, #374151 0)`
    }}
>
    <div className="circle-inner">
        <h2>{Math.floor(time/60)}:{String(time%60).padStart(2,'0')}</h2>
    </div>
</div>


            <button onClick={() => setIsRunning(true)}>Start</button>
            <button onClick={() => setIsRunning(false)}>Stop</button>
            <button onClick={resetTimer}>Reset</button>

            


            
        </div>
    );
}

export default Timer;