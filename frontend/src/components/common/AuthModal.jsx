import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { closeAuthModal, setAuthModalMode } from '../../store/slices/uiSlice.js'
import { loginUser, registerUser, clearError } from '../../store/slices/authSlice.js'
import { validateLoginForm, validateRegisterForm } from '../../utils/validators.js'
import './AuthModal.css'

const AuthModal = () => {
  const dispatch = useDispatch()
  const mode     = useSelector(s => s.ui.authModalMode)
  const { loading, error } = useSelector(s => s.auth)

  const [show,        setShow]        = useState(false)
  const [fieldErrors, setFieldErrors] = useState({})
  const [form, setForm] = useState({
    name: '', email: '', password: '', confirmPassword: '', role: 'customer',
  })

  const update = (k, v) => {
    setForm(f => ({ ...f, [k]: v }))
    if (fieldErrors[k]) setFieldErrors(e => ({ ...e, [k]: '' }))
    if (error) dispatch(clearError())
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errors = mode === 'login'
      ? validateLoginForm(form)
      : validateRegisterForm(form)
    if (Object.keys(errors).length) { setFieldErrors(errors); return }

    const action = mode === 'login'
      ? loginUser({ email: form.email, password: form.password })
      : registerUser(form)

    const res = await dispatch(action)
    if (!res.error) dispatch(closeAuthModal())
  }

  const switchMode = (m) => {
    dispatch(setAuthModalMode(m))
    setFieldErrors({})
    dispatch(clearError())
    setForm({ name: '', email: '', password: '', confirmPassword: '', role: 'customer' })
  }

  return (
    <div className="auth-overlay" onClick={() => dispatch(closeAuthModal())}>
      <div className="auth-modal" onClick={e => e.stopPropagation()}>
        <button className="auth-close" onClick={() => dispatch(closeAuthModal())}></button>

        <div className="auth-header">
          <div className="auth-logo">S</div>
          <h2>{mode === 'login' ? 'Welcome back' : 'Join ShopVerse'}</h2>
          <p>{mode === 'login' ? 'Sign in to your account' : 'Create your free account'}</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form" noValidate>

          {mode === 'register' && (
            <div className={`auth-field ${fieldErrors.name ? 'has-error' : ''}`}>
              <input type="text" placeholder="Full Name"
                value={form.name} onChange={e => update('name', e.target.value)} />
              {fieldErrors.name && <span className="field-error">{fieldErrors.name}</span>}
            </div>
          )}

          <div className={`auth-field ${fieldErrors.email ? 'has-error' : ''}`}>
            <input type="email" placeholder="Email address"
              value={form.email} onChange={e => update('email', e.target.value)} />
            {fieldErrors.email && <span className="field-error">{fieldErrors.email}</span>}
          </div>

          <div className={`auth-field ${fieldErrors.password ? 'has-error' : ''}`}>
            <input type={show ? 'text' : 'password'} placeholder="Password"
              value={form.password} onChange={e => update('password', e.target.value)} />
            <button type="button" className="show-pwd" onClick={() => setShow(!show)}>
              {show ? 'Hide' : 'Show'}
            </button>
            {fieldErrors.password && <span className="field-error">{fieldErrors.password}</span>}
          </div>

          {mode === 'register' && (
            <>
              <div className={`auth-field ${fieldErrors.confirmPassword ? 'has-error' : ''}`}>
                <input type="password" placeholder="Confirm Password"
                  value={form.confirmPassword} onChange={e => update('confirmPassword', e.target.value)} />
                {fieldErrors.confirmPassword && <span className="field-error">{fieldErrors.confirmPassword}</span>}
              </div>

              <div className="auth-role-select">
                <label>Account type</label>
                <div className="role-options">
                  <label className={`role-opt ${form.role === 'customer' ? 'active' : ''}`}>
                    <input type="radio" name="role" value="customer"
                      checked={form.role === 'customer'} onChange={() => update('role', 'customer')} />
                    <span className="role-opt-title">Customer</span>
                    <span className="role-opt-sub">Browse &amp; buy products</span>
                  </label>
                  <label className={`role-opt ${form.role === 'vendor' ? 'active' : ''}`}>
                    <input type="radio" name="role" value="vendor"
                      checked={form.role === 'vendor'} onChange={() => update('role', 'vendor')} />
                    <span className="role-opt-title">Vendor</span>
                    <span className="role-opt-sub">Sell your products</span>
                  </label>
                </div>
              </div>
            </>
          )}

          {error && <div className="auth-error">{error}</div>}

          <button type="submit" className="btn-primary auth-submit" disabled={loading}>
            {loading && <span className="auth-loading" />}
            {loading ? 'Please wait…' : mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <div className="auth-footer">
          {mode === 'login'
            ? <p>No account? <button onClick={() => switchMode('register')}>Sign up free</button></p>
            : <p>Already a member? <button onClick={() => switchMode('login')}>Sign in</button></p>
          }
        </div>
      </div>
    </div>
  )
}

export default AuthModal
