import styles from "./Nav.module.css"
import Button from '../atoms/Button/Button'
import { useContext } from 'react'
import { cartContext } from '../CardSection/CartHandler'
import logo from "../../assets/logo.svg"
import getItemsNumber from "../../Utility/getItemsNumber"

export default function Nav() {
  const cartState = useContext(cartContext)
  return (
    <>
        <div className={styles.navDiv}>
            <img src={logo}></img>
            <Button direction="/" text="Home" class="navButton"/>
            <Button direction="/shopall" text="Shop All" class="navButton"/>
            <Button direction="/checkout" text="Checkout" class="navButton" cart={getItemsNumber(cartState.cart)}/>
        </div>
    </>
  )
}
