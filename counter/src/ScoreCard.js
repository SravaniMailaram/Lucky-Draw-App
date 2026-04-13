import './ScoreCard.css';

function ScoreCard(props){
    const { score } = props;

    return (
      <div className="scoreboard flex-center">
        <p className='score'>{score}</p>
      </div>
    );
}

export default ScoreCard;