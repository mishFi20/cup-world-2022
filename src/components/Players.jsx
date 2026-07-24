import Player from "./Player"

const Players = ({players}) => {
  return (
    <div id="container" className="flex  flex-col items-center m-4">
      <div className="bg-white m-3 w-md text-2xl text-center text-[#412c61]">
        Top 10 goleadores
      </div>
      {
        players.slice(0, 10).map((player, index) => {
        return (
            <Player player={player} key={player.player.id} index={index}/>
        )
        })
      }
    </div>
  )
}

export default Players