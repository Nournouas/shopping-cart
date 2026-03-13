import React from 'react'
import styles from "./HeroSection.module.css"
import Button from '../atoms/Button/Button'

export default function HeroSection() {
  return (
    <div className={styles.heroDiv}>
        <h1>Elevate Your Everyday</h1>
        <Button direction="/shopall" text="Shop All" class="CTA"/>
    </div>
  )
}
