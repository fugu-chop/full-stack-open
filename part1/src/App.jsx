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

function Content({part1, part2, part3}) {
  return (
    <div>
      <Part
          part = {part1.name}
          exercise = {part1.exercises}
      />
      <Part
          part = {part2.name}
          exercise = {part2.exercises}
      />
      <Part
          part = {part3.name}
          exercise = {part3.exercises}
      />
    </div>
  );
}

function Footer({parts}) {
  return (
    <p>
      Number of exercises {parts.reduce((accumulator, part) => accumulator + part.exercises, 0)}
    </p>
  );
}

const App = () => {
const course = 'Half Stack application development'
const part1 = {
  name: 'Fundamentals of React',
  exercises: 10
}
const part2 = {
  name: 'Using props to pass data',
  exercises: 7
}
const part3 = {
  name: 'State of a component',
  exercises: 14
}

  return (
    <div>
      <Header course={course}/>
      <Content 
        part1 = {part1}
        part2 = {part2}
        part3 = {part3}
      />
      <Footer parts = {[part1, part2, part3]} />
    </div>
  );
}

export default App