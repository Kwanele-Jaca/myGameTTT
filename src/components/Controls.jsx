function Controls({ dispatch }) {

  return (

    <div className="controls">

      <button
        className="control-btn"
        onClick={() =>
          dispatch({ type: "RESET_GAME" })
        }
      >
        Restart
      </button>

      <button
        className="control-btn"
        onClick={() =>
          dispatch({ type: "UNDO_MOVE" })
        }
      >
        Undo Move
      </button>

    </div>

  );
}

export default Controls;