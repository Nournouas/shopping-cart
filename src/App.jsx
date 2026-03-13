import { StrictMode, useState} from 'react'
import './globalcss/index.css'
import HomePage from './Pages/HomePage/HomePage.jsx'
import { createBrowserRouter} from 'react-router'
import { RouterProvider } from 'react-router'
import ErrorPage from './Pages/ErrorPage/ErrorPage.jsx'
import "./globalcss/reset.css"
import ShopPage from './Pages/ShopPage/ShopPage.jsx'
import { cartContext } from './components/CardSection/CartHandler.jsx' // eslint-disable-line no-unused-vars
import CheckoutPage from './Pages/CheckoutPage/CheckoutPage.jsx'
import getData from './Utility/getData.jsx'

const router = createBrowserRouter([
  {
  path: "/",
  element: <HomePage />,
  errorElement: <ErrorPage />,
  },
  {
    path: "/shopall",
    element: <ShopPage />,
    errorElement: <ErrorPage />,
  },
  {
    path: "/checkout",
    element: <CheckoutPage />,
    errorElement: <ErrorPage />,
  }
]);

export default function App() {
  let data = getData();
  const [cart, setCart] = useState([])
  let [items, setItems] = useState(0);

  if (data.type === "p") return <>{data}</>
  else{
    return (
      <cartContext.Provider value={{cart, setCart, data, items, setItems}}>
        <RouterProvider router={router} />
      </cartContext.Provider>
    )
  } 
}
