import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Header } from './components/Header'
import { BookList } from './components/BookList'
import { Author } from './components/Author'

function App() {
  const [show, setShow] = useState(false);
  const [name, setName] = useState("")
  const [nameFull, setNameFull] = useState(false);
  const [showInput, setShowInput] = useState(false)
  const [showButton, setShowButton] = useState(true)




  function replace()//פונקציה שמחליפה מהצגת ספרים לסופרים ולהפך
  {
    setShow(!show);
  }

  function replaceShowInput() {
    setShowInput(!showInput)
    changeButton();
  }


  const handleKeyPress = (event) => {//בעת לחיצה על אנטר לא יוצג האינפוט ויוצג השם
    if (event.key === 'Enter') {
      setShowInput(false)
      setNameFull(true)
    }
  };



  function replaceName(name)//כשמכניסים שם לאינפוט הוא נכנס למשתנה שם 
  {
    setName(name);
    showButton();
  }
  function changeButton()//שינוי כפתור
  {
    setShowButton(!showButton)
  }
  return (
    <>
      <Header string="hello to the library" />
      <button onClick={replace}>{show ? "סופרים" : "ספרים"}</button>
      {show ? <BookList /> : <Author />}


      {showButton ? <button onClick={replaceShowInput}>פרטי ספרנית</button> : ""}
      {showInput ? <input type="text" onChange={event => setName(event.target.value)}
        onKeyPress={handleKeyPress} /> : ""}
      {nameFull && <p>Hello, {name}!</p>}






    </>
  )
}

export default App
