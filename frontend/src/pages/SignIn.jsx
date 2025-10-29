import { useState } from 'react'
import { useNavigate} from 'react-router-dom'
import { signInFailure, signInStart, signInSuccess } from '../redux/user/userSlice'
import { useDispatch, useSelector } from 'react-redux'
import { ClipLoader } from 'react-spinners'
import {Alert} from 'flowbite-react'

export default function SignIn()  {
  const [formData, setFormData] = useState({})
  const [loadin, setLoadin] = useState(false)
  const { loading, error: errorMessage } = useSelector((state) => state.user);

    const navigate = useNavigate()
    const dispatch = useDispatch()

    const handleInputChange = (e) => {
        setFormData({...formData, [e.target.id]: e.target.value})
    }

    const handleSubmit =async (e) => {
      e.preventDefault()
      if (!formData.indexNumber || !formData.password) {
        return dispatch(signInFailure('Please fill all the fields'))
      }
      try {
        setLoadin(true)
        dispatch(signInStart())
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: {"Content-Type": "application/json"},
          body: JSON.stringify(formData)
        })
        const data = await res.json()
        if (data.success === false) {
          dispatch(signInFailure(data.message));
        }

        if (res.ok){
          dispatch(signInSuccess(data))
          navigate('/dashboard?tab=profile')
        }
        setLoadin(false)
        
      } catch (error) {
        dispatch(signInFailure(error.message))
      }
    }

    if (loadin)
    return (
  <div className="flex items-center justify-center min-h-screen">
    <ClipLoader color="#36d7b7" size='50' />
  </div>
      )

   
  return (
    <>
    
    <div className="flex min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8 mt-16">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
          <img
            className="mx-auto h-10 w-auto"
            src="./logo.png"
            alt="Logo"
          />
          <h2 className="mt-10 text-center text-2xl font-bold leading-9 tracking-tight text-gray-900">
            Sign in to your account
          </h2>
          
        </div>

        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="indexNumber" className="block text-sm font-medium leading-6 text-gray-900">
                Index Number
              </label>
              <div className="mt-2">
                <input
                  id="indexNumber"
                  onChange={handleInputChange}
                  type="text"
                  autoComplete='indexNumber'
                  required
                  className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="block text-sm font-medium leading-6 text-gray-900">
                  Password
                </label>
                
              </div>
              <div className="mt-2">
                <input
                  id="password"
                  onChange={handleInputChange}
                  type="password"
                  autoComplete='current-password'
                  required
                  className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                Sign in
              </button>
              
            </div>
            <p className='font-semibold text-sm'>Default password is gctu</p>
          </form>

          
          {errorMessage && (
            <Alert className='mt-5' color='failure'>
              {errorMessage}
            </Alert>
          )}
        </div>
      </div>
      </>
  )
}
