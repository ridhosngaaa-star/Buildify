
import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Splash from './views/Splash';
import Login from './views/Login';
import Home from './views/Home';
import Orders from './views/Orders';
import OrderDetail from './views/OrderDetail';
import Profile from './views/Profile';
import Payment from './views/Payment';
import StyleMinimalis from './views/StyleMinimalis';
import StyleKlasik from './views/StyleKlasik';
import StyleModern from './views/StyleModern';
import PromoDetail from './views/PromoDetail';
import DesignDetail from './views/DesignDetail';
import OrderForm from './views/OrderForm';
import SearchView from './views/SearchView';
import FavoritesView from './views/FavoritesView';
import HelpView from './views/HelpView';
import EditProfile from './views/EditProfile';
import ArchitectHome from './views/ArchitectHome';
import AddDesignForm from './views/AddDesignForm';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/splash" element={<Splash />} />
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Home />} />
        <Route path="/architect-home" element={<ArchitectHome />} />
        <Route path="/add-design" element={<AddDesignForm />} />
        <Route path="/search" element={<SearchView />} />
        <Route path="/favorites" element={<FavoritesView />} />
        <Route path="/help" element={<HelpView />} />
        <Route path="/edit-profile" element={<EditProfile />} />
        <Route path="/style/minimalis" element={<StyleMinimalis />} />
        <Route path="/style/klasik" element={<StyleKlasik />} />
        <Route path="/style/modern" element={<StyleModern />} />
        <Route path="/design-detail" element={<DesignDetail />} />
        <Route path="/order-form" element={<OrderForm />} />
        <Route path="/promo" element={<PromoDetail />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/order-detail/:id" element={<OrderDetail />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<Navigate to="/splash" replace />} />
      </Routes>
    </Router>
  );
};

export default App;
