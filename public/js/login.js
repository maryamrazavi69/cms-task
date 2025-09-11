import { showSwal } from './shared.js'
import { sampleDataUser } from './sampledata.js'
window.addEventListener('load', event => {

    const loaded = document.querySelector('#loaded')
    const user_nameInput = document.querySelector('#user_name')
    const user_nameError = document.querySelector('#user_name-error')
    const user_passwordInput = document.querySelector('#user_password')
    const user_passwordError = document.querySelector('#user_password-error')
    const error = document.querySelector('#error')
    const login_btn = document.querySelector('#login-btn')


    user_nameInput.value = ''
    user_passwordInput.value = ''

    //hidden loaded and show website
    setTimeout(() => {
        loaded.classList.add('display_hidden')
    }, 500);

        // چک کردن لاگین بودن
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
        // اگه لاگین است، بفرستش به صفحه وب سایت
        location.replace("/cms-task/index.html");

    }

    user_nameInput.addEventListener('keyup', event => {
        user_nameInput.value.trim().length < 3 ? user_nameError.classList.remove('hidden') : user_nameError.classList.add('hidden')
    })

    user_passwordInput.addEventListener('keyup', event => {
        user_passwordInput.value.trim().length < 5 ? user_passwordError.classList.remove('hidden') : user_passwordError.classList.add('hidden')
    })

    login_btn.addEventListener('click', event => {
         event.preventDefault()
        if ((user_nameInput.value.trim().length >= 3) && (user_passwordInput.value.trim().length >= 5)) {

            //ایا کاربری با این نام کاربری و پسورد در لیست کاربرن دخیره شده است یا خیر
            let resultSearchLogin = sampleDataUser.find(function (item) {
                return (item.username === user_nameInput.value.trim() && item.password === user_passwordInput.value.trim())

            })
            //در صورتی که این کاربر در لیست کاربران دخیره شده در دیتابیس موجود است
            if (resultSearchLogin) {
                //توکن کربر را دخیره کن و وارد صفحه اصلی شو
                localStorage.setItem("user", JSON.stringify({ token: resultSearchLogin.token }))
                location.href = "/cms-task/index.html";
                console.log('ll')
            
            } else {
               
                showSwal("کاربری با این اطلاعات یافت نشد", "error", "تصحیح اطلاعات", () => {
                    user_nameInput.value = '';
                    user_passwordInput.value = '';
                });
            }

        } else {
            user_nameError.classList.remove('hidden')
            user_passwordError.classList.remove('hidden')
            error.classList.remove('hidden')
        }



    })



})
