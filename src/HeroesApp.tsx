import { RouterProvider } from "react-router/dom";
import { appRouter } from "./router/app.router";
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'

import {
  QueryClient,
  QueryClientProvider
} from '@tanstack/react-query'
import { FavoriteHeroProvider } from "./heroes/context/FavoriteHeroContext";


// Create a client

const queryClient = new QueryClient()

const HeroesApp = () => {
  return (
    // Provide the client to your App

    <QueryClientProvider client={queryClient}>
      <FavoriteHeroProvider>
        <RouterProvider router={appRouter} />

        <ReactQueryDevtools initialIsOpen={false} />
      </FavoriteHeroProvider>
    </QueryClientProvider>
  )
}

export default HeroesApp
