import React from 'react'
import { useContext } from 'react'
import { cartContext } from '../../components/CardSection/CartHandler'
import styles from "./Checkout.module.css"
import Button from '../atoms/Button/Button'

export default function Checkout(props) {
  const cart = useContext(cartContext).cart
  const cartState = useContext(cartContext)
  let totalPrice = cart.reduce((acc, obj) => acc + obj.item.price * obj.quantity, 0).toFixed(2)

  function purchase(){
    cartState.setCart([]);
    cartState.setItems(0)
    props.setPurchased(() => true)
    //cartItemsContainer.appendChild(<CheckoutExit />)
  }

  if (props.purchased === false){
    return (
      <div className={styles.checkoutDiv} id='checkoutDiv'>
        <h1>Checkout</h1>
        <div className={styles.itemDiv}>
                    <div className={styles.innerItemDiv2}>
                      <span>Item</span>
                    </div>
                      <div className={styles.priceDiv}>
                        <span>Price</span>
                        <span>Qty</span>
                      </div>
                      
                    </div>
          {
              cart.map((item, i) =>{
                  return <li key={i}><div className={styles.itemDiv}>
                    <div className={styles.innerItemDiv}>
                      <img className={styles.itemImg} src={item.item.image}></img>
                      <p>{item.item.title}</p>
                    </div>
                      <div className={styles.priceDiv}>
                        <span>${item.item.price}</span>
                        <span>{item.quantity}</span>
                      </div>
                    </div></li>
              })
          }
          <br></br>
          <p className={styles.totalPrice}>Total Price: ${totalPrice}</p>
          <Button onclick={() => purchase()} text="purchase" class="purchaseCTA"/>
      </div>

    )
  } else if (props.purchased === true){
    return (
      <div className={styles.checkoutDiv} id='checkoutDiv'>
        <h2>Purchase Complete</h2>
        <Button direction="/" text="Go Back Home" class="purchaseCTA"/>
      </ div>
    )
  }
 
}


/*
{
    "id": 10,
    "title": "SanDisk SSD PLUS 1TB Internal SSD - SATA III 6 Gb/s",
    "price": 109,
    "description": "Easy upgrade for faster boot up, shutdown, application load and response (As compared to 5400 RPM SATA 2.5” hard drive; Based on published specifications and internal benchmarking tests using PCMark vantage scores) Boosts burst write performance, making it ideal for typical PC workloads The perfect balance of performance and reliability Read/write speeds of up to 535MB/s/450MB/s (Based on internal testing; Performance may vary depending upon drive capacity, host device, OS and application.)",
    "category": "electronics",
    "image": "https://fakestoreapi.com/img/61U7T1koQqL._AC_SX679_t.png",
    "rating": {
        "rate": 2.9,
        "count": 470
    }
}
*/
