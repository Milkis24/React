import React, { useContext } from 'react';
import MyInput from '../components/UI/input/MyInput';
import MyButton from '../components/UI/button/MyButton';
import { AuthContext } from '../context';

const Login = () => { 
     const {isAuth, setIsAuth} = useContext(AuthContext) 

     const login = event => { 
        if(MyInput.value ===0) {
            return 
        } 
        event.preventDefault() 
        setIsAuth(true)  
        localStorage.setItem('auth', 'true')  
     }
    return (
        <form onSubmit={login} >
            <h1>Страница для логина</h1> 
            <MyInput type="text"placeholder="Введите имя"/>  
            <MyInput type="password"placeholder="Введите пароль"/>  
            <MyButton>
                Войти  
            </MyButton>
        </form>
    );
};

export default Login;