export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function validatePassword(password: string): boolean {
  return password.length >= 6
}

export function validateSignup(data: {
  firstName: string
  lastName: string
  email: string
  password: string
}): Record<string, string> {
  const errors: Record<string, string> = {}
  if (!data.firstName.trim()) errors.firstName = 'First name is required'
  if (!data.lastName.trim()) errors.lastName = 'Last name is required'
  if (!validateEmail(data.email)) errors.email = 'Invalid email address'
  if (!validatePassword(data.password)) errors.password = 'Password must be at least 6 characters'
  return errors
}
