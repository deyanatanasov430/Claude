import { RouterProvider } from 'react-router-dom'
import { appRouter } from '../routes/router'

export const AppRouterProvider = () => <RouterProvider router={appRouter} />
