import React, { useState } from 'react'

function SearchBar  ({onSearch}) {
const [input,setInput]= useState('')

const handleSubmit=(e)=>{
    e.preventDefault();
    onSearch(input)
}
  return (
    <form  onSubmit={handleSubmit} className='search-bar'>
      <input 
      type='text'
      placeholder='Пошук...'
      value={input}
      onChange={(e)=>setInput(e.target.value)}

      />
      <button type='submit'>Пошук</button>
    </form>
  )
}

export default SearchBar
