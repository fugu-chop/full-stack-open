import { useState } from 'react'

const Button = ({text, onClick}) => {
  return <button onClick={onClick}>
    {text}
  </button>
}

const StatisticsLine = ({text, value}) => {
  return (
    <tr>
      <td>{text}</td> 
      <td>{value}</td>
    </tr>
  )
}

const Statistics = ({good, neutral, bad}) => {
  const total = good + neutral + bad
  const average = (good + -1 * bad) / total
  const positive = `${100 * good / total}%`

  if (total === 0) {
    return (
      <div>
        <p>No feedback given</p>
      </div>
    )
  }

  return (
    <div>
      <table>
        <tbody>
          <StatisticsLine 
            text='good'
            value={good}
          />
          <StatisticsLine 
            text='neutral'
            value={neutral}
          />
          <StatisticsLine 
            text='bad'
            value={bad}
          />
          <StatisticsLine 
            text='all'
            value={total}
          />
          <StatisticsLine 
            text='average'
            value={average}
          />
          <StatisticsLine 
            text='positive'
            value={positive}
          />
        </tbody>
      </table>
    </div>
  )
}

const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  return (
    <div>
      <h1>Exercises 1.6-1.14</h1>
      
      <h2>Give Feedback</h2>
      <div>
        <Button text='good' onClick={() => setGood(good+1)} />
        <Button text='neutral' onClick={() => setNeutral(neutral+1)} />
        <Button text='bad' onClick={() => setBad(bad+1)} />
      </div>

      <h2>Statistics</h2>
      <Statistics 
        good={good}
        neutral={neutral} 
        bad = {bad}
      />
    </div>
  )
}

export default App