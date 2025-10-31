import { BrowserRouter as Router } from "react-router-dom";
import Sidebar from "./Components/Layout/SideBar";

function App() {
  return (
    <Router>
      <Sidebar />
    </Router>
  );
}

export default App;