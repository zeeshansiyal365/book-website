import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Card from './cardOrignal';
const Book = () => {
  const [search , setSearch] = useState("");
  const [book , setBook] = useState(() => {
    const saved = localStorage.getItem("book");
    return saved ? JSON.parse(saved) : [] 
  });
  const [loader , setLoader] = useState(false);

  const fetchData = async() => {
    if(!search) return;
    try {
      setLoader(true)
      const res = await axios.get(`https://openlibrary.org/search.json?q=${search}`);
      console.log("data load successfully" , res );
      setBook(res.data.docs)
      setLoader(false);
      
            
      
    } catch (error) {
      console.log("something went worng" , error)
    }
  }
  useEffect(() => {
    if(book.length > 0){
      localStorage.setItem("book" , JSON.stringify(book))
    }
  }, [book])

  useEffect(() => {
  fetchData()

  } , [])
  
  
  return (
    <>
    <div className="container ">
      <div className="row text-center">
       <div className="col-md-3"></div> 
       <div className="col-md-6 my-5 ">
        <div className="search-box">
          <input type="text" placeholder='Search here'  onChange={(e) => setSearch(e.target.value)} />
    <button onClick={() => (fetchData())}>search</button></div>    
        </div> 
       <div className="col-md-3"></div>
       
      </div>
      <div className=" text-center">
        
        {loader ? <div className="col-md-12">
            <div>
<div className="loader">
<div className="loader-square"></div>
<div className="loader-square"></div>
<div className="loader-square"></div>
<div className="loader-square"></div>
<div className="loader-square"></div>
<div className="loader-square"></div>
<div className="loader-square"></div>
</div>
            </div>
        </div> :
<div className="row text-center">
  <Card book = {book}  />
</div>

}
        
        </div> 
    </div>
    
    

    
    </>
  )
}

export default Book