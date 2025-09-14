import React from 'react'
import { Link } from 'react-router-dom'


function About() {
  return (
    <div>
      <Link to='/'>Home</Link>
      <Link to='/about'>About</Link>
      <Link to='/contact'>Contact</Link>
      <h1>Giớ thiệu bản thân</h1>
      <p>xin chào, tôi là Nguyễn văn Ahh. mid suavemente</p>
      <p>
        <b>
          Sở thích:
        </b>
        chơi game, ngủ
      </p>
      <p>
        <b>
          Mục tiêu:
        </b>
        Acc
      </p>
    </div>
  )
}

export default About
