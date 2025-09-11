import { Sidebar } from "../components/sidbar/sidebar.js";
window.customElements.define("site-sidebar", Sidebar);

import { Header } from "../components/header/header.js";
window.customElements.define("site-header", Header);


import { header } from './../components/header/header.js'
import { sidebar } from './../components/sidbar/sidebar.js'


// load theme
const loadTheme = () => {
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('dark')
        header?.classList.add("dark");
        sidebar?.classList.add("dark");
    } else {
        document.documentElement.classList.remove('dark')
        header?.classList.remove("dark");
        sidebar?.classList.remove("dark");
    }
}

const showSwal = (title, icon, buttons, callbacks) => {
    swal({
        title,
        icon,
        buttons
    }).then((result) => callbacks(result))
};

const isLogin = () => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user || !user.token) {
        // اگه لاگین نیست، بفرستش به صفحه ورود
        return false

    } else {
        return true
    }

}

const getuser = (data) => {
    //بدست اوردن token دخیره شده در lacalstorage
    const getToken = JSON.parse(localStorage.getItem("user"));
    if (getToken) {
        let userInfo = data.find(item => {
            let user = (item.token === getToken.token) ? item : ''
            return user;
        });
        return userInfo;
    }
}

// خروجی به JSON
const exportToJson = (entityName, data) => {
    const jsonStr = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${entityName}.json`;
    a.click();
    URL.revokeObjectURL(url);
}

// تبدیل آبجکت‌ها به CSV
const objectsToCsv= (data, delimiter = ',') => {
    if (!Array.isArray(data) || data.length === 0) return '';
    const headers = Object.keys(data[0]);
    const csvRows = [];
    csvRows.push(headers.join(delimiter));
    for (const row of data) {
        const values = headers.map(h => row[h]);
        csvRows.push(values.join(delimiter));
    }
    return csvRows.join('\n');
}

// خروجی به CSV
const exportToCsv = (entityName, data, delimiter = ',') => {
    const csv = objectsToCsv(data, delimiter);
    const bom = '\uFEFF'; // برای نمایش درست در اکسل
    const blob = new Blob([bom + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${entityName}.csv`;
    a.click();
    URL.revokeObjectURL(url);
}

export { loadTheme, showSwal, isLogin, getuser,exportToJson, exportToCsv }