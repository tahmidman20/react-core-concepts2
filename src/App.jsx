import "./App.css";
import Batsman from "./batsman";

function App() {
  function handleClick() {
    alert("Iam Clicked");
  }

  return (
    <>
      <h1>Vite + React</h1>
      <Batsman></Batsman>

      <button onClick={handleClick}>Click me</button>
    </>
  );
}

export default App;
