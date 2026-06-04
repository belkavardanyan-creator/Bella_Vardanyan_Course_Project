import { useState } from 'react';
import { X } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { apiPost } from '../lib/api';

interface RegistrationModalProps {
  onClose: () => void;
  onSuccess: () => void;
  onSwitchToLogin?: () => void;
}

export function RegistrationModal({ onClose, onSuccess, onSwitchToLogin }: RegistrationModalProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    emailOrPhone: '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.emailOrPhone.trim()) {
      newErrors.emailOrPhone = 'Email or Phone is required';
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

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      setIsSubmitting(true);
      setErrors({});
      try {
        const res = await apiPost<{ userId: number; fullName: string }>('/api/register.php', {
          fullName: formData.fullName,
          emailOrPhone: formData.emailOrPhone,
          password: formData.password,
        });
        if (!res.ok) {
          if (res.fieldErrors) setErrors(res.fieldErrors);
          setErrors(prev => ({ ...prev, form: res.error || 'Registration failed' }));
          return;
        }
        onSuccess();
      } catch {
        setErrors({ form: 'Network error. Please try again.' });
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div 
        className="w-full max-w-md rounded-xl shadow-2xl"
        style={{ backgroundColor: '#2e4556' }}
      >
        <div className="flex items-center justify-between p-6 border-b border-slate-600">
          <h2 className="text-white">Sign Up to ProConnect</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-600 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {errors.form && (
            <p className="text-red-400 text-sm">{errors.form}</p>
          )}
          {/* Full Name */}
          <div className="space-y-2">
            <Label htmlFor="fullName" className="text-white">Full Name</Label>
            <Input
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="John Doe"
              className="bg-white"
            />
            {errors.fullName && (
              <p className="text-red-400 text-sm">{errors.fullName}</p>
            )}
          </div>

          {/* Phone or Email */}
          <div className="space-y-2">
            <Label htmlFor="emailOrPhone" className="text-white">Phone or Email</Label>
            <Input
              id="emailOrPhone"
              name="emailOrPhone"
              value={formData.emailOrPhone}
              onChange={handleChange}
              placeholder="john@example.com or +1 (555) 123-4567"
              className="bg-white"
            />
            {errors.emailOrPhone && (
              <p className="text-red-400 text-sm">{errors.emailOrPhone}</p>
            )}
          </div>

          {/* Password */}
          <div className="space-y-2">
            <Label htmlFor="password" className="text-white">Password</Label>
            <Input
              id="password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              className="bg-white"
            />
            {errors.password && (
              <p className="text-red-400 text-sm">{errors.password}</p>
            )}
          </div>

          {/* Confirm Password */}
          <div className="space-y-2">
            <Label htmlFor="confirmPassword" className="text-white">Confirm Password</Label>
            <Input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="••••••••"
              className="bg-white"
            />
            {errors.confirmPassword && (
              <p className="text-red-400 text-sm">{errors.confirmPassword}</p>
            )}
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-white text-slate-900 hover:bg-slate-100"
          >
            {isSubmitting ? 'Signing up...' : 'Sign Up'}
          </Button>

          <p className="text-sm text-slate-300 text-center">
            Already have an account?{' '}
            <button
              type="button"
              onClick={() => (onSwitchToLogin ? onSwitchToLogin() : onClose())}
              className="text-blue-300 hover:underline"
            >
              Login here
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}
