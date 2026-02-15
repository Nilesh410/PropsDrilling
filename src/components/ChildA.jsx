
import ChildB from "./ChildB"
const ChildA = (props) => {
  return (
    <div>
        <ChildB name={props.name}>

        </ChildB>
    </div>
  )
}

export default ChildA