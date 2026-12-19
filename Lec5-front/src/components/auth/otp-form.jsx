import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { parseApiError } from '@/api/client'
import { Button } from '@/components/ui/button'
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from '@/components/ui/input-otp'
import { REGEXP_ONLY_DIGITS } from 'input-otp'
import { Label } from '@/components/ui/label'
import { useAuth } from '@/context/auth-context'

const COOLDOWN = 30

export function OtpForm({ email, onVerified }) {
  const { verifyOtp, resendOtp } = useAuth()
  const [otp, setOtp] = useState('')
  const [submitting, setSubmitting] = useState(false)
  // a code was just sent when this step opens, so start on cooldown
  const [cooldown, setCooldown] = useState(COOLDOWN)

  useEffect(() => {
    if (cooldown <= 0) return
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000)
    return () => clearTimeout(t)
  }, [cooldown])

  const onSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      await verifyOtp({ email, otp })
      onVerified()
    } catch (err) {
      toast.error(parseApiError(err).message)
      setSubmitting(false)
    }
  }

  const onResend = async () => {
    setCooldown(COOLDOWN)
    try {
      await resendOtp({ email })
      setOtp('')
      toast.success('New code sent')
    } catch (err) {
      setCooldown(0)
      toast.error(parseApiError(err).message)
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5">
      <div className="grid gap-1.5">
        <Label htmlFor="otp" className="text-[13px] font-semibold">Verification code</Label>
        <InputOTP
          id="otp"
          name="otp"
          maxLength={6}
          pattern={REGEXP_ONLY_DIGITS}
          autoComplete="one-time-code"
          required
          autoFocus
          aria-describedby="otp-hint"
          value={otp}
          onChange={setOtp}
          containerClassName="justify-center gap-2"
        >
          <InputOTPGroup>
            {[0, 1, 2].map((i) => (
              <InputOTPSlot key={i} index={i} className="size-12 bg-card font-mono text-xl" />
            ))}
          </InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup>
            {[3, 4, 5].map((i) => (
              <InputOTPSlot key={i} index={i} className="size-12 bg-card font-mono text-xl" />
            ))}
          </InputOTPGroup>
        </InputOTP>
        <p id="otp-hint" className="text-[13px] text-muted-foreground">
          Code sent to <span className="font-semibold text-foreground">{email}</span>, expires in 5 minutes.
        </p>
      </div>
      <Button type="submit" size="lg" disabled={submitting || otp.length !== 6} className="mt-1 h-11 rounded-xl text-[15px] font-semibold">
        {submitting ? 'Verifying…' : 'Verify'}
      </Button>
      <Button type="button" variant="ghost" disabled={cooldown > 0} onClick={onResend} className="rounded-xl">
        {cooldown > 0 ? `Resend code in ${cooldown}s` : 'Resend code'}
      </Button>
    </form>
  )
}
