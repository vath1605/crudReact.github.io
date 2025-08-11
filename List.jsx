import React from 'react'
import Button from '../btn/Button';

const List = ({name,email,pass,handleClick,id}) => {   
    const showId=()=>{
        handleClick(id);
    }
  return (
    <section className='w-full h-auto font-bold bg-gray-100 flex justify-between p-5 items-center rounded-2xl'>
        <div>
            {name}
        </div>
        <div>
            {email}
        </div>
        <div>
            {pass}
        </div>
        <div>
            <Button handleClick={showId} type='button'>Delete</Button>
        </div>
        
    </section>
  )
}

export default List