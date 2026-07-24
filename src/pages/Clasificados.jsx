import Error from '../components/Error'
import Loading from '../components/Loading'
import Countries from '../components/Countries'

import getCountries from '../services/countriesServices'

import useRequest from '../hooks/useRequest'


const Clasificados = () => {
    const {error, data: countries, loading} = useRequest("countries", getCountries);
  return (
    <main>
        {
          !!error.value ? <Error error={error.message} /> : 
          <Countries countries={countries}/>
        }
        {loading && <Loading/>}
    </main>
  )
}

export default Clasificados