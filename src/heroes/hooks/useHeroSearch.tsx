import { useQuery } from "@tanstack/react-query"
import { searchHeroesAction } from "../actions/search-heroes.actions"


const useHeroSearch = (name: string) => {

  return useQuery(
    {
      queryKey:['search-information',{name}],
      queryFn: ()=> searchHeroesAction({name}),
      staleTime: 1000*60*5, //  5 minutos

    }
  )


}

export default useHeroSearch
