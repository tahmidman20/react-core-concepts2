import { useState } from "react";

export default function Batsman() {
  let [runs, setRuns] = useState(0);

  const handleSingle = () => {
    const updatedRun = runs + 1;
    setRuns(updatedRun);
  };

  const handleFour = () => {
    const updatedRun = runs + 4;
    setRuns(updatedRun);
  };
  const [sixes, setSixes] = useState(0);
  const handleSix = () => {
    const updatedRun = runs + 6;
    const updatedSixes = sixes + 1;
    setSixes(updatedSixes);

    setRuns(updatedRun);
  };

  return (
    <div>
      <h3>Player: Bangladesh</h3>
      <h2>Score:{runs}</h2>
      <button onClick={handleSingle}>Singles</button>
      <button onClick={handleFour}>Four</button>
      <button onClick={handleSix}>Six</button>
      <h4>Sixes:{sixes}</h4>
    </div>
  );
}
