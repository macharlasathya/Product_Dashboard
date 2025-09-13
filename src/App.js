import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './Components/Dashboard/Dashboard';
import UserSearch from './Components/Usersearch/UserSearch';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />   {/* default page */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/user-search" element={<UserSearch />} />
      </Routes>
    </Router>
  );
}

export default App;
