import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import SignIn from './pages/SignIn';
import Dashboard from './components/Dashboard';
import Header from './components/Header';
import PrivateRoute from './components/PrivateRoute';
import OnlyAdminPrivateRoute from './components/OnlyAdminRoute';
import AllComplaints from './components/AllComplaints';
import { AllPayments } from './components/AllPayments';
import CreateUsers from './pages/CreateUsers';
import AdminSignIn from './pages/AdminSignIn';

function App() {
  return (
    <BrowserRouter>
      <MainApp />
    </BrowserRouter>
  );
}

function MainApp() {
  const location = useLocation();
  const showHeader = location.pathname !== '/' && location.pathname !== '/signup';

  return (
    <>
      {showHeader && <Header />}
      <Routes>
        <Route path='/' element={<SignIn />} />
        <Route path='/admin' element={<AdminSignIn />} />
        <Route element={<PrivateRoute/>}>
        <Route path='/dashboard' element={<Dashboard />} />
        </Route>
        <Route element={<OnlyAdminPrivateRoute/>}>
          <Route path="/dashboard?tab=allcomplaints" element={<AllComplaints/>} />
          <Route path="/dashboard?tab=allpayments" element={<AllPayments/>} />
          <Route path='/dashboard?tab=create-users' element={<CreateUsers/>}/>
          
        </Route>
      </Routes>
    </>
  );
}

export default App;
