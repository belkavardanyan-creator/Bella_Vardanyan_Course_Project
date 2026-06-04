import { useState } from 'react';
import { X } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { apiPost } from '../lib/api';

interface LoginModalProps {
  onClose: () => void;
  onSuccess: () => void;
  onSwitchToRegister?: () => void;
}

export function LoginModal({ onClose, onSuccess, onSwitchToRegister }: LoginModalProps) {
  const [showForgot, setShowForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotMessage, setForgotMessage] = useState('');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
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

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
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
        const res = await apiPost<{ userId: number; fullName: string }>('/api/login.php', formData);
        if (!res.ok) {
          if (res.fieldErrors) setErrors(res.fieldErrors);
          setErrors(prev => ({ ...prev, form: res.error || 'Login failed' }));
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
          <h2 className="text-white">Login to ProConnect</h2>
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
          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email" className="text-white">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="john@example.com"
              className="bg-white"
            />
            {errors.email && (
              <p className="text-red-400 text-sm">{errors.email}</p>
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

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-sm text-slate-300">
              <input type="checkbox" className="rounded" />
              Remember me
            </label>
            <button
              type="button"
              className="text-sm text-blue-300 hover:underline"
              onClick={() => setShowForgot(true)}
            >
              Forgot password?
            </button>
          </div>

          {showForgot && (
            <div className="p-3 rounded-lg bg-slate-700/50 space-y-2">
              <Label htmlFor="forgot-email" className="text-white">Reset email</Label>
              <Input
                id="forgot-email"
                type="email"
                value={forgotEmail}
                onChange={(e) => setForgotEmail(e.target.value)}
                placeholder="your@email.com"
                className="bg-white"
              />
              {forgotMessage && <p className="text-green-300 text-sm">{forgotMessage}</p>}
              <Button
                type="button"
                size="sm"
                className="w-full bg-white text-slate-900"
                onClick={async () => {
                  const res = await apiPost<{ message: string }>('/api/forgot_password.php', { email: forgotEmail });
                  if (res.ok) {
                    setForgotMessage(res.data.message);
                  } else {
                    setErrors({ form: res.error || 'Could not send reset email' });
                  }
                }}
              >
                Send reset link
              </Button>
            </div>
          )}

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-white text-slate-900 hover:bg-slate-100"
          >
            {isSubmitting ? 'Logging in...' : 'Login'}
          </Button>

          <p className="text-sm text-slate-300 text-center">
            Don't have an account?{' '}
            <button
              type="button"
              onClick={() => (onSwitchToRegister ? onSwitchToRegister() : onClose())}
              className="text-blue-300 hover:underline"
            >
              Create one here
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}
