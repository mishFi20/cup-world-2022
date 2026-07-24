import { useDataContext } from '../context/DataContext';
import { useState, useEffect } from 'react';

function useRequest(key, request) {
  const { cache, saveData } = useDataContext();

  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState({
    value: false,
    message: ""
  })

  useEffect(() => {
    if (cache[key]) {
      setData(cache[key]);
      return;
    }
      showData();
  }, [])

  async function showData() {
    try {
      setLoading(true)
      const response = await request()

      if (response.error) {
        throw new Error(response.message)
      }

      setData(response)
      saveData(key, response);
      setError({
        value: false,
        message: ""
      })
    } catch (error) {
      setError({
        value: true,
        message: error.message
      })
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  return {
      data,
      error,
      loading
  }
}

export default useRequest;