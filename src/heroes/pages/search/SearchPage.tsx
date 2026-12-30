import CustomJumbotron from "@/components/custom/CustomJumbotron"
import HeroStats from "@/heroes/components/HeroStats"
import SearchControls from "./ui/SearchControls"
import CustomBreadcrumbs from "@/components/custom/CustomBreadcrumbs"
import { useSearchParams } from "react-router"
import useHeroSearch from "@/heroes/hooks/useHeroSearch"
import HeroGrid from "@/heroes/components/HeroGrid"


const SearchPage = () => {

  // useSearchParams (react router para query parameters)
      const [searchParams ] = useSearchParams()

  //Atrapar searchParam de la URL

    const name = searchParams.get("name") || "";

  // Consumir datos de API con useQuery de Tanstack 
    //CONSUMO 1: Data de la búsqueda de héroes (a través de customHook useHeroSearch )

    const {data:heroesSearch = []} = useHeroSearch(name)

  return (
    <>
        {/* Header */}
          <CustomJumbotron
            title="Búsqueda de Superheroes"
            description="Descubre, explora y administra tus superheroes y villanos favoritos"
          />
          
        {/* BreadCrumb */}
          <CustomBreadcrumbs
            currentPage="Búsqueda de Superheroes"
            breadcrumbs={
              [
                {label:"Home1", to:"/"},
                {label:"Home2", to:"/"},
                {label:"Home3", to:"/"}
              ]
            }
          />          

        {/* Stats Dashboard */}
          <HeroStats/>

        {/* Advanced Filters and Search Controls */}
          <SearchControls/>

        {/* Result of the Search */}

        <HeroGrid heroesArray={heroesSearch}/>

    </>
  )
}

export default SearchPage
