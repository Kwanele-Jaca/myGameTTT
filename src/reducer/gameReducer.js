export const initialState = {
  board: Array(9).fill(null),
  currentPlayer: "X",
  winner: null,
  draw: false,
  history: [],
  scores: {
    X: 0,
    O: 0,
    draws: 0,
  },
};

const winningCombinations = [
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6],
];

function calculateWinner(board) {
  for (let combo of winningCombinations) {
    const [a,b,c] = combo;

    if (
      board[a] &&
      board[a] === board[b] &&
      board[a] === board[c]
    ) {
      return board[a];
    }
  }

  return null;
}

export function gameReducer(state, action) {

  switch(action.type) {

    case "MAKE_MOVE": {

      const index = action.payload;

      if (
        state.board[index] ||
        state.winner ||
        state.draw
      ) {
        return state;
      }

      const newBoard = [...state.board];

      newBoard[index] = state.currentPlayer;

      const winner = calculateWinner(newBoard);

      const draw =
        !winner &&
        newBoard.every(square => square !== null);

      const updatedScores = { ...state.scores };

      if (winner) {
        updatedScores[winner]++;
      }

      if (draw) {
        updatedScores.draws++;
      }

      return {
        ...state,
        board: newBoard,
        currentPlayer:
          state.currentPlayer === "X" ? "O" : "X",
        winner,
        draw,
        history: [...state.history, state.board],
        scores: updatedScores,
      };
    }

    case "UNDO_MOVE": {

      if (state.history.length === 0) {
        return state;
      }

      const previousBoard =
        state.history[state.history.length - 1];

      return {
        ...state,
        board: previousBoard,
        currentPlayer:
          state.currentPlayer === "X" ? "O" : "X",
        winner: null,
        draw: false,
        history: state.history.slice(0, -1),
      };
    }

    case "RESET_GAME":

      return {
        ...state,
        board: Array(9).fill(null),
        currentPlayer: "X",
        winner: null,
        draw: false,
        history: [],
      };

    case "JUMP_TO_MOVE": {

      return {
        ...state,
        board: action.payload.board,
        currentPlayer: action.payload.player,
        winner: null,
        draw: false,
      };
    }

    default:
      return state;
  }
}