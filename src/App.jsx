import { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import Partner from './component/partner/partner';
import PartnerAdd from './component/partner/partnerAdd';
import Order from './component/order/order';
import OrderAdd from './component/order/orderAdd';
import Tracking from './component/tracking/tracking';
import TrackingAdd from './component/tracking/trackingAdd';

function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
        <nav>
          <Link to="/partner">Partner</Link>  {'| '}
          <Link to="/order">Order</Link> {'|'}
          <Link to="/tracking">Tracking</Link> {'|'}
      </nav>

      <Routes>
        <Route path="/" element={<Navigate to="/partner" replace/>}></Route>
        <Route path="/partner" element={<Partner/>}></Route>
        <Route path="/partner-add" element={<PartnerAdd/>}></Route>
        <Route path="/order" element={<Order/>}></Route>
        <Route path="/order-add" element={<OrderAdd/>}></Route>
        <Route path="/tracking" element={<Tracking/>}></Route>
        {/* <Route path="/tracking-add" element={<TrackingAdd/>}></Route> */}
      </Routes>
    </BrowserRouter>
  )
}

export default App
