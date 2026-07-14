import { SettingsForm } from './components/SettingsForm'
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">Settings</h1>
        <p className="app__subtitle">
          Manage your profile and preferences. Fields are validated as you
          leave each input.
        </p>
      </header>
      <main className="app__main">
        <SettingsForm />
      </main>
    </div>
  )
}

export default App
