import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { X } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import Button from '../common/Button'
import Input from '../common/Input'
import { GENDER_OPTIONS } from '../../constants'

interface SignupFormProps {
  onClose: () => void
}

export default function SignupForm({ onClose }: SignupFormProps) {
  const navigate = useNavigate()
  const { signup } = useAuth()
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    birthday: '1995-01-01',
    gender: 'male' as string,
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => {
        const copy = { ...prev }
        delete copy[field]
        return copy
      })
    }
  }

  const validate = (): boolean => {
    const errs: Record<string, string> = {}
    if (!formData.firstName.trim()) errs.firstName = 'Required'
    if (!formData.lastName.trim()) errs.lastName = 'Required'
    if (!formData.email.includes('@')) errs.email = 'Invalid email'
    if (formData.password.length < 6) errs.password = 'At least 6 characters'
    if (!formData.birthday) errs.birthday = 'Required'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    try {
      await signup(formData)
      navigate('/')
    } catch {
      setErrors({ general: 'Something went wrong' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold">Sign Up</h2>
            <p className="text-sm text-gray-500">It's quick and easy.</p>
          </div>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-100">
            <X size={24} className="text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-3">
          <div className="flex gap-3">
            <div className="flex-1">
              <input
                placeholder="First name"
                className={`w-full px-3 py-2.5 border rounded-lg text-sm ${errors.firstName ? 'border-red-500 bg-red-50' : 'border-gray-300'} focus:border-blue-500 focus:ring-1 focus:ring-blue-500`}
                value={formData.firstName}
                onChange={e => handleChange('firstName', e.target.value)}
              />
              {errors.firstName && <p className="text-xs text-red-500 mt-1">{errors.firstName}</p>}
            </div>
            <div className="flex-1">
              <input
                placeholder="Last name"
                className={`w-full px-3 py-2.5 border rounded-lg text-sm ${errors.lastName ? 'border-red-500 bg-red-50' : 'border-gray-300'} focus:border-blue-500 focus:ring-1 focus:ring-blue-500`}
                value={formData.lastName}
                onChange={e => handleChange('lastName', e.target.value)}
              />
              {errors.lastName && <p className="text-xs text-red-500 mt-1">{errors.lastName}</p>}
            </div>
          </div>

          <div>
            <input
              placeholder="Mobile number or email"
              className={`w-full px-3 py-2.5 border rounded-lg text-sm ${errors.email ? 'border-red-500 bg-red-50' : 'border-gray-300'} focus:border-blue-500 focus:ring-1 focus:ring-blue-500`}
              value={formData.email}
              onChange={e => handleChange('email', e.target.value)}
            />
            {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
          </div>

          <div>
            <input
              type="password"
              placeholder="New password"
              className={`w-full px-3 py-2.5 border rounded-lg text-sm ${errors.password ? 'border-red-500 bg-red-50' : 'border-gray-300'} focus:border-blue-500 focus:ring-1 focus:ring-blue-500`}
              value={formData.password}
              onChange={e => handleChange('password', e.target.value)}
            />
            {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password}</p>}
          </div>

          <div>
            <label className="text-xs text-gray-500 font-semibold">Birthday</label>
            <input
              type="date"
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              value={formData.birthday}
              onChange={e => handleChange('birthday', e.target.value)}
            />
          </div>

          <div>
            <label className="text-xs text-gray-500 font-semibold">Gender</label>
            <div className="flex gap-3 mt-1">
              {GENDER_OPTIONS.map(opt => (
                <label key={opt.value} className="flex-1 flex items-center justify-between px-3 py-2.5 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                  <span className="text-sm">{opt.label}</span>
                  <input
                    type="radio"
                    name="gender"
                    value={opt.value}
                    checked={formData.gender === opt.value}
                    onChange={e => handleChange('gender', e.target.value)}
                    className="accent-blue-600"
                  />
                </label>
              ))}
            </div>
          </div>

          <p className="text-[11px] text-gray-400 leading-tight">
            By clicking Sign Up, you agree to our Terms, Data Policy and Cookies Policy. You may receive SMS notifications from us and can opt out at any time.
          </p>

          {errors.general && <p className="text-red-500 text-sm text-center">{errors.general}</p>}

          <div className="text-center pt-2">
            <Button type="submit" size="lg" loading={loading} className="bg-green-600 hover:bg-green-700 text-lg px-16">
              Sign Up
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
