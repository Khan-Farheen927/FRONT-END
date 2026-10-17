import React from 'react'
let books =[
    {
        title: "Mindset",
        price: 350
    },
     {
        title: "Automick Habits",
        price: 350
    }
]

function Body() {
  return (
    <div>
          {books.map(({ title, price }, i) => {
            return <books key={i} title={title} price={price} />;
          })}
        </div>
  )
}

export default Body