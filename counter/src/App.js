import { useState } from 'react';
import './App.css';
import ScoreCard from './ScoreCard';
import ScoreIncrementButton from './ScoreIncrementButton';


function App(props) {
  const {initialScore}=props
  let [score, scorefun] = useState(initialScore);

  function incrementCounter(value) {
    scorefun(score + value);
  }
  //function incrementCount() {
   // scorefun(score + 5);
  //}

  return (
    <div>
      <ScoreCard score={score}/>
      <ScoreIncrementButton incrementScore={incrementCounter}/>
    { /*  <ScoreIncrementButton incrementScore={incrementCounter}
    incrementScor={incrementCount}/>*/}
    </div>
  );
}

export default App;