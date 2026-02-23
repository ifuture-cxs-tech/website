document.addEventListener('DOMContentLoaded', function() {
    initHeader();
    initHeroSwiper();
    initSmoothScroll();
    initBackToTop();
    initContactForm();
    initNavScroll();
    initLangSwitch();
});

const translations = {
    zh: {
        home: '首页',
        products: '产品中心',
        solutions: '解决方案',
        news: '新闻动态',
        about: '关于我们',
        contact: '联系我们',
        heroTitle1: '创新驱动未来',
        heroDesc1: '专注于智能化解决方案，助力企业数字化转型',
        learnMore: '了解更多',
        viewProducts: '查看产品',
        contactUs: '联系我们',
        heroTitle2: '智领行业变革',
        heroDesc2: '以领先技术打造全方位解决方案',
        heroTitle3: '共创美好未来',
        heroDesc3: '与合作伙伴携手共赢',
        heroTitle4: '智享科技',
        heroDesc4: '引领智能化时代，创造无限可能',
        aboutTitle: '关于我们',
        aboutSubtitle: '致力于成为行业领先的智能化解决方案提供商',
        companyName: '深圳晨兴盛科技有限公司',
        companyDesc1: '深圳晨兴盛科技有限公司是一家专注于智能化解决方案的科技创新企业。我们致力于为客户提供高品质的产品和服务，帮助企业实现数字化转型和智能化升级。',
        companyDesc2: '公司拥有一支经验丰富的研发团队，在人工智能、物联网、大数据等领域积累了深厚的技术实力。我们的产品广泛应用于教育、会议、零售、办公等多个行业领域。',
        yearsExp: '年行业经验',
        partners: '合作企业',
        projects: '项目案例',
        solutionsTitle: '解决方案',
        solutionsSubtitle: '多场景智能化解决方案，满足不同行业需求',
        eduSolution: '教育行业解决方案',
        eduSolutionDesc: '构建开放、易用、可持续进化的教育应用生态，推动教学方式创新与教育资源均衡。',
        meetingSolution: '高效会议解决方案',
        meetingSolutionDesc: '以智能系统为基座，实现系统高度融合与便捷使用，助力用户高效决策、快速共识。',
        exhibitionSolution: '智慧展厅解决方案',
        exhibitionSolutionDesc: '深度融合软硬件产品，打造智慧管理体系与内容智能展示平台。',
        retailSolution: '零售门店解决方案',
        retailSolutionDesc: '提供多元化智能显示设备，支持定时、同步、联屏宣传，统一品牌形象。',
        officeSolution: '国产办公解决方案',
        officeSolutionDesc: '涵盖会议平板、办公电脑、视频会议等多场景设备，带来安全可信的办公新体验。',
        customSolution: '定制化解决方案',
        customSolutionDesc: '根据客户需求提供个性化定制服务，满足多样化业务场景。',
        learnMoreLink: '了解更多 >',
        productsTitle: '产品中心',
        productsSubtitle: '多元化产品线，满足不同场景需求',
        product1: '智能会议平板',
        product1Desc: '高效协作、智能会议解决方案',
        product2: '交互式一体机',
        product2Desc: '教育场景专用交互设备',
        product3: '智能显示屏',
        product3Desc: '商业显示解决方案',
        product4: '视频会议系统',
        product4Desc: '远程沟通协作平台',
        viewDetails: '查看详情',
        newsTitle: '新闻动态',
        newsSubtitle: '了解更多关于我们最新资讯',
        readMore: '阅读全文',
        contactTitle: '联系我们',
        contactSubtitle: '欢迎随时与我们联系',
        address: '公司地址',
        addressValue: '广东省深圳市南山区科技园',
        phone: '联系电话',
        phoneValue: '400-888-8888',
        email: '电子邮箱',
        emailValue: 'info@chenxingsheng.com',
        workTime: '工作时间',
        workTimeValue: '周一至周五 9:00-18:00',
        yourName: '您的姓名',
        yourEmail: '您的邮箱',
        yourPhone: '联系电话',
        message: '留言内容',
        submit: '提交留言',
        footerAbout: '关于晨兴盛',
        footerAboutDesc: '深圳晨兴盛科技有限公司是一家专注于智能化解决方案的科技创新企业，致力于为客户提供高品质的产品和服务。',
        quickLinks: '快速链接',
        footerSolutions: '解决方案',
        edu: '教育行业',
        meeting: '会议办公',
        retail: '零售门店',
        exhibition: '智慧展厅',
        followUs: '关注我们',
        privacy: '隐私政策',
        terms: '使用条款',
        formAlert: '感谢您的留言！我们会尽快与您联系。'
    },
    en: {
        home: 'Home',
        products: 'Products',
        solutions: 'Solutions',
        news: 'News',
        about: 'About',
        contact: 'Contact',
        heroTitle1: 'Innovation Drives Future',
        heroDesc1: 'Focusing on intelligent solutions, helping enterprises achieve digital transformation',
        learnMore: 'Learn More',
        viewProducts: 'View Products',
        contactUs: 'Contact Us',
        heroTitle2: 'Lead Industry Transformation',
        heroDesc2: 'Creating comprehensive solutions with leading technology',
        heroTitle3: 'Create a Better Future',
        heroDesc3: 'Working together with partners for win-win results',
        heroTitle4: 'Smart Technology',
        heroDesc4: 'Leading the intelligent era, creating infinite possibilities',
        aboutTitle: 'About Us',
        aboutSubtitle: 'Committed to becoming a leading intelligent solution provider',
        companyName: 'Shenzhen Chenxingsheng Technology Co., Ltd.',
        companyDesc1: 'Shenzhen Chenxingsheng Technology Co., Ltd. is a technology innovation enterprise focused on intelligent solutions. We are committed to providing high-quality products and services to help customers achieve digital transformation and intelligent upgrading.',
        companyDesc2: 'The company has an experienced R&D team with deep technical expertise in artificial intelligence, IoT, big data and other fields. Our products are widely used in education, meetings, retail, office and other industries.',
        yearsExp: 'Years Experience',
        partners: 'Partner Enterprises',
        projects: 'Project Cases',
        solutionsTitle: 'Solutions',
        solutionsSubtitle: 'Multi-scene intelligent solutions to meet different industry needs',
        eduSolution: 'Education Solutions',
        eduSolutionDesc: 'Building an open, easy-to-use, and continuously evolving education application ecosystem to promote teaching innovation and resource balance.',
        meetingSolution: 'Efficient Meeting Solutions',
        meetingSolutionDesc: 'Based on intelligent systems, achieving high integration and convenient use, helping users make efficient decisions and reach consensus quickly.',
        exhibitionSolution: 'Smart Exhibition Solutions',
        exhibitionSolutionDesc: 'Deep integration of software and hardware products to create a smart management system and intelligent display platform.',
        retailSolution: 'Retail Store Solutions',
        retailSolutionDesc: 'Providing diversified intelligent display equipment with timed, synchronized, and linked-screen promotion to unify brand image.',
        officeSolution: 'Domestic Office Solutions',
        officeSolutionDesc: 'Covering meeting tablets, office computers, video conferencing and other multi-scene equipment for a secure and reliable new office experience.',
        customSolution: 'Customized Solutions',
        customSolutionDesc: 'Providing personalized customization services based on customer needs to meet diverse business scenarios.',
        learnMoreLink: 'Learn More >',
        productsTitle: 'Products',
        productsSubtitle: 'Diversified product lines to meet different scenario needs',
        product1: 'Smart Meeting Tablet',
        product1Desc: 'Efficient collaboration, intelligent meeting solutions',
        product2: 'Interactive All-in-One Machine',
        product2Desc: 'Interactive equipment for education scenarios',
        product3: 'Smart Display Screen',
        product3Desc: 'Commercial display solutions',
        product4: 'Video Conferencing System',
        product4Desc: 'Remote communication and collaboration platform',
        viewDetails: 'View Details',
        newsTitle: 'News',
        newsSubtitle: 'Learn more about our latest news',
        readMore: 'Read More',
        contactTitle: 'Contact Us',
        contactSubtitle: 'Feel free to contact us anytime',
        address: 'Address',
        addressValue: 'Science Park, Nanshan District, Shenzhen, Guangdong',
        phone: 'Phone',
        phoneValue: '400-888-8888',
        email: 'Email',
        emailValue: 'info@chenxingsheng.com',
        workTime: 'Working Hours',
        workTimeValue: 'Monday to Friday 9:00-18:00',
        yourName: 'Your Name',
        yourEmail: 'Your Email',
        yourPhone: 'Your Phone',
        message: 'Message',
        submit: 'Submit',
        footerAbout: 'About Chenxingsheng',
        footerAboutDesc: 'Shenzhen Chenxingsheng Technology Co., Ltd. is a technology innovation enterprise focused on intelligent solutions, committed to providing high-quality products and services to customers.',
        quickLinks: 'Quick Links',
        footerSolutions: 'Solutions',
        edu: 'Education',
        meeting: 'Meeting & Office',
        retail: 'Retail Stores',
        exhibition: 'Smart Exhibition',
        followUs: 'Follow Us',
        privacy: 'Privacy Policy',
        terms: 'Terms of Use',
        formAlert: 'Thank you for your message! We will contact you soon.'
    }
};

let currentLang = 'zh';

function initLangSwitch() {
    const langBtns = document.querySelectorAll('.lang-btn');
    
    langBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const lang = this.getAttribute('data-lang');
            if (lang === currentLang) return;
            
            currentLang = lang;
            
            langBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            translatePage(lang);
        });
    });
}

function translatePage(lang) {
    const t = translations[lang];
    if (!t) return;
    
    document.querySelectorAll('.nav-link').forEach(link => {
        const href = link.getAttribute('href');
        if (href === '#home') link.textContent = t.home;
        else if (href === '#products') link.textContent = t.products;
        else if (href === '#solutions') link.textContent = t.solutions;
        else if (href === '#news') link.textContent = t.news;
        else if (href === '#about') link.textContent = t.about;
        else if (href === '#contact') link.textContent = t.contact;
    });
    
    const heroSlides = document.querySelectorAll('.hero-slide');
    if (heroSlides[0]) {
        heroSlides[0].querySelector('.hero-title').textContent = t.heroTitle1;
        heroSlides[0].querySelector('.hero-desc').textContent = t.heroDesc1;
        heroSlides[0].querySelector('.btn').textContent = t.learnMore;
    }
    if (heroSlides[1]) {
        heroSlides[1].querySelector('.hero-title').textContent = t.heroTitle2;
        heroSlides[1].querySelector('.hero-desc').textContent = t.heroDesc2;
        heroSlides[1].querySelector('.btn').textContent = t.viewProducts;
    }
    if (heroSlides[2]) {
        heroSlides[2].querySelector('.hero-title').textContent = t.heroTitle3;
        heroSlides[2].querySelector('.hero-desc').textContent = t.heroDesc3;
        heroSlides[2].querySelector('.btn').textContent = t.contactUs;
    }
    if (heroSlides[3]) {
        heroSlides[3].querySelector('.hero-title').textContent = t.heroTitle4;
        heroSlides[3].querySelector('.hero-desc').textContent = t.heroDesc4;
        heroSlides[3].querySelector('.btn').textContent = t.learnMore;
    }
    
    document.querySelectorAll('.section-title, .section-subtitle').forEach(el => {
        const text = el.textContent.trim();
        if (text === '产品中心' || text === 'Products') {
            el.textContent = t.productsTitle;
        } else if (text === '多元化产品线，满足不同场景需求' || text === 'Diversified product lines to meet different scenario needs') {
            el.textContent = t.productsSubtitle;
        } else if (text === '解决方案' || text === 'Solutions') {
            el.textContent = t.solutionsTitle;
        } else if (text === '多场景智能化解决方案，满足不同行业需求' || text === 'Multi-scene intelligent solutions to meet different industry needs') {
            el.textContent = t.solutionsSubtitle;
        } else if (text === '新闻动态' || text === 'News') {
            el.textContent = t.newsTitle;
        } else if (text === '了解更多关于我们最新资讯' || text === 'Learn more about our latest news') {
            el.textContent = t.newsSubtitle;
        } else if (text === '关于我们' || text === 'About Us') {
            el.textContent = t.aboutTitle;
        } else if (text === '致力于成为行业领先的智能化解决方案提供商' || text === 'Committed to becoming a leading intelligent solution provider') {
            el.textContent = t.aboutSubtitle;
        } else if (text === '联系我们' || text === 'Contact Us') {
            el.textContent = t.contactTitle;
        } else if (text === '欢迎随时与我们联系' || text === 'Feel free to contact us anytime') {
            el.textContent = t.contactSubtitle;
        }
    });
    
    document.querySelectorAll('.about-text h3').forEach(el => {
        el.textContent = t.companyName;
    });
    
    document.querySelectorAll('.about-text p').forEach((el, index) => {
        if (index === 0) el.textContent = t.companyDesc1;
        if (index === 1) el.textContent = t.companyDesc2;
    });
    
    document.querySelectorAll('.stat-item').forEach((el, index) => {
        const label = el.querySelector('.stat-label');
        if (label) {
            if (index === 0) label.textContent = t.yearsExp;
            else if (index === 1) label.textContent = t.partners;
            else if (index === 2) label.textContent = t.projects;
        }
    });
    
    document.querySelectorAll('.solution-title').forEach((el, index) => {
        const titles = [t.eduSolution, t.meetingSolution, t.exhibitionSolution, t.retailSolution, t.officeSolution, t.customSolution];
        if (titles[index]) el.textContent = titles[index];
    });
    
    document.querySelectorAll('.solution-desc').forEach((el, index) => {
        const descs = [t.eduSolutionDesc, t.meetingSolutionDesc, t.exhibitionSolutionDesc, t.retailSolutionDesc, t.officeSolutionDesc, t.customSolutionDesc];
        if (descs[index]) el.textContent = descs[index];
    });
    
    document.querySelectorAll('.solution-link').forEach(el => {
        el.textContent = t.learnMoreLink;
    });
    
    document.querySelectorAll('.product-name').forEach((el, index) => {
        const names = [t.product1, t.product2, t.product3, t.product4];
        if (names[index]) el.textContent = names[index];
    });
    
    document.querySelectorAll('.product-desc').forEach((el, index) => {
        const descs = [t.product1Desc, t.product2Desc, t.product3Desc, t.product4Desc];
        if (descs[index]) el.textContent = descs[index];
    });
    
    document.querySelectorAll('.product-link').forEach(el => {
        el.textContent = t.viewDetails;
    });
    
    document.querySelectorAll('.news-title').forEach(el => {
        el.textContent = el.textContent;
    });
    
    document.querySelectorAll('.news-link').forEach(el => {
        el.textContent = t.readMore;
    });
    
    document.querySelectorAll('.contact-detail h4').forEach((el, index) => {
        const labels = [t.address, t.phone, t.email, t.workTime];
        if (labels[index]) el.textContent = labels[index];
    });
    
    document.querySelectorAll('.contact-detail p').forEach((el, index) => {
        const values = [t.addressValue, t.phoneValue, t.emailValue, t.workTimeValue];
        if (values[index]) el.textContent = values[index];
    });
    
    const form = document.getElementById('contactForm');
    if (form) {
        const inputs = form.querySelectorAll('input, textarea');
        if (inputs[0]) inputs[0].placeholder = t.yourName;
        if (inputs[1]) inputs[1].placeholder = t.yourEmail;
        if (inputs[2]) inputs[2].placeholder = t.yourPhone;
        if (inputs[3]) inputs[3].placeholder = t.message;
        const submitBtn = form.querySelector('button[type="submit"]');
        if (submitBtn) submitBtn.textContent = t.submit;
    }
    
    document.querySelectorAll('.footer-title').forEach((el, index) => {
        const titles = [t.footerAbout, t.quickLinks, t.footerSolutions, t.followUs];
        if (titles[index]) el.textContent = titles[index];
    });
    
    document.querySelectorAll('.footer-desc').forEach(el => {
        el.textContent = t.footerAboutDesc;
    });
    
    document.querySelectorAll('.footer-links').forEach((el, index) => {
        const links = [
            [t.products, t.solutions, t.news, t.about, t.contact],
            [t.edu, t.meeting, t.retail, t.exhibition]
        ];
        if (links[index]) {
            el.querySelectorAll('a').forEach((a, i) => {
                if (links[index][i]) a.textContent = links[index][i];
            });
        }
    });
}

function initHeader() {
    const header = document.getElementById('header');
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });
}

function initHeroSwiper() {
    const swiper = new Swiper('.hero-swiper', {
        loop: true,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
            pauseOnMouseEnter: false
        },
        speed: 800,
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
            renderBullet: function(index, className) {
                return '<span class="' + className + '"></span>';
            }
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        on: {
            init: function() {
                this.autoplay.stop();
                setTimeout(() => {
                    this.autoplay.start();
                }, 100);
            }
        }
    });
    
    const swiperEl = document.querySelector('.hero-swiper');
    if (swiperEl) {
        swiperEl.style.height = '100vh';
    }
}

function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');

            if (href === '#') return;

            const target = document.querySelector(href);

            if (target) {
                e.preventDefault();

                const headerHeight = document.getElementById('header').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

                closeMobileNav();
            }
        });
    });
}

function initBackToTop() {
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });
}

function initNavScroll() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', function() {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const headerHeight = document.getElementById('header').offsetHeight;

            if (window.pageYOffset >= sectionTop - headerHeight - 100) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');

            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
}

function initContactForm() {
    const form = document.getElementById('contactForm');

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            const formData = new FormData(form);
            const data = Object.fromEntries(formData.entries());

            console.log('表单提交:', data);

            alert('感谢您的留言！我们会尽快与您联系。');

            form.reset();
        });
    }
}

function initMobileNav() {
    const navToggle = document.getElementById('navToggle');
    const nav = document.getElementById('nav');

    if (navToggle && nav) {
        navToggle.addEventListener('click', function() {
            nav.classList.toggle('active');
            this.classList.toggle('active');
        });
    }
}

function closeMobileNav() {
    const navToggle = document.getElementById('navToggle');
    const nav = document.getElementById('nav');

    if (nav) {
        nav.classList.remove('active');
    }

    if (navToggle) {
        navToggle.classList.remove('active');
    }
}

initMobileNav();

window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
        closeMobileNav();
    }
});

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

document.querySelectorAll('.solution-card, .product-card, .news-card').forEach(card => {
    observer.observe(card);
});
