import { useContext, useState} from 'react'
import './Login.css'
import { AuthContext } from '../../context/AuthContext'
import usePost from '../../hooks/usePost'
export default function LoginPage(){
    const [credentials,setCredentials]=useState({
        username:undefined,
        password:undefined,
    })
    const {user,dispatch,loading,error}=useContext(AuthContext)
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
            dispatch({type:"LOGIN_SUCCESS",payload:resData})
        }catch(err){
            dispatch({type:"LOGIN_FAILURE",payload:err.response?.data||"Login Failed"})
        }
    }
    return (
        <div className='login'>
            <div className="lContainer">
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
                <button className='lButton' onClick={handleClick}>Login</button>

                {error?<span>{error.message}</span>:null}
            </div>
        </div>
    )
}
