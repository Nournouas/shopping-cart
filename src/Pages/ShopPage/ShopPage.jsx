import React from 'react'
import Nav from '../../components/Nav/Nav'
import CardSection from "../../components/CardSection/CardSection"
import styles from "./ShopPage.module.css"

export default function ShopPage() {
  return (
    <>
      <Nav />
      <h1 className={styles.title}>Shop All</h1>
      <CardSection />
    </>
    
  )
}
