import {createContext,useContext,useEffect,useState} from 'react';
import api from '../utils/api';
const C=createContext(null);
export function AuthProvider({children}){const [user,setUser]=useState(()=>JSON.parse(localStorage.getItem('natpac_user')||'null'));const [loading,setLoading]=useState(false);
async function login(email,password){setLoading(true);try{const {data}=await api.post('/auth/login',{email,password});localStorage.setItem('natpac_token',data.token);localStorage.setItem('natpac_user',JSON.stringify(data.user));setUser(data.user);return data.user;}finally{setLoading(false)}}
async function register(values){setLoading(true);try{const {data}=await api.post('/auth/register',values);localStorage.setItem('natpac_token',data.token);localStorage.setItem('natpac_user',JSON.stringify(data.user));setUser(data.user);return data.user;}finally{setLoading(false)}}
function logout(){localStorage.removeItem('natpac_token');localStorage.removeItem('natpac_user');setUser(null)}
async function refresh(){if(!localStorage.getItem('natpac_token'))return;try{const {data}=await api.get('/me');setUser(data);localStorage.setItem('natpac_user',JSON.stringify(data));}catch{logout()}}
useEffect(()=>{refresh()},[]);return <C.Provider value={{user,login,register,logout,refresh,loading}}>{children}</C.Provider>}
export const useAuth=()=>useContext(C);
