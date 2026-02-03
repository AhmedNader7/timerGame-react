import React, { forwardRef, useImperativeHandle, useRef } from "react";
import {createPortal} from "react-dom";

const Result = forwardRef(function Result({ result, challengeTime }, ref) {
  const dialog = useRef();

  const score = Math.round((1 - result / (challengeTime * 1000)) * 100)


  useImperativeHandle(ref, () => {
    return {
      open() {
        dialog.current.showModal();
      },
    };
  });

  return createPortal(
    <dialog ref={dialog} className="result-modal">
      <h2>you {result <= 0 ? "Lost" : "Win"}</h2>
      {result > 0 && <h3>Your Score: {score}</h3>}
      <p>
        The target time was{" "}
        <strong>
          {challengeTime} second{challengeTime > 1 && "s"}.
        </strong>
      </p>
      <p>
        {result <= 0 ? (
          "You Not stopped the timer"
        ) : (
          <>
            You stopped the timer with <strong>{result} seconds left.</strong>
          </>
        )}
      </p>
      <form method="dialog">
        <button>Close</button>
      </form>
    </dialog>,
    document.getElementById('modal')
  );
});

export default Result;
