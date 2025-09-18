import React, { useState } from 'react'
import AuthLayot from '../layouts/AuthLayot'
import { Link, useNavigate } from 'react-router'
import { Paths } from '../routes/path'
import { useForm, type SubmitHandler } from 'react-hook-form'
import CustomInput from '../components/UI/CustomInput'
import type { ILogin, IRegister } from '../types'
import { useLoginMutation, useRegisterMutation } from '../services/user'
import { errorMessage } from '../utils/mistakes'
import CustomBtn from '../components/UI/CustomBtn'

// abd2
// test2@mail.ru
// Abdulla_123

const Login = () => {
  const loginMutatiton = useLoginMutation()
  const [error, setError] = useState('')
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<ILogin>({ mode: 'onChange' })

  const onSubmit: SubmitHandler<ILogin> = async (data) => {
    try {
      await loginMutatiton.mutateAsync(data)
      console.log('Авторизация прошла успешно');
      navigate(Paths.menu)
      setError('')
    } catch (error) {
      setError(errorMessage(error, 'login'))
      console.log(error);
    }
  }

  return (
    <>
      <AuthLayot>
        <div className="enter">
          <h2 className="enter__title">Вход</h2>
          <form onSubmit={handleSubmit(onSubmit)} action="" className="enter__form">
            <CustomInput
              register={register('username', {
                required: { value: true, message: 'Поле обязательно для заполнения' },
                minLength: {
                  value: 2,
                  message: 'Минимум 2 символа'
                }
              })}
              errors={errors.username}
              label='Ваш логин'
              type='text'
              holder='Логин'
            />
            
            <CustomInput
              register={register('password', {
                required: { value: true, message: 'Поле обязательно для заполнения' },
                minLength: {
                  value: 8,
                  message: 'Минимум 8 символов'
                }
              })}
              errors={errors.password}
              label='Ваш пароль'
              type='password'
              holder='Пароль'
            />
            <CustomBtn text='Вход' width={248} className="enter__btn" disabled={!isValid}/>
          </form>
          <div className="enter__info">
            {error && <h3 className='enter__error'>{error}</h3>}
            <p className="enter__desc">Нет аккаунта?</p>
            <Link className='enter__link' to={Paths.register}>Зарегистрироваться</Link>
          </div>
        </div>
      </AuthLayot>
    </>
  )
}

export default Login