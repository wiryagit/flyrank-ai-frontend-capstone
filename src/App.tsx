import type { SettingsFormValues } from './schemas/settingsSchema'
import { SettingsForm } from './components/SettingsForm'
import './App.css'

function App() {
  const handleSubmit = (values: SettingsFormValues) => {
    // Simulated save — replace with an API call when a backend exists.
    console.log('Settings saved', values)
  }

  return (
    <div className="app">
      <header className="app__header">
        <h1>Account settings</h1>
      </header>
      <main>
        <SettingsForm onSubmit={handleSubmit} />
      </main>
    </div>
  )
}

export default App
