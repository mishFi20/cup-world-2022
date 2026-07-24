import Error from '../components/Error'
import Loading from '../components/Loading'
import Players from '../components/Players'

import getPlayers from '../services/playersServices'

import useRequest from '../hooks/useRequest'

const Jugadores = () => {
  // el objeto error tiene una propiedad value
  // { value: false, mensage: kk } true
  // { value: true, message: otra kk } true
  // !! -> value si o si tiene que ser "true"
  const {data: players, error, loading} = useRequest("players", getPlayers);
  return (
    <main>
      {
        !!error.value ? <Error error={error.message} /> : 
        <Players players={players}/>
      }
      {loading && <Loading/>}
    </main>
  )
}

export default Jugadores