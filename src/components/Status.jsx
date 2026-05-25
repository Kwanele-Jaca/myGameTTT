function Status({
  winner,
  draw,
  currentPlayer,
}) {

  let message;

  if (winner) {
    message = `Winner: ${winner}`;
  } else if (draw) {
    message = "Draw!";
  } else {
    message = `Next Player: ${currentPlayer}`;
  }

  return (
    <div className="status">
      {message}
    </div>
  );
}

export default Status;