import "<div className="" />
<cards-w></cards-w>rapper.scss"

interface CardsWrapperProps {
  children: React.ReactNode
}

const CardsWrapper = ({children}: CardsWrapperProps) => {
  return (
    <div className='cards-wrapper'>
      {children}
    </div>
  )
}

export default CardsWrapper