import "./App.css";
import "@/assets/styles/app.scss";
import { ReduxStoreProvider } from "./providers/redux-store-provider";
import { BrowserRouter as Router, Routes,  Link } from "react-router-dom";
function App() {
  return (
    <ReduxStoreProvider>
      <Router>
        <Routes>
          {/* <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} /> */}
        </Routes>
      </Router>
    </ReduxStoreProvider>
  );
}

export default App;
