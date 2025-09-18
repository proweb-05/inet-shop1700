import React, { useState } from 'react'
import AuthLayot from '../layouts/AuthLayot'
import { Link, useNavigate } from 'react-router'
import { Paths } from '../routes/path'
import { useForm, type SubmitHandler } from 'react-hook-form'
import CustomInput from '../components/UI/CustomInput'
import type { IRegister } from '../types'
import { useRegisterMutation } from '../services/user'
import { errorMessage } from '../utils/mistakes'
import CustomBtn from '../components/UI/CustomBtn'

// abd2
// test2@mail.ru
// Abdulla_123

const Register = () => {
    const registerMutatiton = useRegisterMutation()
    const [error, setError] = useState('')
    const navigate = useNavigate();
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors, isValid },
    } = useForm<IRegister>({ mode: 'onChange' })

    const onSubmit: SubmitHandler<IRegister> = async (data) => {
        try {
            await registerMutatiton.mutateAsync(data)
            console.log('Регистариция прошла успешно');
            navigate(Paths.login)
            setError('')
        } catch (error) {
            setError(errorMessage(error))
            console.log(error);
        }
    }

    const password = watch('password')
    return (
        <>
            <AuthLayot>
                <div className="enter">
                    <h2 className="enter__title">Регистрация</h2>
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
                            label='Ваше имя'
                            type='text'
                            holder='Имя'
                        />
                        <CustomInput
                            register={register('email', {
                                required: { value: true, message: 'Поле обязательно для заполнения' },
                                minLength: {
                                    value: 5,
                                    message: 'Минимум 5 символов'
                                }
                            })}
                            errors={errors.email}
                            label='Ваша почта'
                            type='email'
                            holder='Почта'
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
                            holder='Ваш пароль'
                        />
                        <CustomInput
                            register={register('password2', {
                                required: { value: true, message: 'Поле обязательно для заполнения' },
                                minLength: {
                                    value: 8,
                                    message: 'Минимум 8 символов'
                                },
                                validate: (value) => value == password || 'Пароли не совпадают'
                            })}
                            errors={errors.password2}
                            label='Повторите пароль'
                            type='password'
                            holder='Повторите пароль'
                        />
                        <CustomBtn text='Зарегистрироваться' width={248} className="enter__btn" disabled={!isValid}/>
                    </form>
                    <div className="enter__info">
                        {error && <h3 className='enter__error'>{error}</h3>} 
                        <p className="enter__desc">Есть аккаунт?</p>
                        <Link className='enter__link' to={Paths.login}>Войти</Link>
                    </div>
                </div>
            </AuthLayot>
        </>
    )
}

export default Register