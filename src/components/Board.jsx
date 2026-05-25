import Square from "./Square";

function Board({ board, dispatch }) {

  return (

    <div className="board">

      {board.map((square, index) => (

        <Square
          key={index}
          value={square}
          onClick={() =>
            dispatch({
              type: "MAKE_MOVE",
              payload: index,
            })
          }
        />

      ))}

    </div>
  );
}

export default Board;