import React from 'react'
import img from "../assets/1.jpg"
import  { useEffect, useState } from 'react'
import axios from 'axios'
import { useLocation } from 'react-router-dom'
import Lottie from 'lottie-react'
import ErrorImage from "../assets/studentOrignal.json"
const BookInformation = () => {
  const {state} = useLocation();
  const books = state?.books;
  if(!books) return
  return (
    <>
    <div className="container">
      <div className="row">
        <div className="col-md-6 col-lg-4 text-center ">
        <div className="image-box ">
          
          {
          books.cover_i ? ( 
            <img src={`https://covers.openlibrary.org/b/id/${books.cover_i}-L.jpg`} className='img-fluid img-size'  />) :
                    (<Lottie className="errorImage default-img" animationData={ErrorImage} autoplay = {true} loop = {true}  /> )
                    }
        </div>
        </div>  
        <div className="col-md-6 col-lg-8 ">

        <div className='book-information'>
          <h3>📘 Book Important Information</h3>
          <p>
          <b>Title : </b> {books.title} <br />
          <b>Author : </b> {books.author_name}           <br />
          </p>
          <h3>📅 Publication Details</h3>
          <p><b>First Published : </b> {books.first_publish_year}
          <br />
          <b>Edition Count : </b> {books.edition_count
}</p>
          <h3>🌍 Language Availability</h3>
          <p><b>Total Languages : </b>{books.language.length
} <br />
</p>
          <p><b>Book Description : </b> Lorem, ipsum dolor sit amet consectetur adipisicing elit. Consequatur nulla, recusandae facilis, sit iusto suscipit consectetur explicabo soluta, impedit sapiente aut veniam odit dolor ratione temporibus earum? Eveniet cupiditate voluptates quaerat vero id similique illo error non, accusamus recusandae impedit.
</p>
</div>

        </div>
      </div>
    </div>

    </>
  )
}

export default BookInformation