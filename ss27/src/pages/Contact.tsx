import React from 'react'
import { Link } from 'react-router-dom'

function Contact() {
  return (
    <div>
      <Link to='/'>Home</Link>
      <Link to='/about'>About</Link>
      <Link to='/contact'>Contact</Link>
      <h1>Contact</h1>
      <p>
        <b>
          Email:
        </b>
        nguyenvana@gmail.com
      </p>
      <p>
        <b>
          Số điện thoại:
        </b>
        0987654321
      </p>
    </div>
  )
}

export default Contact
