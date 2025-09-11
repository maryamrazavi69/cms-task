import { sampleDataDiscount } from './sampledata.js'
import { loadTheme, isLogin ,exportToJson, exportToCsv } from './shared.js'
import { renderPagination, prevClick, nextClick, renderTable, removeItemTable, editdiscount, comparePersianDates } from './pagination.js'

window.prevClick = prevClick
window.nextClick = nextClick
window.removeItemTable = removeItemTable
window.editdiscount = editdiscount
window.comparePersianDates = comparePersianDates

window.addEventListener('load', event => {
    //متغییر ها
    let currentPage = 1;
    const rowsPerPage = 3;
    let filteredData = [...sampleDataDiscount];
    let today = new persianDate().add('day', 0).format('YYYY/MM/DD');
    let tomorrow = new persianDate().add('day', 1).format('YYYY/MM/DD');

    // عناصر DOM
    const loaded = document.querySelector('#loaded')
    const discount_newBtn = document.querySelector('#discount_new-btn')
    const tableBody = document.getElementById('tableBody');
    const searchInput = document.getElementById('searchInput');
    const filterDiscount = document.getElementById('filter');
    const wrapper_page = document.getElementById('wrapper_page')
    const modal_discount = document.querySelector('#modal_discount')
    const modal_discountCloseBtn = document.getElementById('modal_discount-close-btn')
    const discount_codeInput = document.getElementById('discount_code')
    const discount_percentInput = document.getElementById('discount_percent')
    const discount_save = document.getElementById('discount_save')
    const download_json = document.querySelector('#download_json')
    const download_CSV = document.querySelector('#download_CSV')
    // const discount_type = document.getElementById('discount_type')
    // const number_parent = document.getElementById('number_parent')
    // const date_start_parent = document.getElementById('date_start_parent')
    // const date_end_parent = document.getElementById('date_end_parent')

    //hidden loaded and show website
    setTimeout(() => {
        loaded.classList.add('hidden')
    }, 500);

    //لود کردن تم
    loadTheme()

    // چک کردن لاگین بودن
    if (!isLogin) {
        location.replace("login.html");
    }

    //انتخاب اولین option در select
    filterDiscount.selectedIndex = 0;

    //نمایش تقویم شمسی
    $(function () {

        // ساخت تاریخ امروز
        $("#date_start").val(today);
        $("#date_start").persianDatepicker({
            format: 'YYYY/MM/DD',
            initialValue: false, // چون خودمون مقدار دادیم
        });

        // ساخت تاریخ فردا
        $("#date_end").val(tomorrow);
        $("#date_end").persianDatepicker({
            format: 'YYYY/MM/DD',
            initialValue: false,
        });

        let value = $("#date_start").val();

    });

    //تبدیل اعداد فارسی به انگلیسی
    function toEnglishDigits(str) {
        return str.replace(/[۰-۹]/g, d => "۰۱۲۳۴۵۶۷۸۹".indexOf(d));
    }



    // کیک کردن روی دکمه افزودن کد تخفیف جدید و باز شدن مدال افزودن کد تخفیف
    discount_newBtn.addEventListener('click', event => {

        wrapper_page.classList.add('display_hidden')
        modal_discount.classList.add('display_flex')

        // discount_type.addEventListener("input", (event) => {

        //     if (event.target.value === "number") {
        //         number_parent.classList.remove('hidden')
        //         date_start_parent.classList.add('hidden')
        //         date_end_parent.classList.add('hidden')
        //     } else if (event.target.value === "data") {
        //         number_parent.classList.add('hidden')
        //         date_start_parent.classList.remove('hidden')
        //         date_end_parent.classList.remove('hidden')
        //     } else if (event.target.value === "-1") {
        //         number_parent.classList.add('hidden')
        //         date_start_parent.classList.add('hidden')
        //         date_end_parent.classList.add('hidden')
        //     }

        // })


        discount_save.addEventListener('click', event => {

            // if((discount_codeInput.value.trim() !== "") &&
            //  (discount_percentInput.value.trim() >= 0) && (discount_percentInput.value.trim() <= 100) &&
            //  ((discount_type.value !== "-1") && () ) )


            let newDiscount = {
                id: sampleDataDiscount.length + 1,
                code: discount_codeInput.value.trim(),
                percent: discount_percentInput.value.trim(),
                datastart: $("#date_start").val().trim(),
                dataend: $("#date_end").val().trim(),

            };

            // ایجاد آرایه جدید بدون تغییر آرایه اصلی
            let filteredData = [...sampleDataDiscount, newDiscount];
            wrapper_page.classList.remove('display_hidden')
            modal_discount.classList.remove('display_flex')
            renderTable(filteredData, currentPage, rowsPerPage);
            renderPagination(filteredData, currentPage, rowsPerPage);

            clearInput()
        })
    })

    //بستن مدال افزودن کد تخیف
    modal_discountCloseBtn.addEventListener('click', event => {
        wrapper_page.classList.remove('display_hidden')
        modal_discount.classList.remove('display_flex')
        clearInput()
    })

    //جستجو در داده های جدول
    searchInput.addEventListener('input', event => {
        let valueSearch = event.target.value.toLowerCase().trim()
        if (valueSearch === '') {
            filteredData = [...sampleDataDiscount];
        } else {
            filteredData = sampleDataDiscount.filter(item =>
                item.code.toLowerCase().includes(valueSearch)
            );
        }

        currentPage = 1;
        renderTable(filteredData, currentPage, rowsPerPage);
        renderPagination(filteredData, currentPage, rowsPerPage);
    })

    //فیلتر در داده های جدول
    filterDiscount.addEventListener("change", (event) => {
        let valueFilter = Number(event.target.value.trim()); // تبدیل به عدد

        if (valueFilter == -1) {
            filteredData = [...sampleDataDiscount];
        } else {
            let filterData = []
            sampleDataDiscount.forEach(item => {
                console.log(item);

                let result = comparePersianDates(today, item.dataend)
                valueFilter === result ? filterData.push(item) : ''


            });
            filteredData = filterData;
        }
        currentPage = 1;
        renderTable(filteredData, currentPage, rowsPerPage);
        renderPagination(filteredData, currentPage, rowsPerPage);

    });

    download_json.addEventListener('click', event => {
        exportToJson('لیست تخفیفات', filteredData)
    })

    download_CSV.addEventListener('click', event => {
        exportToCsv('لیست تخفیفات', filteredData)

    })


    //تابع مقایسه تاریخ شمسی
    window.comparePersianDates = (d1, d2) => {

        // تبدیل همه تاریخ‌ها به اعداد انگلیسی
        d1 = toEnglishDigits(d1);
        d2 = toEnglishDigits(d2);

        // تبدیل رشته به شیء persianDate
        let date1 = new persianDate(d1.split("/").map(Number));
        let date2 = new persianDate(d2.split("/").map(Number));

        // مقایسه
        if (date1.unix() > date2.unix()) {
            return 0;
        } else if (date1.unix() < date2.unix()) {
            return 1;
        } else {
            // "دو تاریخ برابرند";
            return 1;
        }
    }

    //پاک کردن input  های مدال
    const clearInput = () => {
        discount_codeInput.value = ''
        discount_percentInput.value = ''
        $("#date_start").val(today);
        $("#date_end").val(tomorrow);
    }


    // مقداردهی اولیه
    renderTable(filteredData, currentPage, rowsPerPage);
    renderPagination(filteredData, currentPage, rowsPerPage);
    clearInput()



})



