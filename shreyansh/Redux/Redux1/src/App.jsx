import { useDispatch, useSelector } from 'react-redux'
import { decreament, increament, increamentAsync, incrementByAmount } from './store/reducers/counterSlice'

function App() {
  const { value } = useSelector((state) => state.counter);
  const dispatch = useDispatch();
  return (
    <div className='m-auto container p-10 mt-5 bg-red-100'>
      <h1 className='mb-5 text-center text-3xl font-bold text-red-900'> Counter: {value} </h1>
      <div className='text-center flex gap-5 mx-auto justify-center'>
        <button onClick={() => dispatch(increament())} className='border-2 border-red-900 text-red-900 rounded bg-transparent px-5 py-2'>Increament</button>

        <button onClick={() => dispatch(decreament())} className='border-2 border-red-900 text-red-900 rounded bg-transparent px-5 py-2'>Decreament</button>

        <button onClick={() => dispatch(increamentAsync(5))} className='border-2 border-red-900 text-red-900 rounded bg-transparent px-5 py-2'>Increament by 5</button>
      </div>
    </div>
  )
}

export default App
