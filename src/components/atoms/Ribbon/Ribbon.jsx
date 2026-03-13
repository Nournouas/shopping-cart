import React from 'react'
import styles from "./Ribbon.module.css"

export default function Ribbon(props) {
  return (
    <div className={styles.ribbon}>
        {props.text}
    </div>
  )
}
