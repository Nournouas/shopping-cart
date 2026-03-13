import React from 'react'
import styles from "./CardSection.module.css"
import Card from '../atoms/Card/Card'
import { useContext } from 'react'
import { cartContext } from '../../components/CardSection/CartHandler'

export default function CardSection() {
  const shopData = useContext(cartContext).data
  const listItems = shopData.map(item =>{
      return <Card imgSrc={item.image} key={item.id} itemId={item.id} title={item.title} subtitle={item.price} buttonText="+" id={item.id}></Card>
  })

  function onClickCaresoul(direction){
      const carouselDiv = document.querySelector("#carousel")
      let carouselStyle = window.getComputedStyle(carouselDiv);
      const card = document.querySelector("#card");
      let cardStyle = window.getComputedStyle(card);
      let cardWidth = parseFloat(cardStyle.getPropertyValue("width"))
      
      if (direction === "left"){
          let leftValue = parseInt(carouselStyle.getPropertyValue("left"));
          leftValue += cardWidth + 60;
          if (leftValue > 0){
            leftValue = `0px`;
            carouselDiv.style.left = leftValue;
            return
          }
          leftValue = `${leftValue}px`
          carouselDiv.style.left = leftValue;
      } else if (direction === "right"){
          let rightValue = parseInt(carouselStyle.getPropertyValue("left"));
          rightValue -= cardWidth + 60;
          if (rightValue < -9000){
            rightValue = `0px`;
            carouselDiv.style.left = rightValue;
            return
          }
          rightValue = `${rightValue}px`
          carouselDiv.style.left = rightValue;
      }
  }

  return (
    <div className={styles.cardOuterContainer}>
      <div className={styles.cardContainer} id='carousel'>
          {listItems}
      </div>
      <div className={styles.buttonContainer}>
            <button onClick={() => onClickCaresoul("left")} className={styles.scrollerButton}>{'\u2190'}</button>  
            <button onClick={() => onClickCaresoul("right")} className={styles.scrollerButton}>{'\u2192'}</button>  
      </div>
    </div>

  )
}
