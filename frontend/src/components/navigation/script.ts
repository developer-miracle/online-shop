import $ from 'jquery'
import RouteModel from '../../models/RouteModel'

/**
 * Функция включает анимацию для навигационного меню
 * Линия под активным пунктом меню с плавным переходом при клике по неактивной области
 */
const animate = () => {
    let nav = $('.navmenu_3');
    let line = $('<div />').addClass('line');
    line.appendTo(nav);
    let active = nav.find('.active');
    let pos = 0;
    let wid: number | undefined = 0;
    if (active.length) {
        pos = active.position().left;
        wid = active.innerWidth();

        line.css('left', pos)
        line.css('width', `${wid}`)
    }
    nav.find('a').on('click', function (e) {
        // e.preventDefault();
        if (!$(this).hasClass('active') && !nav.hasClass('animate')) {
            nav.addClass('animate');
            let _this = $(this);
            // nav.find('a').removeClass('active');
            let position = _this.position();
            let width: number | undefined = _this.innerWidth();
            if (position.left >= pos) {
                if (!width) return
                line.animate({
                    width: ((position.left - pos) + width)
                }, 100, function () {
                    line.animate({
                        width: width,
                        left: position.left
                    }, 100, function () {
                        nav.removeClass('animate');
                    });
                    // _this.addClass('active');
                });
            } else {
                if (!wid) return
                line.animate({
                    left: position.left,
                    width: ((pos - position.left) + wid)
                }, 100, function () {
                    line.animate({
                        width: width
                    }, 100, function () {
                        nav.removeClass('animate');
                    });
                    // _this.addClass('active');
                });
            }
            pos = position.left;
            wid = width;
        }
    });
}

/**
 * Переключение видимости линии при клике по ссылкам вне рамках навигационного меню
 *
 * @param {string} route
 * @param {RouteModel[]} routes
 */
const toggleLineVisible = (route: string, routes: RouteModel[]) => {
    let nav = $('.navmenu_3');
    if (routes.find(item => item.visible == true && item.path == route))
        nav.find('div').addClass('line')
    else
        nav.find('div').removeClass('line')

}

export {
    animate,
    toggleLineVisible,
}
