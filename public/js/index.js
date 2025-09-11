
import {loadTheme,isLogin} from './shared.js'
window.addEventListener('load', event => {
    const loaded = document.querySelector('#loaded')
    const daily = ['شنبه', 'یکشنبه', 'دوشنبه', 'سه شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه']
    const Daily_Sales = ['5,000,000', '3,000,000', '4,250,000', '589,000', '7,689,000', '12,000,000', '50,000,000']


    //hidden loaded and show website
    setTimeout(() => {
        loaded.classList.add('hidden') 
    }, 500);

    //لود کردن تم
    loadTheme() 
    
    // چک کردن لاگین بودن
    if (!isLogin) {
        location.replace("public/login.html");
    }

    //Weekly sales chart
    const ctx = document.getElementById('Sales_Chart');
    const salesData = Daily_Sales.map(sale => {
        return parseInt(sale.replace(/,/g, ''), 10);
    });

    if (ctx !== null) {

        new Chart(ctx, {
            type: 'line',
            data: {
                labels: daily,
                datasets: [{
                    label: 'فروش',
                    data: salesData,
                    borderWidth: 1,
                    pointRadius: 4,
                    pointWidth: 5,
                    borderColor: '#4050E7',
                    pointBackgroundColor: '#f9f9f9',
                    pointBorderColor: '#4050E7',
                    fill: true,
                    maxBarThickness: 1,
                    backgroundColor: "transparent"
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                indexAxis: 'x',
                rtl: true,

                plugins: {
                    legend: {
                        display: false,
                    },
                },
                scales: {
                    y: {
                        position: 'right',
                        suggestedMin: 0,
                        suggestedMax: 25,
                        beginAtZero: true,
                        grid: {
                            color: '#EAEAEA',
                            drawBorder: false,
                            drawTicks: false,
                            drawOnChartArea: true,
                        },
                        border: {
                            color: 'transparent'
                        },
                        ticks: {
                            padding: 20,
                            font: {
                                size: 14,
                                weight: 400,
                            },
                            color: '#A9A9A9',
                            callback: function (value) {
                                return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + ' تومان';
                            }
                        }
                    },
                    x: {
                        grid: {
                            color: '#EAEAEA',
                            drawBorder: false,
                            drawTicks: false,
                            drawOnChartArea: true,
                            display: false
                        },
                        border: {
                            color: 'transparent',
                            display: false
                        },
                        ticks: {
                            padding: 10,
                            font: {
                                size: 14,
                                weight: 400,
                            },
                            color: '#37393B'
                        },
                        reverse: true,
                        // این گزینه‌های جدید را اضافه کنید
                        offset: true, // برای ایجاد فضای اضافی در دو طرف
                        bounds: 'ticks', // تضمین می‌کند که تیک‌ها کامل نمایش داده شوند
                        // تنظیمات مربوط به padding چارت
                        afterFit: function (scale) {
                            scale.paddingLeft = 10; // padding سمت چپ
                            scale.paddingRight = 10; // padding سمت راست
                        }
                    }
                },
                // این بخش را نیز اضافه کنید
                layout: {
                    padding: {
                        left: 10,
                        right: 10,
                        top: 10,
                        bottom: 10
                    }
                }
            }
        });
    }


})