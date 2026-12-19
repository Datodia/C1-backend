import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { parseApiError } from '@/api/client'
import { AuthLayout } from '@/components/auth/auth-layout'
import { FormField } from '@/components/auth/form-field'
import { OtpForm } from '@/components/auth/otp-form'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/context/auth-context'

export default function SignInPage() {
  const { signIn, resendOtp } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [verifying, setVerifying] = useState(false)

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const onSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setErrors({})
    try {
      await signIn(form)
      navigate('/', { replace: true })
    } catch (err) {
      if (err.response?.status === 403 && err.response.data?.code === 'NOT_VERIFIED') {
        try {
          await resendOtp({ email: form.email })
          toast.info('Verify your email to sign in')
          setVerifying(true)
        } catch (resendErr) {
          toast.error(parseApiError(resendErr).message)
        }
        return
      }
      const { message, fieldErrors } = parseApiError(err)
      setErrors(fieldErrors)
      toast.error(message)
    } finally {
      setSubmitting(false)
    }
  }

  if (verifying) {
    return (
      <AuthLayout
        title="Check your email"
        description={`Your email isn't verified yet. We sent a 6-digit code to ${form.email}.`}
        footer={
          <button type="button" onClick={() => setVerifying(false)}
            className="font-semibold text-primary underline-offset-4 hover:underline">
            Back to sign in
          </button>
        }
      >
        <OtpForm
          email={form.email}
          onVerified={() => {
            toast.success('Email verified')
            navigate('/', { replace: true })
          }}
        />
      </AuthLayout>
    )
  }

  return (
    <AuthLayout
      title="Welcome back"
      description="Sign in to see what everyone is posting."
      footer={
        <>
          New here?{' '}
          <Link to="/sign-up" className="font-semibold text-primary underline-offset-4 hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} className="grid gap-5">
        <FormField id="email" label="Email" type="email" autoComplete="email" required
          value={form.email} onChange={onChange} error={errors.email} />
        <FormField id="password" label="Password" type="password" autoComplete="current-password" required
          value={form.password} onChange={onChange} error={errors.password} />
        <Button type="submit" size="lg" disabled={submitting} className="mt-1 h-11 rounded-xl text-[15px] font-semibold">
          {submitting ? 'Signing in…' : 'Sign in'}
        </Button>
      </form>
    </AuthLayout>
  )
}
