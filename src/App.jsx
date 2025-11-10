import { Suspense } from "react";
import "./App.css";
import DaisyNav from "./assets/Components/DaisyNav/DaisyNav";
import NavBar from "./assets/Components/NavBar/NavBar";
import PricingOptions from "./assets/Components/PricingOptions/PricingOptions";
import PricingCard from "./assets/Components/PricingCard/PricingCard";
import ResultChart from "./assets/Components/ResultChart/ResultChart";
import axios from "axios";
import MarksChart from "./assets/Components/MarksChart/MarksChart";

const pricingPromise = fetch("/PricingData.json")
  .then((res) => res.json())
  .catch(err => {
    console.error("Failed to load pricing data:", err);
  });

  const marksPromise = axios.get('marksData.json');


function App() {
  return (
    <>
      <header>
        {/* <DaisyNav /> */}
        <NavBar />
      </header>
      <main>
        <Suspense
          fallback={
            <div className="flex items-center gap-2 justify-center py-6">
              <span className="loading loading-ball loading-xs"></span>
              <span className="loading loading-ball loading-sm"></span>
              <span className="loading loading-ball loading-md"></span>
              <span className="loading loading-ball loading-lg"></span>
              <span className="loading loading-ball loading-xl"></span>
            </div>
          }
        >
          <PricingOptions pricingPromise={pricingPromise} />
        </Suspense>
          <ResultChart></ResultChart>

          <Suspense fallback={
            <div className="flex items-center gap-2 justify-center py-6">
              <span className="loading loading-ball loading-xs"></span>
              <span className="loading loading-ball loading-sm"></span>
              <span className="loading loading-ball loading-md"></span>
              <span className="loading loading-ball loading-lg"></span>
              <span className="loading loading-ball loading-xl"></span>
            </div>
          }>
              <MarksChart marksPromise={marksPromise}></MarksChart>
          </Suspense>
      </main>
    </>
  );
}

export default App;
