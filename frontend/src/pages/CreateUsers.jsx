import { Alert } from "flowbite-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {ClipLoader} from 'react-spinners' 
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


export default function CreateUsers() {
    const [formData, setFormData] = useState({})
    const [errorMessage, setErrorMessage] = useState(null)
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)

    const handleInputChange = (e) => {
        setFormData({...formData, [e.target.id]: e.target.value})
    }

    const handleSubmit =async (e) => {
      e.preventDefault()
      if (!formData.indexNumber ||
        !formData.email ||
       
        !formData.name ||
        !formData.level ||
        !formData.programme ||
        !formData.intake ||
        !formData.number) {
        return setErrorMessage('Please fill all the fields')
        }
      try {
        setLoading(true)
        const userData = {...formData, password: 'gctu'}
        const res = await fetch('/api/auth/register', {
          method: 'POST',
          headers: {"Content-Type": "application/json"},
          body: JSON.stringify(userData)
        })
        const data = await res.json()
        if (data.success === false) {
          setLoading(false)
          setErrorMessage(data.message)
          toast.error(data.message)
        }
        setLoading(false)
        if (res.ok) {
          toast.success('User Created Successfully')
          navigate('/dashboard?tab=create-users')
        }
      } catch (error) {
        setErrorMessage(error.message)
        toast.error(error.message)
        setLoading(false)
      }
    }

    if (loading)
    return (
  <div className="flex items-center justify-center min-h-screen">
    <ClipLoader color="#36d7b7" size='50' />
  </div>
      )

    return (
      <div className="flex min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8">
          <div className="sm:mx-auto sm:w-full sm:max-w-sm">
            <img
              className="mx-auto h-10 w-auto"
              src="./logo.png"
              alt="Logo"
            />
            <h2 className="mt-10 text-center text-2xl font-bold leading-9 tracking-tight text-gray-900">
              Create an account
            </h2>
          </div>
  
          <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="email" className="block text-sm font-medium leading-6 text-gray-900">
                  Email address
                </label>
                <div className="mt-2">
                  <input
                    id="email"
                    
                    type="email"
                    onChange={handleInputChange}
                    required
                    className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="indexNumber" className="block text-sm font-medium leading-6 text-gray-900">
                  Index Number
                </label>
                <div className="mt-2">
                  <input
                    id="indexNumber"
                    onChange={handleInputChange}
                    type="text"
                    required
                    className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="name" className="block text-sm font-medium leading-6 text-gray-900">
                  Name
                </label>
                <div className="mt-2">
                  <input
                    id="name"
                    onChange={handleInputChange}
                    type="text"
                    required
                    className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="level" className="block text-sm font-medium leading-6 text-gray-900">
                  Level
                </label>
                <div className="mt-2">
                  <input
                    id="level"
                    onChange={handleInputChange}
                    type="text"
                    required
                    className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="programme" className="block text-sm font-medium leading-6 text-gray-900">
                  Programme
                </label>
                <div className="mt-2">
                  <input
                    id="programme"
                    onChange={handleInputChange}
                    type="text"
                    required
                    className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="intake" className="block text-sm font-medium leading-6 text-gray-900">
                  Intake
                </label>
                <div className="mt-2">
                  <input
                    id="intake"
                    onChange={handleInputChange}
                    type="text"
                    required
                    className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="number" className="block text-sm font-medium leading-6 text-gray-900">
                  Phone Number
                </label>
                <div className="mt-2">
                  <input
                    id="number"
                    onChange={handleInputChange}
                    type="number"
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
                  Create User
                </button>
              </div>
            </form>

            {errorMessage && (
              <Alert className="mt-5" color='failure'>
                {errorMessage}
              </Alert>
            )}
            
          </div>
          <ToastContainer/>
        </div>
    )
  }
  