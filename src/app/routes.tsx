import { createBrowserRouter,Navigate } from 'react-router-dom';
import Root from './Root';
import Home from './pages/Home';
import AppPage from './pages/App';
import About from './pages/About';
import Support from './pages/Support';
import Contact from './pages/Contact';
import Legal from './pages/Legal';
export const router=createBrowserRouter([{element:<Root/>,children:[{path:'/',element:<Home/>},{path:'/app',element:<AppPage/>},{path:'/about',element:<About/>},{path:'/support',element:<Support/>},{path:'/contact',element:<Contact/>},{path:'/feedback',element:<Navigate to="/contact" replace/>},{path:'/privacy',element:<Legal type="privacy"/>},{path:'/terms',element:<Legal type="terms"/>},{path:'*',element:<Navigate to="/" replace/>}]}],{basename:import.meta.env.BASE_URL});
