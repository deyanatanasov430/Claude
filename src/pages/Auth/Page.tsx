import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../app/providers/auth-provider'
import { Button, Input } from '../../shared/ui'

const AuthPage = () => {
  const { signIn } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('manager@preventa.io')
  const [password, setPassword] = useState('')

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <form
        className="w-full max-w-md space-y-4 rounded-2xl border border-slate-200 bg-white p-6"
        onSubmit={async (event) => {
          event.preventDefault()
          await signIn({ email, password })
          navigate('/')
        }}
      >
        <header>
          <h1 className="text-2xl font-semibold text-slate-900">Welcome to Preventa</h1>
          <p className="text-sm text-slate-500">Sign in to access pipeline and sales activity.</p>
        </header>
        <Input onChange={(event) => setEmail(event.target.value)} placeholder="Email" type="email" value={email} />
        <Input
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Password"
          type="password"
          value={password}
        />
        <Button className="w-full" type="submit">
          Sign in
        </Button>
      </form>
    </div>
  )
}

export default AuthPage
