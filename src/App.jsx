import styles from "./App.module.css";
import { Contacts } from "./components/contacts/Contacts";
import { Navbar } from './components/navbar/Navbar'

function App() {
  return (
    <div className={styles.app}>
      <Navbar/>
      <Contacts/>
    </div>
  )
}

export default App