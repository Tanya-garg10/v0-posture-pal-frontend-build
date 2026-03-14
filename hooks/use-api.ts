import useSWR from 'swr'

const fetcher = (url: string) => fetch(url).then(res => res.json())

export function usePostureScore() {
  const { data, error, isLoading, mutate } = useSWR('/api/posture/score', fetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 60000,
  })

  return {
    score: data?.data,
    isLoading,
    isError: !!error,
    error: error?.message,
    mutate,
  }
}

export function usePostureHistory() {
  const { data, error, isLoading, mutate } = useSWR('/api/posture/history', fetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 60000,
  })

  return {
    history: data?.data,
    isLoading,
    isError: !!error,
    error: error?.message,
    mutate,
  }
}

export function usePostureAnalyze() {
  const analyze = async () => {
    try {
      const response = await fetch('/api/posture/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      })
      const data = await response.json()
      return data
    } catch (error) {
      throw new Error('Failed to analyze posture')
    }
  }

  return { analyze }
}

export function useRecommendations() {
  const { data, error, isLoading, mutate } = useSWR('/api/recommendations', fetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 120000,
  })

  return {
    recommendations: data?.data,
    isLoading,
    isError: !!error,
    error: error?.message,
    mutate,
  }
}

export function useAlerts() {
  const { data, error, isLoading, mutate } = useSWR('/api/alerts', fetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 30000,
  })

  return {
    alerts: data?.data,
    isLoading,
    isError: !!error,
    error: error?.message,
    mutate,
  }
}

export function useSettings() {
  const { data, error, isLoading, mutate } = useSWR('/api/settings', fetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 300000,
  })

  const updateSettings = async (updatedSettings: any) => {
    try {
      const response = await fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedSettings),
      })
      const result = await response.json()
      mutate() // Revalidate after update
      return result
    } catch (error) {
      throw new Error('Failed to update settings')
    }
  }

  return {
    settings: data?.data,
    isLoading,
    isError: !!error,
    error: error?.message,
    updateSettings,
    mutate,
  }
}
