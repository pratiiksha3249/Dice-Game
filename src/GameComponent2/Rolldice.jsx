import one from './Imaiges/one.jpeg';
import two from './Imaiges/two.jpeg';
// import three from './Imaiges/three.jpeg';
import three from './Imaiges/three.jpg'
import four from './Imaiges/four.jpeg';
import five from './Imaiges/five.jpeg';
import six from './Imaiges/six.jpeg';
import styled from 'styled-components';


const diceImages = [one, two, three, four, five, six];

const Rolldice = ({currentDice, rollDice}) => {

  

  return (
    <DiceContainer>
      <div className="dice">
        <img
          className="img-one"
          onClick={rollDice}
          src={diceImages[currentDice - 1]}
          alt="dice"
        />
      </div>

      <p>Click on Dice to roll</p>
    </DiceContainer>
  );
};

export default Rolldice;

const DiceContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;

  .img-one {
    width: 300px;
  }

  .dice {
    cursor: pointer;
  }

  p {
    font-size: 24px;
    margin-top: 3px;
  }
`;


