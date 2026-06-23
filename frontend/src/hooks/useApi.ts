import { useQuery, useMutation, useQueryClient, UseQueryOptions } from '@tanstack/react-query'
import api from '@/services/api'

export function useApiQuery<T>(
  key: string[],
  fetcher: () => Promise<T>,
  options?: Omit<UseQueryOptions<T, Error, T, string[]>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: key,
    queryFn: fetcher,
    ...options,
  })
}

export function useApiMutation<T, V>(
  mutationFn: (variables: V) => Promise<T>,
  invalidateKeys?: string[][]
) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn,
    onSuccess: () => {
      if (invalidateKeys) {
        invalidateKeys.forEach((key) => {
          queryClient.invalidateQueries({ queryKey: key })
        })
      }
    },
  })
}
