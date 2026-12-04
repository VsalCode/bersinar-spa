import { Logo } from './components/Logo.jsx'

export default function App() {
  return (
    <main style={{ display: 'grid', placeItems: 'center', minHeight: '100vh' }}>
      <Logo size={120} />
    </main>
  )
}
