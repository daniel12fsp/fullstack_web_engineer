import { useState } from "react";
import "./App.css";

function App() {
  const [hasError, setHasError] = useState();
  const sendData = async (formData) => {
    const payload = {
      amount: formData.get("amount"),
      description: formData.get("description"),
    };

    const error = !payload.amount || !payload.description.trim();
    setHasError(error);

    if (error) {
      return;
    }

    await fetch("http://localhost:3000/transactions", {
      method: "POST",
      body: JSON.stringify(payload),
      headers: { "content-type": "application/json" },
    });
  };

  return (
    <>
      {hasError && "Amount or description need to be fixed!"}
      <form
        style={{ display: "flex", flexDirection: "column" }}
        action={sendData}
      >
        <label>Description</label> <input name="description" />
        <label>Amount</label> <input name="amount" />
        <button type="submit"> Save</button>
      </form>
    </>
  );
}

export default App;
