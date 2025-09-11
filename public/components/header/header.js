import { sidebar } from '/cms-task/public/components/sidbar/sidebar.js'
import { sampleDataUser, sampleDataProduct } from '/cms-task/public/js/sampledata.js'

const template = document.createElement('template')
template.innerHTML = `

      <link rel="stylesheet" href="/cms-task/public/css/output.css">
            <header id="myheader" class="static h-auto lg:h-[100px] top-0 z-99999 flex  flex-col lg:flex-row border-gray-200 bg-white lg:border-b dark:border-gray-800 dark:bg-gray-900">
                <div class="flex grow flex-col items-center justify-between lg:flex-row lg:px-6">

                    <div
                        class="flex w-full items-center justify-between gap-2 border-b border-gray-200 px-3 py-3 sm:gap-4 lg:py-4 lg:justify-normal lg:border-b-0 lg:px-0 dark:border-gray-800">
                        <div class="hidden lg:block ">
                            <form>
                                <div class="relative">
                                    <span class="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2">
                                        <svg class="fill-gray-500 dark:fill-gray-400" width="20" height="20"
                                            viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path fill-rule="evenodd" clip-rule="evenodd"
                                                d="M3.04175 9.37363C3.04175 5.87693 5.87711 3.04199 9.37508 3.04199C12.8731 3.04199 15.7084 5.87693 15.7084 9.37363C15.7084 12.8703 12.8731 15.7053 9.37508 15.7053C5.87711 15.7053 3.04175 12.8703 3.04175 9.37363ZM9.37508 1.54199C5.04902 1.54199 1.54175 5.04817 1.54175 9.37363C1.54175 13.6991 5.04902 17.2053 9.37508 17.2053C11.2674 17.2053 13.003 16.5344 14.357 15.4176L17.177 18.238C17.4699 18.5309 17.9448 18.5309 18.2377 18.238C18.5306 17.9451 18.5306 17.4703 18.2377 17.1774L15.418 14.3573C16.5365 13.0033 17.2084 11.2669 17.2084 9.37363C17.2084 5.04817 13.7011 1.54199 9.37508 1.54199Z"
                                                fill=""></path>
                                        </svg>
                                    </span>
                                    <input id="search-input" type="text" placeholder="Search or type command..."
                                        class="dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-11 w-full rounded-lg border border-gray-200 bg-transparent py-2.5 pr-14 pl-12 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden lg:w-[430px] dark:border-gray-800 dark:bg-gray-900 dark:bg-white/[0.03] dark:text-white/90 dark:placeholder:text-white/30">

                                    <button id="search-button"
                                        class="absolute top-1/2 right-2.5 inline-flex -translate-y-1/2 items-center gap-0.5 rounded-lg border border-gray-200 bg-gray-50 px-[7px] py-[4.5px] text-xs -tracking-[0.2px] text-gray-500 dark:border-gray-800 dark:bg-white/[0.03] dark:text-gray-400">
                                        <span> ⌘ </span>
                                        <span> K </span>
                                    </button>
                                </div>
                            </form>
                        </div>
                        <div class="lg:hidden flex grow  items-center justify-between lg:flex-row lg:px-6">
                            <button id="sidebar_btn">
                                <svg class="size-5 text-gray-800 dark:text-gray-400 dark:hover:text-gray-100">
                                    <use href="/cms-task/public/images/svg/svg_icons.svg#bars"></use>
                                </svg>

                                <svg class="hidden size-5 text-gray-800 dark:text-gray-400 dark:hover:text-gray-100">
                                    <use href="/cms-task/public/images/svg/svg_icons.svg#close"></use>
                                </svg>
                            </button>

                            <a href="index.html" class="flex gap-1">
                                <img src="/cms-task/public/images/svg/logo-icon.svg" alt="Logo">
                                <span class="logo text-xl font-MorabbaBold text-gray-900 dark:text-gray-100">
                                    پنل مدیریت
                                </span>
                            </a>

                            <button id="menu-mobile">
                                <svg class="size-5 text-gray-800 dark:text-gray-400 dark:hover:text-gray-100">
                                    <use href="/public/images/svg/svg_icons.svg#ellipsis"></use>
                                </svg>
                            </button>
                        </div>


                    </div>

                    <div
                        class="shadow-md w-full items-center justify-between gap-4 px-5 py-4 lg:flex lg:justify-end lg:px-0 lg:shadow-none hidden">
                        <div class="2xsm:gap-3 flex items-center gap-2">

                            <!-- Dark Mode Toggler -->
                            <button id="theme_btn"
                                class="cursor-pointer hover:text-dark-900 relative flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white">
                                <svg class="size-5 dark:hidden text-gray-700">
                                    <use href="/cms-task/public/images/svg/svg_icons.svg#moon"></use>
                                </svg>

                                <svg class="size-5 hidden dark:block">
                                    <use href="/cms-task/public/images/svg/svg_icons.svg#sun"></use>
                                </svg>
                            </button>
                            <!-- Dark Mode Toggler -->

                            <!-- Notification Menu Area -->
                            <div class="relative">
                                <button id="notification_btn"
                                    class="cursor-pointer hover:text-dark-900 relative flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white">
                                    <span class="absolute top-0.5 right-0 z-1 h-2 w-2 rounded-full bg-orange-400 flex">
                                        <span
                                            class="absolute -z-1 inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-75"></span>
                                    </span>
                                    <svg class="size-5 text-gray-800 dark:text-gray-400 dark:hover:text-gray-100">
                                        <use href="/cms-task/public/images/svg/svg_icons.svg#notification"></use>
                                    </svg>
                                </button>

                                <!-- Dropdown Start -->
                                <div id="notification_box"
                                    class="z-10 transition duration-700 ease-in-out shadow-theme-lg dark:bg-gray-800 absolute -left-[1500px] mt-[17px] flex h-[340px] w-[350px] flex-col rounded-2xl border border-gray-200 dark:border-gray-500 bg-white p-3 sm:w-[361px]  ">
                                    <div
                                        class="mb-3 flex items-center justify-between border-b border-gray-100 pb-3 dark:border-gray-800">
                                        <h5 class="text-lg font-semibold text-gray-800 dark:text-white/90">
                                            اعلان ها
                                        </h5>

                                        <button id="notification_close"
                                            class="cursor-pointer text-gray-500 dark:text-gray-400">
                                            <svg class="size-5  ">
                                                <use href="/cms-task/public/images/svg/svg_icons.svg#close"></use>
                                            </svg>
                                        </button>
                                    </div>

                                    <ul id="notification_list" class="custom-scrollbar flex h-auto flex-col overflow-y-auto">
                                        <li>
                                            <a class="flex gap-3 rounded-lg border-b border-gray-100 p-3 px-4.5 py-3 hover:bg-gray-100 dark:border-gray-800 dark:hover:bg-white/5"
                                                href="#">
                                                <span class="relative z-1 block h-10 w-full max-w-10 rounded-full">
                                                    <img src="/cms-task/public/images/user-02.jpg" alt="User"
                                                        class="overflow-hidden rounded-full">
                                                    <span
                                                        class="bg-green-500 absolute right-0 bottom-0 z-10 h-2.5 w-full max-w-2.5 rounded-full border-[1.5px] border-white dark:border-gray-900"></span>
                                                </span>

                                                <span class="block">
                                                    <span
                                                        class="text-theme-sm mb-1.5 block text-gray-500 dark:text-gray-400">
                                                        <span class="font-medium text-gray-800 dark:text-white/90">احسان
                                                            آقایی</span>
                                                        درخواست مجوز برای تغییر اپلیکیشن پروژه نگانتر را می‌دهد.

                                                    </span>

                                                    <span
                                                        class="text-xs flex items-center gap-2 text-gray-500 dark:text-gray-400">
                                                        <span>پروژه</span>
                                                        <span class="h-1 w-1 rounded-full bg-gray-400"></span>
                                                        <span>5 دقیقه قبل</span>
                                                    </span>
                                                </span>
                                            </a>
                                        </li>
                                        <li>
                                            <a class="flex gap-3 rounded-lg border-b border-gray-100 p-3 px-4.5 py-3 hover:bg-gray-100 dark:border-gray-800 dark:hover:bg-white/5"
                                                href="#">
                                                <span class="relative z-1 block h-10 w-full max-w-10 rounded-full">
                                                    <img src="/cms-task/public/images/user-03.jpg" alt="User"
                                                        class="overflow-hidden rounded-full">
                                                    <span
                                                        class="bg-green-500 absolute right-0 bottom-0 z-10 h-2.5 w-full max-w-2.5 rounded-full border-[1.5px] border-white dark:border-gray-900"></span>
                                                </span>

                                                <span class="block">
                                                    <span
                                                        class="text-theme-sm mb-1.5 block text-gray-500 dark:text-gray-400">
                                                        <span class="font-medium text-gray-800 dark:text-white/90">Alena
                                                            Franci</span>
                                                        درخواست مجوز برای تغییر اپلیکیشن پروژه نگانتر را می‌دهد.

                                                    </span>

                                                    <span
                                                        class="text-xs flex items-center gap-2 text-gray-500 dark:text-gray-400">
                                                        <span>پروژه</span>
                                                        <span class="h-1 w-1 rounded-full bg-gray-400"></span>
                                                        <span>8دقیقه قبل</span>
                                                    </span>
                                                </span>
                                            </a>
                                        </li>
                                    </ul>

                                    <a href="product.html"
                                        class="text-theme-sm shadow-theme-xs mt-3 flex justify-center rounded-lg border border-gray-300 bg-white p-3 font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200">
                                        افزودن موجودی
                                    </a>
                                </div>
                                <!-- Dropdown End -->
                            </div>
                            <!-- Notification Menu Area -->
                        </div>

                        <!-- User Area -->
                        <div class="relative ">
                            <div class="flex items-center text-gray-700 dark:text-gray-400">
                                <span class="mr-3 h-11 w-11 overflow-hidden rounded-full">
                                    <img src="/cms-task/public/images/owner.png" alt="User">
                                </span>

                                <span class="username text-theme-sm mx-1 block font-medium"></span>

                                <button id="user_btn" class="cursor-pointer">
                                    <svg class="size-4 ">
                                        <use href="/cms-task/public/images/svg/svg_icons.svg#chevron-down"></use>
                                    </svg>
                                </button>

                            </div>

                            <!-- Dropdown Start -->
                            <div id="user_box-info"
                                class=" shadow-theme-lg dark:bg-gray-800 absolute lg:-left-[1000px] mt-[17px] hidden lg:flex w-[260px] flex-col rounded-2xl border border-gray-200 dark:border-gray-500 bg-white p-3  transition delay-150 duration-300 ease-in-out">
                                <div class=" border-b border-gray-100 pb-1.5">
                                    <span class="username text-theme-sm block font-medium text-gray-700 dark:text-gray-400">
                                        
                                    </span>
                                    <span class="user_email text-theme-xs mt-0.5 block text-gray-500 dark:text-gray-400">
                                        maryam@yahoo.com
                                    </span>
                                </div>

                                <a href="/cms-task/public/userprofile.html"
                                    class="group text-theme-sm flex items-center gap-3 rounded-lg px-3 py-2 font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-300">
                                    <svg class="size-6 ">
                                        <use href="/cms-task/public/images/svg/svg_icons.svg#user"></use>
                                    </svg>
                                    ویرایش پروفایل
                                </a>
                                <button id="logout-btn"
                                    class="group text-theme-sm mt-3 flex items-center gap-3 rounded-lg px-3 py-2 font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-300">

                                    <svg class="size-6 ">
                                        <use href="/cms-task/public/images/svg/svg_icons.svg#logout"></use>
                                    </svg>
                                    خروج
                                </button>
                            </div>
                            <!-- Dropdown End -->
                        </div>
                        <!-- User Area -->
                    </div>
                </div>

                <div id="menu_box-mobile"
                    class="shadow-md w-full items-center justify-between gap-4 px-5 py-4 lg:justify-end lg:px-0 lg:shadow-none hidden lg:!hidden">

                    <!-- User Area -->
                    <div class="relative">
                        <a class="flex items-center text-gray-700 dark:text-gray-400" href="#">
                            <span class="mr-3 h-11 w-11 overflow-hidden rounded-full">
                                <img src="/cms-task/public/images/owner.png" alt="User">
                            </span>

                            <span class="username text-theme-sm mx-1 block font-medium"></span>

                            <button id="user_btn-mobile">
                                <svg class="size-4 ">
                                    <use href="/cms-task/public/images/svg/svg_icons.svg#chevron-down"></use>
                                </svg>
                            </button>

                        </a>

                        <!-- Dropdown Start -->
                        <div id="user_box-info-mobile"
                            class="shadow-theme-lg dark:bg-gray-800 absolute left-[290px] lg:hidden  mt-[17px] flex w-[260px] flex-col rounded-2xl border border-gray-200 dark:border-gray-500 bg-white p-3 ">
                            <div class=" border-b border-gray-100 pb-1.5">
                                <span class="username text-theme-sm block font-medium text-gray-700 dark:text-gray-400">
                                    
                                </span>
                                <span class="user_email text-theme-xs mt-0.5 block text-gray-500 dark:text-gray-400">
                                    maryam@yahoo.com
                                </span>
                            </div>

                            <a href="profile.html"
                                class="group text-theme-sm flex items-center gap-3 rounded-lg px-3 py-2 font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-300">
                                <svg class="size-6 ">
                                    <use href="/cms-task/public/images/svg/svg_icons.svg#user"></use>
                                </svg>
                                ویرایش پروفایل
                            </a>
                            <button id="logout_mobile-btn"
                                class="group text-theme-sm mt-3 flex items-center gap-3 rounded-lg px-3 py-2 font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-300">

                                <svg class="size-6 ">
                                    <use href="/cms-task/public/images/svg/svg_icons.svg#logout"></use>
                                </svg>
                                خروج
                            </button>
                        </div>
                        <!-- Dropdown End -->
                    </div>
                    <!-- User Area -->

                    <div class="2xsm:gap-3 flex items-center gap-2">
                        <!-- Dark Mode Toggler -->
                        <button id="theme_btn-mobile"
                            class="hover:text-dark-900 relative flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white">
                            <svg class="size-5 dark:hidden text-gray-700">
                                <use href="/cms-task/public/images/svg/svg_icons.svg#moon"></use>
                            </svg>

                            <svg class="size-5 hidden dark:block">
                                <use href="/cms-task/public/images/svg/svg_icons.svg#sun"></use>
                            </svg>
                        </button>
                        <!-- Dark Mode Toggler -->

                        <!-- Notification Menu Area -->
                        <div class="relative">
                            <button id="notification_btn-mobile"
                                class="hover:text-dark-900 relative flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white">
                                <span class="absolute top-0.5 right-0 z-1 h-2 w-2 rounded-full bg-orange-400 flex">
                                    <span
                                        class="absolute -z-1 inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-75"></span>
                                </span>
                                <svg class="size-5 text-gray-800 dark:text-gray-400 dark:hover:text-gray-100">
                                    <use href="/cms-task/public/images/svg/svg_icons.svg#notification"></use>
                                </svg>
                            </button>

                            <!-- Dropdown Start -->
                            <div id="notification_box-mobile"
                                class="z-10 transition duration-700 ease-in-out shadow-theme-lg dark:bg-gray-800 absolute -left-[380px] mt-[17px] flex lg:hidden h-[340px] w-[350px] flex-col rounded-2xl border border-gray-200 dark:border-gray-500 bg-white p-3 sm:w-[361px] lg:-left-[550px]  ">
                                <div
                                    class="mb-3 flex items-center justify-between border-b border-gray-100 pb-3 dark:border-gray-800">
                                    <h5 class="text-lg font-semibold text-gray-800 dark:text-white/90">
                                        اعلان ها
                                    </h5>

                                    <button id="notification_close-mobile" class="text-gray-500 dark:text-gray-400">
                                        <svg class="size-5  ">
                                            <use href="/cms-task/public/images/svg/svg_icons.svg#close"></use>
                                        </svg>
                                    </button>
                                </div>

                                <ul id="notification_list-mobile" class="custom-scrollbar flex h-auto flex-col overflow-y-auto">
                                    <li>
                                        <a class="flex gap-3 rounded-lg border-b border-gray-100 p-3 px-4.5 py-3 hover:bg-gray-100 dark:border-gray-800 dark:hover:bg-white/5"
                                            href="#">
                                            <span class="relative z-1 block h-10 w-full max-w-10 rounded-full">
                                                <img src="/cms-task/public/images/user-02.jpg" alt="User"
                                                    class="overflow-hidden rounded-full">
                                                <span
                                                    class="bg-green-500 absolute right-0 bottom-0 z-10 h-2.5 w-full max-w-2.5 rounded-full border-[1.5px] border-white dark:border-gray-900"></span>
                                            </span>

                                            <span class="block">
                                                <span
                                                    class="text-theme-sm mb-1.5 block text-gray-500 dark:text-gray-400">
                                                    <span class="font-medium text-gray-800 dark:text-white/90">احسان
                                                        آقایی</span>
                                                    درخواست مجوز برای تغییر اپلیکیشن پروژه نگانتر را می‌دهد.

                                                </span>

                                                <span
                                                    class="text-xs flex items-center gap-2 text-gray-500 dark:text-gray-400">
                                                    <span>پروژه</span>
                                                    <span class="h-1 w-1 rounded-full bg-gray-400"></span>
                                                    <span>5 دقیقه قبل</span>
                                                </span>
                                            </span>
                                        </a>
                                    </li>
                                    <li>
                                        <a class="flex gap-3 rounded-lg border-b border-gray-100 p-3 px-4.5 py-3 hover:bg-gray-100 dark:border-gray-800 dark:hover:bg-white/5"
                                            href="#">
                                            <span class="relative z-1 block h-10 w-full max-w-10 rounded-full">
                                                <img src="/cms-task/public/images/user-03.jpg" alt="User"
                                                    class="overflow-hidden rounded-full">
                                                <span
                                                    class="bg-green-500 absolute right-0 bottom-0 z-10 h-2.5 w-full max-w-2.5 rounded-full border-[1.5px] border-white dark:border-gray-900"></span>
                                            </span>

                                            <span class="block">
                                                <span
                                                    class="text-theme-sm mb-1.5 block text-gray-500 dark:text-gray-400">
                                                    <span class="font-medium text-gray-800 dark:text-white/90">Alena
                                                        Franci</span>
                                                    درخواست مجوز برای تغییر اپلیکیشن پروژه نگانتر را می‌دهد.

                                                </span>

                                                <span
                                                    class="text-xs flex items-center gap-2 text-gray-500 dark:text-gray-400">
                                                    <span>پروژه</span>
                                                    <span class="h-1 w-1 rounded-full bg-gray-400"></span>
                                                    <span>8دقیقه قبل</span>
                                                </span>
                                            </span>
                                        </a>
                                    </li>
                                </ul>

                                <a href="product.html"
                                    class="text-theme-sm shadow-theme-xs mt-3 flex justify-center rounded-lg border border-gray-300 bg-white p-3 font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200">
                                   افزودن موجودی
                                </a>
                            </div>
                            <!-- Dropdown End -->
                        </div>
                        <!-- Notification Menu Area -->
                    </div>


                </div>
            </header>

 
`;

let header, userName, userEmail

function showUserInfoHeader(data) {
    //بدست اوردن token دخیره شده در lacalstorage
    const getToken = JSON.parse(localStorage.getItem("user"));
    //جستجوی 
    if (getToken) {
        const userInfo = data.find(item => {
            let user = (item.token === getToken.token) ? item : ''
            return user;
        });

        if (userInfo) {
            userName.forEach(user => (user.innerText = userInfo.name))
            userEmail.forEach(user => (user.innerText = userInfo.email))

        }
    }
}

class Header extends HTMLElement {

    constructor() {
        super()

        this.attachShadow({ mode: 'open' })
        this.shadowRoot.appendChild(template.content.cloneNode(true))

    }


    connectedCallback() {

        header = this.shadowRoot.querySelector("#myheader");
        userName = this.shadowRoot.querySelectorAll('.username')
        userEmail = this.shadowRoot.querySelectorAll('.user_email')
        const user_btn = this.shadowRoot.querySelector('#user_btn')
        const user_boxInfo = this.shadowRoot.querySelector('#user_box-info')
        const user_btnMobile = this.shadowRoot.querySelector('#user_btn-mobile')
        const user_boxInfoMobile = this.shadowRoot.querySelector('#user_box-info-mobile')

        const theme_btn = this.shadowRoot.querySelector('#theme_btn')
        const theme_btnMobile = this.shadowRoot.querySelector('#theme_btn-mobile')

        const notification_btn = this.shadowRoot.querySelector('#notification_btn')
        const notification_btnMobile = this.shadowRoot.querySelector('#notification_btn-mobile')
        const notification_box = this.shadowRoot.querySelector('#notification_box')
        const notification_close = this.shadowRoot.querySelector('#notification_close')
        const notification_boxMobile = this.shadowRoot.querySelector('#notification_box-mobile')
        const notification_closeMobile = this.shadowRoot.querySelector('#notification_close-mobile')
        const notification_list = this.shadowRoot.querySelector('#notification_list')
        const notification_listMobile = this.shadowRoot.querySelector('#notification_list-mobile')

        const menuMobile = this.shadowRoot.querySelector('#menu-mobile')
        const menu_boxMobile = this.shadowRoot.querySelector('#menu_box-mobile')

        const sidebar_btn = this.shadowRoot.querySelector('#sidebar_btn')

        const logoutBtn = this.shadowRoot.querySelector('#logout-btn')
        const logout_mobileBtn = this.shadowRoot.querySelector('#logout_mobile-btn')



        // چک کردن لاگین بودن
        const user = JSON.parse(localStorage.getItem("user"));
        if (!user || !user.token) {
            // اگه لاگین نیست، بفرستش به صفحه ورود
            location.replace("/cms-task/public/login.html");

        }
        //show user info
          console.log(sampleDataUser);
        showUserInfoHeader(sampleDataUser);


        //show user
        user_btn?.addEventListener('click', event => {
            notification_box.classList.remove('showNotificationBox')
            user_btn.firstElementChild.classList.toggle('showUserBoxSvg')
            user_boxInfo.classList.toggle('showUserBox')
        })

        //show user mobile 
        user_btnMobile?.addEventListener('click', event => {
            notification_boxMobile.classList.remove('showNotificationBox')
            user_btnMobile.firstElementChild.classList.toggle('showUserBoxSvg')
            user_boxInfoMobile.classList.toggle('showUserBoxMobile')
        })

        //change theme light or dark
        theme_btn?.addEventListener('click', event => {
            this.switchTheme()
            header.classList.toggle("dark");
            sidebar.classList.toggle("dark")
        })

        theme_btnMobile?.addEventListener('click', event => {
            this.switchTheme()
            header.classList.toggle("dark");
            sidebar.classList.toggle("dark")
        })

        //show notification
        notification_btn?.addEventListener('click', event => {
            this.notification(notification_list)
            user_btn.firstElementChild.classList.remove('showUserBoxSvg')
            user_boxInfo.classList.remove('showUserBox')
            notification_box.classList.toggle('showNotificationBox')
        })
        notification_close?.addEventListener('click', event => {
            notification_box.classList.remove('showNotificationBox')
        })

        //show notification Mobile 
        notification_btnMobile?.addEventListener('click', event => {
            this.notification(notification_listMobile)
            user_btnMobile.firstElementChild.classList.remove('showUserBoxSvg')
            user_boxInfoMobile.classList.remove('showUserBoxMobile')
            notification_boxMobile.classList.toggle('showNotificationBox')
        })
        notification_closeMobile?.addEventListener('click', event => {
            notification_boxMobile.classList.remove('showNotificationBox')
        })

        //open 
        menuMobile?.addEventListener('click', event => {
            sidebar_btn.firstElementChild.classList.remove('display_hidden')
            sidebar_btn.lastElementChild.classList.remove('display_flex')

            sidebar.classList.add('showSidebar')
            menu_boxMobile.classList.toggle('display_flex')
        })

        sidebar_btn?.addEventListener('click', event => {
            sidebar_btn.firstElementChild.classList.toggle('display_hidden')
            sidebar_btn.lastElementChild.classList.toggle('display_flex')

            menu_boxMobile.classList.remove('display_flex')
            sidebar.classList.toggle('showSidebar')
        })

        //logout account
        logoutBtn?.addEventListener('click', event => { this.logout() })
        logout_mobileBtn?.addEventListener('click', event => { this.logout() })


        window.addEventListener("resize", evenu => {
            this.handleResize(menu_boxMobile)
        });

        return header
    }

    //switch theme light or dark header
    switchTheme() {
        if (localStorage.theme === "dark") {
            document.documentElement.classList.remove("dark");
            localStorage.setItem("theme", "light");
        } else {
            document.documentElement.classList.add("dark");
            localStorage.setItem("theme", "dark");

        }
    }

    //logout
    logout() {
        localStorage.removeItem("user"); // فقط یوزر رو پاک کن
        location.replace("/cms-task/public/login.html");

    }

    notification(elem) {

        elem.innerHTML = ''
        sampleDataProduct.forEach(item => {
            if (item.number === 0) {
                elem.insertAdjacentHTML('beforeend',
                    `
                        <li>
                            <a class="flex gap-3 rounded-lg border-b border-gray-100 p-3 px-4.5 py-3 hover:bg-gray-100 dark:border-gray-800 dark:hover:bg-white/5" href="#">
                                <span class="relative z-1 block h-10 w-full max-w-10 rounded-full">
                                    <img src="${item.image}" alt="User" class="overflow-hidden rounded-full">
                                    <span class="bg-green-500 absolute right-0 bottom-0 z-10 h-2.5 w-full max-w-2.5 rounded-full border-[1.5px] border-white dark:border-gray-900"></span>
                                    </span>

                                    <span class="block">
                                        <span class="text-theme-sm mb-1.5 block text-gray-500 dark:text-gray-400"> ${item.name} </span>

                                        <span class="text-xs flex items-center gap-2 text-gray-500 dark:text-gray-400"> موجودی : ${item.number}</span>
                                    </span>
                            </a>
                        </li>
                    `)

            }

        })
    }

    handleResize(elem) {
        if (window.innerWidth >= 1024) { // سایز lg در Tailwind = 1024px
            elem.classList.remove("display_flex");
        }
    }


}

export { Header, header, showUserInfoHeader }
