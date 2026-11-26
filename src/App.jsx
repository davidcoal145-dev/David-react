import { useState } from "react";



import StudentCard from "./components/StudentCard";
import Counter from "./components/Counterapp";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>
        <Counter></Counter>
        <br />
        <hr />
       <StudentCard></StudentCard>

      </div>
    </>
  );
}

export default App;
