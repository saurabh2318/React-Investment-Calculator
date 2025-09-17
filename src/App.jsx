import { useState } from "react"
import Header from "./components/Header"
import UserInput from "./components/UserInput"
import Results from "./components/Results"
function App() {

    const [userInput, setUserInput] =  useState({
        initialInvestment: 1000,
        annualInvestment: 1200,
        expectedReturn: 7,
        duration: 10
    });
  
    function handleChange(inputIdentifier, newValue) {
        setUserInput((prevInput) => {
            return {
                ...prevInput,
                [inputIdentifier]: +newValue
            }
        });
    }

    const inputValid = userInput.duration >= 1;

  return (
    <>
      <Header/>
      <UserInput userInput = {userInput} onChange = {handleChange}/>  
      {!inputValid && <p className="center">Duration should be at least 1 year</p>}
      {inputValid && <Results input = {userInput}/>}
    </>
  )
}

export default App
