import styled from "styled-components";
import Startgame from "./GameComponent2/Startgame";
import Gameplay from "./GameComponent2/Gameplay";
import { useState } from "react";
function App() {
  const [isGameStarted,SetisGameStarted]=useState(false);

  const toggleGamePlay=()=>{
    //true hai to false hoga false hai to true ho jayega
    SetisGameStarted((prev)=>!prev);
  };
  return (
 
<>
{/* we will pass the toggleGamePlay() to Startgame */}

 {isGameStarted ? <Gameplay /> : <Startgame toggle={toggleGamePlay} />}

</>
  );
}

export default App;



