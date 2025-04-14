import React from 'react'

const Hamburguer = ({
  width = '35px',
  height = '35px',
  color = 'white',
  showMenu,
}) => {
  return (
    <svg
      id='Hamburguer'
      stroke={color}
      fill={color}
      strokeWidth={0.8}
      viewBox='0 0 23 24'
      strokeLinecap='round'
      strokeLinejoin='round'
      height={height}
      width={width}
      xmlns='http://www.w3.org/2000/svg'
      className={showMenu ? 'open' : ''}
      style={{
        transition: '0.3s ease',
        mixBlendMode: 'difference',
      }}
    >
      <line
        x1={0}
        x2={23}
        y1={8}
        y2={8}
        style={{
          transformOrigin: 'center',
          transition: '0.3s ease',
          transform: showMenu ? 'rotate(45deg) translateY(4px)' : 'none',
        }}
      />
      <line
        x1={0}
        x2={23}
        y1={16}
        y2={16}
        style={{
          transformOrigin: 'center',
          transition: '0.3s ease',
          transform: showMenu ? 'rotate(-45deg) translateY(-4px)' : 'none',
        }}
      />
    </svg>
  )
}

export default Hamburguer
