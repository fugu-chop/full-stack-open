function Header({course}) {
  return <h1>{course}</h1>
}

function Part({part, exercise}) {
  return (
    <p>
      {part} {exercise}
    </p>
  );
}

function Content({parts}) {
  return (
    <div>
      {
        parts.map((part, idx) => {
          return <Part
            // Required, else @react-refresh complains
            key = {idx}
            part = {part.name}
            exercise = {part.exercises}
          />
        })
      }
    </div>
  );
}

function Total({parts}) {
  return (
    <p>
      Number of exercises {parts.reduce((accumulator, part) => accumulator + part.exercises, 0)}
    </p>
  );
}

const App = () => {
const course = {
  name: 'Half Stack application development',
  parts: [
    {
      name: 'Fundamentals of React',
      exercises: 10
    },
    {
      name: 'Using props to pass data',
      exercises: 7
    },
    {
      name: 'State of a component',
      exercises: 14
    }
  ]
}

  return (
    <div>
      <Header course={course.name}/>
      <Content 
        parts = {course.parts}
      />
      <Total parts = {course.parts} />
    </div>
  );
}

export default App