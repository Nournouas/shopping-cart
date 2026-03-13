export default function getItemsNumber(cart) {
  return cart.reduce((total, item) => total + item.quantity, 0)
}
