import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import ToDoList from './ToDoList.jsx'
function App() {
 const styles={backgroundColor:"black", text:"white"};
  return (
  

    <  ToDoList styles={styles} ></ToDoList>
  );
}

export default App
