const template = document.createElement('template')
template.innerHTML = `
      <link rel="stylesheet" href="/cms-task/public/css/output.css">
     
 <aside id="sidebar"
            class="shrink-0 sidebar fixed top-[57px] lg:top-0 right-0 z-9999 flex h-screen w-[290px] flex-col overflow-y-auto border-l border-gray-200 bg-white px-5  lg:static lg:-translate-x-[289px] dark:border-gray-800 dark:bg-gray-900 showSidebar">

            <!-- SIDEBAR HEADER -->
            <div class="sidebar-header hidden lg:flex items-center gap-2 lg:pt-8 lg:pb-7 justify-between">
                <a href="index.html" class="flex gap-1">
                    <img src="/cms-task/public/images/svg/logo-icon.svg" alt="Logo">
                    <span class="logo text-xl font-MorabbaBold text-gray-900 dark:text-gray-100">
                        پنل مدیریت
                    </span>
                </a>
            </div>
            <!-- SIDEBAR HEADER -->

            <div class="no-scrollbar flex flex-col gap-2 overflow-y-auto duration-300 ease-linear">
                <span class="menu-group-title text-lg font-DanaMedium text-gray-300">منو</span>
                <ul class=" flex flex-col gap-2">

                    <li id="menu_item" data-section="index" class="py-1.5 text-gray-500 dark:text-gray-400">
                        <a href="/cms-task/index.html" class="flex gap-1 items-center font-MorabbaMedium ">
                            <svg class="size-5 ">
                                <use href="/cms-task/public/images/svg/svg_icons.svg#overview"></use>
                            </svg>
                            نمای کلی
                        </a>
                    </li>
                    <li id="menu_item" data-section="userprofile" class="py-1.5 text-gray-500 dark:text-gray-400 ">
                        <a href="/cms-task/public/userprofile.html" class="flex gap-1 items-center font-MorabbaMedium ">
                            <svg class="size-5 ">
                                <use href="/cms-task/public/images/svg/svg_icons.svg#user"></use>
                            </svg>
                            پروفایل کاربر
                        </a>
                    </li>
                    <li id="menu_item" data-section="product" class="py-1.5 text-gray-500 dark:text-gray-400">
                        <a href="/cms-task/public/product.html" class="flex gap-1 items-center font-MorabbaMedium">
                            <svg class="size-5 ">
                                <use href="/cms-task/public/images/svg/svg_icons.svg#product"></use>
                            </svg>
                            محصولات
                        </a>
                    </li>
                    <li id="menu_item" data-section="comment" class="py-1.5 text-gray-500 dark:text-gray-400">
                        <a href="/cms-task/public/comment.html" class="flex gap-1 items-center font-MorabbaMedium ">
                            <svg class="size-5 ">
                                <use href="/cms-task/public/images/svg/svg_icons.svg#comment"></use>
                            </svg>
                            کامنت ها
                        </a>
                    </li>
                    <li id="menu_item" data-section="discount" class="py-1.5 text-gray-500 dark:text-gray-400">
                        <a href="/cms-task/public/discount.html" class="flex gap-1 items-center font-MorabbaMedium ">
                            <svg class="size-5 ">
                                <use href="/cms-task/public/images/svg/svg_icons.svg#discount"></use>
                            </svg>
                            کدهای تخفیف
                        </a>
                    </li>

                </ul>
            </div>
        </aside>
 
`;

let sidebar
class Sidebar extends HTMLElement {

    constructor() {
        super()

        this.attachShadow({ mode: 'open' })
        this.shadowRoot.appendChild(template.content.cloneNode(true))

    }


    connectedCallback() {

        // navbarProfileElem = this.shadowRoot.querySelector('.main-header__profile')

        sidebar = this.shadowRoot.querySelector('.sidebar')
        const menuItems = this.shadowRoot.querySelectorAll('#menu_item')

        //add class Ative to item asider
        let url = new URL(window.location.href);
        let fileName = url.pathname.split('/').pop(); // index.html
        let nameWithoutExt = fileName.split('.')[0]; // index

        menuItems.forEach(menuItem => {
            menuItem.classList.remove('menu_item-active')
            let sectionClass = menuItem.getAttribute("data-section");
            nameWithoutExt === sectionClass ? menuItem.classList.add('menu_item-active') : ''
        })

        // return sidebar
    }
}

export { Sidebar, sidebar }
