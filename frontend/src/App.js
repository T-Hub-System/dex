import React from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import DashboardLayout from './components/DashboardLayout';
import Overview from './pages/Overview';
import LuaScripts from './pages/LuaScripts';
import LuaObfuscator from './pages/LuaObfuscator';
import HWIDManager from './pages/HWIDManager';
import APIKeys from './pages/APIKeys';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<DashboardLayout />}>
            <Route index element={<Overview />} />
            <Route path="lua-scripts" element={<LuaScripts />} />
            <Route path="obfuscator" element={<LuaObfuscator />} />
            <Route path="hwids" element={<HWIDManager />} />
            <Route path="api-keys" element={<APIKeys />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;