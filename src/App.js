import React, { useEffect, useMemo, useState } from "react";    
import './Styles/app.css';          
import { getValue } from "@testing-library/user-event/dist/utils";
import PostItem from "./components/PostItem";
import PostList from "./components/PostList";
import MyInput from "./components/UI/input/MyInput";
import MyButton from "./components/UI/button/MyButton";
import PostForm from "./components/PostForm";
import MySelect from "./components/UI/select/MySelect";
import MyModal from "./components/UI/modal/MyModal";
import PostFilter from "./components/PostFilter";
import { usePosts } from "./hooks/usePosts";
import axios from "axios"; 
import PostService from "./API/PostService"; 
import Loader from "./components/UI/Loader/Loader";

function App() {      
     const [posts, setPosts] = useState([])        
     const [filter, setFilter] = useState({sort: '', search: ''})      
     const [modal, setModal] = useState(false)  
     const sortedAndSearchedPosts = usePosts(posts, filter.sort, filter.search)   
     const [isPostLoading, setIsPostLoading] = useState(false)    

     useEffect(() => { 
        fetchPosts()
     }, [])  

    async function fetchPosts() {   
            setIsPostLoading(true)  
            setTimeout( async () => { 
                    const posts= await PostService.getAll()    
         setPosts(posts)   
         setIsPostLoading(false)
     }, 1000)       
     } 
     function createPost(newPost) { 
      setPosts([...posts, newPost])    
      setModal(false) 
     }  
     
     function removePost (post) {
         setPosts(posts.filter(p => p.id !== post.id)) 
     }  
  
   return (   
       <div className="App">       
            <MyButton onClick={fetchPosts}>click me</MyButton>    
            <MyButton onClick = {() => setModal(true)}>
               Создать пользователя 
            </MyButton>
            <MyModal visible={modal} setVisible={setModal}> 
           <PostForm create = {createPost}/>    
               </MyModal>   
           <PostFilter filter={filter} setFilter={setFilter}/>   
           {isPostLoading 
           ? <div style={{display: 'flex', justifyContent:"center", marginTop:'50px'}}><Loader/></div> 
           : <PostList posts = {sortedAndSearchedPosts} remove = {removePost}/>         
           }                     
           </div>    
  );   
}

export default App;       
