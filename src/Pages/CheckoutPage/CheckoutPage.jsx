import React from 'react'
import Nav from '../../components/Nav/Nav'
//import styles from "./CheckoutPage.module.css"
import Checkout from '../../components/Checkout/Checkout'
import { useState } from 'react';

export default function CartPage() {
  const [purchased, setPurchased] = useState(false);

  return (
    <>
      <Nav/>
      <Checkout purchased={purchased} setPurchased={setPurchased}/>
    </>

  )
}
