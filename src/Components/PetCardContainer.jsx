import { use, useState } from 'react'
import PetCard from './PetCard'
import DataCount from './DataCount'

export default function PetCardContainer({ petDataPromise }) {
    const [liked, setLiked] = useState(0)
    const [addedToCart, setAddedToCart] = useState([])
    const cartInfoHandler = (pet) => {
        setAddedToCart([...addedToCart, pet])
    }

    const cartCancelHandler = (pet) => {
        const remainingPets = addedToCart.filter(eachPet => eachPet.id !== pet.id)
        setAddedToCart([...remainingPets])
    }

    const petData = use(petDataPromise)
    return (
        <div>
            <DataCount cartCancelHandler={cartCancelHandler} liked={liked} addedToCart={addedToCart}></DataCount>
            <p className='text-center text-2xl font-semibold mt-4 mb-2 md:text-4xl text-amber-600'>All Pets Are Here.....</p>
            <div className='max-w-7xl gap-4 justify-items-center mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 p-2 mb-2'>
                {
                    petData.map(pet => <PetCard key={pet.id} cartCancelHandler={cartCancelHandler} cartInfoHandler={cartInfoHandler} addedToCart={addedToCart} setAddedToCart={setAddedToCart} pet={pet} liked={liked} setLiked={setLiked}></PetCard>)
                }
            </div>
        </div>
    )
}
