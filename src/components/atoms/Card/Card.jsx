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
      const wantedItem = shopData[id - 1];

      cartState.setCart(prev => {
        const exists = prev.find(entry => entry.item.id === id);
        if (exists) {
          return prev.map(entry =>
            entry.item.id === id ? {...entry, quantity: entry.quantity + 1} : entry
          );
        }
        return [...prev, {item: wantedItem, quantity:1}]
      });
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
