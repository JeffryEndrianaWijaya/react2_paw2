import { useForm } from 'react-hook-form'
import registerSchema from './Schemas/register-schemas'
import { zodResolver } from '@hookform/resolvers/zod'

const Register = () => {

  const {
    register, 
    handleSubmit, 
    formState: {errors}
  } = useForm({
    resolver : zodResolver(registerSchema)
  })


  return (
    <div className="flex min-h-screen items-center justify-center">
   <div className="card card-border card-md bg-amber-600 min-w-md">
    <div className="card-body">
      <h2 className="card-tittle">Selamat Datang</h2>
      <p>Silahkan lengkapan form di bawah ini</p>
      <form onSubmit={handleSubmit(console.log)} className="space-y-5">
        <label className='floating-label'>
          <span>Full Name</span>
          <input type ="text" placeholder="Masukkan Nama Kamu" className="input input-md" {...register('name')}/>
        </label>
        <label className='floating-label'>
          <span>email</span>
          <input type ="text" placeholder="Masukkan email Kamu" className="input input-md"/>
        </label>
        <label className='floating-label'>
          <span>Password</span>
          <input type ="text" placeholder="Masukkan password Kamu" className="input input-md"/>
        </label>
        <button type="submit" className="btn btn-primary">
          Buat akun
        </button>
      </form>
    </div>
   </div>
    </div>
  )
}

export default Register
