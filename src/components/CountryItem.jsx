import React from 'react'


export default function CountryItem({country, chooseCountry}) {
  return (
    <>
     <label
     className="flex items-center gap-2 text-gray-700 cursor-pointer ">
        <input type="checkbox" className="accent-blue-500 cursor-pointer"
        onClick={() => chooseCountry(country) } />
        {country}
      </label>
    </>
  )
}
