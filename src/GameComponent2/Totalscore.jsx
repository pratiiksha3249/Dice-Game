import styled from "styled-components"

const Totalscore = ({score}) => {
  return (

      <ScoreContainer> 
      <h1>{score}</h1>
      <p>Total score</p>
    </ ScoreContainer>
    
  )
}

export default Totalscore

const ScoreContainer=styled.div`
max-width: 200px;

h1{
    font-size: 100px;
    color: black;
    line-height: 100px;
     margin-left: 30px;
     margin-top: 20px;

    
}
p{
    font-size:24px;
    font-weight: 500px;
    margin-left: 30px;
    margin-top: -70px;
}
`;
