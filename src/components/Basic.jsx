import React, { useEffect, useState } from 'react'
import Header from './Header.jsx'
import Commands from './Commands.jsx'
import CountryItem from './CountryItem.jsx'
import {countries} from './Data/Countries.jsx'
import { Data as DataGermany } from './Data/DataGermany.jsx'
import { Data as DataSpain } from './Data/DataSpain.jsx'
import { Data as DataEngland } from './Data/DataEngland.jsx'
import {getTeams} from '../api/Teams.jsx'


export default function Basic() {
  const [value, setValue] = useState('');
  const [selectedCountries, setSelectedCountries] = useState([]);
  const [teams, setTeams] = useState([]);

  const filteredCountries = countries.filter(country => {
    return country.name.toLowerCase().includes(value.toLowerCase())
  })

  const chooseCountry = (country) => {
    setSelectedCountries(prev => {
      // тут если страна выбрана, то убрать её из массива, иначе добавить
      if(prev.includes(country)) {
        return prev.filter(c => c !== country)
      } else {
        return [...prev, country]
      }
    })
  }


 useEffect(() => {
  (async () => {
    try {
      const data = await getTeams(0, 5);

      const formatted = data.map(team => ({
        id: team.id,
        name: team.title,
        img: team.logo || '/football.png',
      }));

      setTeams(formatted);

    } catch (error) {
      console.error("Error fetching teams:", error);
    }
  })();
}, []);

  const allLegues = [
    {title: "Германия", data: DataGermany, subtitle: "Бундеслига", flag: "/germanyflag.png"},
    {title:"Испания", data: DataSpain, subtitle:"Премьера", flag: "/spainflag.png"},
    {title:"Англия", data: DataEngland, subtitle:"Кубок Премьер-лиги", flag: "/englandflag.png"},
  ]
  
  return (
    <>
    <Header />
  <div className="relative max-w-[1200px] mx-auto mt-7 flex px-4 gap-6">
  
  <aside className="w-[250px] sticky top-24 self-start bg-white/90 backdrop-blur-md rounded-2xl p-4 shadow-sm shrink-0 h-fit">
    <h3 className="font-semibold text-gray-800 mb-4">Фильтр</h3>
    <div className="flex flex-col gap-3">
      <input 
      type="text" 
      placeholder='Поиск по странам...' 
      className='border-2 rounded-lg border-gray-400 text-sm p-1.5 outline-0 focus:border-gray-700 duration-200'
      onChange={(event) => setValue(event.target.value) } /> 
      {
        filteredCountries.map(country => (
          <CountryItem key={country.id} country={country.name} chooseCountry={chooseCountry}/>
        ))
      }
    </div>
  </aside>

  <div className="max-w-[800px] flex-1 bg-white rounded-2xl shadow-md py-4 px-3 space-y-6 mt-0">

    {allLegues
      .filter(league => {
        if(selectedCountries.length === 0) return true;
        return selectedCountries.includes(league.title);
      })
      .map(league => (
        <Commands 
          key={league.title}
          data={teams} 
          title={league.title + ":"} 
          subtitle={league.subtitle} 
          flag={league.flag} 
        />
      ))
    }
  </div>

</div>
    </>
  )
}


