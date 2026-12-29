const Sum = ({parts}) => {
    const result = parts.reduce((accum, part) => accum + part.exercises, 0)

    return <p>
        <strong>total of {result} exercises</strong>
    </p>
}

export default Sum