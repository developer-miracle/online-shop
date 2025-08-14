export { }

// import * as React from 'react'
// import { observer } from 'mobx-react'
// import useMediaQuery from '@mui/material/useMediaQuery'

// // @MUI
// import {
//     Accordion,
//     AccordionDetails,
//     AccordionSummary,
//     Box,
//     ClickAwayListener,
//     Collapse,
//     Container,
//     List,
//     ListItem,
//     ListItemText,
//     MenuItem
// } from '@mui/material'

// // Иконки
// import {
//     ExpandLess,
//     ExpandMore,
//     ShoppingCart
// } from '@mui/icons-material'

// // Модели
// import RouteModel from '../../models/RouteModel'

// // Хранилища
// import CommonStore from '../../stores/CommonStore'

// // Компоненты
// import ButtonAppBarCollapse from './ButtonAppBarCollapse'
// import { NavLink } from 'react-router-dom'
// import CategoryModel from '../../models/CategoryModel'

// // Размеры экранов
// const smd = useMediaQuery('(max-width: 320px)');  // Small device
// const mdd = useMediaQuery('(max-width: 375px)');  // Medium device
// const lgd = useMediaQuery('(max-width: 425px)');  // Large device
// const pad = useMediaQuery('(max-width: 768px)'); // Pad
// const nbs = useMediaQuery('(max-width: 1024px)'); // Notebook standart
// const nbl = useMediaQuery('(max-width: 1440px)'); // Notebook large
// const fork = useMediaQuery('(max-width: 2560px)'); // 4K

// export interface HeaderProps extends React.HTMLAttributes<HTMLDivElement> {
//     routes: RouteModel[]
// }

// const AppBarCollapse = ({ routes }: HeaderProps) => {
//     const { basename } = CommonStore

//     return (
//         // <Box>
//         <Container sx={styles.root} maxWidth='xl'>
//             {/* <Box sx={styles.root}> */}
//             {/* экземпляр мобильного меню */}
//             <ButtonAppBarCollapse>
//                 {
//                     // передача значения компоненту-потомку ButtonAppBarCollapse,
//                     // которое будет им автоматически получено
//                     // в стандартный внешний параметр children -
//                     // - представление списка пунктов меню
//                     routes.map(route => {
//                         if (route.visible) {
//                             if (route.name.includes('торты')) {
//                                 return <Accordion>
//                                     <AccordionSummary
//                                         expandIcon={<ExpandMore />}
//                                         aria-controls="panel1a-content"
//                                         id="panel1a-header"
//                                     >
//                                         <Box sx={styles.heading}>{route.name.toUpperCase()}</Box>
//                                     </AccordionSummary>
//                                     <AccordionDetails>
//                                         <Box sx={styles.AccordionDetailsContainer}>
//                                             {categories.map((category: CategoryModel) => {
//                                                 return <div
//                                                     key={category.id}
//                                                     className={styles.nestedMobile + ((catId[0] === category.id) ? ' ' + styles.nestedActiveMobile : '')}
//                                                     onClick={(e) => {
//                                                         this.handleClickItemList(e, category.id)
//                                                     }}
//                                                 >
//                                                     {category.name.toUpperCase()}
//                                                 </div>
//                                             })}
//                                             <div
//                                                 id='allCakes'
//                                                 className={styles.nestedMobile + ' ' + styles.nestedAllItemsMobile + ((catId.length === 0 && window.location.pathname.includes('/items')) ? ' ' + styles.nestedAllActiveMobile : '')}
//                                                 onClick={(e) => {
//                                                     this.handleClickAllItemList(e)
//                                                 }}
//                                             >
//                                                 {'Все торты'.toUpperCase()}
//                                             </div>
//                                         </Box>
//                                     </AccordionDetails>
//                                 </Accordion>
//                             }
//                             if (route.name.includes('корзина')) {
//                                 return <Box
//                                     key={route.path}
//                                     onClick={this.handleCartIconClick} sx={styles.buttonBarItem} style={{ display: this.injected.userStore.user ? 'flex' : 'none' }}>
//                                     <ShoppingCart
//                                     /> <Box sx={styles.shoppingCart}>{this.injected.cartStore.cartItemsCount} ({this.injected.cartStore.cartItemsTotalPrice}) грн.</Box>
//                                 </Box>
//                             } else {
//                                 if (!/^Dashboard[A-z]+$/.test(route.name)) {
//                                     return <MenuItem key={route.path}>
//                                         <NavLink
//                                             key={route.path}
//                                             to={route.path}
//                                             className={styles.mobileButtonBarItem}
//                                             activeClassName={styles.mobileButtonBarItemActive}
//                                             exact>
//                                             {route.name}
//                                         </NavLink>
//                                     </MenuItem>
//                                 } else {
//                                     return ''
//                                 }
//                             }
//                         } else {
//                             return ''
//                         }
//                     })}
//             </ButtonAppBarCollapse>
//             {/* настольное меню */}
//             <Box sx={styles.buttonBar} id="appbar-collapse">
//                 {routes.map(route => {
//                     if (route.visible) {
//                         if (route.name.includes('торты')) {
//                             return <ClickAwayListener
//                                 mouseEvent="onMouseDown"
//                                 touchEvent="onTouchStart"
//                                 onClickAway={this.handleClickAway}>
//                                 <List
//                                     key={route.path}>
//                                     <ListItem
//                                         className={this.state.openStateMenu ? styles.listItemActive : styles.listItem}
//                                         button onClick={this.handleClick}>
//                                         <div>
//                                             {route.name.toUpperCase()}
//                                         </div>
//                                         {this.state.openStateMenu ? <ExpandLess /> : <ExpandMore />}
//                                     </ListItem>
//                                     <Collapse in={this.state.openStateMenu} timeout="auto" unmountOnExit>

//                                         <List component="div" disablePadding>
//                                             {categories.map((category: CategoryModel) => {
//                                                 return <ListItem
//                                                     key={category.id}
//                                                     button
//                                                     className={styles.nested + ((catId[0] === category.id && window.location.pathname.includes('/items')) ? ' ' + styles.nestedActive : '')}
//                                                     onClick={(e) => {
//                                                         this.handleClickItemList(e, category.id)
//                                                     }}
//                                                 >
//                                                     <ListItemText primary={
//                                                         category.name.toUpperCase()
//                                                     } />
//                                                 </ListItem>
//                                             })}
//                                             {/*Кнопка отображания всех товаров сразу*/}
//                                             <ListItem
//                                                 button
//                                                 className={styles.nested + ' ' + styles.nestedAllItems + ((catId.length === 0 && window.location.pathname.includes('/items')) ? ' ' + styles.nestedAllActive : '')}
//                                                 onClick={(e) => {
//                                                     this.handleClickAllItemList(e)
//                                                 }}
//                                                 id='allCakes'
//                                             >
//                                                 <ListItemText primary={
//                                                     'Все торты'.toUpperCase()
//                                                 } />
//                                             </ListItem>
//                                         </List>
//                                     </Collapse>
//                                 </List>
//                             </ClickAwayListener>

//                         } else if (route.name.includes('корзина')) {
//                             return (
//                                 <div
//                                     key={route.path}
//                                     onClick={this.handleCartIconClick}
//                                     className={styles.buttonBarItem}
//                                 // style={{display: this.injected.userStore.user ? 'flex' : 'none' }}
//                                 >
//                                     <ShoppingCart />
//                                     <Box sx={styles.shoppingCart}>
//                                         {this.injected.cartStore.cartItemsCount} ({this.injected.cartStore.cartItemsTotalPrice}) грн.
//                                     </Box>
//                                 </div>)
//                         } else if (!/^Dashboard[A-z]+$/.test(route.name)) {
//                             return <NavLink

//                                 key={route.path}
//                                 to={route.path}
//                                 // можно указать в двойных кавычках имя
//                                 // класса стиля, описанного в css
//                                 className={styles.buttonBarItem}
//                                 // , а в данном случае создается экранирование
//                                 // фигурными скобками, и внутри него
//                                 // указывается имя класса стиля,
//                                 // определенного в константе styles
//                                 activeClassName={styles.buttonBarItemActive}
//                                 exact>
//                                 {route.name.toUpperCase()}
//                             </NavLink>
//                         } else {
//                             return ''
//                         }
//                     } else {
//                         return ''
//                     }
//                 }
//                 )}
//             </Box>
//             {/* </Box> */}
//         </Container>
//     )
// }

// export default observer(AppBarCollapse)

// const styles = {
//     root: {

//         display: 'flex',
//         flexDirection: 'column',
//         // position: "absolute",
//         // right: 0,
//     },
//     buttonBar: {
//         // если ширина экрана - мобильная или меньше
//         // скрываем настольную версию пунктов меню навигации и аутентификации
//         display: pad ? 'none' : 'flex',

//         // margin: "10px",
//         paddingLeft: "16px",
//         right: "10px",
//         position: "relative",
//         width: "100%",
//         background: "transparent",
//         // display: 'flex',
//         flexDirection: 'row',
//         height: '60px',
//     },
//     buttonBarItem: {
//         display: 'flex',
//         '&:hover': {
//             color: '#039be6',
//         },
//         webkitTransition: 'background-color .3s',
//         transition: 'background-color .3s',
//         fontSize: '1rem',
//         color: '#a6a6a6',
//         padding: '0 15px 0 0',
//         cursor: 'pointer',
//         textDecoration: 'none',
//         alignSelf: 'center',
//         lineHeight: '23px',
//     },
//     buttonBarItemActive: {

//         backgroundColor: '#fff',
//         color: '#424242',
//         alignSelf: 'center',
//         lineHeight: '23px',
//     },
//     mobileButtonBarItem: {
//         cursor: 'pointer',
//         color: '#a6a6a6',
//         textDecoration: 'none',
//         textTransform: 'uppercase',
//         // fontFamily: "'Comfortaa', cursive",

//     },
//     mobileButtonBarItemActive: {
//         cursor: 'pointer',
//         color: '#a6a6a6',
//         textTransform: 'uppercase',
//         // fontFamily: "'Comfortaa', cursive",
//     },
//     shoppingCart: {
//         // marginRight: '10px',
//         // position: 'absolute',
//         // right: '0',
//         // top: '70px',
//         textAlign: 'center',
//     },
//     nested: {
//         cursor: 'pointer',
//         '& > * > *': {
//             // fontFamily: "'Comfortaa', cursive",
//         },
//         '&:hover': {
//             color: '#039be6',
//             background: '#fff',
//         },
//         // opacity: '.96',
//         flexDirection: 'column',
//         background: '#fff',
//         color: '#a6a6a6',
//     },
//     nestedActive: {
//         cursor: 'pointer',
//         '& > * > *': {
//             // fontFamily: "'Comfortaa', cursive",
//         },
//         '&:hover': {
//             color: '#039be6',
//             background: '#fff',
//         },
//         // opacity: '.96',
//         flexDirection: 'column',
//         background: '#fff',
//         color: '#424242',
//     },
//     nestedMobile: {
//         cursor: 'pointer',
//         textTransform: 'uppercase',
//         // fontFamily: "'Comfortaa', cursive",
//         '& > * > *': {
//             // fontFamily: "'Comfortaa', cursive",
//         },
//         '&:hover': {
//             color: '#039be6',
//             background: '#fff',
//         },
//         // opacity: '.96',
//         flexDirection: 'column',
//         background: '#fff',
//         color: '#a6a6a6',
//     },
//     nestedActiveMobile: {
//         cursor: 'pointer',
//         textTransform: 'uppercase',
//         // fontFamily: "'Comfortaa', cursive",
//         '& > * > *': {
//             // fontFamily: "'Comfortaa', cursive",
//         },
//         '&:hover': {
//             color: '#039be6',
//             background: '#fff',
//         },
//         // opacity: '.96',
//         flexDirection: 'column',
//         background: '#fff',
//         color: '#424242',
//     },
//     nestedAllItems: {
//         cursor: 'pointer',
//         '& > div': {
//             borderBottom: '1px dashed #00a2d0',
//         },
//     },
//     nestedAllItemsMobile: {
//         cursor: 'pointer',
//         '& > div': {
//             borderBottom: '1px dashed #00a2d0',
//         },
//     },
//     listItem: {
//         '&:hover': {
//             color: '#039be6',
//             backgroundColor: '#fff',
//         },
//         justifyContent: 'flex-end',
//         width: '200px',
//         //alignItems: 'baseline',
//         '& > div': {
//             //alignItems: 'center',
//         },
//         paddingTop: '10px',
//         paddingBottom: '10px',
//         color: '#a6a6a6',
//     },
//     listItemActive: {
//         '&:hover': {
//             color: '#039be6',
//             backgroundColor: '#fff',
//         },
//         justifyContent: 'flex-end',
//         width: '200px',
//         background: '#fff',
//         //alignItems: 'baseline',
//         paddingTop: '10px',
//         paddingBottom: '10px',
//         color: '#a6a6a6',
//     },
//     nestedAllActive: {
//         color: '#424242',
//     },
//     nestedAllActiveMobile: {
//         color: '#424242',
//     },
//     heading: {
//         // fontFamily: "'Comfortaa', cursive",
//         // fontSize: theme.typography.pxToRem(15),
//         // fontWeight: theme.typography.fontWeightRegular,
//     },
//     AccordionDetailsContainer: {
//         display: 'flex',
//         flexDirection: 'column',
//     }
// }