import { useState } from "react";
import { RootLayout } from "./layout";
import { Header } from "./components/Header";
import { Gallery } from "./components/Gallery";

export function App() {
  const [view, setView] = useState("list");
  const [dateFrom, setDateFrom] = useState(null);
  const [dateTo, setDateTo] = useState(null);

  return (
    <RootLayout>
      <Header
        view={view}
        setView={setView}
        dateFrom={dateFrom}
        setDateFrom={setDateFrom}
        dateTo={dateTo}
        setDateTo={setDateTo}
      />
      <Gallery view={view} dateFrom={dateFrom} dateTo={dateTo} />
    </RootLayout>
  );
}

export default App;
