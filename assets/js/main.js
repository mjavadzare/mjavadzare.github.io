"use strict";

/* =====================================================================
   1. BILINGUAL DICTIONARY (ENGLISH LTR & PERSIAN RTL)
   ===================================================================== */
const translations = {
  en: {
    copy_personal: "Copy Primary Email Address",
    copy_academic: "Copy Academic Email Address",
    fraud_repo: "View Credit Card Fraud Detection on GitHub",
    blog_repo: "View Blog Platform with Django & DRF on GitHub",
    qwk: "Weighted kappa",
    sensitivity: "Referral sensitivity",
    error: "Calibration error",
    precision: "Precision · 96 cases",
    recall: "Recall · 96 cases",
    calls: "Fewer calls · 36 cases",
    tests: "Automated tests",
    demo_medical: "Explore predictions",
    demo_resolve: "Review a CSV fix",
    demo_agents: "Estimate call savings",
    demo_fraud: "Compare error costs",
    demo_blog: "Try the post queue",
    study_badge: "Manuscript in preparation",
    study_title: "Knowledge Distillation for Tabular Anomaly Detection",
    study_desc: "I compared two models on 16 ODDS datasets using 10 random seeds per dataset. Relative to a published baseline, my model improved average precision on 13 datasets and ROC-AUC on 14.",
    study_ap: "Relative gain in macro AP",
    study_auc: "Relative gain in macro ROC-AUC",
    lang_info: "Persian (Native) · English (B2)",
    academic_info: "University of Tehran · Soft Computing and Artificial Intelligence",
    skip_main: "Skip to main content",
    primary_nav_label: "Primary navigation",
    project_filter_label: "Filter projects by category",
    calibration_mode_label: "Calibration mode",
    back_to_top_label: "Back to top",
    canvas_visualization: "MODEL VISUALIZATION",
    language_to_fa: "Switch to Persian",
    language_to_en: "Switch to English",
    mobile_menu_open: "Open navigation menu",
    mobile_menu_close: "Close navigation menu",
    theme_label: "Dark theme",
    filter_results: "{count} projects shown",
    toast_copy_failed: "Could not copy email. Please copy it manually.",
    nav_name: "Mohammad Javad Zare",
    nav_role: "AI Researcher • University of Tehran",
    nav_about: "About",
    nav_research: "Research",
    nav_projects: "Projects",
    nav_skills: "Skills",
    nav_education: "Education",
    nav_certs: "Volunteering & Certs",
    nav_contact: "Contact",
    nav_cv_btn: "Resume (PDF)",
    hero_badge:
"MSc in Computer Science - Soft Computing and Artificial Intelligence @ University of Tehran",
    hero_name: "Mohammad Javad Zare",
    hero_subtitle: "AI Researcher",
    hero_bio:
"I specialize in <strong>Soft Computing and Artificial Intelligence</strong> at the University of Tehran. My research focuses on making machine learning models more reliable and efficient, from detecting anomalies in tabular data to reducing unnecessary calls to language models. I also build software for medical image analysis and tool-using AI agents.",
    stat_degree_label: "Current program",
    stat_degree_val:
"Master of Science - CS",
    stat_focus_label: "Research Focus",
    stat_focus_val: "Reliable & Efficient ML",
    stat_stack_label: "Core tools",
    btn_download_cv: "Download CV (PDF)",
    btn_view_projects: "Explore Projects",
    console_calib_title: "CALIBRATION MODE",
    sec_research_tag: "01 // RESEARCH_DIRECTIONS",
    sec_research_title: "Research Interests",
    sec_research_desc:
"How can we make models smaller and faster while keeping their predictions reliable?",
    res_1_title: "Reliable and Efficient Machine Learning",
    res_1_desc:
"Measuring the trade-offs between model accuracy, computational cost and reliability as conditions change.",
    res_2_title: "Anomaly Detection and Knowledge Distillation",
    res_2_desc:
"Studying how compact models learn to identify unusual patterns in tabular data.",
    res_3_title: "Computer Vision and Medical Image Analysis",
    res_3_desc:
"Grading diabetic retinopathy from retinal images and checking how well model confidence matches accuracy.",
    res_4_title: "Multimodal Learning and Vision-Language Models",
    res_4_desc:
"Exploring how models connect visual evidence with text to interpret images and answer questions.",
    sec_proj_tag: "02 // FEATURED_SYSTEMS",
    sec_proj_title: "Projects & demos",
    filter_all: "All projects",
    filter_med: "Medical AI & CV",
    filter_agentic: "Agentic AI",
    filter_ml: "Machine Learning",
    filter_backend: "Backend & DevOps",
    cert_status_active: "In Progress",
    cert_count_badge: "8 CREDENTIALS",
    honor_title: "Honors & Achievements",
    honor_desc:
"Ranked <strong>74th nationwide (top 3%)</strong> in Iran’s 2026 MSc Computer Science entrance exam.",
    honor_badge: "74th · Top 3%",
    proj_repo_link: "GitHub",
    proj1_badge: "Medical AI · Computer Vision",
    proj1_title: "Medical AI Platform",
    proj1_sub:
"Five-class diabetic retinopathy grading",
    metric_precision: "Non-referral precision",
    proj1_b1:
"Compared nine model configurations. ResNet-50 achieved a quadratic weighted kappa of 0.898 on 733 held-out retinal images.",
    proj1_b2:
"Flagged 279 of 298 referable cases, with 93.6% sensitivity and 94.7% specificity.",
    proj1_b3:
"Reduced expected calibration error by 8.9% with temperature scaling and added Grad-CAM++ heatmaps for error analysis.",
    resv_badge: "Agentic AI · Open source",
    resv_title:
"Resolve: Support Automation & Clinical Referrals",
    resv_sub:
"Operator-approved fixes and a separate workflow for synthetic referrals",
    resv_b1:
"Built an agent that investigates failed CSV uploads and proposes fixes for approval. A separate workflow handles synthetic clinical referrals in six languages.",
    resv_b2:
"Combined rules and a local language model to extract referral details. Offline tests on 96 cases yielded 99.1% precision and 83.0% recall. On 36 adversarial cases, model calls fell from 30 to 6.",
    resv_b3:
"Added FHIR R4 exports, tamper-evident audit logs and 411 automated tests in GitHub Actions.",
    agent_badge: "Agentic AI · Ongoing",
    agent_title: "Reliable AI Agent Execution Framework",
    agent_sub:
"Fewer model calls in multi-step workflows",
    agent_b1:
"Tested multi-step agents on refund decisions, support ticket routing and inventory dispatch.",
    agent_b2:
"Achieved 96.6% task accuracy on 180,000 simulated requests with 36% fewer LLM calls than calling the model on every request.",
    agent_b3:
"After abrupt policy changes, the rate of undetected errors fell by 58% relative to a static baseline.",
    agent_status: "Research in progress · Code to be released with manuscript",
    proj2_badge: "ML Pipeline",
    proj2_title: "Credit Card Fraud Detection",
    proj2_sub:
"Finding rare cases in 56,962 test transactions",
    proj2_b1:
"LightGBM detected 81 of 98 fraud cases and raised 10 false alarms.",
    proj2_b2:
"Logistic regression detected 76 cases and raised 26 false alarms.",
    proj2_b3:
"Compared decision thresholds using precision, recall, F1 and ROC-AUC.",
    proj2_b4:
"Plotted error counts and precision–recall curves to compare trade-offs.",
    proj3_badge: "Backend & Docker",
    proj3_title: "Blog Platform with Django & DRF",
    proj3_sub:
"A publishing API with background jobs",
    proj3_b1:
"Built a blog API with Django REST Framework and PostgreSQL.",
    proj3_b2:
"Deployed the API with Docker Compose, Gunicorn and Nginx.",
    proj3_b3:
"Used Celery and Redis to run slow tasks in the background so requests can return sooner.",
    sec_skills_tag: "03 // TECHNICAL_SKILLS",
    sec_skills_title: "Technical skills",
    sec_skills_desc:
"From deep learning experimentation and agentic frameworks to containerized, asynchronous backend systems.",
    skill_l1: "Core Languages",
    skill_l2: "AI, ML & Agentic Frameworks",
    skill_l3: "Backend & Data Systems",
    skill_l4: "Infrastructure & Research Tools",
    sec_edu_tag: "04 // ACADEMIC_TIMELINE",
    sec_edu_title: "Education",
    edu_msc_date: "Oct 2026 – Present",
    edu_msc_degree:
"MSc in Computer Science (Soft Computing and Artificial Intelligence)",
    edu_msc_uni: "University of Tehran, Tehran, Iran",
    edu_msc_badge: "MSc student",
    edu_bsc_date: "Oct 2021 – Sep 2025",
    edu_bsc_degree: "BSc in Computer Science",
    edu_bsc_uni: "University of Bojnord, Bojnord, Iran",
    edu_bsc_gpa: "Overall GPA: 15.41 / 20",
    edu_coursework_title:
"Highlighted Coursework & Top Grades:",
    course_db: "Databases",
    course_dsa: "Data Structures and Algorithms",
    course_la: "Fundamentals of Matrices and Linear Algebra",
    sec_vol_tag: "05 // VOLUNTEERING_&_COMMUNITY",
    sec_vol_title: "Volunteering",
    act_role: "Executive Board Member",
    act_org:
"Computer Science Scientific Association, University of Bojnord",
    act_date: "Sep 2023 – Sep 2025",
    act_b1: "Co-initiated and co-organized the <strong>1st UBPC</strong> Algorithmic Programming Contest.",
    act_b2: "Co-organized the <strong>2nd UBPC</strong> Algorithmic Programming Contest.",
    act_b3: "Developed and deployed registration websites for the <strong>1st and 2nd UBPC</strong> contests, and volunteered to deploy the site for the <strong>3rd edition</strong> after my term ended.",
    act_b4: "Contributed to planning and coordinating events with faculty advisors and executive board members.",
    sec_cert_tag: "06 // CERTIFICATIONS_&_COURSES",
    sec_cert_title: "Certifications & Courses",
    cert_in_progress: "2026 · In Progress",
    cert_verify: "Verify",
    cert_1_title: "Agentic AI",
    cert_2_title: "Data Analysis and Preparation with Python",
    cert_3_title: "Fundamentals of Deep Learning",
    cert_4_title: "Machine Learning Fundamentals with Python",
    cert_5_title: "Advanced Django",
    cert_6_title: "Django 3.2",
    cert_7_title: "Advanced Python Programming",
    cert_8_title: "Python Programming for Beginners",
    issuer_maktab: "MaktabKhooneh",
    issuer_faradars: "FaraDars",
    date_nov_2025: "Nov 2025",
    date_jul_2025: "Jul 2025",
    date_oct_2023: "Oct 2023",
    date_may_2023: "May 2023",
    date_oct_2022: "Oct 2022",
    date_aug_2022: "Aug 2022",
    sec_contact_tag: "07 // GET_IN_TOUCH",
    sec_contact_title:
"Open for Research Collaborations & AI Opportunities",
    sec_contact_desc:
"Contact me about reliable machine learning, anomaly detection, medical imaging, multimodal models or AI engineering.",
    btn_copy: "Copy",
    btn_call: "Call",
    footer_copy:
"© 2026 Mohammad Javad Zare. All rights reserved.",
    footer_top: "Back to top",
    toast_copied: "Email copied to clipboard!",
  },
  fa: {
    copy_personal: "کپی ایمیل شخصی",
    copy_academic: "کپی ایمیل دانشگاهی",
    fraud_repo: "مشاهدهٔ پروژهٔ تشخیص تقلب در گیت‌هاب",
    blog_repo: "مشاهدهٔ پروژهٔ وبلاگ در گیت‌هاب",
    qwk: "کاپای وزن‌دار",
    sensitivity: "حساسیت تشخیص موارد ارجاع",
    error: "خطای کالیبراسیون",
    precision: "دقت پیش‌بینی مثبت در ۹۶ مورد",
    recall: "بازیابی در ۹۶ مورد",
    calls: "کاهش فراخوانی در ۳۶ مورد",
    tests: "آزمون خودکار",
    demo_medical: "بررسی پیش‌بینی‌ها",
    demo_resolve: "بررسی اصلاح فایل CSV",
    demo_agents: "برآورد کاهش فراخوانی‌ها",
    demo_fraud: "مقایسهٔ هزینهٔ خطاها",
    demo_blog: "آزمایش صف انتشار",
    study_badge: "مقاله در حال آماده‌سازی",
    study_title: "تقطیر دانش برای تشخیص ناهنجاری در داده‌های جدولی",
    study_desc: "دو مدل را روی ۱۶ مجموعه‌دادهٔ ODDS با ۱۰ بذر تصادفی در هر مجموعه مقایسه کردم. در مقایسه با مدل پایهٔ منتشرشده، معیار AP در ۱۳ مجموعه و ROC-AUC در ۱۴ مجموعه بهبود یافت.",
    study_ap: "بهبود نسبی میانگین AP",
    study_auc: "بهبود نسبی میانگین ROC-AUC",
    lang_info: "فارسی (زبان مادری) · انگلیسی (B2)",
    academic_info: "دانشگاه تهران · محاسبات نرم و هوش مصنوعی",
    skip_main: "رفتن به محتوای اصلی",
    primary_nav_label: "ناوبری اصلی",
    project_filter_label: "فیلتر پروژه‌ها بر اساس دسته‌بندی",
    calibration_mode_label: "حالت کالیبراسیون",
    back_to_top_label: "بازگشت به بالا",
    canvas_visualization: "نمایش گرافیکی مدل",
    language_to_fa: "تغییر زبان به فارسی",
    language_to_en: "تغییر زبان به انگلیسی",
    mobile_menu_open: "باز کردن فهرست ناوبری",
    mobile_menu_close: "بستن فهرست ناوبری",
    theme_label: "حالت تیره",
    filter_results: "نمایش {count} پروژه",
    toast_copy_failed: "کپی ایمیل انجام نشد؛ لطفاً آن را دستی کپی کنید.",
    nav_name: "محمدجواد زارع",
    nav_role: "پژوهشگر هوش مصنوعی • دانشگاه تهران",
    nav_about: "درباره من",
    nav_research: "پژوهش‌ها",
    nav_projects: "پروژه‌ها",
    nav_skills: "مهارت‌ها",
    nav_education: "تحصیلات",
    nav_certs: "داوطلبانه و گواهینامه‌ها",
    nav_contact: "تماس",
    nav_cv_btn: "رزومه (PDF)",
    hero_badge:
"کارشناسی ارشد علوم کامپیوتر، گرایش محاسبات نرم و هوش مصنوعی در دانشگاه تهران",
    hero_name: "محمدجواد زارع",
    hero_subtitle:
"پژوهشگر هوش مصنوعی",
    hero_bio:
"دانشجوی گرایش <strong>محاسبات نرم و هوش مصنوعی</strong> دانشگاه تهران هستم. روی افزایش قابلیت اعتماد و کارایی مدل‌های یادگیری ماشین کار می‌کنم، از تشخیص ناهنجاری در داده‌های جدولی تا کاهش فراخوانی‌های غیرضروری مدل‌های زبانی. برای تحلیل تصاویر پزشکی و عامل‌های هوش مصنوعی هم نرم‌افزار می‌سازم.",
    stat_degree_label: "مقطع تحصیلی",
    stat_degree_val:
"کارشناسی ارشد علوم کامپیوتر",
    stat_focus_label: "تمرکز پژوهشی",
    stat_focus_val: "یادگیری ماشین قابل‌اعتماد و کارآمد",
    stat_stack_label: "ابزارهای اصلی",
    btn_download_cv: "دانلود رزومه (PDF)",
    btn_view_projects: "مشاهده پروژه‌ها",
    console_calib_title: "حالت کالیبراسیون",
    sec_research_tag: "۰۱ // حوزه‌های پژوهشی",
    sec_research_title: "علایق پژوهشی",
    sec_research_desc:
"چطور می‌توان مدل‌ها را کوچک‌تر و سریع‌تر کرد و همچنان به پیش‌بینی‌هایشان اعتماد داشت؟",
    res_1_title: "یادگیری ماشین قابل‌اعتماد و کارآمد",
    res_1_desc:
"بررسی رابطهٔ دقت، هزینهٔ محاسبات و قابلیت اعتماد مدل‌ها در شرایط متغیر.",
    res_2_title: "تشخیص ناهنجاری و تقطیر دانش",
    res_2_desc:
"بررسی توانایی مدل‌های کوچک در یادگیری و شناسایی الگوهای غیرعادی در داده‌های جدولی.",
    res_3_title: "بینایی ماشین و تحلیل تصاویر پزشکی",
    res_3_desc:
"درجه‌بندی رتینوپاتی دیابتی از روی تصاویر شبکیه و بررسی هم‌خوانی میزان اطمینان مدل با دقت آن.",
    res_4_title: "یادگیری چندوجهی و مدل‌های بینایی و زبان",
    res_4_desc:
"مطالعهٔ نحوهٔ ارتباط داده‌های تصویری و متن برای تفسیر تصاویر و پاسخ به پرسش‌ها.",
    sec_proj_tag: "۰۲ // سیستم‌ها و پروژه‌های شاخص",
    sec_proj_title: "پروژه‌ها و دموها",
    filter_all: "همهٔ پروژه‌ها",
    filter_med: "هوش مصنوعی پزشکی و CV",
    filter_agentic: "هوش مصنوعی عاملی",
    filter_ml: "یادگیری ماشین",
    filter_backend: "بک‌اند و دوآپس",
    cert_status_active: "در حال گذراندن",
    cert_count_badge: "۸ گواهینامه و دوره",
    honor_title: "افتخارات و دستاوردها",
    honor_desc:
"کسب <strong>رتبهٔ ۷۴ کشوری (۳٪ برتر)</strong> در آزمون کارشناسی ارشد علوم کامپیوتر ۱۴۰۵.",
    honor_badge: "رتبهٔ ۷۴ · ۳٪ برتر",
    proj_repo_link: "گیت‌هاب",
    proj1_badge: "هوش مصنوعی پزشکی · بینایی ماشین",
    proj1_title:
"پلتفرم هوش مصنوعی پزشکی (Medical AI Platform)",
    proj1_sub:
"درجه‌بندی رتینوپاتی دیابتی در پنج سطح",
    metric_precision: "دقت پیش‌بینی عدم ارجاع",
    proj1_b1:
"۹ پیکربندی مدل را مقایسه کردم. مدل ResNet-50 روی ۷۳۳ تصویر آزمون به کاپای وزن‌دار درجه‌دو ۰٫۸۹۸ رسید.",
    proj1_b2:
"مدل ۲۷۹ مورد از ۲۹۸ مورد نیازمند ارجاع را شناسایی کرد و به حساسیت ۹۳٫۶٪ و ویژگی ۹۴٫۷٪ رسید.",
    proj1_b3:
"با تنظیم دما، خطای مورد انتظار کالیبراسیون را ۸٫۹٪ کاهش دادم و برای تحلیل خطا، نقشه‌های حرارتی Grad-CAM++ را اضافه کردم.",
    resv_badge: "عامل‌های هوش مصنوعی · متن‌باز",
    resv_title:
"Resolve، خودکارسازی پشتیبانی و ارجاع بالینی",
    resv_sub:
"رفع خطا با تأیید کاربر و گردش کار جداگانه برای ارجاع‌های ساختگی",
    resv_b1:
"عاملی ساختم که خطای بارگذاری فایل CSV را بررسی می‌کند و راه‌حل را برای تأیید به کاربر پیشنهاد می‌دهد. گردش کار جداگانه‌ای هم برای ارجاع‌های بالینی ساختگی به شش زبان ساختم.",
    resv_b2:
"با ترکیب قواعد و یک مدل زبانی محلی، اطلاعات ارجاع را در ۹۶ نمونه با دقت مثبت ۹۹٫۱٪ و بازیابی ۸۳٪ استخراج کردم. در ۳۶ نمونهٔ چالش‌برانگیز تعداد فراخوانی‌های مدل از ۳۰ به ۶ رسید.",
    resv_b3:
"خروجی FHIR R4، ثبت سوابق با قابلیت تشخیص دستکاری و ۴۱۱ آزمون خودکار در GitHub Actions را اضافه کردم.",
    agent_badge: "هوش مصنوعی عاملی · در حال توسعه",
    agent_title:
"فریم‌ورک اجرای قابل اعتماد عامل‌های هوش مصنوعی",
    agent_sub:
"کاهش فراخوانی‌های مدل در فرایندهای چندمرحله‌ای",
    agent_b1:
"عامل‌های چندمرحله‌ای را برای تصمیم‌گیری دربارهٔ بازپرداخت، ارجاع تیکت و ارسال کالا ارزیابی کردم.",
    agent_b2:
"در ۱۸۰ هزار درخواست شبیه‌سازی‌شده، دقت انجام وظایف به ۹۶٫۶٪ رسید و نسبت به فراخوانی مدل برای هر درخواست، تعداد فراخوانی‌ها ۳۶٪ کمتر شد.",
    agent_b3:
"پس از تغییر ناگهانی سیاست‌ها، نرخ خطاهای شناسایی‌نشده در مقایسه با روش پایهٔ ثابت ۵۸٪ کاهش یافت.",
    agent_status: "پژوهش در حال انجام · انتشار کد همراه با مقاله",
    proj2_badge: "پایپ‌لاین یادگیری ماشین",
    proj2_title: "تشخیص تقلب در تراکنش‌های کارت اعتباری",
    proj2_sub:
"تشخیص تقلب در ۵۶٬۹۶۲ تراکنش آزمون",
    proj2_b1:
"مدل LightGBM از ۹۸ مورد تقلب، ۸۱ مورد را پیدا کرد و ۱۰ هشدار اشتباه داد.",
    proj2_b2:
"رگرسیون لجستیک ۷۶ مورد را پیدا کرد و ۲۶ هشدار اشتباه داد.",
    proj2_b3:
"برای مقایسهٔ مدل‌ها و انتخاب آستانه، دقت پیش‌بینی مثبت، بازیابی، F1 و ROC-AUC را بررسی کردم.",
    proj2_b4:
"برای مقایسهٔ خطاها از ماتریس درهم‌ریختگی و منحنی دقت و بازیابی استفاده کردم.",
    proj3_badge: "بک‌اند و داکر",
    proj3_title: "پلتفرم وبلاگ با Django و DRF",
    proj3_sub:
"رابط انتشار نوشته با پردازش پس‌زمینه",
    proj3_b1:
"با Django REST Framework و PostgreSQL یک API برای وبلاگ ساختم.",
    proj3_b2:
"برای استقرار برنامه از Docker Compose،‏ Gunicorn و Nginx استفاده کردم.",
    proj3_b3:
"با Celery و Redis کارهای زمان‌بر را در پس‌زمینه اجرا کردم تا کاربر برای تکمیل آن‌ها منتظر نماند.",
    sec_skills_tag: "۰۳ // مهارت‌های فنی",
    sec_skills_title: "مهارت‌های فنی",
    sec_skills_desc:
"از آزمایش‌های یادگیری عمیق و فریم‌ورک‌های عاملی تا سیستم‌های بک‌اند کانتینری و ناهمگام.",
    skill_l1: "زبان‌های برنامه‌نویسی",
    skill_l2: "هوش مصنوعی، یادگیری ماشین و عامل‌ها",
    skill_l3: "بک‌اند و سیستم‌های داده",
    skill_l4: "زیرساخت و ابزارهای پژوهش",
    sec_edu_tag: "۰۴ // سوابق تحصیلی",
    sec_edu_title: "تحصیلات آکادمیک",
    edu_msc_date: "آبان ۱۴۰۵ – اکنون",
    edu_msc_degree:
"کارشناسی ارشد علوم کامپیوتر، گرایش محاسبات نرم و هوش مصنوعی",
    edu_msc_uni: "دانشگاه تهران، تهران، ایران",
    edu_msc_badge: "دانشجوی کارشناسی ارشد",
    edu_bsc_date: "مهر ۱۴۰۰ – شهریور ۱۴۰۴",
    edu_bsc_degree: "کارشناسی علوم کامپیوتر",
    edu_bsc_uni: "دانشگاه بجنورد، بجنورد، ایران",
    edu_bsc_gpa: "معدل کل: ۱۵٫۴۱ از ۲۰",
    edu_coursework_title: "دروس شاخص و نمرات برتر:",
    course_db: "پایگاه داده‌ها",
    course_dsa: "ساختمان داده‌ها و الگوریتم‌ها",
    course_la: "مبانی ماتریس‌ها و جبر خطی",
    sec_vol_tag: "۰۵ // فعالیت‌های داوطلبانه و اجرایی",
    sec_vol_title: "فعالیت‌های داوطلبانه",
    act_role: "عضو شورای مرکزی (هیئت اجرایی)",
    act_org:
"انجمن علمی دانشجویی علوم کامپیوتر، دانشگاه بجنورد",
    act_date: "شهریور ۱۴۰۲ – شهریور ۱۴۰۴",
    act_b1: "بنیان‌گذاری و برگزاری <strong>اولین دوره مسابقات الگوریتمی UBPC</strong>.",
    act_b2: "برگزاری و هماهنگی اجرایی <strong>دومین دوره مسابقات برنامه‌نویسی الگوریتمی UBPC</strong>.",
    act_b3: "طراحی، توسعه و استقرار وب‌سایت ثبت‌نام برای <strong>دوره‌های اول و دوم</strong> مسابقات UBPC و استقرار داوطلبانه وب‌سایت <strong>دوره سوم</strong> پس از پایان دوره عضویت.",
    act_b4: "مشارکت در برنامه‌ریزی و هماهنگی رویدادهای علمی با اساتید مشاور و اعضای هیئت اجرایی.",
    sec_cert_tag: "۰۶ // گواهینامه‌ها و دوره‌ها",
    sec_cert_title: "گواهینامه‌ها و دوره‌های تخصصی",
    cert_in_progress: "۱۴۰۵ · در حال گذراندن",
    cert_verify: "مشاهده گواهینامه",
    cert_1_title: "هوش مصنوعی عاملی (Agentic AI)",
    cert_2_title: "تحلیل و آماده‌سازی داده‌ها با پایتون",
    cert_3_title: "مبانی یادگیری عمیق (Deep Learning)",
    cert_4_title: "مبانی یادگیری ماشین با پایتون",
    cert_5_title: "جنگو پیشرفته (Advanced Django)",
    cert_6_title: "دوره جامع Django 3.2",
    cert_7_title: "برنامه‌نویسی پایتون پیشرفته",
    cert_8_title: "برنامه‌نویسی پایتون مقدماتی",
    issuer_maktab: "مکتب‌خونه",
    issuer_faradars: "فرادرس",
    date_nov_2025: "آبان ۱۴۰۴",
    date_jul_2025: "تیر ۱۴۰۴",
    date_oct_2023: "مهر ۱۴۰۲",
    date_may_2023: "اردیبهشت ۱۴۰۲",
    date_oct_2022: "مهر ۱۴۰۱",
    date_aug_2022: "مرداد ۱۴۰۱",
    sec_contact_tag: "۰۷ // ارتباط با من",
    sec_contact_title:
"آماده همکاری‌های پژوهشی و پروژه‌های هوش مصنوعی",
    sec_contact_desc:
"برای گفتگو دربارهٔ یادگیری ماشین قابل‌اعتماد، تشخیص ناهنجاری، تصویربرداری پزشکی، مدل‌های چندوجهی یا مهندسی هوش مصنوعی با من در تماس باشید.",
    btn_copy: "کپی",
    btn_call: "تماس",
    footer_copy: "© ۱۴۰۵ محمدجواد زارع. تمامی حقوق محفوظ است.",
    footer_top: "بازگشت به بالا",
    toast_copied: "آدرس ایمیل کپی شد!",
  },
};

function readPreference(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function savePreference(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* Storage is optional. */
  }
}

let currentLang = getTabLanguage();

function applyLanguage(lang) {
  lang = translations[lang] ? lang : "en";
  currentLang = lang;

  const htmlEl = document.documentElement;
  const toggleText = document.getElementById("langToggleText");
  const languageButton = document.getElementById("langToggleBtn");

  if (lang === "fa") {
    htmlEl.setAttribute("lang", "fa");
    htmlEl.setAttribute("dir", "rtl");
    if (toggleText) {
      toggleText.textContent = "English";
      toggleText.setAttribute("lang", "en");
    }
    if (languageButton) languageButton.setAttribute("aria-label", translations.fa.language_to_en);
  } else {
    htmlEl.setAttribute("lang", "en");
    htmlEl.setAttribute("dir", "ltr");
    if (toggleText) {
      toggleText.textContent = "فارسی";
      toggleText.setAttribute("lang", "fa");
    }
    if (languageButton) languageButton.setAttribute("aria-label", translations.en.language_to_fa);
  }

  const dict = translations[lang];
  document.title = dict.hero_name + " | " + dict.hero_subtitle;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.innerHTML = dict[key];
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria-label");
    if (dict[key]) el.setAttribute("aria-label", dict[key]);
  });
  updateThemeButton(document.documentElement.classList.contains("dark"));
  updateMobileMenuButton(
    document.getElementById("mobileMenuBtn")?.getAttribute("aria-expanded") === "true"
  );
  updateProjectCounts();
}

function toggleLanguage() {
  applyLanguage(currentLang === "en" ? "fa" : "en");
  saveTabLanguage(currentLang);
}

/* =====================================================================
   2. DARK / LIGHT THEME PERSISTENCE (DEFAULT DARK)
   ===================================================================== */
function initTheme() {
  const savedTheme = readPreference("mjz_theme");
  const htmlEl = document.documentElement;
  const isDark = savedTheme !== "light";
  htmlEl.classList.toggle("dark", isDark);
  updateThemeButton(isDark);
}

function updateThemeButton(isDark) {
  const button = document.getElementById("themeToggleBtn");
  if (!button) return;
  button.setAttribute("aria-pressed", String(isDark));
  button.setAttribute("aria-label", translations[currentLang].theme_label);
  const themeColor = document.querySelector("[name=theme-color]");
  if (themeColor) {
    themeColor.setAttribute("content", isDark ? "#091413" : "#f4f9f6");
  }
}

function toggleTheme() {
  const htmlEl = document.documentElement;
  const isDark = htmlEl.classList.toggle("dark");
  savePreference("mjz_theme", isDark ? "dark" : "light");
  updateThemeButton(isDark);
}

/* =====================================================================
   3. CALIBRATION MODE TOGGLE (REAL RESNET50 EXPERIMENTAL TELEMETRY)
   ===================================================================== */
function setCalibrationMode(mode) {
  const rawBtn = document.getElementById("calibRawBtn");
  const scaledBtn = document.getElementById("calibScaledBtn");
  const valEce = document.getElementById("valEce");
  const valEceSub = document.getElementById("valEceSub");
  const triageStatus = document.getElementById("triageStatus");
  const triageBar = document.getElementById("triageBar");
  if (!rawBtn || !scaledBtn || !valEce || !valEceSub || !triageStatus || !triageBar) {
    return;
  }
  rawBtn.setAttribute("aria-pressed", String(mode === "raw"));
  scaledBtn.setAttribute("aria-pressed", String(mode !== "raw"));

  if (mode === "raw") {
    rawBtn.className = "px-2.5 py-1 rounded-md bg-[#285A48] text-[#B0E4CC] font-semibold transition-all";
    scaledBtn.className = "px-2.5 py-1 rounded-md text-[#88a99b] hover:text-[#B0E4CC] transition-all";
    valEce.textContent = "0.0477";
    valEce.className = "text-base font-semibold text-slate-300 mt-0.5";
    valEceSub.textContent = "Uncalibrated · T = 1.0000";
    valEceSub.className = "text-[10px] text-[#88a99b] mt-0.5";
    triageStatus.textContent = "Raw Softmax (Unscaled T = 1.00)";
    triageStatus.className = "text-[#88a99b] font-medium";
    triageBar.style.width = "62%";
    triageBar.style.background = "linear-gradient(90deg, #285a48 0%, #408a71 100%)";
  } else {
    scaledBtn.className = "px-2.5 py-1 rounded-md bg-[#408A71] text-white font-semibold transition-all";
    rawBtn.className = "px-2.5 py-1 rounded-md text-[#88a99b] hover:text-[#B0E4CC] transition-all";
    valEce.textContent = "0.0435";
    valEce.className = "text-base font-semibold text-[#B0E4CC] mt-0.5";
    valEceSub.textContent = "-8.88% · T = 0.9196";
    valEceSub.className = "text-[10px] text-[#B0E4CC] mt-0.5";
    triageStatus.textContent = "Active Specialist Routing (T = 0.9196)";
    triageStatus.className = "text-[#B0E4CC] font-medium";
    triageBar.style.width = "91%";
    triageBar.style.background = "linear-gradient(90deg, #408a71 0%, #b0e4cc 100%)";
  }
}

/* =====================================================================
   4. MULTI-CATEGORY PROJECT FILTERING WITH LIVE COUNTS
   ===================================================================== */
let projFilterTimer = null;

function updateProjectCounts() {
  const cards = Array.from(document.querySelectorAll(".project-card"));
  document.querySelectorAll(".proj-filter-btn").forEach((btn) => {
    const category = btn.getAttribute("data-filter");
    const countEl = btn.querySelector(".filter-count");
    if (!countEl) return;
    const count =
      category === "all"
        ? cards.length
        : cards.filter((card) =>
            (card.getAttribute("data-categories") || "").split(/\s+/).includes(category)
          ).length;
    countEl.textContent = count.toLocaleString(currentLang);
  });

  const activeFilter =
    document.querySelector('.proj-filter-btn[aria-pressed="true"]')?.getAttribute("data-filter") ||
    "all";
  const visibleCount =
    activeFilter === "all"
      ? cards.length
      : cards.filter((card) =>
          (card.getAttribute("data-categories") || "").split(/\s+/).includes(activeFilter)
        ).length;
  const status = document.getElementById("projectFilterStatus");
  if (status) {
    status.textContent = translations[currentLang].filter_results.replace(
      "{count}",
      visibleCount.toLocaleString(currentLang)
    );
  }
}

function filterProjects(category) {
  const cards = document.querySelectorAll(".project-card");
  const buttons = document.querySelectorAll(".proj-filter-btn");

  buttons.forEach((btn) => {
    const isMatch = btn.getAttribute("data-filter") === category;
    btn.setAttribute("aria-pressed", String(isMatch));
  });

  clearTimeout(projFilterTimer);
  cards.forEach((c) => c.classList.add("is-filtering-out"));

  projFilterTimer = setTimeout(() => {
    let visibleCount = 0;
    cards.forEach((card) => {
      const cats = (card.getAttribute("data-categories") || "").split(/\s+/);
      const show = category === "all" || cats.includes(category);
      card.style.display = show ? "flex" : "none";
      if (show) visibleCount += 1;
    });
    const status = document.getElementById("projectFilterStatus");
    if (status) {
      status.textContent = translations[currentLang].filter_results.replace(
        "{count}",
        visibleCount.toLocaleString(currentLang)
      );
    }
    requestAnimationFrame(() => {
      cards.forEach((card) => {
        if (card.style.display !== "none") {
          card.classList.remove("is-filtering-out");
        }
      });
    });
  }, 140);
}

/* =====================================================================
   5. CLIPBOARD COPY, SCROLLSPY, REVEAL & SPOTLIGHT
   ===================================================================== */
let toastTimeout = null;
async function copyText(textToCopy, triggerBtn) {
  let copied = false;
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(textToCopy);
      copied = true;
    } catch {
      /* Fall through to the legacy copy method for restricted contexts. */
    }
  }

  if (!copied) {
    const tempInput = document.createElement("textarea");
    tempInput.value = textToCopy;
    tempInput.setAttribute("readonly", "");
    tempInput.setAttribute("aria-hidden", "true");
    tempInput.style.position = "fixed";
    tempInput.style.opacity = "0";
    tempInput.style.left = "-9999px";
    document.body.appendChild(tempInput);
    tempInput.focus();
    tempInput.select();
    try {
      copied = document.execCommand("copy");
    } catch {
      copied = false;
    }
    tempInput.remove();
  }

  if (copied && triggerBtn) {
    const iconEl = triggerBtn.querySelector("[data-copy-icon]");
    if (iconEl) {
      if (!iconEl.dataset.originalHtml) {
        iconEl.dataset.originalHtml = iconEl.innerHTML;
        iconEl.dataset.originalVb = iconEl.getAttribute("viewBox") || "";
        iconEl.dataset.originalClass = iconEl.getAttribute("class") || "";
      }
      iconEl.setAttribute("viewBox", "0 0 448 512");
      iconEl.setAttribute("class", "svg-icon text-[#408A71] dark:text-[#B0E4CC] shrink-0");
      iconEl.innerHTML = '<path d="M438.6 105.4c12.5 12.5 12.5 32.8 0 45.3l-256 256c-12.5 12.5-32.8 12.5-45.3 0l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L160 338.7 393.4 105.4c12.5-12.5 32.8-12.5 45.3 0z"/>';
      clearTimeout(triggerBtn._copyTimer);
      triggerBtn._copyTimer = setTimeout(() => {
        iconEl.setAttribute("viewBox", iconEl.dataset.originalVb);
        iconEl.setAttribute("class", iconEl.dataset.originalClass);
        iconEl.innerHTML = iconEl.dataset.originalHtml;
        delete iconEl.dataset.originalHtml;
        delete iconEl.dataset.originalVb;
        delete iconEl.dataset.originalClass;
      }, 2000);
    }
  }

  const toast = document.getElementById("toastNotification");
  const toastMsg = document.getElementById("toastMessage");
  const toastIcon = toast?.querySelector("svg");
  if (toast && toastMsg) {
    toastMsg.textContent =
      translations[currentLang][copied ? "toast_copied" : "toast_copy_failed"];
    if (toastIcon) {
      toastIcon.setAttribute("viewBox", copied ? "0 0 512 512" : "0 0 512 512");
      toastIcon.innerHTML = copied ? '<path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"/>' : '<path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zm0-384c13.3 0 24 10.7 24 24V264c0 13.3-10.7 24-24 24s-24-10.7-24-24V152c0-13.3 10.7-24 24-24zM224 352a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"/>';
    }
    toast.classList.remove("translate-y-16", "opacity-0");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toast.classList.add("translate-y-16", "opacity-0"), 3200);
  }
  return copied;
}

function scrollToTop() {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
}

let scrollUIFrame = null;
function scheduleScrollUI() {
  if (scrollUIFrame !== null) return;
  scrollUIFrame = requestAnimationFrame(() => {
    scrollUIFrame = null;
    handleScrollUI();
  });
}

let sections = [];
let navLinks = [];
let activeSection;

function updateActiveSection(atEnd) {
  const marker = Math.max(125, window.innerHeight * 0.28);
  const target = atEnd
    ? sections.at(-1)
    : sections.filter((section) => section.getBoundingClientRect().top <= marker).at(-1);
  if (!target || target.id === activeSection) return;
  activeSection = target.id;
  for (const link of navLinks) {
    const active = link.hash === "#" + activeSection;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}

function handleScrollUI() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
  const docHeight =
    document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

  updateActiveSection(docHeight > 0 && scrollTop >= docHeight - 2);
  const bar = document.getElementById("readingProgressBar");
  if (bar) bar.style.width = `${progress}%`;

  const backToTop = document.getElementById("floatingBackToTop");
  if (backToTop) {
    backToTop.tabIndex = scrollTop > 400 ? 0 : -1;
    if (scrollTop > 400) {
      backToTop.classList.remove("opacity-0", "translate-y-4", "pointer-events-none");
    } else {
      backToTop.classList.add("opacity-0", "translate-y-4", "pointer-events-none");
    }
  }
}

function initScrollReveal() {
  const revealEls = document.querySelectorAll(".reveal");
  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReduced || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  document.documentElement.classList.add("reveal-enabled");
  const obs = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0, rootMargin: "0px 0px -36px 0px" }
  );
  revealEls.forEach((el) => obs.observe(el));
}

function initCardSpotlights() {
  document.querySelectorAll(".spotlight-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
  });
}

/* =====================================================================
   6. HiDPI INTERACTIVE 4-LAYER NEURAL NETWORK CANVAS
   ===================================================================== */
function initNeuralCanvas() {
  const canvas = document.getElementById("neuralCanvas");
  const container = document.getElementById("neuralCanvasContainer");
  if (!canvas || !container) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const layersConfig = [4, 6, 6, 5];
  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  let reducedMotion = motionPreference.matches;
  const pointer = { x: null, y: null, active: false };
  let nodes = [];
  let edges = [];
  let pulses = [];
  let frameId = null;
  let isInView = !("IntersectionObserver" in window);
  let graphWidth = 0;
  let graphHeight = 0;
  let tick = 0;

  function buildGraph() {
    const rect = container.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    if (!w || !h || (w === graphWidth && h === graphHeight)) return false;
    graphWidth = w;
    graphHeight = h;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    nodes = [];
    edges = [];
    pulses = [];
    const padX = w * 0.13;
    const padYTop = 34;
    const padYBottom = 26;
    const usableW = w - padX * 2;
    const usableH = Math.max(0, h - padYTop - padYBottom);
    const layerNodes = [];

    layersConfig.forEach((count, layerIndex) => {
      const x = padX + (usableW / (layersConfig.length - 1)) * layerIndex;
      const column = [];
      for (let i = 0; i < count; i++) {
        const y = count === 1 ? padYTop + usableH / 2 : padYTop + (usableH / (count - 1)) * i;
        const node = {
          x,
          y,
          baseY: y,
          phase: Math.random() * Math.PI * 2,
          r: layerIndex === layersConfig.length - 1 ? 3.5 : 3,
        };
        nodes.push(node);
        column.push(node);
      }
      layerNodes.push(column);
    });

    for (let layer = 0; layer < layerNodes.length - 1; layer++) {
      layerNodes[layer].forEach((a) => {
        layerNodes[layer + 1].forEach((b) => edges.push({ a, b }));
      });
    }
    for (let i = 0; i < 14; i++) {
      pulses.push({
        edge: edges[Math.floor(Math.random() * edges.length)],
        t: Math.random(),
        speed: 0.008 + Math.random() * 0.011,
      });
    }
    return true;
  }

  function drawFrame(animateMotion) {
    if (!graphWidth || !graphHeight) return;
    ctx.clearRect(0, 0, graphWidth, graphHeight);
    if (animateMotion) tick += 0.02;
    nodes.forEach((node) => {
      node.y = node.baseY + (animateMotion ? Math.sin(tick + node.phase) * 2 : 0);
    });

    edges.forEach(({ a, b }) => {
      let alpha = 0.17;
      if (pointer.active && pointer.x !== null) {
        const distance = Math.hypot((a.x + b.x) / 2 - pointer.x, (a.y + b.y) / 2 - pointer.y);
        if (distance < 85) alpha = 0.17 + (1 - distance / 85) * 0.45;
      }
      ctx.strokeStyle = `rgba(64, 138, 113, ${alpha})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    });

    pulses.forEach((pulse) => {
      if (animateMotion) {
        pulse.t += pulse.speed;
        if (pulse.t >= 1) {
          pulse.t = 0;
          pulse.edge = edges[Math.floor(Math.random() * edges.length)];
        }
      }
      const x = pulse.edge.a.x + (pulse.edge.b.x - pulse.edge.a.x) * pulse.t;
      const y = pulse.edge.a.y + (pulse.edge.b.y - pulse.edge.a.y) * pulse.t;
      ctx.fillStyle = "rgba(176, 228, 204, 0.95)";
      ctx.beginPath();
      ctx.arc(x, y, 2, 0, Math.PI * 2);
      ctx.fill();
    });

    nodes.forEach((node) => {
      const glow =
        pointer.active &&
        pointer.x !== null &&
        Math.hypot(node.x - pointer.x, node.y - pointer.y) < 55;
      ctx.fillStyle = glow ? "#B0E4CC" : "#408A71";
      ctx.beginPath();
      ctx.arc(node.x, node.y, glow ? node.r + 1.2 : node.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#B0E4CC";
      ctx.beginPath();
      ctx.arc(node.x, node.y, 1.25, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function stopAnimation() {
    if (frameId !== null) cancelAnimationFrame(frameId);
    frameId = null;
  }

  function startAnimation() {
    if (reducedMotion || document.hidden || !isInView || frameId !== null) return;
    frameId = requestAnimationFrame(() => {
      frameId = null;
      drawFrame(true);
      startAnimation();
    });
  }

  function refreshGraph() {
    if (buildGraph()) drawFrame(false);
    startAnimation();
  }

  if (motionPreference.addEventListener) {
    motionPreference.addEventListener("change", (event) => {
      reducedMotion = event.matches;
      if (reducedMotion) {
        stopAnimation();
        drawFrame(false);
      } else {
        startAnimation();
      }
    });
  }

  container.addEventListener("pointermove", (event) => {
    const rect = container.getBoundingClientRect();
    pointer.x = event.clientX - rect.left;
    pointer.y = event.clientY - rect.top;
    pointer.active = true;
    if (reducedMotion) drawFrame(false);
  });
  container.addEventListener("pointerleave", () => {
    pointer.active = false;
    if (reducedMotion) drawFrame(false);
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopAnimation();
    else startAnimation();
  });

  if ("IntersectionObserver" in window) {
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      isInView = entry.isIntersecting;
      if (isInView) startAnimation();
      else stopAnimation();
    });
    visibilityObserver.observe(container);
  }

  if ("ResizeObserver" in window) {
    const resizeObserver = new ResizeObserver(refreshGraph);
    resizeObserver.observe(container);
  } else {
    window.addEventListener("resize", refreshGraph, { passive: true });
  }

  refreshGraph();
}

/* =====================================================================
   7. BOOTSTRAP & EVENT LISTENERS (NO INLINE HANDLERS)
   ===================================================================== */
function bindEvents() {
  document.getElementById("langToggleBtn")?.addEventListener("click", toggleLanguage);
  document.getElementById("themeToggleBtn")?.addEventListener("click", toggleTheme);
  document.getElementById("floatingBackToTop")?.addEventListener("click", scrollToTop);

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => copyText(btn.getAttribute("data-copy"), btn));
  });

  document.querySelectorAll(".proj-filter-btn[data-filter]").forEach((btn) => {
    btn.addEventListener("click", () => filterProjects(btn.getAttribute("data-filter")));
  });

  document.querySelectorAll("[data-calib-mode]").forEach((btn) => {
    btn.addEventListener("click", () => setCalibrationMode(btn.getAttribute("data-calib-mode")));
  });
}

window.addEventListener("pageshow", (event) => {
  if (event.persisted) {
    initTheme();
    applyLanguage(getTabLanguage());
    scheduleScrollUI();
  }
});

document.addEventListener(
  "DOMContentLoaded",
  () => {
    sections = [...document.querySelectorAll("main section[id]")];
    navLinks = [...document.querySelectorAll('#desktopNav .nav-link, #mobileMenu a[href^="#"]')];
    bindEvents();
    initTheme();
    applyLanguage(currentLang);
    updateProjectCounts();
    initNeuralCanvas();
    window.addEventListener("resize", scheduleScrollUI, { passive: true });
    initScrollReveal();
    initCardSpotlights();
    handleScrollUI();
    window.addEventListener("scroll", scheduleScrollUI, { passive: true });
  },
  { once: true }
);
