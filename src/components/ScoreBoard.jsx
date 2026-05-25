function ScoreBoard({ scores }) {

  return (

    <div className="scoreboard">

      <div className="score">
        X Wins: {scores.X}
      </div>

      <div className="score">
        O Wins: {scores.O}
      </div>

      <div className="score">
        Draws: {scores.draws}
      </div>

    </div>

  );
}

export default ScoreBoard;