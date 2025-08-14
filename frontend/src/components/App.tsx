import React, { useEffect, useRef, useState } from 'react'
import { Route, Routes } from 'react-router'
import { BrowserRouter as Router } from 'react-router-dom'
import { observer } from 'mobx-react'
import Header from './header/Header'
import Footer from './footer/Footer'

import './App.css'
import { Box, useMediaQuery } from '@mui/material'
import { useTheme } from '@mui/material/styles'

import RouteStore from '../stores/RouteStore'
import CommonStore from '../stores/CommonStore'
import ScrollToTop from './scrolltotop/ScrollToTop'
import CookieDialog from './cookieDialog/CookieDialog'
import DrawerMenu from './drawerMenu/DrawerMenu'
import UserStore from '../stores/UserStore'
import Modal from './modal/Modal'
import NotFound from './pages/notfound/NotFound'
import Filters from './filters/Filters'
import EditProductMenu from './editProductMenu/EditProductMenu'

function App() {
  const { routes } = RouteStore
  const { HEADER_HEIGHT, cookieVisible, title } = CommonStore
  const { check } = UserStore

  const theme = useTheme()
  const zero = useMediaQuery(theme.breakpoints.down('zero'))
  const smd = useMediaQuery(theme.breakpoints.down('smd'))
  const mdd = useMediaQuery(theme.breakpoints.down('mdd'))
  const lgd = useMediaQuery(theme.breakpoints.down('lgd'))
  const pad = useMediaQuery(theme.breakpoints.down('pad'))
  const lts = useMediaQuery(theme.breakpoints.down('lts'))
  const ltl = useMediaQuery(theme.breakpoints.down('ltl'))
  const fork = useMediaQuery(theme.breakpoints.down('fork'))

  useEffect(() => {
    check()

    const handlerMissYou = () => {
      if (document.hidden)
        document.title = 'Ты вернёшься?'
      else {
        let modifiedTitle = title.charAt(0).toUpperCase() + title.slice(1)
        document.title = modifiedTitle
      }
    }
    document.addEventListener("visibilitychange", handlerMissYou)
    return () => document.removeEventListener("visibilitychange", handlerMissYou)
  }, [check, title])

  return (
    < >
      <Header />

      <Box sx={{
        // marginTop: (zero || smd || mdd || lgd || pad) ? HEADER_HEIGHT.small : HEADER_HEIGHT.high
        marginTop: {
          zero: HEADER_HEIGHT.small,
          smd: HEADER_HEIGHT.small,
          mdd: HEADER_HEIGHT.small,
          lgd: HEADER_HEIGHT.small,
          pad: HEADER_HEIGHT.high,
          lts: HEADER_HEIGHT.high,
          ltl: HEADER_HEIGHT.high,
          fork: HEADER_HEIGHT.high,
        }
      }} />
      <main className='content'>
        <Routes>
          {routes.map(item =>
            // item.visible ? 
            <Route path={item.path} element={<item.Component />} key={item.name}></Route>
            //  : ''
          )}
          {/* <Route path={'*'} element={<NotFound />}></Route> */}
        </Routes>
      </main>
      {/* <TabScrollButton direction={'left'} onClick={handlerClick} orientation={'vertical'} /> */}

      <ScrollToTop showBelow={90} />
      {cookieVisible && <CookieDialog />}
      {(smd || mdd || lgd || pad) && <DrawerMenu />}
      <Filters />
      <Modal />
      <Footer />
    </>
  )
}

export default observer(App)
