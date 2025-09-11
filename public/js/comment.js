import { sampleDataComment } from './sampledata.js'
import { loadTheme, isLogin, exportToJson, exportToCsv } from './shared.js'
import { renderPagination, prevClick, nextClick, renderTable, removeItemTable, answercomment, statuscomment } from './pagination.js'

window.prevClick = prevClick
window.nextClick = nextClick
window.removeItemTable = removeItemTable
window.answercomment = answercomment
window.statuscomment = statuscomment


window.addEventListener('load', event => {

    //متغییر ها
    let currentPage = 1;
    const rowsPerPage = 3;
    let filteredData = [...sampleDataComment];
    let filterAnsewer = -1;
    let filterConfrim = -1;

    // عناصر DOM
    const loaded = document.querySelector('#loaded')
    const searchInput = document.getElementById('searchInput');
    const comment_filter = document.getElementById('comment_filter');
    const filter_dropdown = document.getElementById('filter_dropdown');
    const filter_dropdownCloseBtn = document.getElementById('filter_dropdown-close-btn');
    const ansewer_ok = document.getElementById('ansewer_ok');
    const ansewer_no = document.getElementById('ansewer_no');
    const confirm = document.getElementById('confirm');
    const reject = document.getElementById('reject');
    const filter_btn = document.getElementById('filter_btn');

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

    document.querySelectorAll('input[type="radio"][name="ansewer"]').forEach(r => r.checked = false);
    document.querySelectorAll('input[type="radio"][name="confirm"]').forEach(r => r.checked = false);

    comment_filter.addEventListener('click', event => {
        filter_dropdown.classList.toggle('display_flex')
    })

    filter_dropdownCloseBtn.addEventListener('click', event => {
        filter_dropdown.classList.remove('display_flex')
    })

    ansewer_ok.addEventListener("change", (event) => (filterAnsewer = event.target.value));
    ansewer_no.addEventListener("change", (event) => (filterAnsewer = event.target.value));
    confirm.addEventListener("change", (event) => (filterConfrim = event.target.value));
    reject.addEventListener("change", (event) => (filterConfrim = event.target.value));

    //فیلتر کردن کامنت ها
    const filterComment = () => {

        if (filterAnsewer === -1 && filterConfrim === -1) {
            filteredData = [...sampleDataComment];
        } else {
            let answerFiltered = [];
            let statusFiltered = [];

            // شرط answer
            if (filterAnsewer === '0') {
                answerFiltered = sampleDataComment.filter(item => item.answer === "");
            } else if (filterAnsewer === '1') {
                answerFiltered = sampleDataComment.filter(item => item.answer !== "");
            }

            //شرط status
            if (filterConfrim === 0) {
                statusFiltered = sampleDataComment.filter(item => item.status === 0);
            } else if (filterConfrim === 1) {
                statusFiltered = sampleDataComment.filter(item => item.status === 1);
            }

            // ترکیب OR
            const combined = [...answerFiltered, ...statusFiltered];
            // حذف تکراری‌ها بر اساس id
            const seen = new Set();
            filteredData = combined.filter(item => {
                if (seen.has(item.id)) {
                    return false;
                } else {
                    seen.add(item.id);
                    return true;
                }
            });

        }

    }

    //رویداد فیلتر
    filter_btn.addEventListener('click', (event) => {

        filterComment()
        currentPage = 1;
        renderTable(filteredData, currentPage, rowsPerPage);
        renderPagination(filteredData, currentPage, rowsPerPage);
        filter_dropdown.classList.remove('display_flex')
    })



    download_json.addEventListener('click', event => {
        exportToJson('لیست کامنت ها', filteredData)
    })

    download_CSV.addEventListener('click', event => {
        exportToCsv('لیست کامنت ها', filteredData)

    })

    // مقداردهی اولیه
    renderTable(filteredData, currentPage, rowsPerPage);
    renderPagination(filteredData, currentPage, rowsPerPage);
})