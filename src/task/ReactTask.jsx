import { useState } from "react";

const ReactTask =()=> {
  const [showText, setShowText] = useState(false);

  const handleClick = () => {
    setShowText(!showText);
  };

  return (
    <div>
      <button onClick={handleClick}>
        {showText ? "Hide" : "Show"}
      </button>

      {showText && <h2>Welcome to React</h2>}
    </div>
  );
}

export default ReactTask;