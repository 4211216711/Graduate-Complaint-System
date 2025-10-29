import axios from "axios";
import { useState } from "react";
import { useSelector } from "react-redux";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function CreateComplaint() {
  const { currentUser } = useSelector((state) => state.user);

  const [formData, setFormData] = useState({
    indexNumber: currentUser.indexNumber,
    name: currentUser.name,
    programme: currentUser.programme,
    intake: currentUser.intake,
    number: currentUser.number,
    level: currentUser.level,
    request: '',
    description: '',
    status: 'pending',
  });

  const [showDescription, setShowDescription] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    
    // Show description textarea only when "Issue" is selected
    if (name === 'request' && value === 'issue') {
      setShowDescription(true);
    } else if (name === 'request') {
      setShowDescription(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('Form Data:', formData);
    try {
      const response = await axios.post('/api/complaint/create', formData);
      toast.success('Complaint submitted successfully');
      setFormData({
        indexNumber: currentUser.indexNumber,
        name: currentUser.name,
        programme: currentUser.programme,
        intake: currentUser.intake,
        number: currentUser.number,
        level: currentUser.level,
        request: '',
        description: '',
        status: 'pending',
      });
      setShowDescription(false);
    } catch (error) {
      toast.error('Error submitting complaint: ' + error.message);
    }
  };

  return (
    <>
      <div className="flex justify-center">
        <div style={{ minWidth: "30%" }}>
          <div className="shadow-lg flex min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8 bg-white rounded-lg">
            <div className="sm:mx-auto sm:w-full sm:max-w-sm">
              <img
                className="mx-auto h-14 w-auto"
                src="logo.png"
                alt="logo"
              />
              <h2 className="mt-10 text-center text-2xl font-bold leading-9 tracking-tight text-gray-900">
                Complaint Form
              </h2>
            </div>

            <div className="mt-4 sm:mx-auto sm:w-full sm:max-w-sm">
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="flex flex-wrap -mx-3 mb-6">
                  <div className="w-full md:w-1/2 px-3 mb-6 md:mb-0">
                    <label htmlFor="indexNumber" className="block text-sm font-medium leading-6 text-gray-900">
                      Index Number
                    </label>
                    <input
                      id="indexNumber"
                      name="indexNumber"
                      readOnly
                      type="text"
                      required
                      value={formData.indexNumber}
                      onChange={handleChange}
                      className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 px-1"
                    />
                  </div>
                  <div className="w-full md:w-1/2 px-3">
                    <label htmlFor="name" className="block text-sm font-medium leading-6 text-gray-900">
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      readOnly
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 px-1"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap -mx-3 mb-6">
                  <div className="w-full md:w-1/2 px-3 mb-6 md:mb-0">
                    <label htmlFor="programme" className="block text-sm font-medium leading-6 text-gray-900">
                      Programme
                    </label>
                    <input
                      id="programme"
                      name="programme"
                      readOnly
                      type="text"
                      required
                      value={formData.programme}
                      onChange={handleChange}
                      className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 px-1"
                    />
                  </div>
                  <div className="w-full md:w-1/2 px-3">
                    <label htmlFor="intake" className="block text-sm font-medium leading-6 text-gray-900">
                      Intake
                    </label>
                    <input
                      id="intake"
                      name="intake"
                      readOnly
                      type="text"
                      required
                      value={formData.intake}
                      onChange={handleChange}
                      className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 px-1"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap -mx-3 mb-6">
                  <div className="w-full md:w-1/2 px-3 mb-6 md:mb-0">
                    <label htmlFor="number" className="block text-sm font-medium leading-6 text-gray-900">
                      Phone Number
                    </label>
                    <input
                      id="number"
                      name="number"
                      readOnly
                      type="text"
                      required
                      value={formData.number}
                      onChange={handleChange}
                      className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 px-1"
                    />
                  </div>

                  <div className="w-full md:w-1/2 px-3">
                    <label htmlFor="level" className="block text-sm font-medium leading-6 text-gray-900">
                      Level
                    </label>
                    <input
                      id="level"
                      name="level"
                      type="text"
                      readOnly
                      required
                      value={formData.level}
                      onChange={handleChange}
                      className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 px-1"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="request" className="block text-sm font-medium leading-6 text-gray-900">
                    Request/Issue
                  </label>
                  <div className="mt-2 flex items-center">
                    <select
                      id="request"
                      name="request"
                      required
                      value={formData.request}
                      onChange={handleChange}
                      className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 px-1"
                    >
                      <option value=''>Select</option>
                      <option value='transcript'>Transcript</option>
                      <option value='internship letter'>Internship Letter</option>
                      <option value='account statement'>Account Statement</option>
                      <option value='issue'>Issue</option>
                    </select>
                  </div>
                </div>

                {showDescription && (
                  <div>
                    <label htmlFor="description" className="block text-sm font-medium leading-6 text-gray-900">
                      Description
                    </label>
                    <div className="mt-2">
                      <textarea
                        id="description"
                        name="description"
                        required
                        value={formData.description}
                        onChange={handleChange}
                        className="w-full p-4 border"
                        placeholder="Describe Your Complaint/Request"
                      ></textarea>
                    </div>
                  </div>
                )}

                <div>
                  <button
                    type="submit"
                    className="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                  >
                    Submit
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      <ToastContainer />
    </>
  )
}
