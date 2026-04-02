import { useContext, useState} from 'react'
import './login.scss'
import axios from 'axios'
import usePost from '../../hooks/usePost'
import { AuthContext } from '../../context/AuthContext'
import { useNavigate } from 'react-router-dom'
export default function LoginPage(){
    const [credentials,setCredentials]=useState({
        username:undefined,
        password:undefined,
    })
    const {dispatch,loading,error}=useContext(AuthContext)
    const naviagate=useNavigate()
    const {executePost,postloading}=usePost("http://localhost:5000/api/auth/login")
    function handleChange(e){
        setCredentials(prev=>({...prev,[e.target.id]:e.target.value}))
    }
    const handleClick=async e =>{
        e.preventDefault()
        dispatch({type:"LOGIN_START"})
        try{
            const resData=await executePost(credentials)
            console.log(resData)
            if(resData.Admin){
                dispatch({type:"LOGIN_SUCCESS",payload:resData})
                 naviagate("/")
            }else{
                 dispatch({
                    type:"LOGIN_FAILURE",
                    payload:"You Are Not Authorized"})
            }
           
        }catch(err){
            dispatch({type:"LOGIN_FAILURE",payload:err.response?.data||"Login Failed"})
        }
    }
    return (
        <div className='login'>
            <div className="lContainer">
                <h1>Sign In</h1>
                <input 
                    type="text"
                    placeholder="username" 
                    id="username" 
                    className="lInput"  
                    onChange={handleChange}/>

                <input 
                    type="password" 
                    placeholder="password" 
                    id="password" 
                    className="lInput"  
                    onChange={handleChange}/>
                <button className='lButton' disabled={loading} onClick={handleClick}>Login</button>
                {error?<span>{error.MSG||error.message || "Invalid Credentials"}</span>:null}
                
            </div>
        </div>
    )
}
