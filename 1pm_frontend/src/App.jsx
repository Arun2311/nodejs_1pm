import { BrowserRouter, Navigate, Routes, Route, Outlet } from 'react-router-dom'
import Register from './components/Register.jsx'
import Login from './components/Login.jsx'
import './App.css'

export default function App() {
  return (
    <main>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/home" element={<h1>Home</h1>} />
          <Route element={
            <>
              <header>
                <span className="mark" aria-hidden="true">✳</span>
                <h1>Account access</h1>
              </header>
              <Outlet />
            </>
          }>
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </main>
  )
}
