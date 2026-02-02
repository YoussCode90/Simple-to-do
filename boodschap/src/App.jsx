import { useState } from "react";
import "./App.css";

function App() {
  const [groceries, setGroceries] = useState("");
  const [boodschaplijst, setBoodschaplijst] = useState([]);

  const addBoodschap = (boodschap) => {
    setBoodschaplijst([...boodschaplijst, boodschap]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addBoodschap(groceries);
    setGroceries("");
  };

  return (
    <div className="main-container">
      <div className="sub-container">
        <h1>Groceries List</h1>

        <form onSubmit={handleSubmit}>
          {boodschaplijst.map((boodschap, index) => (
            <p key={index}>{boodschap}</p>
          ))}

          <input
            type="text"
            className="userInputField"
            value={groceries}
            onChange={(e) => setGroceries(e.target.value)}
          />

          <input type="submit" value="Add Groceries" />
        </form>
      </div>
    </div>
  );
}

export default App;
