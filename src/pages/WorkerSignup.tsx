import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Briefcase, ArrowLeft } from 'lucide-react';
import AuthInput from '../components/AuthInput';

interface FormData {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  workExperience: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  workExperience?: string;
}

export default function WorkerSignup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    workExperience: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const experienceOptions = [
    'Less than 1 year',
    '1-2 years',
    '3-5 years',
    '5-10 years',
    'More than 10 years',
  ];

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!formData.workExperience) {
      newErrors.workExperience = 'Work experience is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      alert('Worker account created successfully! Welcome to HomeEase!');
      navigate('/');
    }
  };

  const updateFormData = (field: keyof FormData) => (value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <button
            onClick={() => navigate('/')}
            className="absolute top-6 left-6 flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back</span>
          </button>
          
          <div className="bg-green-500 rounded-full p-4 w-16 h-16 flex items-center justify-center mx-auto mb-4">
            <Briefcase className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Join as Worker</h1>
          <p className="text-gray-600">Start earning with HomeEase</p>
        </div>

        {/* Form */}
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <form onSubmit={handleSubmit} className="space-y-6">
            <AuthInput
              label="Full Name"
              type="text"
              value={formData.fullName}
              onChange={updateFormData('fullName')}
              error={errors.fullName}
              placeholder="Enter your full name"
            />

            <AuthInput
              label="Email"
              type="email"
              value={formData.email}
              onChange={updateFormData('email')}
              error={errors.email}
              placeholder="Enter your email"
            />

            <AuthInput
              label="Password"
              type="password"
              value={formData.password}
              onChange={updateFormData('password')}
              error={errors.password}
              placeholder="Create a password"
              showPasswordToggle
              showPassword={showPassword}
              onTogglePassword={() => setShowPassword(!showPassword)}
            />

            <AuthInput
              label="Confirm Password"
              type="password"
              value={formData.confirmPassword}
              onChange={updateFormData('confirmPassword')}
              error={errors.confirmPassword}
              placeholder="Confirm your password"
              showPasswordToggle
              showPassword={showConfirmPassword}
              onTogglePassword={() => setShowConfirmPassword(!showConfirmPassword)}
            />

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Work Experience
              </label>
              <select
                value={formData.workExperience}
                onChange={(e) => updateFormData('workExperience')(e.target.value)}
                className={`
                  w-full px-4 py-3 rounded-xl border-2 transition-all duration-200 min-h-[48px]
                  ${errors.workExperience 
                    ? 'border-red-300 focus:border-red-500 focus:ring-red-500' 
                    : 'border-gray-200 focus:border-green-500 focus:ring-green-500'
                  }
                  focus:outline-none focus:ring-2 focus:ring-opacity-20
                `}
              >
                <option value="">Select your experience</option>
                {experienceOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              {errors.workExperience && (
                <p className="text-red-500 text-sm font-medium">{errors.workExperience}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-4 rounded-xl font-semibold text-lg hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 min-h-[56px]"
            >
              Create Worker Account
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Already registered?{' '}
              <Link
                to="/login-worker"
                className="text-green-600 font-semibold hover:text-green-700 transition-colors"
              >
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}