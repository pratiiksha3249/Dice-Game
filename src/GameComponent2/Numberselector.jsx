import { useState } from "react";
import styled from "styled-components";

const Numberselector = ({setError,selectedNumber, setSelectedNumber,error}) => {
  const arrayNumber = [1, 2, 3, 4, 5];

  const numberSelector=(value)=>{
          setSelectedNumber(value)
          // setError("");
  }
 
  
  console.log(selectedNumber);

  return (
    <NumberSelectorContainer>
      <p className="error-para">{error}</p>
      <div className="flex">
        {arrayNumber.map((value, i) => (
          <Box
            isSelected={value === selectedNumber}
            key={i}
            onClick={()=>numberSelector(value)}
          >
            {value}
          </Box>
        ))}
      </div>
      <p>Select Number</p>
    </NumberSelectorContainer>
  );
};

export default Numberselector;

const NumberSelectorContainer = styled.div`
display: flex;
flex-direction: column;
align-items: end;
margin-top: -90px;
margin-right:10px;
  .flex {
    display: flex;
    gap: 10px; 
  }
  p{
    font-size: 20px;
    font-weight: 700;
    margin-top: 2px;

  }
  .error-para{
    font-size: 15px;
    color: red;
    margin-bottom: 4px;
  }
`;

const Box = styled.div`
  height: 50px;
  width: 50px;
  border: 1px solid black;
  display: grid;
  place-items: center;
  font-size: 24px;
  font-weight: 700;
  background-color: ${(props) => (props.isSelected ? "black" : "white")};
  color: ${(props) => (props.isSelected ? "white" : "black")};
  cursor: pointer;
`;
