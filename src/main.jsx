import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import counterStore from './redux/counterStore.js'
import Counter from './Component/Counter.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>

    <Provider store={counterStore}>
      <App />
      <Counter></Counter>
    </Provider>
   
  </StrictMode>,
)
