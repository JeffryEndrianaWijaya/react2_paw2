import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import loginSchema from './Schemas/login-schemas'

const Login = () => {
  const [isSubmit, setIsSubmit] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
  })

  const onSubmit = async (data) => {
    setIsSubmit(true)
    console.log(data)

    await new Promise((resolve) => setTimeout(resolve, 5000))
    setIsSubmit(false)
  }

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="card card-border card-md bg-amber-600 min-w-md">
        <div className="card-body">
          <h2 className="card-title">Selamat Datang</h2>
          <p>Silakan lengkapi form di bawah ini</p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <label className="floating-label flex flex-col">
              <span>Email</span>
              <input
                type="email"
                placeholder="Masukkan email Kamu"
                className="input input-md"
                {...register('email')}
              />

              {errors.email && (
                <p className="text-rose-500">
                  {errors.email.message}
                </p>
              )}
            </label>

            <label className="floating-label flex flex-col">
              <span>Password</span>
              <input
                type="password"
                placeholder="Masukkan password Kamu"
                className="input input-md"
                {...register('password')}
              />

              {errors.password && (
                <p className="text-rose-500">
                  {errors.password.message}
                </p>
              )}
            </label>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmit}
            >
              {isSubmit ? (
                <span className="loading loading-spinner loading-md"></span>
              ) : (
                'Masuk'
              )}
            </button>

            <button type="reset" className="btn btn-outline">
              Reset
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Login