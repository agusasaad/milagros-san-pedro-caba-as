const LuTv = ({
  width = '24',
  height = '24',
  color = 'white',
  className = '',
}) => (
  <svg
    stroke={color}
    fill='none'
    strokeWidth={2}
    viewBox='0 0 24 24'
    strokeLinecap='round'
    strokeLinejoin='round'
    height={height}
    width={width}
    xmlns='http://www.w3.org/2000/svg'
  >
    <rect width={20} height={15} x={2} y={7} rx={2} ry={2} />
    <polyline points='17 2 12 7 7 2' />
  </svg>
)

export default LuTv
