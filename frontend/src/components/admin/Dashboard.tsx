//React
import React, {
  useState,
  useEffect
} from 'react'

import { observer } from 'mobx-react'

//@‌MUI
import {
  Box,
  Container,
  SxProps,
  Theme,
  useTheme,
  useMediaQuery,
  AppBar,
  Tabs,
  Tab,
  Zoom,
  Fab
} from '@mui/material'

// Иконки
import {
  ShoppingCart
} from '@mui/icons-material'

// Модели
import RouteModel from '../../models/RouteModel'

// Хранилища
import CommonStore from '../../stores/CommonStore'

// Компоненты
import { NavLink } from 'react-router-dom'
import ProductList from './ProductList'
import Metrics from './Metrics'
import Feedback from './Feedback'

//Разное
import adminpanelImage from '../../images/adminpanel.png'


export interface DashboardProps extends React.HTMLAttributes<HTMLDivElement> {

}

interface Styles {
  [key: string]: SxProps<Theme>
}

interface TabPanelProps {
  children?: React.ReactNode
  index: number
  value: number
}

function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{}}>{children}</Box>}
    </div>
  )
}

function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  }
}

const Dashboard = ({ }: DashboardProps) => {
  const { basename } = CommonStore

  // Размеры экранов
  const theme = useTheme()
  const zero = useMediaQuery(theme.breakpoints.down('zero'))  // 0 - smd
  const smd = useMediaQuery(theme.breakpoints.down('smd'))    // Small device
  const mdd = useMediaQuery(theme.breakpoints.down('mdd'))    // Medium device
  const lgd = useMediaQuery(theme.breakpoints.down('lgd'))    // Large device
  const pad = useMediaQuery(theme.breakpoints.down('pad'))    // Pad
  const lts = useMediaQuery(theme.breakpoints.down('lts'))    // Laptop standart
  const ltl = useMediaQuery(theme.breakpoints.down('ltl'))    // Laptop large
  const fork = useMediaQuery(theme.breakpoints.down('fork'))  // 4K

  useEffect(() => {
    
  }, [])

  const styles: Styles = {
    root: {},
  }


  const [value, setValue] = React.useState(0)

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue)
  };

  return (
    <Container sx={styles.root} maxWidth='ltl'>
      <img src={adminpanelImage} alt="admin panel" style={{ width: '100px' }} />
      <Box sx={{ width: '100%' }}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
            <Tab label="База товаров" {...a11yProps(0)} />
            <Tab label="Метрики" {...a11yProps(1)} />
            <Tab label="Обратная связь" {...a11yProps(2)} />
          </Tabs>
        </Box>

        {tabs.map((item, index) => (
          <CustomTabPanel key={index} value={value} index={index}>
            {item.component}
          </CustomTabPanel>
        ))}
      </Box>


    </Container>
  )
}

const tabs = [
  { component: <ProductList /> },
  { component: <Metrics /> },
  { component: <Feedback /> },
]

export default observer(Dashboard)