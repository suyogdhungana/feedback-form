'use client';

import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

type FeedbackInputs = {
  type: string;
  feedback: string;
  firstName: string;
  lastName: string;
  email: string;
};

export default function HomePage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FeedbackInputs>();

  const onSubmit = (data: FeedbackInputs) => {
    console.log('Submitted Feedback:', data);
    toast.success('Form submitted!');
    reset();
  };

  return (
    <div className="max-w-2xl mx-auto px-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white border border-gray-300 rounded-lg p-6 shadow-md space-y-6"
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Feedback Form</h1>
        <p className="text-gray-600 mb-6">
          We would love to hear your thoughts, suggestions, concerns or problems with anything so we can improve!
        </p>

        {/* Feedback Type */}
        <div>
          <label className="block font-medium text-gray-800 mb-2">Feedback Type</label>
          <div className="flex space-x-6">
            {['Comments', 'Suggestions', 'Questions'].map((type) => (
              <label key={type} className="flex items-center space-x-2 text-gray-700 cursor-pointer">
                <input
                  type="radio"
                  value={type}
                  {...register('type', { required: 'Please select a type' })}
                />
                <span>{type}</span>
              </label>
            ))}
          </div>
          {errors.type && <p className="text-red-600 text-sm mt-1">{errors.type.message}</p>}
        </div>

        {/* Feedback */}
        <div>
          <label className="block font-medium text-gray-800 mb-2">Your Feedback</label>
          <textarea
            {...register('feedback', {
              required: 'Feedback is required',
              minLength: { value: 10, message: 'Please enter at least 10 characters' },
            })}
            className="w-full bg-white text-gray-900 border border-gray-300 px-3 py-2 rounded-md h-28 resize-none placeholder-gray-400"
            placeholder="Your feedback..."
          />
          {errors.feedback && <p className="text-red-600 text-sm mt-1">{errors.feedback.message}</p>}
        </div>

        {/* Name */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block font-medium text-gray-800 mb-1">First Name</label>
            <input
              type="text"
              {...register('firstName', { required: 'First name is required' })}
              className="w-full bg-white text-gray-900 border border-gray-300 px-3 py-2 rounded-md"
            />
            {errors.firstName && (
              <p className="text-red-600 text-sm mt-1">{errors.firstName.message}</p>
            )}
          </div>
          <div>
            <label className="block font-medium text-gray-800 mb-1">Last Name</label>
            <input
              type="text"
              {...register('lastName', { required: 'Last name is required' })}
              className="w-full bg-white text-gray-900 border border-gray-300 px-3 py-2 rounded-md"
            />
            {errors.lastName && (
              <p className="text-red-600 text-sm mt-1">{errors.lastName.message}</p>
            )}
          </div>
        </div>

        {/* Email */}
        <div>
          <label className="block font-medium text-gray-800 mb-1">Email</label>
          <input
            type="email"
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                message: 'Enter a valid email',
              },
            })}
            className="w-full bg-white text-gray-900 border border-gray-300 px-3 py-2 rounded-md placeholder-gray-400"
            placeholder="myname@example.com"
          />
          {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>}
        </div>

        {/* Submit */}
        <div className="text-center">
          <button
            type="submit"
            className="bg-green-600 text-white font-medium px-6 py-2 rounded-md hover:bg-green-700 transition cursor-pointer"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}
