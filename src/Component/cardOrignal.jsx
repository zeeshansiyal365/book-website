import { Link } from "react-router-dom"
import image2 from "../assets/2.jpg"
import BookInformation from "./bookInformationOrignal"
import { useState } from "react"
import Lottie from "lottie-react"
import ErrorImage from "../assets/studentOrignal.json"
const Card = ({book}) => {
  const [isclick , setIsclick] = useState(false)
  
  return (
      <>
      {book.map((books) => {
        return <div key={books.key} className="col-md-6 col-lg-4 col-xl-3 gy-3 ">
          <Link to="/bookInformation" onClick={() => setIsclick(true)   } state={{books}}  >
          <div className="img-box">
          {books.cover_i ? ( <img src={`https://covers.openlibrary.org/b/id/${books.cover_i}-L.jpg`}  />) :
          (<Lottie className="errorImage" animationData={ErrorImage} autoplay = {true} loop = {true}  /> )
          }
        <p><b>{books.title} </b> <br /> {books.author_name} </p>
          
        </div>
          </Link>
        </div>
        
      })}
      {isclick && <BookInformation  />}

        

      </>
  )
}

export default Card