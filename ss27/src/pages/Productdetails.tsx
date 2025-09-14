import React, { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useState } from 'react'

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
function Productdetails() {
    const params = useParams()
    console.log(params);
    const result = data.filter((item: any, index: any) =>{
        return item.id === Number(params.id)
    })
    console.log(result);
  return (
    <div>
        <h1>Chi tiết sản phẩm</h1>
        <p>Tên sản phẩm: {result[0].name}</p>
        <p>Giá: {result[0].price}</p>
    </div>
  )
}

export default Productdetails
