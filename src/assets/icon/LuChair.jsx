const LuChair = ({
  width = '24',
  height = '24',
  color = 'white',
  className = '',
}) => (
  <svg
    stroke={color}
    fill='none'
    strokeWidth='2'
    viewBox='0 0 24 24'
    strokeLinecap='round'
    strokeLinejoin='round'
    height={height}
    width={width}
    xmlns='http://www.w3.org/2000/svg'
    className={className}
  >
    <path d='M6 21l12 -9'></path>
    <path d='M6 12l12 9'></path>
    <path d='M5 12h14'></path>
    <path d='M6 3v9'></path>
    <path d='M18 3v9'></path>
    <path d='M6 8h12'></path>
    <path d='M6 5h12'></path>
  </svg>
)

export default LuChair
