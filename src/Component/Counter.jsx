import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, incrementByAmount, reset } from '../redux/counterSlice'

const Counter = () => {
    const [amount,setAmount] = useState(0)
    const {count} = useSelector(state=>state.counterReducer)
    const dispatch = useDispatch()

    const handleIncrementAmount = ()=>{
        if(amount){
            dispatch(incrementByAmount(amount))   
        }else{
            alert("Please enter a valid amount!!")
        }
    }

  return (
    <div className="container text-center mt-5">

      {/* Counter Box */}
      <div className="border rounded p-5 bg-black">
        {/* Counter Value */}
        <h1 className="display-1 text-white">{count}</h1>

        {/* Buttons */}
        <div className="d-flex justify-content-center gap-3 mt-4">
          <button onClick={()=>dispatch(decrement())} className="btn btn-warning">Decrement</button>
          <button onClick={()=>dispatch(reset())} className="btn btn-danger">Reset</button>
          <button onClick={()=>dispatch(increment())} className="btn btn-success">Increment</button>
        </div>

        {/* Input + Increment by Amount */}
        <div className="d-flex justify-content-center gap-2 mt-4">
          <input
            type="text"
            className="form-control w-50"
            placeholder="Enter the amount to be incremented.."
            onChange={e=>setAmount(e.target.value)}
          />
          <button onClick={handleIncrementAmount} className="btn btn-primary">Increment by Amount</button>
        </div>
      </div>
    </div>
  )
}

export default Counter