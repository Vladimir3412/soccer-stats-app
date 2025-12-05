import React, { useState } from 'react'
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import ruRU from 'antd/locale/ru_RU';
import { ConfigProvider } from 'antd';
import { Table } from 'antd';
// import {matchesDataSource} from './Data/Matches';
import {columns} from './Data/Columns';
import {columnsPlayer} from './Data/ColumnsPlayer';
import {getMatches} from '../api/Matches.jsx'
import {getPlayers} from '../api/Players.jsx'


export default function Commands({ data, title, subtitle, flag }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [activeTab, setActiveTab] = useState('matches');
  const [matches, setMatches] = useState([]);
  const [players, setPlayers] = useState([]);


  const loadMatches = async (teamName) => {
    try {
      const data = await getMatches(teamName, 1 , 20);
      console.log("Ответ сервера:", data);
      setMatches(data);
    } catch (error) {
       console.error("Ошибка при загрузке матчей:", error);
    } 
  }

  const loadPlayers = async (teamName) => {
    try {
      const data = await getPlayers(teamName);
      console.log("Ответ сервера:", data);
      setPlayers(data);
    } catch (error) {
      console.error("Ошибка при загрузке игроков:", error);
    }
  }
  return (
    <main className="mt-8 px-4">

        
      <div className="container max-w-[800px] mx-auto">

        <Accordion type="single" collapsible className="w-full">
          <AccordionItem 
            value="league"
            className="rounded-2xl shadow-sm border border-gray-200 bg-white overflow-hidden hover:shadow-md transition"
          >

            <AccordionTrigger className="p-4 flex items-center justify-between bg-white hover:bg-gray-50 transition">
              <div className="flex items-center gap-3">
                {flag && <img src={flag} width={28} height={28} className="rounded-sm" />}

                <div className="flex flex-col text-left">
                  <span className="text-base font-semibold text-gray-900">{title}</span>
                  <span className="text-sm text-gray-500">{subtitle}</span>
                </div>
              </div>
            </AccordionTrigger>

            <AccordionContent className="px-4 pb-4 bg-gray-50">
              <h3 className="text-gray-500 text-sm font-medium mb-4 mt-2">Команды</h3>

              <div className="flex flex-col gap-3">
                {data.map(team => (
                  <div
                    key={team.id}
                    onClick = {() => {
                      setSelectedTeam(team);
                      setIsOpen(true);
                      loadMatches(team.name);
                      loadPlayers(team.name);
                    }}
                    className="flex items-center gap-4 bg-white p-2.5 rounded-lg border border-gray-200
                               shadow-sm hover:shadow-md hover:border-blue-200 hover:bg-blue-50/50
                               transition cursor-pointer hover:scale-[1.01] active:scale-[0.99]"
                               
                  >
                    <img src={team.img || '/football.png'} width={30} height={30} className="rounded-md" />
                    <span className="text-base font-medium text-gray-800">{team.name}</span>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>

      </div>


      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        
  <DialogContent className="bg-white rounded-2xl shadow-lg w-full max-w-6xl! mx-auto">

    <DialogHeader>
       <DialogDescription className="sr-only">description goes here</DialogDescription>
      <DialogTitle className="flex items-center gap-3">
        {selectedTeam && (<img src={selectedTeam.img} width={32} height={32} className="rounded-md" /> ) }
        {selectedTeam ? `${selectedTeam.name }`: "Команда"}
      </DialogTitle>
    </DialogHeader>

    <div className="mt-3 ">
      
    <ConfigProvider locale={ruRU}>
      <div className='flex ml-7 gap-5'>
      <button 
      className={`p-2.5 rounded-lg cursor-pointer duration-300 ${
      activeTab === 'matches' 
        ? 'bg-black text-white shadow-md' 
        : 'bg-gray-200 text-gray-900 hover:bg-gray-300'
    }`}
    onClick={() => setActiveTab('matches')}
  >Матчи</button>
       <button 
    className={`p-2.5 rounded-lg cursor-pointer duration-300 ${
      activeTab === 'players' 
        ? 'bg-black text-white shadow-md' 
        : 'bg-gray-200 text-gray-900 hover:bg-gray-300'
    }`}
    onClick={() => setActiveTab('players')}
  >
      
      Игроки</button>
      </div>

      {activeTab === 'matches' ? (
  <Table
    columns={columns} 
    dataSource={matches}
    scroll={{ y: 400, x: 'auto' }}
    pagination={{ pageSize: 10 }}
  />
) : (
  <Table
    columns={columnsPlayer} 
    dataSource={players}
    
    scroll={{ y: 400, x: 'auto' }}
    pagination={{ pageSize: 5 }}
  />
)}
      
      
    
    </ConfigProvider>
    </div>

  </DialogContent>
</Dialog>

    </main>
  )
}
