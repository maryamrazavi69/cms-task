import { sampleDataDiscount, sampleDataProduct, sampleDataCategory, sampleDataComment } from './sampledata.js';
import { showSwal } from './shared.js'



//متغییر ها

let isprev = 0;
let isnext = 0;
let today
let currentPage = 1;
let rowsPerPage;
let filteredData = []
let filteredCategory

let path = window.location.pathname;
let nameWithoutExt = path.split("/").pop().split(".")[0];

const pagination_btn = document.querySelector('#pagination_btn')
const paginationNumbers = document.getElementById('paginationNumbers');
const currentItems = document.getElementById('currentItems');
const totalItems = document.getElementById('totalItems');
const wrapper_page = document.getElementById('wrapper_page')
const tableBody = document.getElementById('tableBody');

if (nameWithoutExt === 'product') {
    filteredData = [...sampleDataProduct];
    filteredCategory = [...sampleDataCategory];
} else if (nameWithoutExt === 'comment') {
    filteredData = [...sampleDataComment]
} else if (nameWithoutExt === 'discount') {
    filteredData = [...sampleDataDiscount]
    today = new persianDate().add('day', 0).format('YYYY/MM/DD');
}

let renderTable = (data, currentPage, rowsPerPage) => {
    if (nameWithoutExt === 'product') {
        return renderTableProduct(data, currentPage, rowsPerPage);
    } else if (nameWithoutExt === 'comment') {
        return renderTableComment(data, currentPage, rowsPerPage);
    } else if (nameWithoutExt === 'discount') {
        return renderTableDiscount(data, currentPage, rowsPerPage);
    }
}

// تابع برای به‌روزرسانی اطلاعات صفحه
function updateItemsInfo(data) {
    const start = (currentPage - 1) * rowsPerPage + 1;
    const end = Math.min(start + rowsPerPage - 1, data.length);

    currentItems.textContent = `${start} تا ${end}`;
    totalItems.textContent = data.length;
}

// تابع برای به‌روزرسانی صفحه‌بندی
function renderPagination(data, currentpage, rowsperpage) {
    paginationNumbers.innerHTML = '';
    const totalPages = Math.ceil(data.length / rowsperpage);

    //در صورتی که یک صفحه داریم دکمه های قبلی و بعدی را پنهان کن و از تابع خارج شو
    if (totalPages <= 1) {
        pagination_btn.firstElementChild.classList.add('display_hidden')
        pagination_btn.lastElementChild.classList.add('display_hidden')
        return
    }

    // افزودن دکمه قبلی بعدی
    if (totalPages >= 2) {
        isprev === 0 ? addprev(data) : ''
        isnext === 0 ? addnext(data) : ''

        // فعال/غیرفعال کردن دکمه‌های قبلی و بعدی
        pagination_btn.children[0] ? pagination_btn.children[0].disabled = currentpage === 1 : '';
        pagination_btn.children[2] ? pagination_btn.children[2].disabled = currentpage === totalPages : '';

        // آشکار کردن دکمه‌های قبلی و بعدی
        pagination_btn.children[0].classList.remove('display_hidden')
        pagination_btn.children[2].classList.remove('display_hidden')


    }

    // همیشه صفحه اول نشان داده شود
    if (currentPage > 1) {
        addPageNumber(1, 1 === currentPage, data);
    }

    // اگر صفحه جاری بیشتر از 3 بود، ... نشان داده شود
    if (currentPage > 3) {
        addEllipsis();
    }

    // صفحه قبل از صفحه جاری (اگر وجود داشته باشد)
    if (currentPage > 2) {
        addPageNumber(currentPage - 1, false, data);

    }

    // صفحه جاری
    if (currentPage >= 1 && currentPage <= totalPages) {
        addPageNumber(currentPage, true, data);
    }

    // صفحه بعد از صفحه جاری (اگر وجود داشته باشد)
    if (currentPage < totalPages - 1) {
        addPageNumber(currentPage + 1, false, data);
    }

    // اگر صفحه جاری کمتر از مجموع صفحات منهای 2 بود، ... نشان داده شود
    if (currentPage < totalPages - 2) {
        addEllipsis();
    }

    // همیشه صفحه آخر نشان داده شود
    if (currentPage < totalPages) {
        addPageNumber(totalPages, totalPages === currentPage, data);
    }


}

//تابع کمکی برای اضافه کردن دکمه قبلی
function addprev(data) {

    pagination_btn.insertAdjacentHTML('afterbegin',
        ` 
            <button onclick='prevClick(${JSON.stringify(data)} )'  id="prevBtn" class="px-3 py-1.5 rounded border border-gray-300 text-gray-700 dark:text-gray-50 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed" disabled>
                قبلی
            </button>
        `
    )
    isprev = 1

}

// رویدادهای کلیک برای دکمه‌های قبلی
function prevClick(data) {

    if (currentPage > 1) {
        goToPage(currentPage - 1, data);
    }
}

//تابع کمکی برای اضافه کردن دکمه بعدی
function addnext(data) {
    pagination_btn.insertAdjacentHTML('beforeend',
        ` 
            <button id="nextBtn"  onclick='nextClick(${JSON.stringify(data)})' 
                class="px-3 py-1.5 rounded border border-gray-300 text-gray-700 dark:text-gray-50 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed" disabled>
                     بعدی
            </button>
        `
    )
    isnext = 1
}

// رویدادهای کلیک برای دکمه‌های  بعدی
function nextClick(data) {
    const totalPages = Math.ceil(data.length / rowsPerPage);
    if (currentPage < totalPages) {
        goToPage(currentPage + 1, data);
    }
}

// تابع کمکی برای اضافه کردن شماره صفحه
function addPageNumber(pageNumber, isActive, data) {

    const pageBtn = document.createElement('button');
    pageBtn.textContent = pageNumber;
    pageBtn.className = `px-3 py-1.5 dark:text-gray-50 rounded border ${isActive ? 'bg-blue-500 text-white border-blue-500' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`;
    pageBtn.addEventListener('click', () => goToPage(pageNumber, data));
    paginationNumbers.appendChild(pageBtn);
}

// تابع کمکی برای اضافه کردن سه نقطه
function addEllipsis() {
    const ellipsis = document.createElement('span');
    ellipsis.textContent = '...';
    ellipsis.className = 'px-2 text-gray-500';
    paginationNumbers.appendChild(ellipsis);
}

// تابع برای نمایش داده‌ها در جدول
function paginatedData(dataTable) {

    const start = (currentPage - 1) * rowsPerPage;
    const end = start + rowsPerPage;
    const pagData = dataTable.slice(start, end);
    return pagData

}

// تابع برای رفتن به صفحه خاص
function goToPage(page, data) {
    currentPage = page;
    renderTable(data, currentPage, rowsPerPage);
    renderPagination(data, currentPage, rowsPerPage);

}

// تابع برای نمایش داده‌ها در جدول محصولات
async function renderTableProduct(dataTable, currentpage, rowsperpage) {
    currentPage = currentpage
    rowsPerPage = rowsperpage
    tableBody.innerHTML = '';

    const start = (currentPage - 1) * rowsPerPage;
    const end = start + rowsPerPage;
    const paginatedData = await dataTable.slice(start, end);

    if (paginatedData.length === 0) {
        tableBody.innerHTML = `
                    <tr>
                        <td colspan="2" class="py-4 px-4 text-center text-gray-500">
                            موردی یافت نشد
                        </td>
                    </tr>
                `;
        return;
    }

    paginatedData.forEach((item, index) => {
        tableBody.insertAdjacentHTML('beforeend',
            `
            <tr class="border-b border-gray-100 dark:border-gray-800">

                                                    <td class="px-5 py-4 sm:px-6">
                                                        <p class="text-gray-500 text-theme-sm dark:text-gray-400">
                                                            ${index + 1}
                                                        </p>
                                                    </td>
                                                    <td class="px-5 py-4 sm:px-6">
                                                        <p class="text-gray-500 text-theme-sm dark:text-gray-400">
                                                            ${item.name}
                                                        </p>
                                                    </td>

                                                    <td class="px-5 py-4 sm:px-6">
                                                        <p class="text-gray-500 text-theme-sm dark:text-gray-400">
                                                            ${item.number}
                                                        </p>
                                                    </td>

                                                    <td class="px-5 py-4 sm:px-6">
                                                        <p class="text-gray-500 text-theme-sm dark:text-gray-400">
                                                            ${item.price.toLocaleString()}
                                                        </p>
                                                    </td>

                                                    <td class="px-5 py-4 sm:px-6">
                                                        <p class="text-gray-500 text-theme-sm dark:text-gray-400">
                                                           ${item.discount}%
                                                        </p>
                                                    </td>

                                                    <td class="px-5 py-4 sm:px-6">
                                                        <p class="text-gray-500 text-theme-sm dark:text-gray-400">
                                                            ${item.category}
                                                        </p>
                                                    </td>

                                                    <td class="px-5 py-4 sm:px-6">
                                                        <div class="flex items-center gap-3">
                                                            <div class="size-20 rounded-full">
                                                                <img class="w-full h-full"  src="${item.image}" alt="brand">
                                                            </div>

                                                        </div>
                                                    </td>

                                                    <td class="px-5 py-4 sm:px-6">
                                                        <p onclick="removeItemTable('${item.id}','محصول')" class="bg-red-100 text-xs text-red-600 dark:bg-red-500/15 dark:text-red-500 inline-block rounded-full px-4 py-3 ">
                                                            حذف
                                                        </p>
                                                    </td>

                                                    <td class="px-5 py-4 sm:px-6">
                                                        <p onclick="editproduct('${item.id}')" class="bg-green-100 text-xs text-green-600 dark:bg-green-500/15 dark:text-green-500 inline-block rounded-full px-4 py-3 ">
                                                            ویرایش
                                                        </p>
                                                    </td>

                                                </tr>
            `)

    });

    // به روز رسانی اطلاعات صفحه
    updateItemsInfo(dataTable);
}

// تابع برای نمایش داده‌ها در جدول کامنت ها
function renderTableComment(dataTable, currentpage, rowsperpage) {
    currentPage = currentpage
    rowsPerPage = rowsperpage
    tableBody.innerHTML = '';

    const start = (currentPage - 1) * rowsPerPage;
    const end = start + rowsPerPage;
    const paginatedData = dataTable.slice(start, end);

    if (paginatedData.length === 0) {
        tableBody.innerHTML = `
                    <tr>
                        <td colspan="2" class="py-4 px-4 text-center text-gray-500">
                            موردی یافت نشد
                        </td>
                    </tr>
                `;
        return;
    }

    paginatedData.forEach((item, index) => {
        tableBody.insertAdjacentHTML('beforeend',
            `
            <tr class="border-b border-gray-100 dark:border-gray-800">

                                                    <td class="px-5 py-4 sm:px-6">
                                                        <p class="text-gray-500 text-theme-sm dark:text-gray-400">
                                                            ${index + 1}
                                                        </p>
                                                    </td>
                                                    <td class="px-5 py-4 sm:px-6">
                                                        <p class="text-gray-500 text-theme-sm dark:text-gray-400">
                                                            ${item.sender}
                                                        </p>
                                                    </td>

                                                    <td class="px-5 py-4 sm:px-6">
                                                        <p class="text-gray-500 text-theme-sm dark:text-gray-400">
                                                            ${item.aboutproduct}
                                                        </p>
                                                    </td>

                                                    <td class="px-5 py-4 sm:px-6">
                                                        <p class="text-gray-500 text-theme-sm dark:text-gray-400">
                                                            ${item.body}
                                                        </p>
                                                    </td>

                                                    <td class="px-5 py-4 sm:px-6">
                                                        <p class="text-gray-500 text-theme-sm dark:text-gray-400">
                                                           ${item.data.slice(0, 10)}
                                                        </p>
                                                    </td>

                                                    <td class="px-5 py-4 sm:px-6 gap-0.5">
                                                        <div class=" flex items-center h-full">
                                                        ${Array(5 - item.score).fill(0)
                .map(score => '<img src="./images/svg/star.svg" alt="rating" class="course-box__star">')
                .join(' ')
            }
                                                        ${Array(item.score).fill(0)
                .map(score => '<img src="./images/svg/star_fill.svg" alt="rating" class="course-box__star">')
                .join(' ')
            }
                                                        </div>
                                                    </td>

                                                    <td class="px-5 py-4 sm:px-6">
                                                        <p class="text-gray-500 text-theme-sm dark:text-gray-400">
                                                            ${item.answer === ''
                ?
                `<p onclick="answercomment('${item.id}')" class="bg-green-100 text-center text-xs text-green-600 dark:bg-green-500/15 dark:text-green-500 inline-block rounded-sm px-4 py-3 max-w-14 w-full">
                                                                        پاسخ    
                                                                    </p>`
                : item.answer
            }

                                                        </p>
                                                    </td>

                                                     <td class="px-5 py-4 sm:px-6">
                                                        <p class="text-gray-500 text-theme-sm dark:text-gray-400">
                                                            ${item.status === 1 ? 'تایید شده' : 'تایید نشده'}
                                                        </p>
                                                    </td>

                                                     <td class="px-5 py-4 sm:px-6">
                                                     ${item.status === 1
                ?
                `<p onclick="statuscomment('${item.id}',${item.status})" class="bg-red-100 text-center text-xs text-red-600 dark:bg-red-500/15 dark:text-red-500 inline-block rounded-sm px-4 py-3 max-w-14 w-full">
                                                            رد
                                                        </p>`
                :
                `<p onclick="statuscomment('${item.id}',${item.status})" class="bg-green-100 text-center text-xs text-green-600 dark:bg-green-500/15 dark:text-green-500 inline-block rounded-sm px-4 py-3 max-w-14 w-full">
                                                            تایید
                                                        </p>`}
                                                       
                                                    </td>

                                                    <td class="px-5 py-4 sm:px-6">
                                                        <p onclick="removeItemTable('${item.id}','کامنت')" class="bg-red-100 text-xs text-red-600 dark:bg-red-500/15 dark:text-red-500 inline-block rounded-sm px-4 py-3 max-w-14 w-full">
                                                            حذف
                                                        </p>
                                                    </td>

                                                    

                                                </tr>
            `)

    });

    // به روز رسانی اطلاعات صفحه
    updateItemsInfo(dataTable);
}

// تابع برای نمایش داده‌ها در جدول کد تخفیف
async function renderTableDiscount(dataTable, currentpage, rowsperpage) {

    currentPage = currentpage
    rowsPerPage = rowsperpage

    const tableBody = document.getElementById('tableBody');
    tableBody.innerHTML = '';
    const pagData = await paginatedData(dataTable)

    if (pagData.length === 0) {
        tableBody.innerHTML = `
                        <tr>
                            <td colspan="2" class="py-4 px-4 text-center text-gray-500">
                                موردی یافت نشد
                            </td>
                        </tr>
                    `;
        return;
    }

    pagData.forEach((item, index) => {
        tableBody.insertAdjacentHTML('beforeend',
            `
                <tr class="border-b border-gray-100 dark:border-gray-800">
    
                                                        <td class="px-5 py-4 sm:px-6">
                                                            <p class="text-gray-500 text-theme-sm dark:text-gray-400">
                                                                ${index + 1}
                                                            </p>
                                                        </td>
                                                        <td class="px-5 py-4 sm:px-6">
                                                            <p class="text-gray-500 text-theme-sm dark:text-gray-400">
                                                                ${item.code}
                                                            </p>
                                                        </td>
    
                                                        <td class="px-5 py-4 sm:px-6">
                                                            <p class="text-gray-500 text-theme-sm dark:text-gray-400">
                                                                ${item.percent}
                                                            </p>
                                                        </td>
    
                                                        <td class="px-5 py-4 sm:px-6">
                                                            <p class="text-gray-500 text-theme-sm dark:text-gray-400">
                                                                ${item.datastart}
                                                            </p>
                                                        </td>
    
                                                        <td class="px-5 py-4 sm:px-6">
                                                            <p class="text-gray-500 text-theme-sm dark:text-gray-400">
                                                               ${item.dataend}
                                                            </p>
                                                        </td>
    
                                                        <td class="px-5 py-4 sm:px-6">
                                                        ${comparePersianDates(today, item.dataend) == 0
                ?
                `
                                                                    <p class="text-red-500 text-sm dark:text-red-400">
                                                                        غیر معتبر است
                                                                    </p>
                                                                `
                :
                `
                                                                    <p class="text-green-500 text-sm dark:text-green-400">
                                                                         معتبر است
                                                                    </p>
                                                                `
            }
                                                            
                                                        </td>
    
                                                        <td class="px-5 py-4 sm:px-6">
                                                            <p onclick="removeItemTable('${item.id}','کد تخفیف')" class="bg-red-100 text-xs text-red-600 dark:bg-red-500/15 dark:text-red-500 inline-block rounded-full px-4 py-3 ">
                                                                حذف
                                                            </p>
                                                        </td>
    
                                                        <td class="px-5 py-4 sm:px-6">
                                                            <p onclick="editdiscount('${item.id}')" class="bg-green-100 text-xs text-green-600 dark:bg-green-500/15 dark:text-green-500 inline-block rounded-full px-4 py-3 ">
                                                                ویرایش
                                                            </p>
                                                        </td>
    
                                                    </tr>
                `)

    });

    // به روز رسانی اطلاعات صفحه
    updateItemsInfo(dataTable);
}

//تابع مقایسه تاریخ شمسی
function comparePersianDates(d1, d2) {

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

//تبدیل اعداد فارسی به انگلیسی
function toEnglishDigits(str) {
    return str.replace(/[۰-۹]/g, d => "۰۱۲۳۴۵۶۷۸۹".indexOf(d));
}

//حذف محصول
function removeItemTable(Id, namePage) {
    showSwal(`ایا می خواهید این ${namePage} را حذف کنید؟`, 'warning', ['نه', 'بله'], async (result) => {
        if (result) {
            showSwal(`${namePage} با موفقیت حذف شد`, 'success', 'خیلی هم عالی',
                () => {
                    let newArray = filteredData.filter((item) => item.id !== Id);
                    filteredData = newArray
                    renderTable(filteredData, currentPage, rowsPerPage);
                    renderPagination(filteredData, currentPage, rowsPerPage);
                })
        }
    })
}

//ویرایش محصول
function editproduct(productId) {

    const modal_product = document.getElementById('modal_product');
    const product_nameInput = document.querySelector('#product_name')
    const product_priceInput = document.querySelector('#product_price')
    const product_discountInput = document.querySelector('#product_discount')
    const product_numberInput = document.querySelector('#product_number')
    const product_categoryInput = document.querySelector('#product_category')
    const product_imgInput = document.querySelector('#product_img')
    const product_imgShow = document.querySelector('#product_img-show')
    const product_save = document.querySelector('#product_save')
    let categoryValue
    product_categoryInput.addEventListener("change", (event) => (categoryValue = event.target.value));


    showSwal('ایا می خواهید این محصول را ویرایش کنید؟', 'warning', ['نه', 'بله'], async (result) => {
        if (result) {
            wrapper_page.classList.add('display_hidden')
            modal_product.classList.add('display_flex')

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

            let productEdit = filteredData.find(item => item.id === productId);
            product_nameInput.value = productEdit.name
            product_priceInput.value = productEdit.price.toLocaleString()
            product_discountInput.value = productEdit.discount
            product_numberInput.value = productEdit.number
            product_imgShow.setAttribute('src', productEdit.image)
            // یا برای پیدا کردن index
            categoryValue = productEdit.category
            const productIndex = filteredCategory.findIndex(item => item === productEdit.category);
            product_categoryInput.selectedIndex = productIndex + 1;

            product_save.innerHTML = 'ویرایش محصول'
            product_save.addEventListener('click', event => {


                filteredData = sampleDataProduct.map(item =>
                    item.id === productId
                        ?
                        {
                            ...item,
                            name: product_nameInput.value.trim(),
                            price: product_priceInput.value.trim(),
                            discount: product_discountInput.value.trim(),
                            number: product_numberInput.value.trim(),
                            category: categoryValue,
                            image: product_imgShow.src
                        }
                        : item
                );

                wrapper_page.classList.remove('display_hidden')
                modal_product.classList.remove('display_flex')
                renderTable(filteredData, currentPage, rowsPerPage);
                renderPagination(filteredData, currentPage, rowsPerPage);


            })

        }
    })

}

//ویرایش کد تخفیف
function editdiscount(discountId) {

    const modal_discount = document.querySelector('#modal_discount')
    const discount_codeInput = document.getElementById('discount_code')
    const discount_percentInput = document.getElementById('discount_percent')
    const discount_save = document.getElementById('discount_save')

    showSwal('ایا می خواهید این کد تخفیف را ویرایش کنید؟', 'warning', ['نه', 'بله'], async (result) => {
        if (result) {
            wrapper_page.classList.add('display_hidden')
            modal_discount.classList.add('display_flex')

            let discountEdit = sampleDataDiscount.find(item => item.id === discountId);
            discount_codeInput.value = discountEdit.code
            discount_percentInput.value = discountEdit.percent
            $("#date_start").val(discountEdit.datastart);
            $("#date_end").val(discountEdit.dataend);

            discount_save.innerHTML = 'ویرایش کد تخفیف'

            discount_save.addEventListener('click', event => {

                filteredData = filteredData.map(item =>
                    item.id === discountId
                        ?
                        {
                            ...item,
                            code: discount_codeInput.value.trim(),
                            percent: discount_percentInput.value.trim(),
                            datastart: $("#date_start").val().trim(),
                            dataend: $("#date_end").val().trim(),

                        }
                        : item
                );

                wrapper_page.classList.remove('display_hidden')
                modal_discount.classList.remove('display_flex')

                renderTable(filteredData, currentPage, rowsPerPage);
                renderPagination(filteredData, currentPage, rowsPerPage);


            })

        }
    })

}

//پاسخ دادن به کامنت ها
function answercomment(commentId) {
    swal({
        title: 'متن پاسخ را وارد کنید',
        content: 'input',
        buttons: 'ثبت پاسخ',
    }).then(body => {
        if (body) {
            filteredData = sampleDataComment.map(item =>
                item.id === commentId
                    ?
                    {
                        ...item,
                        answer: body

                    }
                    : item
            );

            renderTable(filteredData, currentPage, rowsPerPage);
            renderPagination(filteredData, currentPage, rowsPerPage);
        }
    })
}

function statuscomment(commentId, status) {

    if (status === 1) {
        showSwal('ایا می خواهید این کامنت را رد کنید؟', 'warning', ['نه', 'بله'], async (result) => {
            if (result) {
                showSwal('کامنت با موفقیت رد شد', 'success', 'خیلی هم عالی',
                    () => {
                        filteredData = sampleDataComment.map(item =>
                            item.id === commentId
                                ?
                                {
                                    ...item,
                                    status: 0

                                }
                                : item
                        );

                        renderTable(filteredData, currentPage, rowsPerPage);
                        renderPagination(filteredData, currentPage, rowsPerPage);
                    })

            }
        })
    } else {
        showSwal('ایا می خواهید این کامنت را تایید کنید؟', 'warning', ['نه', 'بله'], async (result) => {
            if (result) {
                showSwal('کامنت با موفقیت تایید شد', 'success', 'خیلی هم عالی',
                    () => {
                        filteredData = sampleDataComment.map(item =>
                            item.id === commentId
                                ?
                                {
                                    ...item,
                                    status: 1

                                }
                                : item
                        );

                        renderTable(filteredData, currentPage, rowsPerPage);
                        renderPagination(filteredData, currentPage, rowsPerPage);
                    })

            }
        })
    }


}


export {
    renderPagination, paginatedData, updateItemsInfo, prevClick, nextClick,
    renderTable, removeItemTable,
    editdiscount,
    editproduct, comparePersianDates,
    answercomment, statuscomment
}






