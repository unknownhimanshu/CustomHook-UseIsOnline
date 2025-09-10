import useIsOnline from "./hook/useisonline"
//import {useState} from "react"

function App() {
  const [isOnlineH, setIsOnlineH] = useState(true);
const isOnline = useIsOnline();
//const toggleEvent =()=>setIsOnlineH((prev)=>!prev);
  return (
    <>
      <div>
        <h1>Custom Hook</h1>

        <h3>You are currently {isOnlineH?"Online🟢":"Offline🔴"}</h3>
       {/* <button onClick={toggleEvent}>Toggle</button>*/}
      </div>
    </>
  )
}

export default App
