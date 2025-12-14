import React from 'react'
import styled from 'styled-components'
import box from './Imaiges/box.jpg'

const Startgame = ({toggle}) => {
  return (
   <Container>
    <div>

    <img  className='box-img' src={box}></img>
    </div>
    <div className='content'>
        <h1>Dice Game</h1>
        <Button onClick={toggle}>Play Now</Button>
    </div>
   </Container>
  )
}

export default Startgame

const Container=styled.div`
max-width:1180px;
display: flex;
margin: 0 auto;
align-items: center;
.content{
    h1{
        font-size: 90px;
        white-space: nowrap;
    }
  
    
}

`;


const Button= styled.button`
display: flex;
padding: 10px 18px;
background-color: #000000;
border-radius: 5px;
color: whitesmoke;
width: 210px;
border: none;
text-align: center;
padding-left:80px ;
cursor: pointer;
font-size: 16px;
border: 1px solid transparent;

&:hover{
    background-color: whitesmoke;
    border: 1px solid black;
    color: black;
}
`;






