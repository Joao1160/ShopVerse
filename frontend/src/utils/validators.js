export const isValidEmail    = (e)  => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)
export const isValidPassword = (pw) => pw.length >= 8

export const validateLoginForm = ({ email, password }) => {
  const errors = {}
  if (!email)                    errors.email    = 'Email is required'
  else if (!isValidEmail(email)) errors.email    = 'Invalid email address'
  if (!password)                 errors.password = 'Password is required'
  else if (!isValidPassword(password)) errors.password = 'Min 8 characters'
  return errors
}

export const validateRegisterForm = ({ name, email, password, confirmPassword }) => {
  const errors = {}
  if (!name?.trim())             errors.name            = 'Full name is required'
  if (!email)                    errors.email           = 'Email is required'
  else if (!isValidEmail(email)) errors.email           = 'Invalid email address'
  if (!password)                 errors.password        = 'Password is required'
  else if (!isValidPassword(password)) errors.password  = 'Min 8 characters'
  if (!confirmPassword)          errors.confirmPassword = 'Please confirm your password'
  else if (password !== confirmPassword) errors.confirmPassword = 'Passwords do not match'
  return errors
}
