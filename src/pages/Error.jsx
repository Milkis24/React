import React from 'react';
import { Link } from 'react-router-dom';  
const Error = () => {
    return (
        <div>
            <h1 style={{color: 'red'}}>
                Пользователь перешел на несуществующую страницу 
            </h1> 
            <Link to="/home">Back</Link> 
        </div>
    );
};

export default Error;