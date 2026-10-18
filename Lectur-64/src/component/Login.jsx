import React from 'react'
import { useNavigate } from 'react-router';

function Login() {

    const navigate = useNavigate();

    function handleLogin(e){
        e.preventDefault();
        navigate("dashboard")
    }

  return (
    <div>
        <form action="" onSubmit={handleLogin}>
            <input type="text" name="username" id="" />
            <button>Login</button>
        </form>
    </div>
  )
}

export default Login