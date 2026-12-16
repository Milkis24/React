import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom'; 
import { useFetching } from '../hooks/useFetching';
import PostService from '../API/PostService';
import Loader from '../components/UI/Loader/Loader';
const PostPageId = () => { 
      const params = useParams()   
      const [post, setPost] = useState({})  
      const [comment, setComment] = useState([])     

      const [fetchPostsId, isLoading, error] = useFetching(async(id) => {
            const response = await PostService.getById(id) 
            setPost(response.data)
      })   

         const [fetchComment, isComLoad, comError] = useFetching(async(id) => {
            const response = await PostService.getByComment(id)  
            setComment(response.data) 
      })  

      useEffect(() => { 
            fetchPostsId(params.id) 
            fetchComment(params.id)    
      }, []) 

    return (
        <div>
             <h1>Вы открыли страницу поста c Id = {params.id}</h1>     
             {isLoading  
              ?  <Loader/> 
              :      <div>
                {post.id} 
                {post.title} 
              </div>
             }    
             <h1>Комментарии</h1>   
            {isComLoad  
             ? <Loader/>
             : <div>
                {comment.map(comm => 
                 <div key={comm.id} style={{marginTop: 15}}>     
                    <h5>{comm.email}</h5>    
                    <div>{comm.body}</div>  
                 </div>
                )}

             </div>
            }
             <Link to = "/posts">Back</Link> 
        </div>  
    );
};

export default PostPageId;