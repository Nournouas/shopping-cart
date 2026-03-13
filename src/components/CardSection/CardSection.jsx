import styles from "./CardSection.module.css"
import Card from '../atoms/Card/Card'
import { useContext, useState } from 'react'
import { cartContext } from '../../components/CardSection/CartHandler'

export default function CardSection() {
  const shopData = useContext(cartContext).data
  const [offset, setOffset] = useState(0);
  const listItems = shopData.map(item =>{
      return <Card imgSrc={item.image} key={item.id} itemId={item.id} title={item.title} subtitle={item.price} buttonText="+"></Card>
  })

  function onClickCaresoul(direction){
      const directionModifier = direction === "left" ? 1 : -1;

      const card = document.querySelector("#card");
      let cardStyle = window.getComputedStyle(card);
      let cardWidth = parseFloat(cardStyle.getPropertyValue("width"))
      let totalCarouselWidth = ( cardWidth + 60 ) * (shopData.length - 1);

      let addedValue = ((cardWidth + 60) * directionModifier);
      if ((offset + addedValue) > 0 || (offset + addedValue) < (totalCarouselWidth * -1)){
        return
      }
      setOffset(currentLeft => currentLeft + ((cardWidth + 60) * directionModifier))
  }

  return (
    <div className={styles.cardOuterContainer}>
      <div style={{ left: `${offset}px` }} className={styles.cardContainer} id='carousel'>
          {listItems}
      </div>
      <div className={styles.buttonContainer}>
            <button onClick={() => onClickCaresoul("left")} className={styles.scrollerButton}>{'\u2190'}</button>  
            <button onClick={() => onClickCaresoul("right")} className={styles.scrollerButton}>{'\u2192'}</button>  
      </div>
    </div>
  )
}
