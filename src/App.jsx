import { useState } from "react";

import Welcome from "./pages/Welcome";
import Reasons from "./pages/Reasons";
import Finale from "./pages/Finale";

import BackgroundHearts from "./components/BackgroundHearts";
import MusicButton from "./components/MusicButton";

export default function App() {
  const [page, setPage] = useState("welcome");

  const start = () => {
    setPage("reasons");
  };

  const finish = () => {
    setPage("finale");
  };

  const replay = () => {
    setPage("welcome");
  };

  return (
    <div className="app">

      <BackgroundHearts />

      <MusicButton />

      {page === "welcome" && (
        <Welcome onStart={start} />
      )}

      {page === "reasons" && (
        <Reasons onFinish={finish} />
      )}

      {page === "finale" && (
        <Finale onReplay={replay} />
      )}

    </div>
  );
}