import React from 'react'
import { NavLink } from 'react-router'
import styles from "./Button.module.css"

export default function Button(props) {
  if (props.cart){
    return (
      <NavLink className={styles[props.class]} to={props.direction}>{props.text} {props.cart ? props.cart : ""}</NavLink>
    )
  }else if (props.onclick){
    return(
      <button className={styles[props.class]} onClick={props.onclick}>{props.text}</button>
    )
  }
  else return (
    <NavLink className={styles[props.class]} to={props.direction}>{props.text}</NavLink>
  )
}
