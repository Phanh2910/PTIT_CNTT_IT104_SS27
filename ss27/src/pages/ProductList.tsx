import React, { type ChangeEvent } from 'react'
import { useState } from 'react'
import { Link } from 'react-router-dom'


const data = [
    {
        id: 1,
        name: 'thit cho',
        price: 6000,
    },
    {
        id: 2,
        name: 'thit meo',
        price: 2000,
    },
    {
        id: 3,
        name: 'thit ga',
        price: 4000,
    },
]
function ProductList() {
  const [products, setProducts] = useState(data)
  return (
    <div>
      <h1>Danh sách sản phẩm</h1>
      <div style={{display: 'flex', padding: '25px'}}>
        {
            products.map((item, index) => (
                <div style={{margin: '20px'}} key={index}>
                    <p>Tên sản phẩm: {item.name}</p>
                    <p>giá: {item.price}</p>
                    <Link to={`/product/${item.id}`} >Xem chi tiết</Link>
                </div>
            ))
        }
      </div>
    </div>
  )
}

export default ProductList
