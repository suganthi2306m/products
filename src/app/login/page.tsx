
"use client";
import {useState} from 'react';
import {useRouter} from 'next/navigation';
import {AUTH} from '@/constants/auth';

export default function LoginPage(){
    const router = useRouter();
    const [username,setUsername] = useState("");
    const [password,setPassword] = useState("");
    const [error,setError] = useState("");

    function handleLogin(e: React.FormEvent){
        e.preventDefault();
        if(username=== AUTH.username && password===AUTH.password){
           router.push("/products");
        }else{
           setError("Invalid username or password");
        }
    }


    return(
        <div className="min-h-screen flex items-center justify-center bg-gray-100">

        <form onSubmit={handleLogin} className="bg-white p-8 rounded-lg shadow-md w-96">
            <h1 className="text-2xl font-bold mb-5 text-center">Login</h1>

            <input className="border p-3 w-full mb-3 rounded" placeholder='username' value={username} onChange={(e)=>setUsername(e.target.value)}/>
            <input type="password" className="border p-3 w-full mb-3 rounded" placeholder='password' value={password} onChange={(e)=>setPassword(e.target.value)}/>
            <button type="submit"className="bg-black text-white p-3 w-full rounded">Login</button>
       {
        error && <p className="text-red-500 text-center">{error}</p>
       }
        </form>

        </div>
    )
}