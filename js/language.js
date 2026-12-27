/* =====================================================
   FLUENT FLOW | SITE-WIDE LANGUAGE SYSTEM
   English / Dari / Pashto
===================================================== */

(() => {
    "use strict";

    const dataTranslations = {
        en: {
            nav_home: "Home",
            nav_courses: "Courses",
            nav_teachers: "Teachers",
            nav_about: "About",
            nav_contact: "Contact",
            nav_login: "Login",
            nav_register: "Get Started",
            hero_badge: "YOUR FUTURE STARTS HERE",
            hero_description: "Transform your English skills with expert teachers, interactive lessons and a learning experience designed around your success.",
            hero_start: "Start Learning",
            hero_test: "Discover Your Level"
        },
        fa: {
            nav_home: "صفحه اصلی",
            nav_courses: "دوره‌ها",
            nav_teachers: "استادان",
            nav_about: "درباره ما",
            nav_contact: "تماس با ما",
            nav_login: "ورود",
            nav_register: "شروع کنید",
            hero_badge: "آینده شما از اینجا آغاز می‌شود",
            hero_description: "مهارت‌های زبان انگلیسی خود را با استادان متخصص، درس‌های تعاملی و تجربه آموزشی مدرن تقویت کنید.",
            hero_start: "شروع یادگیری",
            hero_test: "تعیین سطح زبان"
        },
        ps: {
            nav_home: "کور پاڼه",
            nav_courses: "کورسونه",
            nav_teachers: "ښوونکي",
            nav_about: "زموږ په اړه",
            nav_contact: "اړیکه",
            nav_login: "ننوتل",
            nav_register: "پیل وکړئ",
            hero_badge: "ستاسو راتلونکی له همدې ځایه پیلېږي",
            hero_description: "د متخصصو ښوونکو، متقابلو درسونو او عصري زده‌کړې له لارې د انګلیسي ژبې مهارتونه پیاوړي کړئ.",
            hero_start: "زده‌کړه پیل کړئ",
            hero_test: "د خپلې کچې معلومول"
        }
    };

    const phraseRows = [
        ["Overview", "عمومی", "لنډیز"],
        ["Teacher Overview", "عمومی استاد", "د ښوونکي لنډیز"],
        ["Teacher Dashboard", "داشبورد استاد", "د ښوونکي ډشبورډ"],
        ["Student Dashboard", "داشبورد شاگرد", "د زده‌کوونکي ډشبورډ"],
        ["Admin Dashboard", "داشبورد مدیر", "د مدیر ډشبورډ"],
        ["My Classes", "صنف‌های من", "زما ټولګي"],
        ["My Students", "شاگردان من", "زما زده‌کوونکي"],
        ["Students", "شاگردان", "زده‌کوونکي"],
        ["Teachers", "استادان", "ښوونکي"],
        ["Courses", "دوره‌ها", "کورسونه"],
        ["Beginner", "مبتدی", "پیل کوونکی"],
        ["Intermediate", "متوسط", "منځنۍ کچه"],
        ["Advanced", "پیشرفته", "لوړه کچه"],
        ["Flexible", "انعطاف‌پذیر", "انعطاف‌منونکی"],
        ["INTERNATIONAL EXAM", "آزمون بین‌المللی", "نړیواله ازموینه"],
        ["SKILL DEVELOPMENT", "توسعه مهارت", "د مهارتونو وده"],
        ["CEFR", "CEFR", "CEFR"],
        ["Classes", "صنف‌ها", "ټولګي"],
        ["Attendance", "حاضری", "حاضري"],
        ["Assignments", "تکالیف", "کورني دندې"],
        ["Gradebook", "نمره‌دهی", "د نمرو کتاب"],
        ["Class Schedule", "برنامه صنف", "د ټولګي مهالویش"],
        ["Schedule", "برنامه", "مهالویش"],
        ["Learning Resources", "منابع آموزشی", "د زده‌کړې سرچینې"],
        ["Study Resources", "منابع درسی", "د مطالعې سرچینې"],
        ["Class Announcements", "اعلان‌های صنف", "د ټولګي خبرتیاوې"],
        ["My Profile", "پروفایل من", "زما پېژندپاڼه"],
        ["Account Settings", "تنظیمات حساب", "د حساب امستنې"],
        ["Teacher Menu", "منوی استاد", "د ښوونکي مېنو"],
        ["Administration", "مدیریت", "اداره"],
        ["Account", "حساب", "حساب"],
        ["System", "سیستم", "سیسټم"],
        ["Sign Out", "خروج", "وتل"],
        ["Login", "ورود", "ننوتل"],
        ["Sign In", "ورود به حساب", "ننوتل"],
        ["Admin", "مدیر", "مدیر"],
        ["Don't have an account?", "حساب کاربری ندارید؟", "حساب نه لرئ؟"],
        ["Get Started", "شروع کنید", "پیل وکړئ"],
        ["Start Learning", "شروع یادگیری", "زده‌کړه پیل کړئ"],
        ["Discover Your Level", "تعیین سطح زبان", "د خپلې کچې معلومول"],
        ["Welcome Back", "خوش آمدید", "بیا ښه راغلاست"],
        ["Welcome back", "خوش آمدید", "بیا ښه راغلاست"],
        ["Welcome back, {name}!", "خوش آمدید، {name}!", "{name}، بیا ښه راغلاست!"],
        ["Your future starts here", "آینده شما از اینجا آغاز می‌شود", "ستاسو راتلونکی له همدې ځایه پیلېږي"],
        ["Manage your classes and students.", "صنف‌ها و شاگردان خود را مدیریت کنید.", "خپل ټولګي او زده‌کوونکي اداره کړئ."],
        ["Manage and monitor your online academy.", "آکادمی آنلاین خود را مدیریت و نظارت کنید.", "خپل انلاین اکاډمي اداره او وڅارئ."],
        ["Active Classes", "صنف‌های فعال", "فعال ټولګي"],
        ["Total Students", "مجموع شاگردان", "ټول زده‌کوونکي"],
        ["Pending Submissions", "تکالیف بررسی‌نشده", "نه ارزول شوې دندې"],
        ["Classes This Week", "صنف‌های این هفته", "د دې اونۍ ټولګي"],
        ["Currently teaching", "در حال تدریس", "اوس مهال تدریس"],
        ["Across all classes", "در تمام صنف‌ها", "په ټولو ټولګیو کې"],
        ["Need your review", "نیازمند بررسی شما", "ستاسو ارزونې ته اړتیا لري"],
        ["Weekly schedule", "برنامه هفتگی", "اونیز مهالویش"],
        ["Quick Actions", "دسترسی سریع", "چټک کارونه"],
        ["Access your most important teaching tools.", "به مهم‌ترین ابزارهای تدریس خود دسترسی داشته باشید.", "د تدریس مهمو وسایلو ته لاسرسی ومومئ."],
        ["Take Attendance", "ثبت حاضری", "حاضري واخلئ"],
        ["Create Assignment", "ایجاد تکلیف", "دنده جوړه کړئ"],
        ["Enter Grades", "ثبت نمره‌ها", "نمرې ولیکئ"],
        ["Manage Schedule", "مدیریت برنامه", "مهالویش اداره کړئ"],
        ["View All", "مشاهده همه", "ټول وګورئ"],
        ["ACTIVE", "فعال", "فعال"],
        ["Active", "فعال", "فعال"],
        ["Group class", "صنف گروهی", "ډله‌ییز ټولګی"],
        ["Private class", "صنف خصوصی", "ځانګړی ټولګی"],
        ["students", "شاگرد", "زده‌کوونکي"],
        ["student", "شاگرد", "زده‌کوونکی"],
        ["No approved classes", "صنف تأییدشده‌ای وجود ندارد", "تایید شوي ټولګي نشته"],
        ["No approved enrollments are assigned to your account yet.", "هنوز ثبت‌نام تأییدشده‌ای به حساب شما اختصاص نیافته است.", "تر اوسه ستاسو حساب ته کوم تایید شوی نوم‌لیکنه نه ده سپارل شوې."],
        ["No approved students are currently assigned.", "در حال حاضر شاگرد تأییدشده‌ای به شما اختصاص ندارد.", "اوس مهال تاسو ته تایید شوي زده‌کوونکي نه دي سپارل شوي."],
        ["No sessions scheduled. Add a session above.", "هیچ جلسه‌ای برنامه‌ریزی نشده است. از بالا جلسه اضافه کنید.", "کومه ناسته مهالویش شوې نه ده. له پورته یوه ناسته ورزیاته کړئ."],
        ["No assignments yet. Create one above.", "هنوز تکلیفی وجود ندارد. از بالا یکی ایجاد کنید.", "تر اوسه دنده نشته. له پورته یوه جوړه کړئ."],
        ["Loading your approved classes…", "در حال بارگذاری صنف‌های تأییدشده…", "ستاسو تایید شوي ټولګي لوډ کېږي…"],
        ["Loading approved students…", "در حال بارگذاری شاگردان تأییدشده…", "تایید شوي زده‌کوونکي لوډ کېږي…"],
        ["Loading your schedule…", "در حال بارگذاری برنامه شما…", "ستاسو مهالویش لوډ کېږي…"],
        ["Loading assignments…", "در حال بارگذاری تکالیف…", "دندې لوډ کېږي…"],
        ["Select a class", "یک صنف انتخاب کنید", "یو ټولګی وټاکئ"],
        ["No approved classes", "صنف تأییدشده‌ای وجود ندارد", "تایید شوي ټولګي نشته"],
        ["Select a session", "یک جلسه انتخاب کنید", "یوه ناسته وټاکئ"],
        ["Scheduled session", "جلسه برنامه‌ریزی‌شده", "مهالویش شوې ناسته"],
        ["Select an assignment", "یک تکلیف انتخاب کنید", "یوه دنده وټاکئ"],
        ["Select an assignment to review submissions.", "برای بررسی پاسخ‌ها یک تکلیف انتخاب کنید.", "د سپارل شویو دندو د ارزونې لپاره یوه دنده وټاکئ."],
        ["Record attendance for one of your scheduled sessions.", "حاضری یکی از جلسه‌های برنامه‌ریزی‌شده خود را ثبت کنید.", "د خپلو مهالویش شویو ناستو حاضري ثبت کړئ."],
        ["Create work for an approved class and review submissions.", "برای یک صنف تأییدشده تکلیف بسازید و پاسخ‌ها را بررسی کنید.", "د تایید شوي ټولګي لپاره دنده جوړه او سپارل شوې دندې وارزوئ."],
        ["Review submissions and return scores with feedback.", "پاسخ‌ها را بررسی کرده و نمره و بازخورد بدهید.", "سپارل شوې دندې وارزوئ او نمرې او نظرونه ورکړئ."],
        ["Share useful learning materials with your classes.", "منابع آموزشی مفید را با صنف‌های خود به اشتراک بگذارید.", "ګټور درسي مواد له خپلو ټولګیو سره شریک کړئ."],
        ["Send updates to students enrolled in your classes.", "به شاگردان ثبت‌نام‌شده در صنف‌های خود خبر بدهید.", "په خپلو ټولګیو کې نوم‌لیکنو زده‌کوونکو ته خبرتیاوې واستوئ."],
        ["Save attendance", "ذخیره حاضری", "حاضري خوندي کړئ"],
        ["Add session", "افزودن جلسه", "ناسته ورزیاته کړئ"],
        ["Publish assignment", "انتشار تکلیف", "دنده خپره کړئ"],
        ["Share resource", "اشتراک‌گذاری منبع", "سرچینه شریکه کړئ"],
        ["Send to class", "ارسال به صنف", "ټولګي ته ولېږئ"],
        ["Save profile", "ذخیره پروفایل", "پېژندپاڼه خوندي کړئ"],
        ["Email me a password reset link", "ارسال لینک بازنشانی رمز", "د پټنوم بیاټاکلو لینک راولېږئ"],
        ["Edit", "ویرایش", "سمون"],
        ["Review", "بررسی", "ارزونه"],
        ["Cancel", "لغو", "لغوه کول"],
        ["Archive", "بایگانی", "آرشیف"],
        ["Republish", "انتشار دوباره", "بیا خپرول"],
        ["Save", "ذخیره", "خوندي کول"],
        ["Submit", "ارسال", "سپارل"],
        ["Search", "جستجو", "لټون"],
        ["Filter", "فیلتر", "چاڼ"],
        ["Refresh", "تازه‌سازی", "تازه کول"],
        ["Date and time", "تاریخ و زمان", "نېټه او وخت"],
        ["Duration (minutes)", "مدت (دقیقه)", "موده (دقیقې)"],
        ["Online meeting link (optional)", "لینک جلسه آنلاین (اختیاری)", "د انلاین ناستې لینک (اختیاري)"],
        ["Session title", "عنوان جلسه", "د ناستې سرلیک"],
        ["Maximum points", "حداکثر نمره", "اعظمي نمرې"],
        ["Instructions", "دستورالعمل", "لارښوونې"],
        ["Due date", "مهلت تحویل", "د سپارلو نېټه"],
        ["Resource title", "عنوان منبع", "د سرچینې سرلیک"],
        ["Link (https://)", "لینک (https://)", "لینک (https://)"],
        ["Description", "توضیحات", "تشریح"],
        ["Preferred time", "زمان ترجیحی", "غوره شوی وخت"],
        ["STUDENT", "شاگرد", "زده‌کوونکی"],
        ["CLASS", "صنف", "ټولګی"],
        ["STATUS", "وضعیت", "حالت"],
        ["NOTE", "یادداشت", "یادښت"],
        ["PREFERRED TIME", "زمان ترجیحی", "غوره شوی وخت"],
        ["Full name", "نام کامل", "بشپړ نوم"],
        ["Phone", "شماره تلفن", "د تلیفون شمېره"],
        ["Account email", "ایمیل حساب", "د حساب برېښنالیک"],
        ["Signed in as", "واردشده با حساب", "ننوتل د دې حساب له لارې"],
        ["Present", "حاضر", "حاضر"],
        ["Late", "با تأخیر", "ناوخته"],
        ["Absent", "غایب", "غایب"],
        ["Graded", "نمره‌دهی‌شده", "نمره ورکړل شوې"],
        ["Submitted", "ارسال‌شده", "سپارل شوې"],
        ["Scheduled", "برنامه‌ریزی‌شده", "مهالویش شوې"],
        ["Cancelled", "لغوشده", "لغوه شوې"],
        ["Open meeting link", "بازکردن لینک جلسه", "د ناستې لینک پرانیستل"],
        ["Take attendance", "ثبت حاضری", "حاضري واخلئ"],
        ["Review Assignments", "بررسی تکالیف", "دندو ارزول"],
        ["Manage your teacher profile and classes.", "پروفایل استاد و صنف‌های خود را مدیریت کنید.", "خپله د ښوونکي پېژندپاڼه او ټولګي اداره کړئ."],
        ["Update your own teacher account details.", "اطلاعات حساب استاد خود را به‌روزرسانی کنید.", "د خپل ښوونکي حساب معلومات تازه کړئ."],
        ["Keep your account secure. Password changes are handled through Firebase email verification.", "حساب خود را امن نگه دارید. تغییر رمز از طریق تأیید ایمیل Firebase انجام می‌شود.", "خپل حساب خوندي وساتئ. د پټنوم بدلون د Firebase برېښنالیک تایید له لارې کېږي."],
        ["Unable to verify your account. Please sign in again.", "تأیید حساب ممکن نشد. لطفاً دوباره وارد شوید.", "ستاسو حساب تایید نه شو. مهرباني وکړئ بیا ننوتل وکړئ."],
        ["Unable to sign out. Please try again.", "خروج ممکن نشد. لطفاً دوباره تلاش کنید.", "وتل ممکن نه شول. مهرباني وکړئ بیا هڅه وکړئ."],
        ["Are you sure you want to sign out?", "آیا مطمئن هستید که می‌خواهید خارج شوید؟", "ایا ډاډه یاست چې غواړئ ووځئ؟"],
        ["Loading…", "در حال بارگذاری…", "لوډ کېږي…"],
        ["Loading...", "در حال بارگذاری...", "لوډ کېږي..."],
        ["No data available.", "اطلاعاتی موجود نیست.", "معلومات نشته."],
        ["No email available", "ایمیلی موجود نیست", "برېښنالیک نشته"],
        ["Not specified", "مشخص نشده", "نه دی ټاکل شوی"],
        ["Date not set", "تاریخ مشخص نشده", "نېټه نه ده ټاکل شوې"],
        ["Quick Links", "لینک‌های سریع", "چټک لینکونه"],
        ["About Us", "درباره ما", "زموږ په اړه"],
        ["Learning", "آموزش", "زده‌کړه"],
        ["Student Area", "بخش شاگردان", "د زده‌کوونکو برخه"],
        ["General English", "انگلیسی عمومی", "عمومي انګلیسي"],
        ["Speaking & Fluency", "مکالمه و روانی", "خبرې کول او رواني"],
        ["IELTS Preparation", "آمادگی آیلتس", "د آیلتس چمتووالی"],
        ["Class Selection", "انتخاب صنف", "د ټولګي ټاکنه"],
        ["Registration", "ثبت‌نام", "نوم‌لیکنه"],
        ["Student Login", "ورود شاگرد", "د زده‌کوونکي ننوتل"],
        ["Teacher Area", "بخش استاد", "د ښوونکي برخه"],
        ["Help Center", "مرکز راهنمایی", "د مرستې مرکز"],
        ["Privacy & Support", "حریم خصوصی و پشتیبانی", "محرمیت او ملاتړ"],
        ["Terms & Conditions", "شرایط و مقررات", "شرطونه او مقررات"],
        ["All Rights Reserved.", "تمام حقوق محفوظ است.", "ټول حقونه خوندي دي."],
        ["Change language", "تغییر زبان", "ژبه بدلول"],
        ["Show password", "نمایش رمز", "پټنوم ښکاره کول"],
        ["Hide password", "پنهان‌کردن رمز", "پټنوم پټول"],
        ["Remember me", "مرا به خاطر بسپار", "ما په یاد وساته"],
        ["Forgot Password?", "رمز را فراموش کرده‌اید؟", "پټنوم مو هېر شوی؟"],
        ["Password", "رمز عبور", "پټنوم"],
        ["Email Address", "آدرس ایمیل", "د برېښنالیک پته"],
        ["Enter your password", "رمز عبور خود را وارد کنید", "خپل پټنوم ولیکئ"],
        ["Create Account", "ایجاد حساب", "حساب جوړول"],
        ["New to FLUENT Flow?", "در FLUENT Flow تازه هستید؟", "FLUENT Flow ته نوي یاست؟"],
        ["Join us today", "امروز به ما بپیوندید", "نن له موږ سره یوځای شئ"],
        ["Back to Homepage", "بازگشت به صفحه اصلی", "کورپاڼې ته بېرته ستنېدل"],
        ["Reset Password", "بازنشانی رمز عبور", "پټنوم بیا ټاکل"],
        ["Send Password Reset Email", "ارسال ایمیل بازنشانی رمز", "د پټنوم بیاټاکلو برېښنالیک واستوئ"],
        ["English Language Academy", "آکادمی زبان انگلیسی", "د انګلیسي ژبې اکاډمي"],
        ["Your English learning journey starts here.", "سفر یادگیری زبان انگلیسی شما از اینجا آغاز می‌شود.", "ستاسو د انګلیسي زده‌کړې سفر له همدې ځایه پیلېږي."],
        ["Transform your English skills with expert teachers, interactive lessons and a learning experience designed around your success.", "مهارت‌های انگلیسی خود را با استادان متخصص، درس‌های تعاملی و تجربه‌ای آموزشی که برای موفقیت شما طراحی شده تقویت کنید.", "د متخصصو ښوونکو، متقابلو درسونو او ستاسو د بریا لپاره د زده‌کړې تجربې له لارې د انګلیسي مهارتونه پیاوړي کړئ."],
        ["Empowering learners through quality English education, modern learning and global opportunities.", "توانمندسازی زبان‌آموزان با آموزش باکیفیت انگلیسی، یادگیری مدرن و فرصت‌های جهانی.", "د باکیفیته انګلیسي زده‌کړې، عصري زده‌کړې او نړیوالو فرصتونو له لارې د زده‌کوونکو پیاوړتیا."],
        ["Academy Overview", "نمای کلی آکادمی", "د اکاډمۍ لنډیز"],
        ["Student Management", "مدیریت شاگردان", "د زده‌کوونکو اداره"],
        ["Teacher Management", "مدیریت استادان", "د ښوونکو اداره"],
        ["Course Management", "مدیریت دوره‌ها", "د کورسونو اداره"],
        ["Enrollment Management", "مدیریت ثبت‌نام‌ها", "د نوم‌لیکنو اداره"],
        ["Payment Review", "بررسی پرداخت‌ها", "د پیسو ارزونه"],
        ["Classroom Roster", "فهرست صنف‌ها", "د ټولګیو نوملړ"],
        ["Reports", "گزارش‌ها", "راپورونه"],
        ["Public Announcements", "اعلان‌های عمومی", "عامه خبرتیاوې"],
        ["Website Settings", "تنظیمات وب‌سایت", "د وېب‌پاڼې امستنې"],
        ["Review student accounts and their enrollment activity.", "حساب شاگردان و فعالیت ثبت‌نام آن‌ها را بررسی کنید.", "د زده‌کوونکو حسابونه او د نوم‌لیکنې فعالیت یې وارزوئ."],
        ["Manage public teacher profiles displayed on the site.", "پروفایل استادانی را که در وب‌سایت نمایش داده می‌شوند مدیریت کنید.", "په وېب‌پاڼه کې د ښودل شویو ښوونکو پېژندپاڼې اداره کړئ."],
        ["Manage the course catalog shown to students.", "فهرست دوره‌های نمایش‌داده‌شده به شاگردان را مدیریت کنید.", "زده‌کوونکو ته ښودل کېدونکی د کورسونو نوملړ اداره کړئ."],
        ["Review requests and update their approval status.", "درخواست‌ها را بررسی و وضعیت تأیید آن‌ها را به‌روزرسانی کنید.", "غوښتنې وارزوئ او د تایید حالت یې تازه کړئ."],
        ["Verify submitted payment details manually.", "جزئیات پرداخت ارسال‌شده را به‌صورت دستی تأیید کنید.", "د سپارل شویو پیسو معلومات په لاسي ډول تایید کړئ."],
        ["Approved enrollments ready for classroom assignment.", "ثبت‌نام‌های تأییدشده آماده تخصیص صنف هستند.", "تایید شوې نوم‌لیکنې ټولګي ته د سپارلو لپاره چمتو دي."],
        ["Live academy counts and downloadable enrollment data.", "آمار به‌روز آکادمی و اطلاعات ثبت‌نام قابل دانلود.", "د اکاډمۍ تازه شمېرې او د کښته کولو وړ نوم‌لیکنې معلومات."],
        ["Publish or hide a notice on public pages.", "یک اطلاعیه را در صفحه‌های عمومی منتشر یا پنهان کنید.", "په عامه پاڼو کې خبرتیا خپره یا پټه کړئ."],
        ["Update the public contact information shown on the site.", "اطلاعات تماس عمومی نمایش‌داده‌شده در وب‌سایت را به‌روزرسانی کنید.", "په وېب‌پاڼه کې د ښودل شویو عامه اړیکو معلومات تازه کړئ."],
        ["Payment", "پرداخت", "تادیه"],
        ["Enrollment", "ثبت‌نام", "نوم‌لیکنه"],
        ["Approved", "تأییدشده", "تایید شوی"],
        ["Pending", "در انتظار", "په تمه"],
        ["Rejected", "ردشده", "رد شوی"],
        ["Active", "فعال", "فعال"],
        ["Inactive", "غیرفعال", "غیرفعال"],
        ["No students found.", "شاگردی پیدا نشد.", "زده‌کوونکي ونه موندل شول."],
        ["No teachers found.", "استادی پیدا نشد.", "ښوونکي ونه موندل شول."],
        ["No courses found.", "دوره‌ای پیدا نشد.", "کورسونه ونه موندل شول."],
        ["No enrollments found.", "ثبت‌نامی پیدا نشد.", "نوم‌لیکنې ونه موندل شوې."],
        ["Save Changes", "ذخیره تغییرات", "بدلونونه خوندي کړئ"],
        ["Add Teacher", "افزودن استاد", "ښوونکی ورزیات کړئ"],
        ["Add Course", "افزودن دوره", "کورس ورزیات کړئ"],
        ["Add Student", "افزودن شاگرد", "زده‌کوونکی ورزیات کړئ"],
        ["Send setup link", "ارسال لینک تنظیم رمز", "د تنظیم لینک واستوئ"],
        ["Email sent successfully.", "ایمیل با موفقیت ارسال شد.", "برېښنالیک په بریالیتوب واستول شو."],
        ["Could not load data. Please try again.", "بارگذاری اطلاعات ممکن نشد. لطفاً دوباره تلاش کنید.", "معلومات لوډ نه شول. مهرباني وکړئ بیا هڅه وکړئ."],
        ["Are you sure you want to leave this classroom?", "آیا مطمئن هستید که می‌خواهید از این صنف خارج شوید؟", "ایا ډاډه یاست چې له دې ټولګي څخه وتل غواړئ؟"],
        ["Learn English. Build Confidence. Open Your World.", "انگلیسی بیاموزید، اعتمادبه‌نفس بسازید و جهان خود را بگشایید.", "انګلیسي زده کړئ، پر ځان باور جوړ کړئ او خپله نړۍ پرانیزئ."],
        ["Join our growing learning community", "به جامعه رو‌به‌رشد زبان‌آموزان ما بپیوندید", "زموږ له مخ پر ودې زده‌کړیزې ټولنې سره یوځای شئ"],
        ["Interactive Learning Experience", "تجربه یادگیری تعاملی", "متقابله زده‌کړیزه تجربه"],
        ["Track Your Progress", "پیشرفت خود را پیگیری کنید", "خپل پرمختګ وڅارئ"],
        ["SCROLL TO EXPLORE", "برای مشاهده پایین بروید", "د کتلو لپاره لاندې لاړ شئ"],
        ["Active Learners", "زبان‌آموزان فعال", "فعال زده‌کوونکي"],
        ["Expert Teachers", "استادان متخصص", "متخصص ښوونکي"],
        ["Learning Programs", "برنامه‌های آموزشی", "زده‌کړیز پروګرامونه"],
        ["Quality Education First", "اولویت با آموزش باکیفیت", "باکیفیته زده‌کړه لومړیتوب لري"],
        ["ABOUT FLUENT FLOW", "درباره FLUENT Flow", "د FLUENT Flow په اړه"],
        ["Education That Opens New Doors.", "آموزشی که درهای تازه می‌گشاید.", "زده‌کړه چې نوې دروازې پرانیزي."],
        ["FLUENT Flow is an online English academy dedicated to helping learners develop real-world communication skills through modern education, experienced teachers and personalized learning.", "FLUENT Flow یک آکادمی آنلاین زبان انگلیسی است که با آموزش مدرن، استادان باتجربه و یادگیری شخصی‌سازی‌شده به زبان‌آموزان کمک می‌کند مهارت‌های ارتباطی کاربردی را توسعه دهند.", "FLUENT Flow د انګلیسي ژبې انلاین اکاډمي ده چې د عصري زده‌کړې، تجربه‌لرونکو ښوونکو او ځانګړې زده‌کړې له لارې له زده‌کوونکو سره د عملي اړیکو مهارتونو په جوړولو کې مرسته کوي."],
        ["Professional English Teachers", "استادان حرفه‌ای انگلیسی", "مسلکي انګلیسي ښوونکي"],
        ["International Learning Standards", "استانداردهای بین‌المللی آموزش", "نړیوال زده‌کړیز معیارونه"],
        ["Personalized Learning Paths", "مسیرهای یادگیری شخصی‌سازی‌شده", "ځانګړې زده‌کړیزې لارې"],
        ["Learn Anywhere, Anytime", "هرجا و هرزمان یاد بگیرید", "هر ځای او هر وخت زده‌کړه وکړئ"],
        ["OUR PROGRAMS", "برنامه‌های ما", "زموږ پروګرامونه"],
        ["Explore Our Courses", "دوره‌های ما را بررسی کنید", "زموږ کورسونه وګورئ"],
        ["Find the right learning path for your personal and professional goals.", "مسیر یادگیری مناسب اهداف شخصی و حرفه‌ای خود را پیدا کنید.", "د خپلو شخصي او مسلکي موخو لپاره مناسبه زده‌کړیزه لار ومومئ."],
        ["View All Courses", "مشاهده همه دوره‌ها", "ټول کورسونه وګورئ"],
        ["All Courses", "همه دوره‌ها", "ټول کورسونه"],
        ["All Levels", "همه سطح‌ها", "ټولې کچې"],
        ["Build strong foundations in grammar, vocabulary, reading and communication.", "پایه‌های قوی در دستور زبان، واژگان، خواندن و ارتباط بسازید.", "په ګرامر، لغتونو، لوستلو او اړیکو کې پیاوړي بنسټونه جوړ کړئ."],
        ["Speak naturally, improve pronunciation and communicate with confidence.", "روان صحبت کنید، تلفظ خود را بهبود دهید و با اعتمادبه‌نفس ارتباط برقرار کنید.", "طبیعي خبرې وکړئ، تلفظ ښه کړئ او په ډاډه توګه اړیکه ونیسئ."],
        ["Prepare for IELTS with structured lessons and practical exam strategies.", "با درس‌های منظم و راهبردهای کاربردی برای آزمون آیلتس آماده شوید.", "د منظم درسونو او عملي ازموینې تګلارو له لارې آیلتس ته چمتو شئ."],
        ["Improve professional communication, presentations and workplace English.", "ارتباط حرفه‌ای، ارائه‌ها و انگلیسی محیط کار خود را تقویت کنید.", "مسلکي اړیکې، پریزنټېشنونه او د کارځای انګلیسي پیاوړې کړئ."],
        ["Develop clear pronunciation, better listening and natural speech.", "تلفظ روشن، شنیدار بهتر و گفتار طبیعی را تقویت کنید.", "روښانه تلفظ، ښه اورېدنه او طبیعي خبرې پیاوړې کړئ."],
        ["Learn with personalized lessons designed around your individual goals.", "با درس‌های شخصی‌سازی‌شده متناسب با اهداف فردی خود یاد بگیرید.", "د خپلو شخصي موخو سره سم په ځانګړو درسونو کې زده‌کړه وکړئ."],
        ["FIND YOUR LEVEL", "سطح خود را پیدا کنید", "خپله کچه ومومئ"],
        ["Not Sure About Your English Level?", "از سطح انگلیسی خود مطمئن نیستید؟", "د انګلیسي خپلې کچې په اړه ډاډه نه یاست؟"],
        ["Discover your English level and find the right learning path based on international CEFR standards.", "سطح انگلیسی خود را بشناسید و بر اساس معیارهای بین‌المللی CEFR مسیر آموزشی مناسب را پیدا کنید.", "د انګلیسي خپله کچه وپېژنئ او د CEFR نړیوالو معیارونو له مخې مناسبه زده‌کړیزه لار ومومئ."],
        ["YOUR LEVEL", "سطح شما", "ستاسو کچه"],
        ["MEET OUR TEAM", "با تیم ما آشنا شوید", "زموږ له ډلې سره اشنا شئ"],
        ["Learn From The Best", "از بهترین‌ها بیاموزید", "له غوره کسانو زده‌کړه وکړئ"],
        ["Experienced educators who make learning meaningful and effective.", "آموزگارانی باتجربه که یادگیری را معنادار و مؤثر می‌سازند.", "تجربه‌لرونکي ښوونکي چې زده‌کړه ماناداره او اغېزمنه کوي."],
        ["View All Teachers", "مشاهده همه استادان", "ټول ښوونکي وګورئ"],
        ["English Instructor", "استاد انگلیسی", "د انګلیسي ښوونکی"],
        ["General English Teacher", "استاد انگلیسی عمومی", "د عمومي انګلیسي ښوونکی"],
        ["View Profile", "مشاهده پروفایل", "پېژندپاڼه وګورئ"],
        ["IELTS Instructor", "استاد آیلتس", "د آیلتس ښوونکی"],
        ["International Exam Preparation", "آمادگی آزمون‌های بین‌المللی", "د نړیوالو ازموینو چمتووالی"],
        ["Speaking Instructor", "استاد مکالمه", "د خبرو اترو ښوونکی"],
        ["Fluency and Communication", "روانی و ارتباط", "رواني او اړیکې"],
        ["YOUR LEARNING JOURNEY", "مسیر یادگیری شما", "ستاسو د زده‌کړې سفر"],
        ["Start Learning In Four Steps", "یادگیری را در چهار گام آغاز کنید", "زده‌کړه په څلورو ګامونو کې پیل کړئ"],
        ["Your journey to confident English starts with a simple process.", "مسیر شما برای یادگیری انگلیسی با اعتمادبه‌نفس با یک روند ساده آغاز می‌شود.", "د ډاډمنې انګلیسي پر لور ستاسو سفر له یوې ساده کړنلارې پیلېږي."],
        ["Register and create your personal learning account.", "ثبت‌نام کنید و حساب آموزشی شخصی خود را بسازید.", "نوم‌لیکنه وکړئ او خپل شخصي زده‌کړیز حساب جوړ کړئ."],
        ["Find your English level and learning goals.", "سطح انگلیسی و اهداف یادگیری خود را پیدا کنید.", "د انګلیسي کچه او د زده‌کړې موخې ومومئ."],
        ["Choose Your Course", "دوره خود را انتخاب کنید", "خپل کورس وټاکئ"],
        ["Select the right program for your goals.", "برنامه مناسب اهداف خود را انتخاب کنید.", "د خپلو موخو لپاره مناسب پروګرام وټاکئ."],
        ["Achieve Your Goals", "به اهداف خود برسید", "خپلو موخو ته ورسېږئ"],
        ["Learn, practice and track your progress.", "یاد بگیرید، تمرین کنید و پیشرفت خود را پیگیری نمایید.", "زده‌کړه وکړئ، تمرین وکړئ او خپل پرمختګ وڅارئ."],
        ["STUDENT EXPERIENCES", "تجربه‌های شاگردان", "د زده‌کوونکو تجربې"],
        ["Stories From Our Learners", "داستان‌های زبان‌آموزان ما", "زموږ د زده‌کوونکو کیسې"],
        ["Discover what our learning community says about their experience.", "ببینید اعضای جامعه آموزشی ما درباره تجربه خود چه می‌گویند.", "وګورئ چې زموږ زده‌کړیزه ټولنه د خپلو تجربو په اړه څه وايي."],
        ["The learning experience has helped me improve my confidence and English communication skills.", "تجربه یادگیری به من کمک کرده اعتمادبه‌نفس و مهارت‌های ارتباطی انگلیسی خود را تقویت کنم.", "زده‌کړیزې تجربې زما پر ځان باور او د انګلیسي اړیکو مهارتونه ښه کړي دي."],
        ["The teachers explain everything clearly and the learning environment is supportive.", "استادان همه‌چیز را روشن توضیح می‌دهند و محیط یادگیری پشتیبان است.", "ښوونکي هر څه روښانه تشریح کوي او زده‌کړیز چاپېریال ملاتړی دی."],
        ["I enjoy the interactive lessons and the flexibility of studying online.", "از درس‌های تعاملی و انعطاف‌پذیر بودن آموزش آنلاین لذت می‌برم.", "زه له متقابلو درسونو او د انلاین زده‌کړې له انعطاف څخه خوند اخلم."],
        ["Student Review", "نظر شاگرد", "د زده‌کوونکي نظر"],
        ["English Learner", "زبان‌آموز انگلیسی", "د انګلیسي زده‌کوونکی"],
        ["NEED HELP?", "به کمک نیاز دارید؟", "مرستې ته اړتیا لرئ؟"],
        ["Find answers to common questions about our academy and learning programs.", "پاسخ پرسش‌های رایج درباره آکادمی و برنامه‌های آموزشی ما را پیدا کنید.", "زموږ د اکاډمۍ او زده‌کړیزو پروګرامونو د عامو پوښتنو ځوابونه ومومئ."],
        ["Contact Support", "تماس با پشتیبانی", "له ملاتړ سره اړیکه"],
        ["What is FLUENT Flow?", "FLUENT Flow چیست؟", "FLUENT Flow څه شی دی؟"],
        ["FLUENT Flow is an online English academy offering structured learning programs and professional instruction.", "FLUENT Flow یک آکادمی آنلاین انگلیسی است که برنامه‌های آموزشی منظم و تدریس حرفه‌ای ارائه می‌کند.", "FLUENT Flow د انګلیسي انلاین اکاډمي ده چې منظم زده‌کړیز پروګرامونه او مسلکي تدریس وړاندې کوي."],
        ["Can I study from any country?", "آیا می‌توانم از هر کشوری درس بخوانم؟", "ایا له هر هېواد څخه زده‌کړه کولی شم؟"],
        ["Yes. Our online learning platform is designed for students from different countries.", "بله. پلتفرم آموزشی آنلاین ما برای شاگردان کشورهای مختلف طراحی شده است.", "هو. زموږ انلاین زده‌کړیز پلیټفارم د بېلابېلو هېوادونو د زده‌کوونکو لپاره جوړ شوی دی."],
        ["How can I find my English level?", "چگونه سطح انگلیسی خود را پیدا کنم؟", "د انګلیسي خپله کچه څنګه معلومولی شم؟"],
        ["You can discover your approximate CEFR level through our assessment process.", "می‌توانید سطح تقریبی CEFR خود را از طریق روند ارزیابی ما پیدا کنید.", "زموږ د ارزونې له لارې خپله نږدې CEFR کچه معلومولی شئ."],
        ["Are private classes available?", "آیا صنف‌های خصوصی موجود است؟", "ایا ځانګړي ټولګي شته؟"],
        ["Yes. Private coaching options are available for personalized learning.", "بله. برای یادگیری شخصی‌سازی‌شده گزینه‌های آموزش خصوصی موجود است.", "هو. د ځانګړې زده‌کړې لپاره ځانګړي روزنیز انتخابونه شته."],
        ["How do I register?", "چگونه ثبت‌نام کنم؟", "څنګه نوم‌لیکنه وکړم؟"],
        ["Frequently Asked Questions", "پرسش‌های متداول", "ډېرې پوښتل شوې پوښتنې"],
        ["Discover our Academy", "آکادمی ما را بشناسید", "زموږ اکاډمي وپېژنئ"],
        ["Keep Growing", "به رشد ادامه دهید", "وده ته دوام ورکړئ"],
        ["Countries Reached", "کشورهای تحت پوشش", "تر پوښښ لاندې هېوادونه"],
        ["Free Assessment", "ارزیابی رایگان", "وړیا ارزونه"],
        ["Instant Results", "نتایج فوری", "سمدستي پایلې"],
        ["Personalized Guidance", "راهنمایی شخصی‌سازی‌شده", "ځانګړې لارښوونه"],
        ["GENERAL ENGLISH & IELTS", "انگلیسی عمومی و آیلتس", "عمومي انګلیسي او آیلتس"],
        ["Senior English Instructor", "استاد ارشد انگلیسی", "لوړپوړی د انګلیسي ښوونکی"],
        ["Studen Review", "نظر شاگرد", "د زده‌کوونکي نظر"],
        ["Working Hours", "ساعات کاری", "کاري ساعتونه"],
        ["Monday - Saturday", "دوشنبه تا شنبه", "دوشنبه – شنبه"],
        ["Join FLUENT Flow", "به FLUENT Flow بپیوندید", "له FLUENT Flow سره یوځای شئ"],
        ["FLUENT Flow is an online English academy offering structured learning programs and professional instruction.", "FLUENT Flow یک آکادمی آنلاین انگلیسی است که برنامه‌های آموزشی منظم و تدریس حرفه‌ای ارائه می‌کند.", "FLUENT Flow د انګلیسي انلاین اکاډمي ده چې منظم زده‌کړیز پروګرامونه او مسلکي تدریس وړاندې کوي."],
        ["Click Get Started, create your account and follow the registration process.", "روی شروع کنید کلیک کرده، حساب بسازید و مراحل ثبت‌نام را دنبال کنید.", "پر پیل وکړئ کلیک وکړئ، حساب جوړ کړئ او د نوم‌لیکنې پړاوونه تعقیب کړئ."],
        ["YOUR FUTURE IS WAITING", "آینده شما در انتظار است", "ستاسو راتلونکی په تمه دی"],
        ["Ready To Take Your English To The Next Level?", "آماده‌اید انگلیسی خود را به سطح بعدی برسانید؟", "چمتو یاست چې خپله انګلیسي بلې کچې ته ورسوئ؟"],
        ["Take the first step toward a more confident and connected future.", "نخستین گام را به سوی آینده‌ای مطمئن‌تر و پیوسته بردارید.", "د لا ډاډمن او تړلي راتلونکي پر لور لومړی ګام واخلئ."],
        ["GET IN TOUCH", "با ما در تماس شوید", "اړیکه ونیسئ"],
        ["Let's Start A Conversation", "بیایید گفتگو را آغاز کنیم", "راځئ خبرې پیل کړو"],
        ["Have a question? Our team is ready to help you.", "پرسشی دارید؟ تیم ما آماده کمک به شما است.", "پوښتنه لرئ؟ زموږ ډله مرستې ته چمتو ده."],
        ["Contact Information", "اطلاعات تماس", "د اړیکو معلومات"],
        ["Reach out to our team for information and assistance.", "برای دریافت اطلاعات و کمک با تیم ما تماس بگیرید.", "د معلوماتو او مرستې لپاره زموږ له ډلې سره اړیکه ونیسئ."],
        ["Contact our support team", "با تیم پشتیبانی ما تماس بگیرید", "زموږ د ملاتړ له ډلې سره اړیکه ونیسئ"],
        ["Your name", "نام شما", "ستاسو نوم"],
        ["Your email", "ایمیل شما", "ستاسو برېښنالیک"],
        ["How can we help?", "چگونه می‌توانیم کمک کنیم؟", "څنګه مرسته درسره کولی شو؟"],
        ["Write your message...", "پیام خود را بنویسید...", "خپل پیغام ولیکئ..."],
        ["Send Message", "ارسال پیام", "پیغام واستوئ"],
        ["Full Name", "نام کامل", "بشپړ نوم"],
        ["Your Message", "پیام شما", "ستاسو پیغام"],
        ["Business English", "انگلیسی تجاری", "سوداګریزه انګلیسي"],
        ["Pronunciation", "تلفظ", "تلفظ"],
        ["Private Coaching", "آموزش خصوصی", "ځانګړې روزنه"],
        ["CEFR A1 - C2", "CEFR A1 - C2", "CEFR A1 - C2"],
        ["Course Details", "جزئیات دوره", "د کورس جزییات"],
        ["Course Overview", "نمای کلی دوره", "د کورس لنډیز"],
        ["What You Will Learn", "آنچه خواهید آموخت", "څه به زده کړئ"],
        ["Course Curriculum", "برنامه درسی دوره", "د کورس درسي نصاب"],
        ["Enroll Now", "اکنون ثبت‌نام کنید", "همدا اوس نوم‌لیکنه وکړئ"],
        ["Choose Your Learning Path", "مسیر یادگیری خود را انتخاب کنید", "خپله زده‌کړیزه لار وټاکئ"],
        ["Choose Your Class Type", "نوع صنف خود را انتخاب کنید", "د ټولګي ډول وټاکئ"],
        ["Private Class", "صنف خصوصی", "ځانګړی ټولګی"],
        ["Group Class", "صنف گروهی", "ډله‌ییز ټولګی"],
        ["Continue", "ادامه", "دوام ورکړئ"],
        ["Continue to Payment", "ادامه به پرداخت", "تادیې ته دوام ورکړئ"],
        ["Payment Information", "اطلاعات پرداخت", "د تادیې معلومات"],
        ["Payment Method", "روش پرداخت", "د تادیې لاره"],
        ["Upload Payment Receipt", "بارگذاری رسید پرداخت", "د تادیې رسید پورته کړئ"],
        ["Submit Enrollment", "ارسال ثبت‌نام", "نوم‌لیکنه وسپارئ"],
        ["Enrollment Confirmed", "ثبت‌نام تأیید شد", "نوم‌لیکنه تایید شوه"],
        ["Your enrollment request has been received.", "درخواست ثبت‌نام شما دریافت شد.", "ستاسو د نوم‌لیکنې غوښتنه ترلاسه شوه."],
        ["Return to Home", "بازگشت به صفحه اصلی", "کورپاڼې ته ستنېدل"],
        ["Join Classroom", "ورود به صنف", "ټولګي ته ننوځئ"],
        ["Leave Classroom", "خروج از صنف", "له ټولګي ووځئ"],
        ["Classroom", "صنف", "ټولګی"],
        ["Chat", "گفتگو", "خبرې"],
        ["Type a message...", "پیام بنویسید...", "پیغام ولیکئ..."],
        ["Send", "ارسال", "لېږل"],
        ["Choose Your English Level", "سطح انگلیسی خود را انتخاب کنید", "د انګلیسي خپله کچه وټاکئ"],
        ["Elementary", "ابتدایی", "لومړنۍ کچه"],
        ["Upper Intermediate", "متوسط رو به بالا", "له منځنۍ کچې لوړه"],
        ["Proficiency", "پیشرفته", "لوړه وړتیا"],
        ["Your Learning Journey", "مسیر یادگیری شما", "ستاسو د زده‌کړې سفر"],
        ["Choose Your Learning Style", "سبک یادگیری خود را انتخاب کنید", "د زده‌کړې بڼه وټاکئ"],
        ["Group Classes", "صنف‌های گروهی", "ډله‌ییز ټولګي"],
        ["Private Classes", "صنف‌های خصوصی", "ځانګړي ټولګي"],
        ["Preferred Learning Time", "زمان ترجیحی یادگیری", "د زده‌کړې غوره شوی وخت"],
        ["Morning", "صبح", "سهار"],
        ["Afternoon", "بعد از ظهر", "ماسپښین"],
        ["Evening", "عصر", "ماښام"],
        ["A1 Beginner", "A1 مبتدی", "A1 پیل کوونکی"],
        ["A2 Elementary", "A2 ابتدایی", "A2 لومړنۍ کچه"],
        ["B1 Intermediate", "B1 متوسط", "B1 منځنۍ کچه"],
        ["B2 Upper-Intermediate", "B2 متوسط رو به بالا", "B2 له منځنۍ کچې لوړ"],
        ["C1 Advanced", "C1 پیشرفته", "C1 لوړه کچه"],
        ["C2 Proficiency", "C2 تسلط", "C2 بشپړ مهارت"],
        ["Find Your Perfect Course", "دوره مناسب خود را پیدا کنید", "خپل مناسب کورس ومومئ"],
        ["No Courses Found", "دوره‌ای پیدا نشد", "کورسونه ونه موندل شول"],
        ["Not Sure Where to Start?", "نمی‌دانید از کجا شروع کنید؟", "نه پوهېږئ له کومه ځایه پیل وکړئ؟"],
        ["Complete Your Registration", "ثبت‌نام خود را تکمیل کنید", "خپله نوم‌لیکنه بشپړه کړئ"],
        ["Order Summary", "خلاصه سفارش", "د فرمایش لنډیز"],
        ["Payment Details", "جزئیات پرداخت", "د تادیې جزییات"],
        ["Payment Options", "گزینه‌های پرداخت", "د تادیې لارې"],
        ["Bank Transfer", "انتقال بانکی", "بانکي لېږد"],
        ["Mobile Money", "پول موبایلی", "موبایلي پیسې"],
        ["Transfer Service", "خدمات انتقال", "د لېږد خدمت"],
        ["Select a transfer service", "یک سرویس انتقال انتخاب کنید", "د لېږد خدمت وټاکئ"],
        ["Reference Number", "شماره پیگیری", "د تعقیب شمېره"],
        ["Student Information", "اطلاعات شاگرد", "د زده‌کوونکي معلومات"],
        ["Additional Message", "پیام اضافی", "اضافي پیغام"],
        ["Complete Enrollment", "تکمیل ثبت‌نام", "نوم‌لیکنه بشپړه کړئ"],
        ["No Registration Information", "اطلاعات ثبت‌نام موجود نیست", "د نوم‌لیکنې معلومات نشته"],
        ["Registration Details", "جزئیات ثبت‌نام", "د نوم‌لیکنې جزییات"],
        ["Enrollment Details", "جزئیات ثبت‌نام", "د نوم‌لیکنې جزییات"],
        ["Confirmation", "تأیید", "تایید"],
        ["Everyday Communication", "ارتباط روزمره", "ورځنۍ اړیکې"],
        ["Microphone", "میکروفون", "مایکروفون"],
        ["Camera", "دوربین", "کمره"],
        ["Share Screen", "اشتراک‌گذاری صفحه", "پرده شریکه کړئ"],
        ["Raise Hand", "بالابردن دست", "لاس پورته کړئ"],
        ["Open Chat", "بازکردن گفتگو", "خبرې پرانیستل"],
        ["End Call", "پایان تماس", "زنګ پای ته رسول"],
        ["Vocabulary Worksheet", "برگه تمرین واژگان", "د لغتونو کاري پاڼه"],
        ["Conversation Guide", "راهنمای گفتگو", "د خبرو لارښود"],
        ["Listening Practice", "تمرین شنیداری", "د اورېدلو تمرین"],
        ["Today's Lesson", "درس امروز", "د نن ورځې درس"],
        ["Live Video", "ویدیوی زنده", "ژوندۍ ویډیو"],
        ["Participants", "شرکت‌کنندگان", "ګډونوال"],
        ["Class Chat", "گفتگوی صنف", "د ټولګي خبرې"],
        ["Recent Students", "شاگردان اخیر", "وروستي زده‌کوونکي"],
        ["Recent Activity", "فعالیت اخیر", "وروستی فعالیت"],
        ["Teaching Staff", "کارمندان آموزشی", "د تدریس کارکوونکي"],
        ["Popular Courses", "دوره‌های پرطرفدار", "مشهور کورسونه"],
        ["Financial Overview", "نمای کلی مالی", "مالي لنډیز"],
        ["Pending Enrollments", "ثبت‌نام‌های در انتظار", "په تمه نوم‌لیکنې"],
        ["Management Tools", "ابزارهای مدیریت", "د ادارې وسایل"],
        ["Academy Reports", "گزارش‌های آکادمی", "د اکاډمۍ راپورونه"],
        ["Payments to review", "پرداخت‌های نیازمند بررسی", "د ارزونې لپاره تادیې"],
        ["Public Announcement", "اعلان عمومی", "عامه خبرتیا"],
        ["Announcement title", "عنوان اعلان", "د خبرتیا سرلیک"],
        ["Announcement text", "متن اعلان", "د خبرتیا متن"],
        ["Publish Announcement", "انتشار اعلان", "خبرتیا خپره کړئ"],
        ["Website Contact Settings", "تنظیمات تماس وب‌سایت", "د وېب‌پاڼې د اړیکو امستنې"],
        ["Public contact email", "ایمیل تماس عمومی", "د عامه اړیکو برېښنالیک"],
        ["Public contact phone", "تلفن تماس عمومی", "د عامه اړیکو تلیفون"],
        ["Save Website Settings", "ذخیره تنظیمات وب‌سایت", "د وېب‌پاڼې امستنې خوندي کړئ"],
        ["Add Teacher Profile", "افزودن پروفایل استاد", "د ښوونکي پېژندپاڼه ورزیاته کړئ"],
        ["Import Current Profiles", "واردکردن پروفایل‌های فعلی", "اوسنۍ پېژندپاڼې واردې کړئ"],
        ["Import Current Catalog", "واردکردن فهرست فعلی", "اوسنی نوملړ وارد کړئ"],
        ["Teacher login email", "ایمیل ورود استاد", "د ښوونکي د ننوتلو برېښنالیک"],
        ["Specialty", "تخصص", "ځانګړتیا"],
        ["Category", "دسته‌بندی", "وېشنيزه"],
        ["Speaking", "مکالمه", "خبرې کول"],
        ["Grammar", "دستور زبان", "ګرامر"],
        ["Experience", "تجربه", "تجربه"],
        ["Teaching levels", "سطح‌های تدریس", "د تدریس کچې"],
        ["Teacher photo", "عکس استاد", "د ښوونکي انځور"],
        ["Or use an image URL", "یا از لینک تصویر استفاده کنید", "یا د انځور لینک وکاروئ"],
        ["Skills (comma-separated)", "مهارت‌ها (جداشده با کاما)", "مهارتونه (په کامه بېل شوي)"],
        ["Profile description", "توضیحات پروفایل", "د پېژندپاڼې تشریح"],
        ["Save Profile", "ذخیره پروفایل", "پېژندپاڼه خوندي کړئ"],
        ["Course title", "عنوان دوره", "د کورس سرلیک"],
        ["Exam Preparation", "آمادگی آزمون", "د ازموینې چمتووالی"],
        ["Skills Development", "توسعه مهارت‌ها", "د مهارتونو وده"],
        ["Personalized Learning", "یادگیری شخصی‌سازی‌شده", "ځانګړې زده‌کړه"],
        ["CEFR levels", "سطح‌های CEFR", "د CEFR کچې"],
        ["Format", "قالب", "بڼه"],
        ["Course icon", "آیکن دوره", "د کورس نښه"],
        ["Book", "کتاب", "کتاب"],
        ["Conversation", "گفتگو", "خبرې"],
        ["Personal coaching", "آموزش خصوصی", "ځانګړې روزنه"],
        ["Course photo", "تصویر دوره", "د کورس انځور"],
        ["Save Course", "ذخیره دوره", "کورس خوندي کړئ"],
        ["Edit Student Profile", "ویرایش پروفایل شاگرد", "د زده‌کوونکي پېژندپاڼه سمه کړئ"],
        ["Save Student", "ذخیره شاگرد", "زده‌کوونکی خوندي کړئ"],
        ["Close dialog", "بستن پنجره", "کړکۍ وتړئ"],
        ["My Dashboard", "داشبورد من", "زما ډشبورډ"],
        ["Your personal learning space", "فضای یادگیری شخصی شما", "ستاسو شخصي زده‌کړیز ځای"],
        ["Every lesson brings you one step closer to your goals. Keep learning and building your confidence.", "هر درس شما را یک گام به اهداف‌تان نزدیک‌تر می‌کند. یادگیری را ادامه دهید و اعتمادبه‌نفس خود را بسازید.", "هر درس مو خپلو موخو ته یو ګام نږدې کوي. زده‌کړې ته دوام ورکړئ او پر ځان باور جوړ کړئ."],
        ["Continue Learning", "ادامه یادگیری", "زده‌کړې ته دوام ورکړئ"],
        ["Enrolled Courses", "دوره‌های ثبت‌نام‌شده", "نوم‌لیکنه شوي کورسونه"],
        ["Average Assignment Grade", "میانگین نمره تکالیف", "د دندو منځنۍ نمره"],
        ["Pending Assignments", "تکالیف در انتظار", "په تمه دندې"],
        ["Attendance Records", "سوابق حاضری", "د حاضرۍ ریکارډونه"],
        ["Continue where you left off", "از جایی که متوقف شدید ادامه دهید", "له هغه ځایه دوام ورکړئ چې درېدلي وئ"],
        ["Upcoming Classes", "صنف‌های آینده", "راتلونکي ټولګي"],
        ["Your learning schedule", "برنامه یادگیری شما", "ستاسو زده‌کړیز مهالویش"],
        ["Upcoming Assignments", "تکالیف آینده", "راتلونکې دندې"],
        ["Tasks you need to complete", "کارهایی که باید تکمیل کنید", "هغه دندې چې باید بشپړې یې کړئ"],
        ["My Grades & Attendance", "نمره‌ها و حاضری من", "زما نمرې او حاضري"],
        ["Results recorded by your teacher", "نتایجی که استاد شما ثبت کرده است", "هغه پایلې چې ښوونکي مو ثبت کړې دي"],
        ["My Teachers", "استادان من", "زما ښوونکي"],
        ["Your learning instructors", "استادان آموزشی شما", "ستاسو د زده‌کړې ښوونکي"],
        ["Your learning materials", "منابع آموزشی شما", "ستاسو زده‌کړیز مواد"],
        ["Teacher Announcements", "اعلان‌های استاد", "د ښوونکي خبرتیاوې"],
        ["Messages shared with your approved classes", "پیام‌های به‌اشتراک‌گذاشته‌شده با صنف‌های تأییدشده شما", "ستاسو له تایید شویو ټولګیو سره شریک شوي پیغامونه"],
        ["Loading your approved classes…", "در حال بارگذاری صنف‌های تأییدشده شما…", "ستاسو تایید شوي ټولګي لوډ کېږي…"],
        ["Loading your class schedule…", "در حال بارگذاری برنامه صنف شما…", "ستاسو د ټولګي مهالویش لوډ کېږي…"],
        ["Loading grades…", "در حال بارگذاری نمره‌ها…", "نمرې لوډ کېږي…"],
        ["Loading attendance…", "در حال بارگذاری حاضری…", "حاضري لوډ کېږي…"],
        ["Loading your teachers…", "در حال بارگذاری استادان شما…", "ستاسو ښوونکي لوډ کېږي…"],
        ["Loading your resources…", "در حال بارگذاری منابع شما…", "ستاسو سرچینې لوډ کېږي…"],
        ["Loading class announcements…", "در حال بارگذاری اعلان‌های صنف…", "د ټولګي خبرتیاوې لوډ کېږي…"],
        ["Payments", "پرداخت‌ها", "تادیې"],
        ["Messages", "پیام‌ها", "پیغامونه"],
        ["Student Account", "حساب شاگرد", "د زده‌کوونکي حساب"],
        ["Active Learner", "زبان‌آموز فعال", "فعال زده‌کوونکی"],
        ["Could not load approved classes. Publish the current Firestore rules.", "بارگذاری صنف‌های تأییدشده ممکن نشد. قوانین فعلی Firestore را منتشر کنید.", "تایید شوي ټولګي لوډ نه شول. د Firestore اوسنۍ قاعدې خپرې کړئ."],
        ["Could not load the approved student roster. Publish the current Firestore rules.", "بارگذاری فهرست شاگردان تأییدشده ممکن نشد. قوانین فعلی Firestore را منتشر کنید.", "د تایید شویو زده‌کوونکو نوملړ لوډ نه شو. د Firestore اوسنۍ قاعدې خپرې کړئ."],
        ["Could not load the schedule.", "بارگذاری برنامه ممکن نشد.", "مهالویش لوډ نه شو."],
        ["Could not load assignments.", "بارگذاری تکالیف ممکن نشد.", "دندې لوډ نه شوې."],
        ["Could not load resources.", "بارگذاری منابع ممکن نشد.", "سرچینې لوډ نه شوې."],
        ["Could not load class messages.", "بارگذاری پیام‌های صنف ممکن نشد.", "د ټولګي پیغامونه لوډ نه شول."],
        ["submissions unavailable", "پاسخ‌ها در دسترس نیستند", "سپارل شوې دندې نشته"],
        ["Private", "خصوصی", "ځانګړی"],
        ["Group", "گروهی", "ډله‌ییز"],
        ["Show password", "نمایش رمز عبور", "پټنوم ښکاره کول"],
        ["Hide password", "پنهان‌کردن رمز عبور", "پټنوم پټول"],
        ["Notifications", "اعلان‌ها", "خبرتیاوې"],
        ["Private enrollment", "ثبت‌نام خصوصی", "ځانګړې نوم‌لیکنه"],
        ["Group enrollment", "ثبت‌نام گروهی", "ډله‌ییزه نوم‌لیکنه"],
        ["No resources have been shared.", "هنوز منبعی به اشتراک گذاشته نشده است.", "تر اوسه سرچینې نه دي شریکې شوې."],
        ["No class announcements have been posted.", "هنوز اعلانی برای صنف منتشر نشده است.", "تر اوسه د ټولګي خبرتیا نه ده خپره شوې."],
        ["Select a scheduled session to load its roster.", "برای بارگذاری فهرست شاگردان یک جلسه برنامه‌ریزی‌شده انتخاب کنید.", "د نوملړ د لوډولو لپاره یوه مهالویش شوې ناسته وټاکئ."],
        ["No active students are assigned to this class.", "شاگرد فعالی به این صنف اختصاص نیافته است.", "دې ټولګي ته فعال زده‌کوونکي نه دي سپارل شوي."],
        ["Choose status", "وضعیت را انتخاب کنید", "حالت وټاکئ"],
        ["No students have submitted this assignment yet.", "هنوز شاگردی این تکلیف را ارسال نکرده است.", "تر اوسه هېڅ زده‌کوونکي دا دنده نه ده سپارلې."],
        ["Could not load submissions. Check Firestore permissions and retry.", "بارگذاری پاسخ‌ها ممکن نشد. دسترسی‌های Firestore را بررسی و دوباره تلاش کنید.", "سپارل شوې دندې لوډ نه شوې. د Firestore اجازې وګورئ او بیا هڅه وکړئ."],
        ["Assigned student", "شاگرد اختصاص‌یافته", "سپارل شوی زده‌کوونکی"],
        ["Save grade", "ذخیره نمره", "نمره خوندي کړئ"],
        ["Feedback (optional)", "بازخورد (اختیاری)", "نظر (اختیاري)"],
        ["Grade", "نمره", "نمره"],
        ["Feedback", "بازخورد", "نظر"],
        ["No approved classes are linked to your account yet.", "هنوز صنف تأییدشده‌ای به حساب شما پیوند نشده است.", "تر اوسه تایید شوي ټولګي ستاسو له حساب سره نه دي تړل شوي."],
        ["Your teachers have not scheduled upcoming sessions yet.", "استادان شما هنوز جلسه آینده‌ای برنامه‌ریزی نکرده‌اند.", "ستاسو ښوونکو لا راتلونکې ناستې نه دي مهالویش کړې."],
        ["There are no published assignments for your classes.", "برای صنف‌های شما تکلیف منتشر نشده است.", "ستاسو د ټولګیو لپاره دندې نه دي خپرې شوې."],
        ["Your response was submitted late and is waiting for review.", "پاسخ شما با تأخیر ارسال شده و منتظر بررسی است.", "ستاسو ځواب ناوخته سپارل شوی او ارزونې ته په تمه دی."],
        ["Your response is waiting for your teacher to review it.", "پاسخ شما منتظر بررسی استاد است.", "ستاسو ځواب د ښوونکي ارزونې ته په تمه دی."],
        ["Write your answer or paste a shareable link (up to 5,000 characters).", "پاسخ خود را بنویسید یا لینک قابل اشتراک‌گذاری را درج کنید (حداکثر ۵۰۰۰ نویسه).", "خپل ځواب ولیکئ یا د شریکولو لینک ولیکئ (تر ۵۰۰۰ تورو پورې)."],
        ["Update response", "به‌روزرسانی پاسخ", "ځواب تازه کړئ"],
        ["Submit response", "ارسال پاسخ", "ځواب وسپارئ"],
        ["Could not submit your response.", "ارسال پاسخ شما ممکن نشد.", "ستاسو ځواب ونه سپارل شو."],
        ["Your graded assignment results will appear here.", "نتایج تکالیف نمره‌دهی‌شده شما اینجا نمایش داده می‌شود.", "ستاسو د نمره شویو دندو پایلې به دلته ښکاره شي."],
        ["No attendance has been recorded yet.", "هنوز حاضری ثبت نشده است.", "تر اوسه حاضري نه ده ثبت شوې."],
        ["Your teachers have not shared resources yet.", "استادان شما هنوز منبعی به اشتراک نگذاشته‌اند.", "ستاسو ښوونکو لا سرچینې نه دي شریکې کړې."],
        ["Open resource", "بازکردن منبع", "سرچینه پرانیستل"],
        ["There are no new announcements for your classes.", "اعلان تازه‌ای برای صنف‌های شما وجود ندارد.", "ستاسو د ټولګیو لپاره نوې خبرتیاوې نشته."],
        ["Your assigned teachers will appear here after enrollment approval.", "پس از تأیید ثبت‌نام، استادان اختصاص‌یافته شما اینجا نمایش داده می‌شوند.", "د نوم‌لیکنې له تایید وروسته به ستاسو سپارل شوي ښوونکي دلته ښکاره شي."],
        ["Teacher feedback", "بازخورد استاد", "د ښوونکي نظر"],
        ["Join online session", "پیوستن به جلسه آنلاین", "انلاین ناستې ته ورشئ"],
        ["Your learning journey continues here.", "مسیر یادگیری شما از اینجا ادامه می‌یابد.", "ستاسو د زده‌کړې سفر له دې ځایه دوام کوي."],
        ["Sign in to access your classes, track your progress and move closer to your goals.", "برای دسترسی به صنف‌های خود وارد شوید، پیشرفت‌تان را پیگیری کنید و به اهداف خود نزدیک‌تر شوید.", "خپلو ټولګیو ته د لاسرسي، پرمختګ څارلو او موخو ته د نږدې کېدو لپاره ننوتل وکړئ."],
        ["Access your personal dashboard", "دسترسی به داشبورد شخصی", "خپلې شخصي ډشبورډ ته لاسرسی"],
        ["Continue your online classes", "ادامه صنف‌های آنلاین", "انلاین ټولګیو ته دوام ورکړئ"],
        ["Monitor your learning progress", "پیگیری پیشرفت یادگیری", "د زده‌کړې پرمختګ وڅارئ"],
        ["Connect with your teachers", "با استادان خود ارتباط بگیرید", "له خپلو ښوونکو سره اړیکه ونیسئ"],
        ["Your Journey to Fluent English Starts Here.", "سفر شما برای روان صحبت‌کردن به انگلیسی از اینجا آغاز می‌شود.", "د روانې انګلیسي پر لور ستاسو سفر له همدې ځایه پیلېږي."],
        ["Join a global learning community and develop the English skills that open doors to new opportunities.", "به جامعه جهانی زبان‌آموزان بپیوندید و مهارت‌های انگلیسی را برای دستیابی به فرصت‌های تازه تقویت کنید.", "له نړیوالې زده‌کړیزې ټولنې سره یوځای شئ او د انګلیسي مهارتونه د نوو فرصتونو لپاره پیاوړي کړئ."],
        ["Expert and professional teachers", "استادان متخصص و حرفه‌ای", "متخصص او مسلکي ښوونکي"],
        ["Personalized learning experience", "تجربه یادگیری شخصی‌سازی‌شده", "ځانګړې زده‌کړیزه تجربه"],
        ["Flexible online classes", "صنف‌های آنلاین انعطاف‌پذیر", "انعطاف‌منونکي انلاین ټولګي"],
        ["Track your learning progress", "پیشرفت یادگیری خود را پیگیری کنید", "د خپلې زده‌کړې پرمختګ وڅارئ"],
        ["Create Your Account", "حساب خود را بسازید", "خپل حساب جوړ کړئ"],
        ["Already have an account?", "از قبل حساب دارید؟", "له مخکې حساب لرئ؟"],
        ["Sign in", "ورود", "ننوتل"],
        ["Enter your full name", "نام کامل خود را وارد کنید", "خپل بشپړ نوم ولیکئ"],
        ["Phone Number", "شماره تلفن", "د تلیفون شمېره"],
        ["Account Type", "نوع حساب", "د حساب ډول"],
        ["Create a strong password", "یک رمز قوی بسازید", "قوي پټنوم جوړ کړئ"],
        ["Use at least 8 characters.", "حداقل از ۸ نویسه استفاده کنید.", "لږ تر لږه ۸ توري وکاروئ."],
        ["Confirm Password", "تأیید رمز عبور", "پټنوم تایید کړئ"],
        ["Enter your password again", "رمز عبور خود را دوباره وارد کنید", "خپل پټنوم بیا ولیکئ"],
        ["I agree to the", "من موافقم با", "زه له دې سره موافق یم"],
        ["Terms of Service", "شرایط استفاده", "د خدمت شرطونه"],
        ["Privacy Policy", "سیاست حریم خصوصی", "د محرمیت تګلاره"],
        ["Reset your password", "رمز عبور خود را بازنشانی کنید", "خپل پټنوم بیا وټاکئ"],
        ["Enter your account email. If Firebase accepts the request, use the password-reset link it emails you to choose a new password.", "ایمیل حساب خود را وارد کنید. اگر Firebase درخواست را بپذیرد، از لینک بازنشانی ارسال‌شده برای انتخاب رمز تازه استفاده کنید.", "د خپل حساب برېښنالیک ولیکئ. که Firebase غوښتنه ومني، د پټنوم د بیا ټاکلو لینک وکاروئ."],
        ["Email address", "آدرس ایمیل", "د برېښنالیک پته"],
        ["Send reset link", "ارسال لینک بازنشانی", "د بیاټاکلو لینک واستوئ"],
        ["Back to sign in", "بازگشت به ورود", "ننوتلو ته بېرته ستنېدل"],
        ["Firebase is unavailable. Refresh the page and try again.", "Firebase در دسترس نیست. صفحه را تازه و دوباره تلاش کنید.", "Firebase شتون نه لري. پاڼه تازه او بیا هڅه وکړئ."],
        ["Firebase accepted the reset-email request. Check Inbox and Spam; the app cannot confirm delivery.", "Firebase درخواست ایمیل بازنشانی را پذیرفت. صندوق دریافت و هرزنامه را بررسی کنید؛ برنامه نمی‌تواند رسیدن ایمیل را تأیید کند.", "Firebase د بیاټاکلو برېښنالیک غوښتنه ومنله. صندوق او سپم وګورئ؛ اپلېکېشن د رسېدو تایید نه شي کولی."],
        ["Too many requests. Wait a while before trying again.", "درخواست‌ها بیش از حد است. پیش از تلاش دوباره کمی صبر کنید.", "غوښتنې ډېرې دي. تر بیا هڅې مخکې لږ انتظار وکړئ."],
        ["The request could not reach Firebase. Check your internet connection and retry.", "درخواست به Firebase نرسید. اتصال اینترنت خود را بررسی و دوباره تلاش کنید.", "غوښتنه Firebase ته ونه رسېده. د انټرنېټ اړیکه وګورئ او بیا هڅه وکړئ."],
        ["Firebase did not accept the reset-email request. Verify the email address and try again.", "Firebase درخواست ایمیل بازنشانی را نپذیرفت. آدرس ایمیل را بررسی و دوباره تلاش کنید.", "Firebase د بیاټاکلو غوښتنه ونه منله. برېښنالیک پته وګورئ او بیا هڅه وکړئ."],
        ["Live chat demo", "نمونه گفتگوی زنده", "د ژوندۍ خبرو نمونه"],
        ["Welcome everyone! Let's begin today's lesson.", "به همه خوش آمدید! بیایید درس امروز را آغاز کنیم.", "ټولو ته ښه راغلاست! راځئ د نن ورځې درس پیل کړو."],
        ["Good morning, teacher!", "صبح بخیر استاد!", "سهار مو پخیر ښوونکي!"],
        ["I'm ready for today's lesson.", "برای درس امروز آماده‌ام.", "د نن ورځې درس ته چمتو یم."],
        ["Write a message...", "پیام بنویسید...", "پیغام ولیکئ..."],
        ["Chat message", "پیام گفتگو", "د خبرو پیغام"],
        ["Homework", "تکلیف خانه", "کورنی کار"],
        ["Current Task", "تکلیف فعلی", "اوسنۍ دنده"],
        ["Daily Conversation Writing", "نوشتن گفتگوی روزانه", "د ورځنیو خبرو لیکل"],
        ["Write a short conversation between two people discussing their daily routines. Use at least ten new vocabulary words.", "گفتگوی کوتاهی میان دو نفر درباره برنامه روزانه‌شان بنویسید و دست‌کم ده واژه تازه به‌کار ببرید.", "د دوو کسانو ترمنځ د ورځني ژوند په اړه لنډې خبرې ولیکئ او لږ تر لږه لس نوي لغتونه وکاروئ."],
        ["Due: Friday", "مهلت: جمعه", "سپارلو نېټه: جمعه"],
        ["20 Points", "۲۰ نمره", "۲۰ نمرې"],
        ["Online Learning Environment", "محیط یادگیری آنلاین", "انلاین زده‌کړیز چاپېریال"]
    ];

    const wordRows = [
        ["home", "خانه", "کور"], ["about", "درباره", "په اړه"], ["contact", "تماس", "اړیکه"],
        ["course", "دوره", "کورس"], ["teacher", "استاد", "ښوونکی"], ["class", "صنف", "ټولګی"],
        ["student", "شاگرد", "زده‌کوونکی"], ["dashboard", "داشبورد", "ډشبورډ"], ["profile", "پروفایل", "پېژندپاڼه"],
        ["settings", "تنظیمات", "امستنې"], ["message", "پیام", "پیغام"], ["announcement", "اعلان", "خبرتیا"],
        ["resource", "منبع", "سرچینه"], ["assignment", "تکلیف", "دنده"], ["submission", "پاسخ", "سپارل شوې دنده"],
        ["grade", "نمره", "نمره"], ["attendance", "حاضری", "حاضري"], ["schedule", "برنامه", "مهالویش"],
        ["session", "جلسه", "ناسته"], ["payment", "پرداخت", "تادیه"], ["enrollment", "ثبت‌نام", "نوم‌لیکنه"],
        ["report", "گزارش", "راپور"], ["overview", "نمای کلی", "لنډیز"], ["management", "مدیریت", "اداره"],
        ["learning", "یادگیری", "زده‌کړه"], ["education", "آموزش", "زده‌کړه"], ["language", "زبان", "ژبه"],
        ["english", "انگلیسی", "انګلیسي"], ["future", "آینده", "راتلونکی"], ["start", "شروع", "پیل"],
        ["welcome", "خوش آمدید", "ښه راغلاست"], ["back", "بازگشت", "بېرته"], ["your", "شما", "ستاسو"],
        ["you", "شما", "تاسو"], ["we", "ما", "موږ"], ["our", "ما", "زموږ"], ["my", "من", "زما"],
        ["and", "و", "او"], ["or", "یا", "یا"], ["with", "با", "سره"], ["for", "برای", "لپاره"],
        ["from", "از", "څخه"], ["to", "به", "ته"], ["in", "در", "کې"], ["on", "در", "کې"],
        ["at", "در", "کې"], ["by", "توسط", "له خوا"], ["of", "از", "د"], ["the", "", ""],
        ["a", "", ""], ["an", "", ""], ["is", "است", "دی"], ["are", "هستند", "دي"],
        ["was", "بود", "و"], ["be", "باشد", "وي"], ["this", "این", "دا"], ["that", "آن", "هغه"],
        ["all", "همه", "ټول"], ["each", "هر", "هر"], ["more", "بیشتر", "نور"], ["yourself", "خودتان", "تاسو"],
        ["expert", "متخصص", "متخصص"], ["interactive", "تعاملی", "متقابل"], ["lesson", "درس", "درس"],
        ["experience", "تجربه", "تجربه"], ["success", "موفقیت", "بریا"], ["modern", "مدرن", "عصري"],
        ["global", "جهانی", "نړیوال"], ["quality", "باکیفیت", "باکیفیته"], ["opportunity", "فرصت", "فرصت"],
        ["quick", "سریع", "چټک"], ["action", "کار", "کار"], ["active", "فعال", "فعال"],
        ["total", "مجموع", "ټول"], ["pending", "در انتظار", "په تمه"], ["approved", "تأییدشده", "تایید شوی"],
        ["rejected", "ردشده", "رد شوی"], ["inactive", "غیرفعال", "غیرفعال"], ["private", "خصوصی", "ځانګړی"],
        ["group", "گروهی", "ډله‌ییز"], ["weekly", "هفتگی", "اونیز"], ["currently", "در حال حاضر", "اوس مهال"],
        ["teaching", "تدریس", "تدریس"], ["across", "در سراسر", "په ټولو"], ["need", "نیاز", "اړتیا"],
        ["review", "بررسی", "ارزونه"], ["create", "ایجاد", "جوړول"], ["manage", "مدیریت", "اداره"],
        ["view", "مشاهده", "کتل"], ["show", "نمایش", "ښودل"], ["hide", "پنهان", "پټول"],
        ["add", "افزودن", "ورزیاتول"], ["edit", "ویرایش", "سمون"], ["save", "ذخیره", "خوندي کول"],
        ["update", "به‌روزرسانی", "تازه کول"], ["delete", "حذف", "ړنګول"], ["remove", "حذف", "لرې کول"],
        ["cancel", "لغو", "لغوه کول"], ["submit", "ارسال", "سپارل"], ["send", "ارسال", "لېږل"],
        ["share", "اشتراک", "شریکول"], ["publish", "انتشار", "خپرول"], ["archive", "بایگانی", "آرشیف"],
        ["restore", "بازیابی", "بیا راګرځول"], ["select", "انتخاب", "ټاکل"], ["choose", "انتخاب", "غوره کول"],
        ["search", "جستجو", "لټون"], ["filter", "فیلتر", "چاڼ"], ["refresh", "تازه‌سازی", "تازه کول"],
        ["load", "بارگذاری", "لوډول"], ["loading", "در حال بارگذاری", "لوډ کېږي"], ["open", "بازکردن", "پرانیستل"],
        ["close", "بستن", "تړل"], ["enter", "واردکردن", "لیکل"], ["continue", "ادامه", "دوام"],
        ["learn", "یادگرفتن", "زده کول"], ["inspire", "الهام‌بخشیدن", "الهام ورکول"], ["track", "پیگیری", "څارل"],
        ["progress", "پیشرفت", "پرمختګ"], ["confident", "بااعتماد", "ډاډمن"], ["speaking", "مکالمه", "خبرې کول"],
        ["fluency", "روانی", "رواني"], ["general", "عمومی", "عمومي"], ["preparation", "آمادگی", "چمتووالی"],
        ["classroom", "صنف", "ټولګی"], ["academy", "آکادمی", "اکاډمي"], ["online", "آنلاین", "انلاین"],
        ["email", "ایمیل", "برېښنالیک"], ["password", "رمز عبور", "پټنوم"], ["account", "حساب", "حساب"],
        ["phone", "تلفن", "تلیفون"], ["name", "نام", "نوم"], ["full", "کامل", "بشپړ"],
        ["date", "تاریخ", "نېټه"], ["time", "زمان", "وخت"], ["duration", "مدت", "موده"],
        ["minute", "دقیقه", "دقیقه"], ["day", "روز", "ورځ"], ["week", "هفته", "اونۍ"],
        ["month", "ماه", "میاشت"], ["year", "سال", "کال"], ["today", "امروز", "نن"],
        ["tomorrow", "فردا", "سبا"], ["status", "وضعیت", "حالت"], ["note", "یادداشت", "یادښت"],
        ["description", "توضیحات", "تشریح"], ["title", "عنوان", "سرلیک"], ["link", "لینک", "لینک"],
        ["points", "نمره", "نمرې"], ["maximum", "حداکثر", "اعظمي"], ["instructions", "دستورالعمل", "لارښوونې"],
        ["due", "مهلت", "سپارلو"], ["preferred", "ترجیحی", "غوره شوی"], ["available", "موجود", "شته"],
        ["specified", "مشخص", "ټاکل شوی"], ["present", "حاضر", "حاضر"], ["late", "با تأخیر", "ناوخته"],
        ["absent", "غایب", "غایب"], ["graded", "نمره‌دهی‌شده", "نمره ورکړل شوې"],
        ["scheduled", "برنامه‌ریزی‌شده", "مهالویش شوې"], ["cancelled", "لغوشده", "لغوه شوې"],
        ["student", "شاگرد", "زده‌کوونکی"], ["students", "شاگردان", "زده‌کوونکي"],
        ["teachers", "استادان", "ښوونکي"], ["classes", "صنف‌ها", "ټولګي"], ["courses", "دوره‌ها", "کورسونه"],
        ["assignments", "تکالیف", "دندې"], ["sessions", "جلسه‌ها", "ناستې"], ["resources", "منابع", "سرچینې"],
        ["reports", "گزارش‌ها", "راپورونه"], ["announcements", "اعلان‌ها", "خبرتیاوې"],
        ["settings", "تنظیمات", "امستنې"], ["messages", "پیام‌ها", "پیغامونه"],
        ["help", "راهنمایی", "مرسته"], ["center", "مرکز", "مرکز"], ["privacy", "حریم خصوصی", "محرمیت"],
        ["support", "پشتیبانی", "ملاتړ"], ["terms", "شرایط", "شرطونه"], ["conditions", "مقررات", "مقررات"],
        ["forgot", "فراموش", "هېر"], ["remember", "به خاطر سپردن", "یاد ساتل"], ["sign", "ورود", "ننوتل"],
        ["out", "خروج", "وتل"], ["instructor", "استاد", "ښوونکی"], ["administrator", "مدیر", "مدیر"],
        ["super", "ارشد", "لوړ"], ["public", "عمومی", "عامه"], ["contact", "تماس", "اړیکه"],
        ["website", "وب‌سایت", "وېب‌پاڼه"], ["all", "همه", "ټول"], ["rights", "حقوق", "حقونه"],
        ["reserved", "محفوظ", "خوندي"], ["no", "هیچ", "نه"], ["not", "نه", "نه"],
        ["yet", "هنوز", "تر اوسه"], ["please", "لطفاً", "مهرباني وکړئ"], ["again", "دوباره", "بیا"],
        ["unable", "ممکن نیست", "ممکن نه دی"], ["error", "خطا", "تېروتنه"], ["connection", "اتصال", "اړیکه"],
        ["confirm", "تأیید", "تایید"], ["are", "هستید", "یاست"], ["sure", "مطمئن", "ډاډه"],
        ["want", "می‌خواهید", "غواړئ"], ["leave", "ترک", "پرېښودل"], ["classroom", "صنف", "ټولګی"],
        ["signing", "ورود", "ننوتل"], ["reset", "بازنشانی", "بیاټاکل"], ["email", "ایمیل", "برېښنالیک"],
        ["build", "ساختن", "جوړول"], ["confidence", "اعتمادبه‌نفس", "پر ځان باور"], ["world", "جهان", "نړۍ"],
        ["join", "پیوستن", "یوځای کېدل"], ["growing", "رو‌به‌رشد", "مخ پر ودې"], ["community", "جامعه", "ټولنه"],
        ["scroll", "پایین‌رفتن", "لاندې تلل"], ["explore", "بررسی", "سپړل"], ["learner", "زبان‌آموز", "زده‌کوونکی"],
        ["learners", "زبان‌آموزان", "زده‌کوونکي"], ["program", "برنامه", "پروګرام"], ["programs", "برنامه‌ها", "پروګرامونه"],
        ["door", "در", "دروازه"], ["doors", "درها", "دروازې"], ["dedicated", "متعهد", "ځانګړې"],
        ["helping", "کمک به", "مرسته کول"], ["real", "واقعی", "ریښتینی"], ["skills", "مهارت‌ها", "مهارتونه"],
        ["communication", "ارتباط", "اړیکې"], ["experienced", "باتجربه", "تجربه‌لرونکی"], ["personalized", "شخصی‌سازی‌شده", "ځانګړی"],
        ["personal", "شخصی", "شخصي"], ["professional", "حرفه‌ای", "مسلکي"], ["goal", "هدف", "موخه"],
        ["goals", "اهداف", "موخې"], ["right", "مناسب", "سم"], ["path", "مسیر", "لار"],
        ["foundations", "پایه‌ها", "بنسټونه"], ["grammar", "دستور زبان", "ګرامر"], ["vocabulary", "واژگان", "لغتونه"],
        ["reading", "خواندن", "لوستل"], ["speak", "صحبت‌کردن", "خبرې کول"], ["naturally", "به‌طور طبیعی", "په طبیعي ډول"],
        ["improve", "بهبوددادن", "ښه کول"], ["pronunciation", "تلفظ", "تلفظ"], ["communicate", "ارتباط برقرارکردن", "اړیکه نیول"],
        ["prepare", "آماده‌شدن", "چمتو کېدل"], ["structured", "منظم", "منظم"], ["practical", "کاربردی", "عملي"],
        ["exam", "آزمون", "ازموینه"], ["strategy", "راهبرد", "تګلاره"], ["strategies", "راهبردها", "تګلارې"],
        ["presentation", "ارائه", "پریزنټېشن"], ["presentations", "ارائه‌ها", "پریزنټېشنونه"],
        ["workplace", "محیط کار", "کاري ځای"], ["clear", "روشن", "روښانه"], ["better", "بهتر", "غوره"],
        ["listening", "شنیدار", "اورېدنه"], ["speech", "گفتار", "وینا"], ["individual", "فردی", "انفرادي"],
        ["sure", "مطمئن", "ډاډه"], ["standard", "استاندارد", "معیار"], ["standards", "استانداردها", "معیارونه"],
        ["educator", "آموزگار", "ښوونکی"], ["educators", "آموزگاران", "ښوونکي"], ["meaningful", "معنادار", "ماناداره"],
        ["effective", "مؤثر", "اغېزمن"], ["journey", "مسیر", "سفر"], ["simple", "ساده", "ساده"],
        ["process", "روند", "کړنلاره"], ["practice", "تمرین", "تمرین"], ["achieve", "دستیابی", "لاسته راوړل"],
        ["story", "داستان", "کیسه"], ["stories", "داستان‌ها", "کیسې"], ["answer", "پاسخ", "ځواب"],
        ["answers", "پاسخ‌ها", "ځوابونه"], ["question", "پرسش", "پوښتنه"], ["questions", "پرسش‌ها", "پوښتنې"],
        ["common", "رایج", "عام"], ["ready", "آماده", "چمتو"], ["take", "برداشتن", "اخیستل"],
        ["next", "بعدی", "بل"], ["step", "گام", "ګام"], ["toward", "به‌سوی", "پر لور"],
        ["connected", "پیوندخورده", "تړلی"], ["touch", "تماس", "اړیکه"], ["conversation", "گفتگو", "خبرې"],
        ["team", "تیم", "ډله"], ["reach", "تماس‌گرفتن", "رسېدل"], ["information", "اطلاعات", "معلومات"],
        ["assistance", "کمک", "مرسته"], ["write", "نوشتن", "لیکل"], ["subject", "موضوع", "موضوع"],
        ["click", "کلیک", "کلیک"], ["follow", "دنبال‌کردن", "تعقیبول"], ["different", "متفاوت", "بېلابېل"],
        ["country", "کشور", "هېواد"], ["countries", "کشورها", "هېوادونه"], ["platform", "پلتفرم", "پلیټفارم"],
        ["assessment", "ارزیابی", "ارزونه"], ["approximate", "تقریبی", "نږدې"], ["options", "گزینه‌ها", "غوراوي"],
        ["available", "موجود", "شته"], ["first", "اول", "لومړی"], ["join", "پیوستن", "یوځای کېدل"],
        ["help", "کمک", "مرسته"], ["anywhere", "هرجا", "هر ځای"], ["anytime", "هرزمان", "هر وخت"],
        ["strong", "قوی", "پیاوړی"], ["natural", "طبیعی", "طبیعي"], ["flexibility", "انعطاف‌پذیری", "انعطاف"],
        ["enjoy", "لذت‌بردن", "خوند اخیستل"], ["explain", "توضیح‌دادن", "تشریح کول"], ["environment", "محیط", "چاپېریال"],
        ["supportive", "پشتیبان", "ملاتړی"], ["country", "کشور", "هېواد"], ["approximate", "تقریبی", "نږدې"],
        ["main", "اصلی", "اصلي"], ["more", "بیشتر", "نور"], ["different", "متفاوت", "بېلابېل"],
        ["january", "جنوری", "جنوري"], ["february", "فبروری", "فبروري"], ["march", "مارچ", "مارچ"],
        ["april", "اپریل", "اپرېل"], ["may", "می", "مې"], ["june", "جون", "جون"],
        ["july", "جولای", "جولای"], ["august", "آگست", "اګست"], ["september", "سپتامبر", "سپتمبر"],
        ["october", "اکتوبر", "اکتوبر"], ["november", "نوامبر", "نومبر"], ["december", "دسامبر", "دسمبر"],
        ["monday", "دوشنبه", "دوشنبه"], ["tuesday", "سه‌شنبه", "سه‌شنبه"], ["wednesday", "چهارشنبه", "چهارشنبه"],
        ["thursday", "پنجشنبه", "پنجشنبه"], ["friday", "جمعه", "جمعه"], ["saturday", "شنبه", "شنبه"],
        ["sunday", "یکشنبه", "یکشنبه"], ["am", "قبل از ظهر", "د غرمې مخکې"], ["pm", "بعد از ظهر", "د غرمې وروسته"]
    ];

    const phraseMaps = { fa: Object.create(null), ps: Object.create(null) };
    phraseRows.forEach(([english, dari, pashto]) => {
        phraseMaps.fa[normalize(english)] = dari;
        phraseMaps.ps[normalize(english)] = pashto;
    });

    const wordMaps = { fa: Object.create(null), ps: Object.create(null) };
    wordRows.forEach(([english, dari, pashto]) => {
        wordMaps.fa[english.toLowerCase()] = dari;
        wordMaps.ps[english.toLowerCase()] = pashto;
    });

    const textState = new WeakMap();
    const attributeState = new WeakMap();
    const containerState = new WeakMap();
    const languageLabels = { en: "EN", fa: "دری", ps: "پښتو" };
    let activeLanguage = "en";
    let originalTitle = document.title;
    let translatedTitle = "";
    let observer;

    function normalize(value) {
        return value
            .replace(/[’‘]/g, "'")
            .trim()
            .replace(/\s+/g, " ")
            .replace(/^[ "'`“”‘’]+|[ "'`“”‘’]+$/g, "")
            .replace(/[.!?;:,]+$/g, "")
            .toLowerCase();
    }

    function getSavedLanguage() {
        try {
            const saved = localStorage.getItem("fluentflow_language");
            return ["en", "fa", "ps"].includes(saved) ? saved : "en";
        } catch (error) {
            console.warn("Language preference could not be read.");
            return "en";
        }
    }

    function translateWord(word, language) {
        const words = wordMaps[language];
        const lower = word.toLowerCase();
        if (Object.prototype.hasOwnProperty.call(words, lower)) return words[lower];

        const candidates = [];
        if (lower.endsWith("ies") && lower.length > 4) candidates.push(`${lower.slice(0, -3)}y`);
        if (lower.endsWith("ing") && lower.length > 5) candidates.push(lower.slice(0, -3));
        if (lower.endsWith("ed") && lower.length > 4) candidates.push(lower.slice(0, -2));
        if (lower.endsWith("es") && lower.length > 4) candidates.push(lower.slice(0, -2));
        if (lower.endsWith("s") && lower.length > 3) candidates.push(lower.slice(0, -1));

        for (const candidate of candidates) {
            if (Object.prototype.hasOwnProperty.call(words, candidate)) return words[candidate];
        }
        return word;
    }

    function translateText(value, language) {
        if (language === "en" || !value.trim()) return value;
        if (/^[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}$/.test(value.trim())) return value;
        const greeting = value.match(/^(\s*)Welcome back,\s*(.+?)([!！]?)(\s*👋?\s*)$/i);
        if (greeting) {
            const welcome = language === "fa" ? "خوش آمدید" : "بیا ښه راغلاست";
            return `${greeting[1]}${welcome}، ${greeting[2]}${greeting[3]}${greeting[4]}`;
        }
        const phrase = phraseMaps[language][normalize(value)];
        if (phrase !== undefined) {
            const phraseBody = value.replace(/["'`”’]*\s*$/, "");
            const punctuation = phraseBody.match(/[.!?;:,]+$/);
            const leading = value.match(/^\s*["'`“‘]*/)[0];
            const trailing = value.match(/["'`”’]*\s*$/)[0];
            const translatedPunctuation = /[.!?;:,؟۔]$/.test(phrase) ? "" : punctuation?.[0] || "";
            return leading + phrase + translatedPunctuation + trailing;
        }
        return value.replace(/[A-Za-z]+(?:['’][A-Za-z]+)?/g, word => translateWord(word, language));
    }

    function shouldSkipText(node) {
        const parent = node.parentElement;
        return !parent ||
            parent.closest("[data-no-translate]") !== null ||
            ["SCRIPT", "STYLE", "NOSCRIPT", "TEXTAREA", "CODE", "PRE"].includes(parent.tagName);
    }

    function translateTextNode(node, language) {
        if (shouldSkipText(node)) return;
        const current = node.nodeValue;
        const state = textState.get(node);
        const original = state && current === state.translated ? state.original : current;
        const translated = translateText(original, language);
        textState.set(node, { original, translated });
        if (translated !== current) node.nodeValue = translated;
    }

    function translateContainer(element, language) {
        if (element.closest("[data-no-translate]") ||
            element.matches("script, style, noscript, textarea, code, pre, input, button") ||
            element.querySelector("i, svg, img, input, button")) {
            return false;
        }

        let currentText = element.textContent.trim();
        const state = containerState.get(element);
        if (state && currentText === state.translatedText) {
            if (state.language === language) return true;
            element.innerHTML = state.originalHtml;
            containerState.delete(element);
            currentText = element.textContent.trim();
        } else if (state) {
            containerState.delete(element);
        }

        if (language === "en" || !currentText) return false;
        const key = element.dataset.i18n;
        const translated = (key && dataTranslations[language][key]) ||
            phraseMaps[language][normalize(currentText)];
        if (translated === undefined) return false;

        containerState.set(element, {
            originalHtml: element.innerHTML,
            translatedText: translated,
            language
        });
        element.textContent = translated;
        return true;
    }

    const translatableAttributes = ["placeholder", "title", "aria-label", "alt"];

    function translateAttribute(element, attribute, language) {
        if (element.closest("[data-no-translate]")) return;
        const current = element.getAttribute(attribute);
        if (current === null) return;

        let states = attributeState.get(element);
        if (!states) {
            states = new Map();
            attributeState.set(element, states);
        }

        const state = states.get(attribute);
        const original = state && current === state.translated ? state.original : current;
        const translated = translateText(original, language);
        states.set(attribute, { original, translated });
        if (translated !== current) element.setAttribute(attribute, translated);
    }

    function scanElement(root, language) {
        if (root.nodeType !== Node.ELEMENT_NODE) return;
        const elements = [root, ...root.querySelectorAll("*")];
        elements.forEach(element => translateContainer(element, language));
        elements.forEach(element => {
            translatableAttributes.forEach(attribute => translateAttribute(element, attribute, language));
            if (
                element instanceof HTMLInputElement &&
                (["button", "submit", "reset"].includes(element.type) || element.readOnly)
            ) {
                translateAttribute(element, "value", language);
            }
        });

        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        let node = walker.nextNode();
        while (node) {
            translateTextNode(node, language);
            node = walker.nextNode();
        }
    }

    function ensureLanguageControl() {
        let button = document.getElementById("languageToggle") ||
            document.getElementById("languageButton");
        if (!button) {
            button = document.createElement("button");
            button.type = "button";
            button.id = "languageToggle";
            button.className = "ff-language-control";
            button.setAttribute("aria-label", "Change language");
            button.innerHTML = '<i class="fa-solid fa-globe" aria-hidden="true"></i><span id="currentLanguage" data-no-translate>EN</span>';

            const host = document.querySelector(".topbar-right, .header-actions");
            if (host) {
                host.insertBefore(button, host.firstChild);
            } else {
                button.classList.add("ff-language-floating");
                document.body.append(button);
            }
        }

        const label = button.querySelector("#currentLanguage");
        if (label) label.setAttribute("data-no-translate", "");

        if (!document.getElementById("ffLanguageStyles")) {
            const style = document.createElement("style");
            style.id = "ffLanguageStyles";
            style.textContent = `
                .ff-language-control {
                    display: inline-flex; align-items: center; justify-content: center; gap: 8px;
                    min-height: 40px; padding: 0 13px; border: 1px solid rgba(215,181,109,.55);
                    border-radius: 12px; background: #fff; color: #071A33; font: inherit;
                    font-size: 12px; font-weight: 800; cursor: pointer;
                    box-shadow: 0 8px 22px rgba(7,26,51,.08); transition: .2s ease;
                }
                .ff-language-control:hover { transform: translateY(-2px); border-color: #D7B56D; }
                .ff-language-floating { position: fixed; z-index: 3000; top: 16px; right: 16px; }
                html[dir="rtl"] .ff-language-floating { right: auto; left: 16px; }
                @media (max-width: 600px) {
                    .ff-language-floating { top: 10px; right: 10px; min-height: 36px; }
                    html[dir="rtl"] .ff-language-floating { left: 10px; }
                }
            `;
            document.head.append(style);
        }
    }

    function updateLanguageLabel(language) {
        const label = document.getElementById("currentLanguage");
        if (label) label.textContent = languageLabels[language];
    }

    function updateTitle(language) {
        if (document.title !== translatedTitle) originalTitle = document.title;
        translatedTitle = translateText(originalTitle, language);
        document.title = translatedTitle;
    }

    function setLanguage(language) {
        if (!["en", "fa", "ps"].includes(language)) return;
        activeLanguage = language;

        document.documentElement.lang = language;
        document.documentElement.dir = language === "en" ? "ltr" : "rtl";
        document.body.setAttribute("dir", document.documentElement.dir);

        updateLanguageLabel(language);
        updateTitle(language);
        scanElement(document.body, language);

        try {
            localStorage.setItem("fluentflow_language", language);
        } catch (error) {
            console.warn("Language preference could not be saved.");
        }

        document.dispatchEvent(new CustomEvent("languageChanged", {
            detail: { language }
        }));
    }

    function cycleLanguage() {
        const languages = ["en", "fa", "ps"];
        const nextIndex = (languages.indexOf(activeLanguage) + 1) % languages.length;
        setLanguage(languages[nextIndex]);
    }

    function initialize() {
        ensureLanguageControl();

        document.addEventListener("click", event => {
            if (!(event.target instanceof Element)) return;
            if (event.target.closest("#languageToggle, #languageButton")) {
                event.preventDefault();
                cycleLanguage();
            }
        });

        const nativeAlert = window.alert.bind(window);
        const nativeConfirm = window.confirm.bind(window);
        window.alert = message => nativeAlert(translateText(String(message), activeLanguage));
        window.confirm = message => nativeConfirm(translateText(String(message), activeLanguage));

        setLanguage(getSavedLanguage());

        observer = new MutationObserver(records => {
            records.forEach(record => {
                if (record.type === "characterData") {
                    translateTextNode(record.target, activeLanguage);
                } else if (record.type === "attributes") {
                    translateAttribute(record.target, record.attributeName, activeLanguage);
                } else {
                    record.addedNodes.forEach(node => {
                        if (node.nodeType === Node.TEXT_NODE) {
                            translateTextNode(node, activeLanguage);
                        } else if (node.nodeType === Node.ELEMENT_NODE) {
                            scanElement(node, activeLanguage);
                        }
                    });
                }
            });
        });
        observer.observe(document.body, {
            subtree: true,
            childList: true,
            characterData: true,
            attributes: true,
            attributeFilter: translatableAttributes
        });
    }

    window.FluentLanguage = {
        set: setLanguage,
        cycle: cycleLanguage,
        get: () => activeLanguage,
        translations: dataTranslations
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initialize, { once: true });
    } else {
        initialize();
    }
})();
