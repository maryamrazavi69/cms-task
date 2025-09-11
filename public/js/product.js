import { sampleDataProduct, sampleDataCategory } from './sampledata.js'
import { loadTheme, isLogin,exportToJson, exportToCsv } from './shared.js'
import { renderPagination, prevClick, nextClick, renderTable, removeItemTable, editproduct } from './pagination.js'
window.prevClick = prevClick
window.nextClick = nextClick
window.removeItemTable = removeItemTable
window.editproduct = editproduct

window.addEventListener('load', event => {

    //متغییر ها
    let currentPage = 1;
    const rowsPerPage = 3;
    let filteredData = [...sampleDataProduct];
    let filteredCategory = [...sampleDataCategory];
    let productCover = -1
    let categoryValue = null


    // عناصر DOM
    const loaded = document.querySelector('#loaded')
    const searchInput = document.getElementById('searchInput');
    const filterCategoryInput = document.getElementById('filter');
    const product_newBtn = document.getElementById('product_new-btn');
    const modal_product = document.getElementById('modal_product');
    const wrapper_page = document.getElementById('wrapper_page')
    const modal_procuctCloseBtn = document.getElementById('modal_procuct-close-btn')
    const product_nameInput = document.querySelector('#product_name')
    const product_priceInput = document.querySelector('#product_price')
    const product_discountInput = document.querySelector('#product_discount')
    const product_numberInput = document.querySelector('#product_number')
    let product_categoryInput = document.querySelector('#product_category')
    const product_imgInput = document.querySelector('#product_img')
    const product_imgShow = document.querySelector('#product_img-show')
    const product_save = document.querySelector('#product_save')
    const download_json = document.querySelector('#download_json')
    const download_CSV = document.querySelector('#download_CSV')

    //پاک شدن input جستجو
    searchInput.value = ''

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


    // کیک کردن روی دکمه افزودن محصول جدید و باز شدن مدال افزودن محصول
    product_newBtn?.addEventListener('click', event => {
        clearInput()
        showCategory()
        wrapper_page.classList.add('display_hidden')
        modal_product.classList.add('display_flex')
        product_save.innerHTML = 'ذخیره محصول'

        product_save.addEventListener('click', event => {

            let newProduct = {
                id: sampleDataProduct.length + 1,
                name: product_nameInput.value.trim(),
                price: product_priceInput.value.trim(),
                discount: product_discountInput.value.trim(),
                number: product_numberInput.value.trim(),
                category: categoryValue,
                image: ''
            };

            // ایجاد آرایه جدید بدون تغییر آرایه اصلی
            let filteredData = [...sampleDataProduct, newProduct];
            wrapper_page.classList.remove('display_hidden')
            modal_product.classList.remove('display_flex')
            renderTable(filteredData, currentPage, rowsPerPage);
            renderPagination(filteredData, currentPage, rowsPerPage);

        })

    })

    //بستن مدال افزودن محصول
    modal_procuctCloseBtn?.addEventListener('click', event => {
        wrapper_page.classList.remove('display_hidden')
        modal_product.classList.remove('display_flex')
    })

    //انتخاب عکس و پیش نمایش آن
    product_imgInput?.addEventListener('change', event => {
        productCover = event.target.files[0]
        console.log(productCover);
        if (productCover) {
            const reader = new FileReader();

            reader.onload = function (e) {
                // نمایش عکس در پیش‌نمایش کوچک
                product_imgShow.src = e.target.result;
            };
            reader.readAsDataURL(productCover);
        }
    })

    download_json.addEventListener('click', event => {
        exportToJson('لیست محصولات', filteredData)
    })

    download_CSV.addEventListener('click', event => {
        exportToCsv('لیست محصولات', filteredData)

    })

    // تابع برای نمایش  و انتخاب دسته بندی
    const showCategory = () => {
        product_categoryInput.innerHTML = ''
        product_categoryInput.insertAdjacentHTML('beforeend', `<option value="-1">دسته بندی محصول را انتخاب کنید</option> `)
        filteredCategory.forEach(category => {
            product_categoryInput.insertAdjacentHTML('beforeend',
                `
             <option value="${category} ">${category} </option>
            `
            )

        })

        product_categoryInput.addEventListener(
            "change",
            (event) => {
                categoryValue = event.target.value;
                console.log(categoryValue);

            }
        );
    }

    // تابع برای نمایش  و انتخاب دسته بندی فیلتر
    const showCategoryFilter = () => {
        filterCategoryInput.innerHTML = ''
        filterCategoryInput.insertAdjacentHTML('beforeend', `<option value="-1">دسته بندی محصول را انتخاب کنید</option> `)
        filteredCategory.forEach(category => {
            filterCategoryInput.insertAdjacentHTML('beforeend',
                `
             <option value="${category} ">${category} </option>
            `
            )
        })

        filterCategoryInput.addEventListener("change",
            (event) => {
                filterDataCategory(event.target.value.toLowerCase().trim())
            });
    }

    // فیلتر کردن داده‌ها بر اساس جستجو
    function filterDataSearch(valuefilter) {
        if (valuefilter === '') {
            filteredData = [...sampleDataProduct];
        } else {
            filteredData = sampleDataProduct.filter(item =>
                item.name.toLowerCase().includes(valuefilter)
            );
        }

        currentPage = 1;
        renderTable(filteredData, currentPage, rowsPerPage);
        renderPagination(filteredData, currentPage, rowsPerPage);
    }

    // فیلتر کردن داده‌ها بر اساس دسته بندی
    function filterDataCategory(valuefilter) {

        if (valuefilter === '-1') {
            filteredData = [...sampleDataProduct];
        } else {
            filteredData = sampleDataProduct.filter(item =>
                item.category.toLowerCase().includes(valuefilter)
            );
        }

        currentPage = 1;
        renderTable(filteredData, currentPage, rowsPerPage);
        renderPagination(filteredData, currentPage, rowsPerPage);
    }

    // رویداد جستجو
    searchInput.addEventListener('input', event => {
        filterDataSearch(event.target.value.toLowerCase().trim())
    });


    //پاک کردن input  های مدال
    const clearInput = () => {
        product_nameInput.value = ''
        product_priceInput.value = ''
        product_discountInput.value = ''
        product_numberInput.value = ''
        product_imgInput.value = ''
        product_imgShow.src = ''
    }

    // مقداردهی اولیه
    showCategoryFilter()
    renderTable(filteredData, currentPage, rowsPerPage);
    renderPagination(filteredData, currentPage, rowsPerPage);



})






