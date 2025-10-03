import React from 'react'

export default function Cartas() {
  return (
    <div className='Carta'>
        <img src="../../public/CreeperLogo.png" alt="" />
        <div className='CartaText'>
          <p><span>Nombre:</span></p> {/*Dentro del p pero fuera del espan van los {$ } con el proop de la api*/}
          <p><span>Vida:</span></p>
          <p><span>Bioma:</span></p>
        </div>
    </div>
  )
}
