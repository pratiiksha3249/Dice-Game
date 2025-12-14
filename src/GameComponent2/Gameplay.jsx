import Numberselector from './Numberselector';
import Totalscore from './Totalscore';
import styled from 'styled-components';
import Rolldice from './Rolldice';
import { useState } from 'react';
import Rules from './Rules';

  const Gameplay = () => {
  const [score,setScore]=useState(0);
  const [selectedNumber, setSelectedNumber] = useState();
  const [currentDice, setCurrentdice] = useState(1);
  const [error,setError]=useState("");
  const [showRules,SetShowrules]=useState(false);

  const generateRandomNumber = (min, max) => {
    return Math.floor(Math.random() * (max - min) + min);
  };

  const resetScore=()=>{
      setScore(0);
    };

  const rollDice = () => {
    const randomNumber = generateRandomNumber(1, 7);
    setCurrentdice((prev)=>randomNumber);
    
 

    if(!selectedNumber)
      {
        setError("You have not selected any number !");
        return ;
      }
      setError("");

     if(selectedNumber=== randomNumber){
    setScore((prev)=>prev + randomNumber);
  }
  else{
    setScore((prev)=>prev-2)
    setSelectedNumber(undefined);
  }

  };


  return (
    <MainContainer>
      <div className="top-section">
        <Totalscore  score={score}/>
        <Numberselector
        error={error}
        setError={setError}
          selectedNumber={selectedNumber}
          setSelectedNumber={setSelectedNumber}
        />
      </div>

      <Rolldice
        currentDice={currentDice}
        rollDice={rollDice}  
      />
      <div className='btn'>

      <button className='btn1' onClick={resetScore}>Reset Score</button>
      <button className='btn2' onClick={()=>SetShowrules(prev=>!prev)}> {showRules ? "Hide": "Show"} Rules</button>
      </div>

      { showRules && <Rules></Rules>}

    </MainContainer>
  );
};

export default Gameplay;

const MainContainer = styled.main`
  padding-top: 50px;
  margin-bottom: 1px;
  .top-section {
    display: flex;
    justify-content: space-between;   
    align-items: center;
    margin-top: -30px;
  }
  .btn{
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  
  }

  .btn1  {
    color:black;
    padding: 10px 18px;
    background-color:white;
    border-radius: 5px;
  
    font-size: 16px;   
    cursor: pointer;
    max-width: 220px;
     margin-top:-8px;
     margin-bottom:20px;
  }

   .btn2  {
   color: whitesmoke;
    padding: 10px 18px;
    background-color: black;
    border-radius: 5px;
    border: none;
    font-size: 16px;  
    cursor: pointer;
    max-width: 220px;
    margin-top:-6;
  }

  .btn1:hover {
    background-color:black;
    border: 1px solid black;
    color:white;
    transition: 0.3s ease-in;
  }

  .btn2:hover {
    background-color:white;
    border: 1px solid black;
    color: black;
    transition: 0.3s ease-in;
  }
 `;


