// ViralAI - Dashboard Logic

// قاعدة بيانات محلية للأفكار (محاكاة AI)
const viralDatabase = {
    tech: {
        tiktok: {
            ideas: [
                { title: "📱 مراجعة هاتف بـ 5 دولار", desc: "اشتريت أرخص هاتف من أمازون... النتيجة صدمتني!" },
                { title: "🔋 اختبار بطارية", desc: "تركت الآيفون شغال 24 ساعة... كم باقي؟" },
                { title: "💻 PC بـ 100$", desc: "بنيت كمبيوتر ألعاب بميزانية طلابية" },
                { title: "🤖 AI يكتب كود", desc: "تركت ChatGPT يبرمج تطبيق كامل" },
                { title: "📡 سرعة 5G", desc: "اختبرت 5G في الصحراء... النتيجة؟" }
            ],
            script: "Hook صادم (3 ثواني) → المشكلة → الحل → النتيجة المفاجئة → دعوة للتعليق",
            titles: [
                "هذا المنتج دمر آبل 🔥",
                "5 أدوات AI رح تفصلك عن شغلك 😱",
                "لا تشتري هاتف قبل ما تشوف هذا!"
            ],
            hashtags: "#تقنية #مراجعة #تيك_توك #تكنولوجيا #AI #تقنية_عربية"
        },
        youtube: {
            ideas: [
                { title: "📊 مقارنة شاملة", desc: "آيفون vs سامسونج - الاختبار النهائي" },
                { title: "🔧 تفكيك", desc: "شو جوا الآيفون 16؟ تفكيك كامل" }
            ],
            script: "Hook (0:00-0:30) → المقدمة → المحتوى التفصيلي → الخلاصة → Subscribe",
            titles: [
                "الحقيقة الكاملة عن آيفون 16 📱",
                "5 أخطاء تدمر بطارية هاتفك!"
            ],
            hashtags: "#تقنية #يوتيوب #مراجعة_تقنية #تكنولوجيا"
        }
    },
    fitness: {
        tiktok: {
            ideas: [
                { title: "💪 تحدي 30 يوم", desc: "100 push-up يومياً لمدة شهر - شو صار بجسمي؟" },
                { title: "🥗 وجبة بـ 2$", desc: "أكلت بروتين نظيف بأرخص سعر" },
                { title: "🏃‍♂️ سرعة", desc: "جربت طريقة العدائين لتقليل الدهون" }
            ],
            script: "Before/After سريع → التحدي → النتيجة → CTA",
            titles: [
                "هذا التمرين حرق 500 سعرة بـ 10 دقايق! 🔥",
                "لا تصدق كل شي بتشوفه على تيك توك 😤"
            ],
            hashtags: "#رياضة #لياقة #تيك_توك #صحة #تمرين #fitness"
        }
    },
    cooking: {
        tiktok: {
            ideas: [
                { title: "🍳 وصفة سريعة", desc: "أكلت لذيذ بـ 5 دقايق وبمكونين بس!" },
                { title: "🍕 بيتزا", desc: "سويت بيتزا أفضل من المطاعم بالبيت" }
            ],
            script: "النتيجة النهائية أولاً → المكونات → الخطوات → تذوق",
            titles: [
                "أطيب وصفة بتشوفها بحياتك 🤤",
                "سويت كنافة بـ 3 مكونات!"
            ],
            hashtags: "#طبخ #وصفات #تيك_توك #أكل #حلويات #food"
        }
    },
    business: {
        tiktok: {
            ideas: [
                { title: "💰 ربح من النت", desc: "كيف ربحت 10,000 ريال بشهر واحد" },
                { title: "📈 نصيحة ذهبية", desc: "الخطأ اللي كلفني 50,000 ريال" }
            ],
            script: "النتيجة → المشكلة → الحل → دعوة للعمل",
            titles: [
                "هذا المشروع بدخل 5000 شهرياً 💸",
                "لا تبدأ مشروع قبل ما تشوف هذا!"
            ],
            hashtags: "#ريادة_أعمال #تجارة #تيك_توك #business #ربح"
        }
    },
    comedy: {
        tiktok: {
            ideas: [
                { title: "😂 موقف محرج", desc: "لما أمي تدخل وأنا بصور" },
                { title: "🤦 سكيتش", desc: "أنواع الناس بالمطاعم" }
            ],
            script: "الإعداد → المفاجأة → الضحك → CTA",
            titles: [
                "لما تكون فقير وتروح المول 😂",
                "أمي لما تشوف فاتورة الكهرباء!"
            ],
            hashtags: "#كوميديا #ضحك #تيك_توك #funny #comedy"
        }
    },
    education: {
        tiktok: {
            ideas: [
                { title: "📚 حفظ سريع", desc: "تعلمت لغة جديدة بـ 30 يوم" },
                { title: "🧠 ذاكرة", desc: "تقنية الـ Feynman للمذاكرة" }
            ],
            script: "المشكلة → الحل العلمي → التطبيق → النتيجة",
            titles: [
                "هالطريقة رح تغير طريقة ذاكرتك! 🧠",
                "تعلم أي شي بـ نصف الوقت"
            ],
            hashtags: "#تعليم #دراسة #تيك_توك #education #تطوير"
        }
    }
};

// متغيرات عامة
let currentPlatform = 'tiktok';
let currentType = 'ideas';
let userCredits = 5;

// تهيئة الصفحة
function init() {
    // أزرار المنصات
    document.querySelectorAll('.plat-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.plat-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentPlatform = btn.dataset.platform;
        });
    });

    // أزرار نوع المحتوى
    document.querySelectorAll('.type-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.type-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentType = btn.dataset.type;
        });
    });
}

// توليد المحتوى
function generateContent() {
    const niche = document.getElementById('niche').value;
    const btn = document.querySelector('.btn-generate');
    const btnText = btn.querySelector('.btn-text');
    const btnLoading = btn.querySelector('.btn-loading');
    const results = document.getElementById('results');
    const grid = document.getElementById('resultsGrid');

    // التحقق من الرصيد
    if (userCredits <= 0) {
        alert('⚠️ انتهى الرصيد! ترقّ للPro');
        return;
    }

    // تحميل
    btnText.style.display = 'none';
    btnLoading.style.display = 'inline';
    btn.disabled = true;

    // محاكاة تأخير AI
    setTimeout(() => {
        const data = getViralData(niche, currentPlatform, currentType);
        renderResults(data, currentType);
        
        results.style.display = 'block';
        results.scrollIntoView({ behavior: 'smooth' });
        
        btnText.style.display = 'inline';
        btnLoading.style.display = 'none';
        btn.disabled = false;
        
        // خصم رصيد
        userCredits--;
        document.getElementById('credits').textContent = userCredits;
        
    }, 1500);
}

// جلب البيانات
function getViralData(niche, platform, type) {
    const nicheData = viralDatabase[niche] || viralDatabase.tech;
    const platformData = nicheData[platform] || nicheData.tiktok;
    return platformData[type] || platformData.ideas;
}

// عرض النتائج
function renderResults(data, type) {
    const grid = document.getElementById('resultsGrid');
    
    if (type === 'ideas') {
        grid.innerHTML = data.map((idea, i) => `
            <div class="result-item">
                <h4>${i + 1}. ${idea.title}</h4>
                <p>${idea.desc}</p>
            </div>
        `).join('');
    } else if (type === 'script') {
        grid.innerHTML = `
            <div class="result-item">
                <h4>🎬 السكريبت الكامل</h4>
                <p>${data}</p>
            </div>
        `;
    } else if (type === 'title') {
        grid.innerHTML = data.map((title, i) => `
            <div class="result-item">
                <h4>${i + 1}. ${title}</h4>
            </div>
        `).join('');
    } else if (type === 'hashtags') {
        grid.innerHTML = `
            <div class="result-item">
                <h4>#️⃣ الهاشتاغات المقترحة</h4>
                <p style="color: var(--primary); font-size: 1.1rem;">${data}</p>
            </div>
        `;
    }
}

// نسخ الكل
function copyAll() {
    const items = document.querySelectorAll('.result-item');
    let text = '';
    items.forEach(item => {
        text += item.innerText + '\n\n';
    });
    
    navigator.clipboard.writeText(text).then(() => {
        alert('✅ تم النسخ!');
    });
}

// حفظ في المكتبة
function saveToLibrary() {
    alert('💾 تم الحفظ في مكتبتك!');
}

// تشغيل
document.addEventListener('DOMContentLoaded', init);