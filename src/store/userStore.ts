import { create } from 'zustand'
import type { IUser } from '../types'
import { devtools } from 'zustand/middleware'

type Store = {
  user: null | IUser,
  isAuth: boolean,
  setUser: (user: IUser) => void,
  logout: ()=>void
}

export const userStore = create<Store>()(devtools((set) => ({
  user: null,
  isAuth: false,
  setUser: (user)=>{
    set({user: user, isAuth: true})
  },
  logout: ()=>{
    set({user: null, isAuth: false})
  }
})))