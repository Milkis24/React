import React from 'react';
import MyButton from './UI/button/MyButton';

const PostItem = (props) => {   
    return (
        <div>   
                <div className="post">
               <div className="post_content">  
                  <strong> {props.number} {props.post.title}</strong> 
                  <div>  
                    {props.post.body}  
                  </div>
               </div>  
                <form onSubmit={() => props.remove(props.post)}>   
                <div className='post_btns'> 
                    <MyButton type = "submit">Delete</MyButton>          
                    </div>    
                 </form>
             </div>
        </div>
    );
};

export default PostItem;