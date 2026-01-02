import React from 'react'

const Navbar = (a) => {
  console.log(a.gg)
  return (
    <>


      <div >
        <a href={a.gg} target="_blank">
          <img src={a.hh} alt="" className='rounded-2xl bg-cover h-75 w-75' />
          <span>{a.author}</span>
        </a>

      </div>





    </>

  )
}

export default Navbar
