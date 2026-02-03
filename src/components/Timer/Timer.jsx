import React, { useRef, useState } from "react";
import Result from "../Result/Result";

export default function Timer({ title, challengeTime }) {
  const timer = useRef();
  const dialog = useRef();

  const [timeRemaining, setTimeRemaining] = useState(challengeTime * 1000);
  const [currentTimer, setCurrentTimer] = useState();

  const timerIsActive =
    timeRemaining > 0 && timeRemaining < challengeTime * 1000;

  if (timeRemaining <= 0) {
    clearInterval(timer.current);
    setCurrentTimer(timeRemaining);
    setTimeRemaining(challengeTime * 1000);
    dialog.current.open();
  }

  function handleTimer() {
    timer.current = setInterval(() => {
      setTimeRemaining((prevTimeRemaining) => prevTimeRemaining - 10);
    }, 10);
  }

  function handleStop() {
    clearInterval(timer.current);
    setCurrentTimer(timeRemaining);
    setTimeRemaining(challengeTime * 1000);
    dialog.current.open();
  }

  return (
    <>
      <Result
        result={currentTimer}
        challengeTime={challengeTime}
        ref={dialog}
      />
      <section className="challenge">
        <h2>{title}</h2>
        <div className="challenge-time">
          {challengeTime} second{challengeTime > 1 && "s"}
        </div>
        <button onClick={timerIsActive ? handleStop : handleTimer}>
          {timerIsActive ? "Stope" : "Start"} Challenge
        </button>
        {timerIsActive ? (
          <p className="active">Time is running....</p>
        ) : (
          <p>time is inactive</p>
        )}
      </section>
    </>
  );
}
