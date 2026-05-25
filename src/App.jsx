import { useReducer } from "react";
import Board from "./components/Board";
import Status from "./components/Status";
import Controls from "./components/Controls";
import ScoreBoard from "./components/ScoreBoard";

import {
  gameReducer,
  initialState,
} from "./reducer/gameReducer";

function App() {

  const [state, dispatch] = useReducer(
    gameReducer,
    initialState
  );

  return (
    <div className="app">

      <div className="game-container">

        <h1>Tic Tac Toe</h1>

        <ScoreBoard scores={state.scores} />

        <Status
          winner={state.winner}
          draw={state.draw}
          currentPlayer={state.currentPlayer}
        />

        <Board
          board={state.board}
          dispatch={dispatch}
        />

        <Controls dispatch={dispatch} />

        <div className="history">

          <h3>Move History</h3>

          {state.history.map((move, index) => (

            <button
              key={index}
              className="history-btn"
              onClick={() =>
                dispatch({
                  type: "JUMP_TO_MOVE",
                  payload: {
                    board: move,
                    player:
                      index % 2 === 0 ? "X" : "O",
                  },
                })
              }
            >
              Move #{index + 1}
            </button>

          ))}

        </div>

      </div>

    </div>
  );
}

export default App;