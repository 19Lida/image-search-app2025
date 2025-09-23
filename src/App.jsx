import { useState,useEffect } from 'react';
import { searchImages } from './API/images.api';
import './App.css'
import SearchBar from './components/SearchBar/SearchBar';
import ImageList from './components/ImageList/ImageList';

function App() {
  const [images,setImages]=useState([])
  const [loading,setLoading]=useState(false)
  const [error,setError]=useState('')
  const [page,setPage]= useState(1)
  const [query,setQuery]=useState('')

 const fetchImages=async(newQuery,newPage)=>{

  try{
      setLoading(true)
setError(null)
    const res=await searchImages(newQuery,newPage)
    if(newPage===1){
setImages(res.results)
    }else{
       setImages((prev) => [...prev, ...res.results]);
    } 
  }catch(err){
    setError("Не вдалося завантажити фото 😢");
  }finally{
    setLoading(false)
  }
 }
 
  useEffect(() => {
    if (query) {
      fetchImages(query, 1);
      setPage(1);
    }
  }, [query]);

  
  const loadMore = () => {
    const nextPage = page + 1;
    fetchImages(query, nextPage);
    setPage(nextPage);
  };
  return (
  <div className='App'>
    <h1 className="title">Image Search</h1>
    <SearchBar onSearch={setQuery}/>
    {loading && <p className="loading">Loading...</p>}
    <ImageList images={images}/>
    {images.length > 0 && !loading && (
  <button className="load-more"
    onClick={loadMore}>
  Load more
  </button>
)}
    {error && <p className="error">{error}</p>}
  </div>
  );
  
}

export default App
