import { useQuery}  from '@tanstack/react-query'
import { getHeroesByPageAction } from '../actions/get-heroes-by-page.action'

const usePaginatedHero = (page:string, limit: string) => {

      return useQuery(
        {
          queryKey:['heroes', {page, limit} ],
          queryFn: ()=> getHeroesByPageAction(Number(page), Number(limit)),
          staleTime: 1000 * 60 * 5 //5 minutos
        })

   
}

export default usePaginatedHero
