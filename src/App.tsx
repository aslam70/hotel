import { Routes, Route } from 'react-router'
import { Toaster } from 'sonner'
import Home from './pages/Home'

export default function App() {
  return (
    <>
      <Toaster
        position="top-right"
        richColors
        toastOptions={{
          style: { fontFamily: 'Inter, sans-serif' },
        }}
      />
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </>
  )
}
