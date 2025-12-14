import styled from "styled-components"

const Rules = () => {
  return (
    <RulesContainer>
      <h2>How to play Dice game</h2>
      <div className="text">
        <p>Select any number</p>
        <p>Click on dice image</p>
        <p>after click on dice if selectd number is queal to dice number you will get same point as dice {}</p>
      <p>If you get wrong guess then 2 pont will be deducuted</p>
      </div>
    </RulesContainer>
  )
}

export default Rules;

const RulesContainer =styled.div`
margin: 0 auto;
background-color:lightgrey;
padding: 15px;
max-width: 800px;
margin-top: 5px;
border-radius:10px;

h2{
    font-size: 24px;
}

.text{
    margin-top: 24px;
}

`;




