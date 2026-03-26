import { useCallback, useEffect, useState } from 'react';
import type { TodoType } from '../store';

const useFetch = (url: string) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [data, setData] = useState<TodoType[]>([]);
   
  const [error, setError] = useState<any>(null)

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true)
      const response = await fetch(url)
      const responseJson = await response.json()
      setData(responseJson)
    } catch (error) {
      console.error(error)
      setError(error)
    } finally {
      setLoading(false)
    }
  }, [url])

  useEffect(() => {
    fetchTasks()
  }, [])


  return {
    loading,
    data,
    error
  }
}

export default useFetch