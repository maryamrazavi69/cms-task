//داده های ادمین ثبت نام شده
const sampleDataUser = [
    {id:1, name:'مریم رضوی', username:'admin', email:'admin@yahoo.com',phone:'09131111111', password:'admin123', rol:'admin', token:'efrt52klmchjs89', image:'/cms-task/public/images/user-03.jpg'},
    {id:2, name:'علی احمدی', username:'ali', email:'ali@yahoo.com',phone:'091322222', password:'ali123', rol:'user', token:'mvkfdfjidjf4232', image:'/cms-task/public/images/user-02.jpg'}
]


//  داده‌های نمونه برای جدول محصولات
const sampleDataProduct = [
    { id: "1", name: "خط چشم نمدی لاین اکسپرس کالیستا", number: 10, price: 416000, discount: 5, category: "لوازم آرایشی", image: "/cms-task/public/images/product/p1.jpg" },
    { id: "2", name: "کانسیلر جنتل تاچ بلک دایموند مای", number: 5, price: 220000, discount: 7, category: "لوازم آرایشی", image: "/cms-task/public/images/product/p2.jpg" },
    { id: "3", name: "سی سی کرم سینره SPF 40", number: 1, price: 390000, discount: 0, category: "لوازم آرایشی", image: "/cms-task/public/images/product/p3.jpg" },
    { id: "4", name: "اسپری تثبیت کننده آرایش ژنوبایوتیک", number: 18, price: 565000, discount: 0, category: "لوازم آرایشی", image: "/cms-task/public/images/product/p4.jpg" },
    { id: "5", name: "پرایمر صورت پرفکت شون", number: 2, price: 732000, discount: 15, category: "لوازم آرایشی", image: "/cms-task/public/images/product/p5.jpg" },

    { id: "6", name: "کرم پمپی آبرسان کلاژن کامان مناسب انواع پوست", number: 4, price: 382500, discount: 0, category: "مراقبت پوست", image: "/cms-task/public/images/product/p6.jpg" },
    { id: "7", name: "کرم مرطوب کننده تیوپی آرگان کامان", number: 0, price: 106000, discount: 5, category: "مراقبت پوست", image: "/cms-task/public/images/product/p7.jpg" },
    { id: "8", name: "لوسیون بدن اپتیمال هیدروسنس نئودرم", number: 2, price: 126600, discount: 8, category: "مراقبت پوست", image: "/cms-task/public/images/product/p8.jpg" },
    { id: "9", name: "کرم مرطوب کننده تیوپی کامان مناسب پوست خیلی خشک", number: 5, price: 99500, discount: 6, category: "مراقبت پوست", image: "/cms-task/public/images/product/p9.jpg" },
    { id: "10", name: "لوسیون بدن آرگان نئودرم مناسب پوست خیلی خشک", number: 9, price: 10, discount: 140700, category: "مراقبت پوست", image: "/cms-task/public/images/product/p10.jpg" },

    { id: "11", name: "شامپو ضد ریزش مینوتا سریتا مناسب موهای چرب", number: 1, price: 315000, discount: 15, category: "مراقبت و زیبایی مو", image: "/cms-task/public/images/product/p11.jpg" },
    { id: "12", name: "ماسک مو کراتینه سریتا بیوتی", number: 2, price: 125000, discount: 5, category: "مراقبت و زیبایی مو", image: "/cms-task/public/images/product/p12.jpg" },
    { id: "13", name: "شامپو روزانه لافارر مخصوص موهای چرب", number: 5, price: 223000, discount: 5, category: "مراقبت و زیبایی مو", image: "/cms-task/public/images/product/p13.jpg" },
    { id: "14", name: "اسپری نرم کننده و حالت دهنده مو لافارر", number: 4, price: 135600, discount: 10, category: "مراقبت و زیبایی مو", image: "/cms-task/public/images/product/p14.jpg" },
    { id: "15", name: "شامپو ضد شوره فولیکا مخصوص موهای خشک", number: 5, price: 125000, discount: 10, category: "مراقبت و زیبایی مو", image: "/cms-task/public/images/product/p15.jpg" },

    { id: "16", name: "اسپری بدن زنانه شی مدل Clubber", number: 5, price: 144900, discount: 15, category: "عطر و خوشبو کننده", image: "/cms-task/public/images/product/p16.jpg" },
    { id: "17", name: "اسپری بدن زنانه مای مدل Betty", number: 4, price: 220000, discount: 10, category: "عطر و خوشبو کننده", image: "/cms-task/public/images/product/p17.jpg" },
    { id: "18", name: "اسپری بدن زنانه مای مدل Classy", number: 0, price: 685000, discount: 20, category: "عطر و خوشبو کننده", image: "/cms-task/public/images/product/p18.jpg" },
    { id: "19", name: "بادی اسپلش مردانه مای مدل آیسی ویو", number: 8, price: 189000, discount: 10, category: "عطر و خوشبو کننده", image: "/cms-task/public/images/product/p19.jpg" },
    { id: "20", name: "بادی اسپلش زنانه اکلیلی مجیک ممنتس مای", number: 20, price: 99000, discount: 5, category: "عطر و خوشبو کننده", image: "/cms-task/public/images/product/p20.jpg" },

];

//داده های نمونه برای دسته بندی محصول
const sampleDataCategory = ['لوازم آرایشی', 'مراقبت پوست', 'مراقبت و زیبایی مو', 'عطر و خوشبو کننده']

//  داده‌های نمونه برای جدول کامنت ها
const sampleDataComment = [
    { id: "1", sender: "احسان احمدی", aboutproduct: "خط چشم نمدی لاین اکسپرس کالیستا", body: "محصول بی نظیری است", data: "1402/02/06::12:59", score: 5, answer: "ممنون", status: 1 },
    { id: "2", sender: "ساسان مقدم", aboutproduct: "کرم پمپی آبرسان کلاژن کامان مناسب انواع پوست", body: "ارزش خرید دارد عالی", data: "1402/09/05::14:59", score: 5, answer: "", status: 0 },
    { id: "3", sender: "رویا حسنی", aboutproduct: "شامپو ضد ریزش مینوتا سریتا مناسب موهای چرب", body: "ریزش مو را بیشتر می کند نخرید", data: "1401/08/06::12:59", score: 1, answer: "", status: 1 },
    { id: "4", sender: "مهسا هاشمی", aboutproduct: "اسپری بدن زنانه شی مدل Clubber", body: "بوی ملایمی داره", data: "1401/02/06::12:59", score: 4, answer: "سپاس", status: 1 },
    { id: "5", sender: "رستا نشاط", aboutproduct: "لوسیون بدن اپتیمال هیدروسنس نئودرم", body: "بد", data: "1401/01/06::12:59", score: 1, answer: "", status: 0 },
    { id: "6", sender: "محمد علی یاری", aboutproduct: "کرم پمپی آبرسان کلاژن کامان مناسب انواع پوست", body: "جذب پوست نمیشه", data: "1400/02/06::12:59", score: 1, answer: "", status: 1 },
    { id: "7", sender: "اریا رادان", aboutproduct: "اسپری بدن زنانه شی مدل Clubber", body: "عالی", data: "1401/01/06::12:59", score: 5, answer: "", status: 1 },

];

//  داده‌های نمونه برای جدول تخفیفات
const sampleDataDiscount = [
    { id: "1", code: "off1", percent: 50, datastart: "1400/06/15", dataend: "1400/06/17" },
    { id: "2", code: "strat", percent: 30, datastart: "1401/06/15", dataend: "1401/06/20" },
    { id: "3", code: "noroz", percent: 10, datastart: "1402/06/15", dataend: "1402/06/16" },
    { id: "4", code: "mehr", percent: 60, datastart: "1404/06/15", dataend: "1404/06/30" },
];

export { sampleDataUser, sampleDataProduct, sampleDataCategory, sampleDataComment, sampleDataDiscount }
