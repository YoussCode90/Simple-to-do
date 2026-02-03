import { useState } from "react";
import "./App.css";

function App() {
  const [groceries, setGroceries] = useState("");
  const [boodschaplijst, setBoodschaplijst] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editValue, setEditValue] = useState("");
  const [counter, setCounter] = useState(0);

  const addBoodschap = (boodschap) => {
    setBoodschaplijst([...boodschaplijst, { id: counter, text: boodschap }]);
    setCounter(counter + 1);
  };

  const deleteBtn = (id) => {
    setBoodschaplijst(boodschaplijst.filter((item) => item.id !== id));
  };

  const startEdit = (id, currentText) => {
    setEditId(id);
    setEditValue(currentText);
  };

  const saveEdit = () => {
    setBoodschaplijst(
      boodschaplijst.map((item) =>
        item.id === editId ? { ...item, text: editValue } : item,
      ),
    );
    setEditId(null);
    setEditValue("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!editId) {
      addBoodschap(groceries);
    } else {
      saveEdit();
    }
    setGroceries("");
  };

  return (
    <div className="main-container">
      <div className="sub-container">
        <h1>Groceries List</h1>

        <form onSubmit={handleSubmit}>
          {boodschaplijst.map((item) => (
            <div className="boodschap-item" key={item.id}>
              {editId === item.id ? (
                <input
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  className="userInputField"
                />
              ) : (
                <p>{item.text}</p>
              )}

              {editId === item.id ? (
                <button type="button" className="deleteBtn" onClick={saveEdit}>
                  Save
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    className="deleteBtn"
                    onClick={() => deleteBtn(item.id)}
                  >
                    Delete
                  </button>
                  <button
                    type="button"
                    className="deleteBtn"
                    onClick={() => startEdit(item.id, item.text)}
                  >
                    Edit
                  </button>
                </>
              )}
            </div>
          ))}

          <input
            type="text"
            className="userInputField"
            value={groceries}
            onChange={(e) => setGroceries(e.target.value)}
          />

          <input type="submit" value={editId ? "Save Edit" : "Add Groceries"} />
        </form>
      </div>
    </div>
  );
}

export default App;
