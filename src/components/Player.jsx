import React from 'react'

const Player = ({player, index}) => {
  return (
    <div className="flex items-center gap-3 bg-white w-md px-4 border-b">
      <div className="text-[#412c61] font-bold border rounded-full w-6 text-center">
        {index + 1}
      </div>
      <div className="w-[65px] h-[65px]  p-1 box-border flex items-center justify-center mb-[5px]">
        <img src={player.player.photo} alt="flag" className="w-full h-full object-cover block"/>
      </div>
      <div className='flex justify-between grow'>
        <div className='flex flex-col'>
          <div className="text-[#412c61] font-bold">
            {player.player.name}
          </div>
          <div className="text-[#412c61]">
            {player.player.nationality}
          </div>
        </div>
        <div className="text-[#412c61] font-bold text-2xl flex items-center">
          {player.statistics[0].goals.total}
        </div>
      </div>
    </div>
  )
}

export default Player