import { useState } from "react";

const CharactCount =()=> {
  const [text, setText] = useState("");

  return (
    <div>
      <h2>Live Character Counter</h2>

      <input
        type="text"
        placeholder="Enter text"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <h3>Entered Text: {text}</h3>
      <h3>Characters: {text.length}</h3>
    </div>
  );
}

export default CharactCount;