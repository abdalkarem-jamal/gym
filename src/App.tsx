import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Profile from './pages/Profile'
import Plans from './pages/Plans'
import PlanDetail from './pages/PlanDetail'
import Exercises from './pages/Exercises'
import Header from './components/Header'
import Login from './pages/Login'
import Signup from './pages/Signup'
import ProtectedRoute from './components/ProtectedRoute'
import CreatePlan from './pages/CreatePlan'
import ExerciseDetail from './pages/ExerciseDetail'
import Progress from './pages/Progress'

export default function App() {
  return (
    <div>
      <Header />
      <main id="main" role="main" className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/plans" element={<ProtectedRoute><Plans /></ProtectedRoute>} />
          <Route path="/plans/new" element={<ProtectedRoute><CreatePlan /></ProtectedRoute>} />
          <Route path="/plans/:planId" element={<ProtectedRoute><PlanDetail /></ProtectedRoute>} />
          <Route path="/exercises" element={<ProtectedRoute><Exercises /></ProtectedRoute>} />
          <Route path="/exercises/:id" element={<ProtectedRoute><ExerciseDetail /></ProtectedRoute>} />
          <Route path="/progress" element={<ProtectedRoute><Progress /></ProtectedRoute>} />
        </Routes>
      </main>
    </div>
  )
}
