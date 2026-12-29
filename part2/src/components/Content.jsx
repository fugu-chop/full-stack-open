import Part from './Part'
import Sum from './Sum'

const Content = ({parts}) => {
    return (
        <div>
            {parts.map(part => {
                return <Part key={part.id} name={part.name} exercises={part.exercises}/>
            })}
            <Sum parts={parts}/>
        </div>
    )
}

export default Content