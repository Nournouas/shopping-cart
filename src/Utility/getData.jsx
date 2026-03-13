import { useState, useEffect } from 'react'


function FetchData() { //eslint-disable-line 
  const [shopData, setShopData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
    .then (res => {
        if (res.status >= 400){
            throw new Error("server error");
        }
        return res.json();
    })
    .then(res => setShopData(res))
    .catch(err => setError(err))
    .finally(() => setLoading(false))
  }, []);
  return {shopData, error, loading}
}

export default function getData(){
    const {shopData, error, loading} = FetchData();

    if (loading) return <p>loading..</p>
    if (error) return <p>a network error was encountered</p>

    return shopData;
}
