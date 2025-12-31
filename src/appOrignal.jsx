import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom"
import RootLayout from "./Layout/RootLayout"
import Book from "./Component/bookOrignal"
import BookInformation from "./Component/bookInformationOrignal"
const App = () => {
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element = {<RootLayout />} >
      <Route index element = {<Book />} />
      <Route path="bookInformation"  element = {<BookInformation />} />
    </Route>
  )
)

  return (
    <>
    <RouterProvider router={router} />
    </>
  )
}

export default App
// 1. route setup file ready
// 2. data ok
// 3. card ok 
// full data show on screen
// 4. bookInformation