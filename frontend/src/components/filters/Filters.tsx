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
    Accordion,
    AccordionSummary,
    AccordionDetails,
    AccordionActions,
    Button,
    Drawer,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Divider
} from '@mui/material'

// Иконки
import {
    ShoppingCart,
    ExpandMore as ExpandMoreIcon,
    MoveToInbox as InboxIcon,
    Mail as MailIcon
} from '@mui/icons-material'

// Модели
import RouteModel from '../../models/RouteModel'

// Хранилища
import CommonStore from '../../stores/CommonStore'

// Компоненты
import { NavLink } from 'react-router-dom'

export interface FiltersProps extends React.HTMLAttributes<HTMLDivElement> {

}

interface Styles {
    [key: string]: SxProps<Theme>
}



const Filters = ({ }: FiltersProps) => {
    const { drawerFiltersVisibleFlag, toggleFiltersDrawer } = CommonStore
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

    const DrawerList = (
        <Box sx={{ width: 250 }} role="presentation" >
            <List>
                {['Inbox', 'Starred', 'Send email', 'Drafts'].map((text, index) => (
                    <ListItem key={text} disablePadding>
                        <ListItemButton>
                            <ListItemIcon>
                                {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
                            </ListItemIcon>
                            <ListItemText primary={text} />
                        </ListItemButton>
                    </ListItem>
                ))}
            </List>
            <Divider />
            <List>
                {['All mail', 'Trash', 'Spam'].map((text, index) => (
                    <ListItem key={text} disablePadding>
                        <ListItemButton>
                            <ListItemIcon>
                                {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
                            </ListItemIcon>
                            <ListItemText primary={text} />
                        </ListItemButton>
                    </ListItem>
                ))}
            </List>
        </Box>
    );

    return (
        <Drawer open={drawerFiltersVisibleFlag} onClose={() => toggleFiltersDrawer(false)}>
            {DrawerList}
        </Drawer>
    )
}

export default observer(Filters)