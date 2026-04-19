import BookContextProvider from "./contexts/BookContextProvider"
import Navbar from "./components/Navbar"
import BookList from "./components/BookList"
import BookForm from "./components/BookForm"

function App() {
    return (
      <div className="px-2.5 flex justify-center flex-col items-center">
        <BookContextProvider>
          <Navbar />
          <BookList />
          <BookForm />
        </BookContextProvider>
      </div>
    )
  }
export default App
