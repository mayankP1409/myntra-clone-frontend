import Header from "../components/Header";
import Footer from "../components/Footer";
import { Outlet } from "react-router-dom";
import FetchItems from "../components/FetchItems";
import { useSelector } from "react-redux";
import LoadingSpinner from "../components/LoadingSpinner";
import { useState } from "react";

function App() {
  const [searchTerm, setSearchTerm] = useState("");

  const fetchStatus = useSelector((store) => store.fetchStatus);

  return (
    <>
      <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <FetchItems />
      {fetchStatus.currentlyFetching ? (
        <LoadingSpinner />
      ) : (
        <Outlet context={{ searchTerm }} />
      )}
      <Footer />
    </>
  );
}

export default App;
