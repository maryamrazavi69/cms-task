import { loadTheme, isLogin, getuser } from './shared.js'
import { sampleDataUser } from './sampledata.js'
import { showUserInfoHeader } from './../components/header/header.js'

window.addEventListener('load', event => {
    const loaded = document.querySelector('#loaded')
    const name_title = document.querySelector('#name_title')
    const rol_title = document.querySelector('#rol_title') 
    const img_title = document.querySelector('#img_title')
    const name = document.querySelector('#name')
    const username = document.querySelector('#username')
    const email = document.querySelector('#email')
    const phone = document.querySelector('#phone')
    const rol = document.querySelector('#rol')
    const user_editInfoBtn = document.querySelector('#user_edit-info-btn')
    const wrapper_page = document.querySelector('#wrapper_page')
    const modal_userInfo = document.querySelector('#modal_user-info')
    const modal_userInfoCloseBtn = document.querySelector('#modal_user_info-close-btn')
    const nameInput = document.querySelector('#name_Input')
    const usernameInput = document.querySelector('#username_Input')
    const emailInput = document.querySelector('#email_Input')
    const phoneInput = document.querySelector('#phone_Input')
    const user_infoBtn = document.querySelector('#user_info-btn')
    const name_error = document.querySelector('#name_error')
    const username_error = document.querySelector('#username_error')
    const email_error = document.querySelector('#email_error')
    const phone_error = document.querySelector('#phone_error')
    const user_info_error = document.querySelector('#user_info_error')

    let userInfo
    let DataUser = [...sampleDataUser]

    const showuser = (data) => {
        userInfo = getuser(data)
        if (userInfo) {
            name_title.innerHTML = userInfo.name
            rol_title.innerHTML = userInfo.rol === 'admin' ? 'مدیر تیم...' : ''
            img_title.src = userInfo.image
            name.innerHTML = userInfo.name
            username.innerHTML = userInfo.username
            email.innerHTML = userInfo.email
            phone.innerHTML = userInfo.phone
            rol.innerHTML = userInfo.rol === 'admin' ? 'مدیر تیم' : ''

            //modal
            nameInput.value = userInfo.name
            usernameInput.value = userInfo.username
            emailInput.value = userInfo.email
            phoneInput.value = userInfo.phone
        }
    }


    //hidden loaded and show website
    setTimeout(() => {
        loaded.classList.add('hidden')
    }, 500);

    //لود کردن تم
    loadTheme()

    // چک کردن لاگین بودن
    if (!isLogin) {
        location.replace("login.html");
    } else {
        showuser(DataUser)
    }

    //show modal user Info
    user_editInfoBtn.addEventListener('click', event => {
        showuser(DataUser)
        wrapper_page.classList.add('display_hidden')
        modal_userInfo.classList.add('display_flex')
    })

    //close modal user Info
    modal_userInfoCloseBtn.addEventListener('click', event => {
        wrapper_page.classList.remove('display_hidden')
        modal_userInfo.classList.remove('display_flex')

    })

    user_infoBtn.addEventListener('click', event => {

        if ((nameInput.value.trim().length  >= 3) && (usernameInput.value.trim().length  >= 5) && validateEmail(emailInput.value.trim()) && validateIranPhone(phoneInput.value.trim())) {
            user_info_error.classList.add('hidden')
                    DataUser = DataUser.map(item =>
            item.id === userInfo.id
                ?
                {
                    ...item,
                    name: nameInput.value.trim(),
                    username: usernameInput.value.trim(),
                    email: emailInput.value.trim(),
                    phone: phoneInput.value.trim(),
                    password: userInfo.password,
                    rol: userInfo.rol,
                    token: userInfo.token,
                    image: userInfo.image,
                }
                : item
        );
        wrapper_page.classList.remove('display_hidden')
        modal_userInfo.classList.remove('display_flex')
        showuser(DataUser)
        showUserInfoHeader(DataUser)
        } else {
            user_info_error.classList.remove('hidden')
        }
    })

    nameInput.addEventListener('keyup', event => {
        (event.target.value.trim().length) >= 3 ? name_error.classList.add('hidden') : name_error.classList.remove('hidden')
    })
    usernameInput.addEventListener('keyup', event => {
        (event.target.value.trim().length) >= 5 ? username_error.classList.add('hidden') : username_error.classList.remove('hidden')
    })
    emailInput.addEventListener('keyup', event => {
        (validateEmail(event.target.value.trim())) ? email_error.classList.add('hidden') : email_error.classList.remove('hidden')
    })
    phoneInput.addEventListener('keyup', event => {
        (validateIranPhone(event.target.value.trim())) ? phone_error.classList.add('hidden') : phone_error.classList.remove('hidden')
    })

    // تابع اعتبارسنجی با یک regex متداول و معقول (کوتاه و کارا)
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        return re.test(email);
    }

    // regex برای موبایل ایران: 09xxxxxxxxx
    function validateIranPhone(phone) {
        const re = /^09\d{9}$/;
        return re.test(phone);
    }


})


