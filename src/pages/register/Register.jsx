import { useForm } from 'react-hook-form'
import registerSchema from './Schemas/register-schemas'
import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import http from '../../utils/http'

const Register = () => {
  const[isSubmit, setIsSubmit] = useState(false)
  const {
    register, 
    handleSubmit,
    setError, 
    formState: {errors},
  } = useForm({
    resolver : zodResolver(registerSchema)
  })

  const onSubmit = async(data) => {
    setIsSubmit(true)

    console.log(data)
    
    try{
      const response = await http.post('/register', data)

      console.log(response.data)
    } catch(error){
      console.error(error)

      const apiErrors = error.response?.data?.errors

      if(apiErrors) {
        for(const field in apiErrors){
            setError(field, {
              message : apiErrors[field]
            })
        }

        return
      } 

    }finally{
      setIsSubmit(false)
    }
  }


  return (
    <div className="flex min-h-screen items-center justify-center">
   <div className="card card-border card-md bg-amber-600 min-w-md">
    <div className="card-body">
      <h2 className="card-tittle">Selamat Datang</h2>
      <p>Silahkan lengkapin form di bawah ini</p>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <label className='floating-label flex flex-col'>
          <span>Full Name</span>
          <input type ="text" placeholder="Masukkan Nama Kamu" className="input input-md" {...register('name')}/>

        {
          errors.name && (<p className='text-rose-500'>
            {errors.name.message}
          </p>)
        }

        </label>
        <label className='floating-label  flex flex-col'>
          <span>email</span>
          <input type ="text" placeholder="Masukkan email Kamu" className="input input-md" {...register('email')}/>

         {
          errors.email && (<p className='text-rose-500'>
            {errors.email.message}
          </p>)
        }

        </label>
        <label className='floating-label flex flex-col'>
          <span>Password</span>
          <input type ="text" placeholder="Masukkan password Kamu" className="input input-md" {...register('password')}/>

           {
          errors.password && (<p className='text-rose-500'>
            {errors.password.message}
          </p>)
        }

        </label>
        <button type="submit" className="btn btn-primary" disabled={isSubmit}>
          {
            isSubmit ? <span className="loading loading-spinner loading-md"></span> : "Buat akun"
          }
        </button>
        <button type="reset" className="btn btn-outline">
          reset
        </button>
      </form>
    </div>
   </div>
    </div>
  )
}

export default Register
