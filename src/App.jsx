import styles from "./App.module.css";
import { Navbar } from './components/navbar/Navbar';
import { About } from "./components/about/About";
import { Contacts } from "./components/contacts/Contacts";

function App() {
  return (
    <div className={styles.app}>
      {/* <div className={styles.background}>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div> */}
      <Navbar />
      <About />
      <Contacts />
    </div>
  );
}

export default App;