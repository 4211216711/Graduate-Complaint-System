import axios from "axios";
import { Button, TextInput } from "flowbite-react";
import { useState } from "react";
import 'react-toastify/dist/ReactToastify.css'
import {ToastContainer, toast} from 'react-toastify'
import { useNavigate } from "react-router-dom";

export function Payments() {

  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    fullName:'',
    phoneNumber:'',
    purpose:'',
    amount:'',
  })

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
};

const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('Form Data:', formData);
    try {
      const response = await axios.post('/api/payment/create', formData);
      toast.success('Payment submitted successfully:', {
        onClose: () => {
          setFormData({
            fullName: '',
            phoneNumber: '',
            purpose: '',
            amount: ''
          });
        }
      });
    } catch (error) {
      toast.error('Error submitting payment:', error.message);
    }
  };
  return (
    <div className="max-w-lg mx-auto p-3 w-full">
    <h1 className="my-7 text-center font-semibold text-3xl">
      Make Payments Here
    </h1>
    <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
      
      <TextInput
        type="text"
        id="fullName"
        name="fullName"
        placeholder="Full Name"
        value={formData.fullName}
        onChange={handleChange}
        required
      />
      <TextInput
        type="text"
        id="phoneNumber"
        name="phoneNumber"
        placeholder="Phone Number"
        value={formData.phoneNumber}
        onChange={handleChange}
        required
      />
     
      <TextInput
        type="text"
        id="purpose"
        name="purpose"
        placeholder="Purpose"
        required
        value={formData.purpose}
        onChange={handleChange}
      />
      <TextInput
        type="text"
        id="amount"
        name="amount"
        placeholder="Amount ₵"
        value={formData.amount}
        onChange={handleChange}
        required
      />
      <Button type="submit">Pay</Button>
    </form>
    <ToastContainer/>
  </div>
  );
}
