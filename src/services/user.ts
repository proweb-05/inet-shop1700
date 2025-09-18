import { useMutation, useQuery } from "@tanstack/react-query";
import api from "./api";
import type { ILogin, IRegister } from "../types";

export const useRegisterMutation = ()=>{
    return useMutation({
        mutationFn: (userData: IRegister)=> api.post('/auth/register', userData)
    })
}

export const useLoginMutation = ()=>{
    return useMutation({
        mutationFn: (userData: ILogin)=> api.post('/auth/login', userData),
        onSuccess: ({data})=>{
            console.log(data);
            if (data && data.access) {
                localStorage.setItem('access_token', data.access)
                localStorage.setItem('refresh_token', data.refresh)
            }
        }
    })
}

export const useCurrentUser = ()=>{
    const access = localStorage.getItem('access_token');
    return useQuery({
        queryKey: ['current'],
        queryFn: ()=> api.get('/auth/users/profile'),
        enabled: !!access,
        select: (response)=> response.data
    })
}