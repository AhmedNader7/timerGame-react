import { useRef, useState } from "react";

export default function Player() {
  const name = useRef();
  const [inputValue, setInputValue] = useState("");

  return (
    <section id="player">
      <h2>Welcome {inputValue.length > 0 ? inputValue : "unknown entity"}</h2>
      <p>
        <input type="text" ref={name} />
        <button
          onClick={() => {
            setInputValue(name.current.value);
            name.current.value = "";
          }}
        >
          Set Name
        </button>
      </p>
    </section>
  );
}
