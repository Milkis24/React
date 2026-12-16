import React, { useEffect, useMemo, useState } from "react";     
import { useFetching } from "../hooks/useFetching"; 
import { usePosts } from "../hooks/usePosts"; 
import PostService from "../API/PostService"; 
import PostFilter from "../components/PostFilter"; 
import Pagination from "../components/UI/pagination/pagination";  
import MyButton from "../components/UI/button/MyButton"; 
import MyInput from "../components/UI/input/MyInput"; 
import MyModal from "../components/UI/modal/MyModal";  
import PostForm from "../components/PostForm";  
import PostList from "../components/PostList"; 
import Loader from "../components/UI/Loader/Loader"; 
import { getPageCount } from "../utlis/utils";   

function Posts() {         
     const [posts, setPosts] = useState([])        
     const [filter, setFilter] = useState({sort: '', search: ''})      
     const [modal, setModal] = useState(false)  
     const sortedAndSearchedPosts = usePosts(posts, filter.sort, filter.search)       
     const[totalPages, setTotalPages] = useState(0)  
     const [limit, setLimit] = useState(10)  
     const [page, setPage] = useState(1)    

     const [fetchPosts, isPostsLoading, postError] = useFetching( async (limit, page) => {
           const response= await PostService.getAll(limit, page)         
           setPosts(response.data)   
           const totalCount = response.headers['x-total-count']
           setTotalPages(getPageCount(totalCount, limit))              
     })       
      
     function changePage(page) {
      setPage(page) 
      fetchPosts(limit, page) 
     } 
     
     useEffect(() => { 
        fetchPosts(limit, page)  
     }, [])                   


     function createPost(newPost) { 
      setPosts([...posts, newPost])    
      setModal(false) 
     }  
     
     function removePost (post) {
         setPosts(posts.filter(p => p.id !== post.id)) 
     }  
  
   return (   
       <div className="App">        
            <MyButton onClick = {() => setModal(true)}>
               Создать поcт 
            </MyButton>
            <MyModal visible={modal} setVisible={setModal}> 
           <PostForm create = {createPost}/>    
               </MyModal>   
           <PostFilter filter={filter} setFilter={setFilter}/>    
           {postError &&  
              <h1>произошла ошибка ${postError}</h1>  
            }
           {isPostsLoading  
           ? <div style={{display: 'flex', justifyContent:"center", marginTop:'50px'}}><Loader/></div> 
           : <PostList posts = {sortedAndSearchedPosts} remove = {removePost}/>         
           }               
           <Pagination page={page} changePage={changePage} totalPages={totalPages}/>   
           </div>    
  );   
}

export default Posts;       
