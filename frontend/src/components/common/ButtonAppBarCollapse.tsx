export { }


// import { withStyles, Theme } from '@mui/material'

// import * as React from 'react'
// import useMediaQuery from '@mui/material/useMediaQuery'
// import { observer } from 'mobx-react'

// // @MUI
// import {
//     Box,
//     Container,
//     IconButton,
//     Menu
// } from '@mui/material'

// // Хранилища
// import CommonStore from '../../stores/CommonStore'

// // Компоненты
// import App from '../App'

// // Иконки
// import MenuIcon from '@mui/icons-material/Menu'


// export interface HeaderProps extends React.HTMLAttributes<HTMLDivElement> {
//     children: any
// }

// const ButtonAppBarCollapse = ({ children }: HeaderProps) => {
//     const { basename } = CommonStore

//     // Размеры экранов
//     const smd = useMediaQuery('(max-width: 320px)');  // Small device
//     const mdd = useMediaQuery('(max-width: 375px)');  // Medium device
//     const lgd = useMediaQuery('(max-width: 425px)');  // Large device
//     const pad = useMediaQuery('(max-width: 768px)'); // Pad
//     const nbs = useMediaQuery('(max-width: 1024px)'); // Notebook standart
//     const nbl = useMediaQuery('(max-width: 1440px)'); // Notebook large
//     const fork = useMediaQuery('(max-width: 2560px)'); // 4K

//     const sm = useMediaQuery('(max-width: 600px)')
//     const md = useMediaQuery('(min-width: 601px) and (max-width: 960px)')
//     const lg = useMediaQuery('(min-width: 961px) and (max-width: 1280px)')
//     const xl = useMediaQuery('(min-width: 1281px) and (max-width: 1920px)')
//     const mt = useMediaQuery('(min-width: 1921px)') // mt - more than (больше чем)

//     const [anchor, setAnchor] = React.useState<Element | ((element: Element) => Element) | null | undefined>(null)

//     const handleMenu = (event: React.MouseEvent) => {
//         setAnchor(event.currentTarget)
//     }
//     const handleClose = () => {
//         setAnchor(null)
//     }

//     return (
//         <Container maxWidth='ltl'>
//             <Box sx={styles.buttonCollapse} display={pad ? 'block' : 'none'}>
//                 <IconButton
//                     onClick={handleMenu}
//                     edge='start'
//                     color='inherit'
//                     aria-label='menu'
//                     sx={styles.menuIcon}
//                 >
//                     <MenuIcon />
//                 </IconButton>
//                 <Menu
//                     id="menu-appbar"
//                     anchorEl={anchor}
//                     anchorOrigin={{
//                         vertical: "top",
//                         horizontal: "right"
//                     }}
//                     transformOrigin={{
//                         vertical: "top",
//                         horizontal: "right"
//                     }}
//                     open={pad}
//                     onClose={handleClose}
//                 >
//                     {children}
//                 </Menu>
//             </Box>
//         </Container>
//     )
// }

// export default observer(ButtonAppBarCollapse)
// const styles = {
//     buttonCollapse: {
//         sm: {
//             display: 'none'
//         },
//         margin: '10px',
//         boxShadow: 'none'
//     },
//     menuIcon: {
//         // '&:hover': {
//         //     backgroundColor: 'rgba(0,181,140,0.6)',
//         // },
//         backgroundColor: 'rgba(3,155,230,.6)',
//         color: 'white',

//     }
// }
// // const styles = (theme: Theme) => ({
// //     buttonCollapse: {
// //         [theme.breakpoints.up('sm')]: {
// //             display: 'none'
// //         },
// //         margin: '10px',
// //         boxShadow: 'none'
// //     },
// //     menuIcon: {
// //         // '&:hover': {
// //         //     backgroundColor: 'rgba(0,181,140,0.6)',
// //         // },
// //         backgroundColor: 'rgba(3,155,230,.6)',
// //         color: 'white',

// //     }
// // })