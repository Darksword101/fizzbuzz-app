import { useState } from 'react'
import { FizzBuzz } from './FizzBuzz'
import './App.css'

function App() {
  const [fizzBuzzLimit, setFizzBuzzLimit] = useState<number>(15)
  const [divisor1, setDivisor1] = useState<number>(3)
  const [divisor2, setDivisor2] = useState<number>(5)
  const [phrase1, setPhrase1] = useState<string>("fizz")
  const [phrase2, setPhrase2] = useState<string>("buzz")
  const [results, setResults] = useState<string[]>([])

  const handleGenerate = () => {
    if (divisor1 === 0 || divisor2 === 0) {
      alert("Error: Divisors cannot be 0. Please enter values greater than 0.");
      return;
    }
    const finalPhrase1 = phrase1.trim() === "" ? "fizz" : phrase1;
    const finalPhrase2 = phrase2.trim() === "" ? "buzz" : phrase2;
    const fizzBuzz = new FizzBuzz(divisor1, divisor2, finalPhrase1, finalPhrase2)
    const output = fizzBuzz.generate(fizzBuzzLimit)
    setResults(output)
  }

  return (
    <div className="app">
      <h1>FizzBuzz App</h1>
      
      <div className="controls">
        <div className="input-group">
          <label>
            Fizz Buzz Limit:
            <input 
              type="number" 
              value={fizzBuzzLimit} 
              onChange={(e) => setFizzBuzzLimit(Number(e.target.value))}
              min="0"
            />
          </label>
        </div>

        <div className="input-group">
          <label>
            Divisor 1:
            <input 
              type="number" 
              value={divisor1} 
              onChange={(e) => {
                const val = e.target.value;
                if (val === '' || val === '0') {
                  setDivisor1(0);
                } else {
                  setDivisor1(Number(val));
                }
              }}
              min="1"
            />
          </label>
          <label>
            Phrase 1:
            <input 
              type="text" 
              value={phrase1} 
              onChange={(e) => setPhrase1(e.target.value)}
            />
          </label>
        </div>

        <div className="input-group">
          <label>
            Divisor 2:
            <input 
              type="number" 
              value={divisor2} 
              onChange={(e) => {
                const val = e.target.value;
                if (val === '' || val === '0') {
                  setDivisor2(0);
                } else {
                  setDivisor2(Number(val));
                }
              }}
              min="1"
            />
          </label>
          <label>
            Phrase 2:
            <input 
              type="text" 
              value={phrase2} 
              onChange={(e) => setPhrase2(e.target.value)}
            />
          </label>
        </div>

        <button onClick={handleGenerate}>Generate</button>
      </div>

      <div className="results">
        {results.map((result, index) => (
          <div key={`fizzbuzz-${index}`} className="result-item">
            {index}: {result}
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
