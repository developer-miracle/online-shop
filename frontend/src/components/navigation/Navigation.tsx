// React
import React, {
    useState,
    useEffect
} from 'react'

// @MUI
import {
    Box,
    SxProps,
    Tab,
    Tabs,
    Theme,
} from '@mui/material'

import { NavLink } from 'react-router-dom'
import RouteStore from '../../stores/RouteStore'
// import { animate, toggleLineVisible } from './script'
import { useLocation } from 'react-router-dom'

import './Navigation.css'

interface NavigationProps extends React.HTMLAttributes<HTMLDivElement> {

}

const Navigation = ({ }: NavigationProps) => {
    const { routes } = RouteStore
    const location = useLocation()

    const visibleRoutes = routes.filter(route => route.visible);
    const [value, setValue] = React.useState(() => {
        const idx = visibleRoutes.findIndex(route => route.path === location.pathname);
        return idx === -1 ? false : idx;
    });

    useEffect(() => {
        // Подключение скрипта с анимацией nav
        // animate()
        const idx = visibleRoutes.findIndex(route => route.path === location.pathname);
        setValue(idx === -1 ? false : idx);
        return () => {
        }
    }, [location.pathname, routes, visibleRoutes])

    useEffect(() => {
        // toggleLineVisible(location.pathname, routes)

        return () => {
        }
    }, [location])

    function samePageLinkNavigation(
        event: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
    ) {
        if (
            event.defaultPrevented ||
            event.button !== 0 || // ignore everything but left-click
            event.metaKey ||
            event.ctrlKey ||
            event.altKey ||
            event.shiftKey
        ) {
            return false;
        }
        return true;
    }

    interface LinkTabProps {
        label?: string;
        href: string;
        selected?: boolean;
    }

    function LinkTab(props: LinkTabProps) {
        return (
            <Tab
                component={NavLink} // наследуем поведение NavLink
                to={props.href} // передаем href в NavLink
                key={props.label} // передаем key в NavLink
                draggable="false" // передаем draggable в NavLink
                aria-current={props.selected && 'page'} // передаем aria-current в NavLink
                {...props} // передаем остальные пропсы в NavLink
            />
        )
    }

    const handleChange = (event: React.SyntheticEvent, newValue: number) => {
        // event.type can be equal to focus with selectionFollowsFocus.
        if (
            event.type !== 'click' ||
            (event.type === 'click' &&
                samePageLinkNavigation(
                    event as React.MouseEvent<HTMLAnchorElement, MouseEvent>,
                ))
        ) {
            setValue(newValue);
        }
    };

    return (
        <nav className="navmenu">
            <Tabs
                value={value}
                onChange={handleChange}
                aria-label="nav tabs example"
                role="navigation"
                textColor="secondary"
                indicatorColor="secondary"
            >
                {routes.map((item, index) =>
                    item.visible &&
                    <LinkTab label={item.name} href={item.path} key={item.name} />
                )}

            </Tabs>
        </nav>
    )
}

export default Navigation

interface Styles {
    [key: string]: SxProps<Theme>
}

const styles: Styles = {
    root: {

    },
}

// Вариант оптимизированный. Работает с ошибкой

// import React, { useEffect, useState } from 'react';
// import { Tab, Tabs, SxProps, Theme } from '@mui/material';
// import { NavLink, useLocation } from 'react-router-dom';
// import RouteStore from '../../stores/RouteStore';
// import './Navigation.css';

// interface NavigationProps extends React.HTMLAttributes<HTMLDivElement> { }

// const Navigation: React.FC<NavigationProps> = () => {
//     const { routes } = RouteStore;
//     const location = useLocation();
//     const [value, setValue] = useState(() => {
//         // Выставляем активную вкладку по текущему пути
//         const idx = routes.findIndex(route => route.path === location.pathname);
//         return idx === -1 ? 0 : idx;
//     });

//     useEffect(() => {
//         // При изменении маршрута обновляем активную вкладку
//         const idx = routes.findIndex(route => route.path === location.pathname);
//         setValue(idx === -1 ? 0 : idx);
//     }, [location, routes]);

//     const handleChange = (_: React.SyntheticEvent, newValue: number) => {
//         setValue(newValue);
//     };

//     return (
//         <nav className="navmenu_3">
//             <Tabs
//                 value={value}
//                 onChange={handleChange}
//                 aria-label="nav tabs example"
//                 role="navigation"
//             >
//                 {routes.filter(item => item.visible).map((item, index) => (
//                     <Tab
//                         key={item.name}
//                         label={item.name}
//                         component={NavLink}
//                         to={item.path}
//                         draggable={false}
//                         aria-current={value === index ? 'page' : undefined}
//                     />
//                 ))}
//             </Tabs>
//         </nav>
//     );
// };

// export default Navigation;

// // Стили оставлены для будущего использования
// interface Styles {
//     [key: string]: SxProps<Theme>;
// }

// const styles: Styles = {
//     root: {},
// };