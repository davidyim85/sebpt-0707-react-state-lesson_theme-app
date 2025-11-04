
import './App.css';
import { useState } from "react";



const App = () => {
  const [mode, setMode] = useState('dark');

  return (
    <div className={`app ${mode}`}>
      <button onClick={() => setMode('light')}>
        light
      </button>
      <button onClick={() => setMode('dark')}>
        dark
      </button>
       <button onClick={() => setMode('hotpink')}>
        hotpink
      </button>
    </div>
  )
}
export default App


// const App = () => {
//   const [isDarkMode, setIsDarkMode] = useState(false);

//   return (
//    <div className={isDarkMode ? 'app dark' : 'app light'}>
//       <button onClick={() => setIsDarkMode(!isDarkMode)}>
//         Toggle Theme
//       </button>
//    </div>
//   )
// }

 
