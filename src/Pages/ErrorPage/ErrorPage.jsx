import { Link } from 'react-router'
import styles from "./ErrorPage.module.css"
import Nav from '../../components/Nav/Nav'

export default function ErrorPage() {
  return (
    <>
      <Nav />
      <div className={styles.errorDiv}>
          <h1 className={styles.errorTitle}>404 Page Not Found</h1>
          <Link className={styles.errorHyperLink} to="/">Return Home</Link>
      </div>
    </>
    

  )
}
