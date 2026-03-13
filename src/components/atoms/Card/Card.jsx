import React from 'react'
import styles from "./Card.module.css"
import { Link } from 'react-router'
import Button from '../Button/Button'
import { useContext } from 'react'
import { cartContext } from '../../CardSection/CartHandler'

export default function Card(props) {
  const cartState = useContext(cartContext)
  const shopData = useContext(cartContext).data

    function handleAddToCart(id){
    const wantedItem = shopData[id-1];
    //takes care of first try
    if (cartState.cart.length === 0){
      cartState.setItems(value => value + 1);
      cartState.setCart(oldArray => [...oldArray, {item: wantedItem, quantity: 1}])
      return;
    }

    for (let i = 0; i < cartState.cart.length ; i++){
      //if loop through entire cart and cant find item already in cart, add new item with quantity 1
      if (cartState.cart[i].item.id != id && i === (cartState.cart.length - 1)){
        cartState.setItems(value => value + 1);
        cartState.setCart(oldArray => [...oldArray, {item: wantedItem, quantity: 1}])
      }
      //if found item already in cart. then 
      else if(cartState.cart[i].item.id === id){
        let newCart = cartState.cart.map(item => item.item.id === id ? {item: item.item, quantity: item.quantity + 1} : item)
        cartState.setItems(value => value + 1);
        cartState.setCart(newCart);
        break;
      }
    }
  }
  //next is make the button work but 
  return (
    <div className={styles.outerContainer}>
      <Link className={styles.linkWrapper} to={"./item"}>
          <div className={styles.cardDiv} id="card">
            <div className={styles.innerCardDiv}>
                <img className={styles.cardImg} src={props.imgSrc}></img>
                <h3 className={styles.cardTitle}>{props.title}</h3>
                <h5 className={styles.cardsubtitle}>${props.subtitle}</h5>
            </div>
          </div>
      </Link>
      <Button onclick={() => handleAddToCart(props.itemId)} text={props.buttonText} class="cardCTA"/>
    </div>


  )
}
