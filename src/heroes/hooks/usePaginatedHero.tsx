import { useQuery}  from '@tanstack/react-query'
import { getHeroesByPageAction } from '../actions/get-heroes-by-page.action'

const usePaginatedHero = (page:string, limit: string, category: string="all") => {

      return useQuery(
        {
          queryKey:['heroes', {page, limit, category} ],
          queryFn: ()=> getHeroesByPageAction(Number(page), Number(limit), category),
          staleTime: 1000 * 60 * 5 //5 minutos
        })

   
}

export default usePaginatedHero
