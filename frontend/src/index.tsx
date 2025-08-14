import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './components/App'
import { Provider } from 'mobx-react'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import { useMediaQuery } from '@mui/material'

import { HistoryRouter } from "./utils/HistoryRouter"
import { myHistory } from "./utils/history"

// Service worker pwa
import * as serviceWorkerRegistration from './serviceWorkerRegistration'

import { SnackbarProvider } from 'notistack'

// Хранилища
import CommonStore from './stores/CommonStore'
import RouteStore from './stores/RouteStore'

/**
 * Stores
 */
const stores = {
  CommonStore,
  RouteStore
}

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
)

declare module '@mui/material/styles' {
  interface BreakpointOverrides {
    xs: false;  // xs, extra - small: 0px
    sm: false;  // sm, small: 600px
    md: false;  // md, medium: 900px
    lg: false;  // lg, large: 1200px
    xl: false;  // xl, extra - large: 1536px

    // FIXME: Установить новые значения
    zero: true; // 0 - smd            null    0
    smd: true;  // Small device       smd     small device
    mdd: true;  // Medium device      mdd     medium device
    lgd: true;  // Large device       lgd     large device
    pad: true;  // Pad                pad     pad  
    //                    smlt    small laptop
    lts: true;  // Laptop standart    mdlt    medium laptop
    ltl: true;  // Laptop large       mdlt    large laptop
    fork: true; // 4K                 four    4K
  }
}

// Размеры экранов
// const theme = useTheme()
// const zero = useMediaQuery(theme.breakpoints.down('zero'))
// const smd = useMediaQuery(theme.breakpoints.down('smd'))
// const mdd = useMediaQuery(theme.breakpoints.down('mdd'))
// const lgd = useMediaQuery(theme.breakpoints.down('lgd'))
// const pad = useMediaQuery(theme.breakpoints.down('pad'))
// const lts = useMediaQuery(theme.breakpoints.down('lts'))
// const ltl = useMediaQuery(theme.breakpoints.down('ltl'))
// const fork = useMediaQuery(theme.breakpoints.down('fork'))

// Цвет кнопки по умолчанию
// COLOR_BUTTON: string = '#fdb1a2'
// Цвет кнопки по умолчанию 2
// COLOR_BUTTON2: string = 'rgb(253, 177, 162,.6)'
// Цвет кнопки по умолчанию при наведении
// COLOR_BUTTON_HOVER: string = 'rgba(44,44,44,.4)'

// Определение стандартной темы MUI + свои изменения
const ONE_PIXEL = 1
const theme = createTheme({
  breakpoints: {
    values: {
      zero: 0,
      smd: 320 + ONE_PIXEL,
      mdd: 375 + ONE_PIXEL,
      lgd: 425 + ONE_PIXEL,
      pad: 768 + ONE_PIXEL,
      lts: 1024 + ONE_PIXEL,
      ltl: 1440 + ONE_PIXEL,
      fork: 2560 + ONE_PIXEL,
    },
  },

  palette: {
    primary: {
      main: 'rgba(44, 44, 44)',
      light: 'rgba(80,80,80)',
      dark: '#2B2A28',
      // contrastText: '#2C2C2C',
    },
    secondary: {
      light: '#f5b2a4',
      main: '#fdb1a2',
      dark: '#fca897',
    },
    background: {
      default: '#fff',
      paper: '#F8F8F8'
    }
  },

  typography: {
    // fontFamily: 'Mulish, sans-serif',
    fontFamily: 'Open Sans, sans-serif',
  },

  
    
  
})

// Все провайдеры подключаются тут.
root.render(
  // <React.StrictMode >
  <HistoryRouter history={myHistory}>
    < Provider {...stores} >
      <ThemeProvider theme={theme}>
        <SnackbarProvider maxSnack={4}>
          <App />
        </SnackbarProvider>
      </ThemeProvider>
    </Provider >
  </HistoryRouter>
  // </React.StrictMode> 
)

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: https://cra.link/PWA
serviceWorkerRegistration.register()
