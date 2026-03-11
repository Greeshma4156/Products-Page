import './App.css';
import Products from "./components/Products"

function App(){

    //return a react element
    return(
      <div className='bg-red-100 p-30'>
        <h1 className="text-4xl font-bold text-center mb-10">
        Our Products
      </h1>
        <Products />
      </div>
    )
}
export default App;