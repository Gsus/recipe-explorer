import PlusMinusIcon from "./Icons/PlusMinus"
import type { PlusMinusBtnProps } from "./types"

const PlusMinusBtn = ({ active, setActiveFn }: PlusMinusBtnProps) => {
  return (
    <button
      onClick={() => setActiveFn()}
      className="flex items-center p-2 absolute text-sm bottom-0 right-0 cursor-pointer border rounded-full border-teal-800 text-teal-800"
      aria-label={`${active ? "Hide details" : "Show details"}`}
      aria-pressed={active}
    >
      <span>{active ? "Hide" : "Show"}</span>
      <PlusMinusIcon active={active} />
    </button>
  )
}

export default PlusMinusBtn
