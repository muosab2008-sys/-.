// Check if user is logged in
const currentUser = JSON.parse(localStorage.getItem("currentUser"))
if (!currentUser) {
  window.location.href = "index.html"
}

// API URL
const API_URL = "http://localhost:3000/api"

// Display user info in navbar
function displayUserInfo() {
  const navLinks = document.getElementById("navLinks")
  if (navLinks && currentUser) {
    const userMenuItem = document.createElement("li")
    userMenuItem.innerHTML = `
            <div class="user-menu">
                <span>مرحباً، ${currentUser.name}</span>
                <button class="btn-secondary" id="logoutBtn" style="padding: 0.5rem 1rem;">تسجيل الخروج</button>
            </div>
        `
    navLinks.appendChild(userMenuItem)

    document.getElementById("logoutBtn").addEventListener("click", () => {
      localStorage.removeItem("currentUser")
      localStorage.removeItem("token")
      window.location.href = "index.html"
    })
  }
}

displayUserInfo()

// Mobile menu toggle
const mobileMenuBtn = document.getElementById("mobileMenuBtn")
const navLinks = document.getElementById("navLinks")

if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active")
  })
}

// Test Questions Data
const questions = [
  {
    id: 1,
    question: "ما هو نوع المهام التي تفضل القيام بها؟",
    options: [
      { text: "حل المشكلات التقنية والبرمجة", value: "it" },
      { text: "رعاية الناس ومساعدتهم صحياً", value: "medicine" },
      { text: "تصميم وبناء الأشياء", value: "engineering" },
      { text: "الإبداع والتصميم الفني", value: "design" },
      { text: "إدارة المشاريع والأعمال", value: "business" },
      { text: "العمل في المصانع والإنتاج", value: "industry" },
    ],
  },
  {
    id: 2,
    question: "أي من هذه المواد الدراسية تفضلها أكثر؟",
    options: [
      { text: "الرياضيات والحاسب الآلي", value: "it" },
      { text: "الأحياء والكيمياء", value: "medicine" },
      { text: "الفيزياء والرياضيات", value: "engineering" },
      { text: "الفنون والتصميم", value: "design" },
      { text: "الاقتصاد والإدارة", value: "business" },
      { text: "العلوم التطبيقية", value: "industry" },
    ],
  },
  {
    id: 3,
    question: "ما هو أسلوب العمل الذي يناسبك؟",
    options: [
      { text: "العمل على الكمبيوتر وكتابة الأكواد", value: "it" },
      { text: "التعامل المباشر مع المرضى", value: "medicine" },
      { text: "العمل الميداني والإشراف على المشاريع", value: "engineering" },
      { text: "العمل الإبداعي والتصميم", value: "design" },
      { text: "إدارة الفرق والتخطيط الاستراتيجي", value: "business" },
      { text: "العمل في بيئة صناعية", value: "industry" },
    ],
  },
  {
    id: 4,
    question: "ما هي المهارة التي تعتقد أنك تتقنها؟",
    options: [
      { text: "التفكير المنطقي والتحليلي", value: "it" },
      { text: "التعاطف ومساعدة الآخرين", value: "medicine" },
      { text: "حل المشكلات الهندسية", value: "engineering" },
      { text: "الإبداع والابتكار الفني", value: "design" },
      { text: "القيادة واتخاذ القرارات", value: "business" },
      { text: "العمل اليدوي والتقني", value: "industry" },
    ],
  },
  {
    id: 5,
    question: "أي من هذه البيئات تفضل العمل فيها؟",
    options: [
      { text: "مكتب مع أجهزة كمبيوتر متطورة", value: "it" },
      { text: "مستشفى أو عيادة طبية", value: "medicine" },
      { text: "موقع بناء أو مكتب هندسي", value: "engineering" },
      { text: "استوديو تصميم أو وكالة إبداعية", value: "design" },
      { text: "مكتب إداري أو قاعة اجتماعات", value: "business" },
      { text: "مصنع أو ورشة عمل", value: "industry" },
    ],
  },
  {
    id: 6,
    question: "ما هو هدفك المهني الرئيسي؟",
    options: [
      { text: "تطوير تطبيقات وبرامج مبتكرة", value: "it" },
      { text: "إنقاذ الأرواح وتحسين الصحة", value: "medicine" },
      { text: "بناء مشاريع ضخمة ومستدامة", value: "engineering" },
      { text: "إنشاء تصاميم جميلة ومؤثرة", value: "design" },
      { text: "قيادة شركة ناجحة", value: "business" },
      { text: "تحسين العمليات الإنتاجية", value: "industry" },
    ],
  },
  {
    id: 7,
    question: "كيف تفضل قضاء وقت فراغك؟",
    options: [
      { text: "تعلم لغات برمجة جديدة", value: "it" },
      { text: "قراءة عن الصحة والطب", value: "medicine" },
      { text: "بناء نماذج أو مشاريع صغيرة", value: "engineering" },
      { text: "الرسم والتصميم", value: "design" },
      { text: "قراءة كتب الأعمال والإدارة", value: "business" },
      { text: "العمل على مشاريع يدوية", value: "industry" },
    ],
  },
  {
    id: 8,
    question: "ما هو نوع التحديات التي تستمتع بها؟",
    options: [
      { text: "حل الأخطاء البرمجية المعقدة", value: "it" },
      { text: "تشخيص الحالات الطبية الصعبة", value: "medicine" },
      { text: "تصميم حلول هندسية مبتكرة", value: "engineering" },
      { text: "إنشاء تصاميم فريدة ومميزة", value: "design" },
      { text: "إدارة مشاريع معقدة", value: "business" },
      { text: "تحسين كفاءة الإنتاج", value: "industry" },
    ],
  },
  {
    id: 9,
    question: "أي من هذه الأدوات تفضل استخدامها؟",
    options: [
      { text: "لغات البرمجة والأدوات التقنية", value: "it" },
      { text: "الأدوات الطبية والمعدات", value: "medicine" },
      { text: "برامج التصميم الهندسي (CAD)", value: "engineering" },
      { text: "برامج Adobe وأدوات التصميم", value: "design" },
      { text: "برامج إدارة المشاريع", value: "business" },
      { text: "الآلات والمعدات الصناعية", value: "industry" },
    ],
  },
  {
    id: 10,
    question: "ما هو نوع التأثير الذي تريد تحقيقه؟",
    options: [
      { text: "تطوير تكنولوجيا تغير العالم", value: "it" },
      { text: "إنقاذ الأرواح وتحسين الصحة", value: "medicine" },
      { text: "بناء بنية تحتية قوية", value: "engineering" },
      { text: "إلهام الناس بالفن والتصميم", value: "design" },
      { text: "خلق فرص عمل وتنمية الاقتصاد", value: "business" },
      { text: "تحسين جودة المنتجات", value: "industry" },
    ],
  },
  {
    id: 11,
    question: "كيف تتعامل مع المشاكل؟",
    options: [
      { text: "أحللها منطقياً وأجد حلولاً تقنية", value: "it" },
      { text: "أبحث عن أفضل طريقة لمساعدة الآخرين", value: "medicine" },
      { text: "أصمم حلولاً هندسية عملية", value: "engineering" },
      { text: "أفكر بطريقة إبداعية وفنية", value: "design" },
      { text: "أخطط استراتيجياً وأدير الموارد", value: "business" },
      { text: "أبحث عن طرق لتحسين العمليات", value: "industry" },
    ],
  },
  {
    id: 12,
    question: "ما هو أهم شيء بالنسبة لك في العمل؟",
    options: [
      { text: "الابتكار والتطور التقني", value: "it" },
      { text: "مساعدة الناس وتحسين حياتهم", value: "medicine" },
      { text: "بناء شيء ملموس ودائم", value: "engineering" },
      { text: "التعبير عن الإبداع والفن", value: "design" },
      { text: "النجاح المالي والقيادة", value: "business" },
      { text: "الاستقرار والعمل العملي", value: "industry" },
    ],
  },
]

// Specializations data for results
const specializationsInfo = {
  it: {
    title: "تقنية المعلومات",
    description: "أنت شخص تقني ومنطقي، تحب حل المشكلات والبرمجة. مجال تقنية المعلومات مناسب لك!",
    icon: "💻",
    color: "#3b82f6",
    careers: ["مطور برمجيات", "مهندس أمن سيبراني", "محلل بيانات", "مهندس ذكاء اصطناعي"],
    skills: ["البرمجة", "التفكير المنطقي", "حل المشكلات", "التعلم المستمر"],
    salary: "8,000 - 25,000 ريال",
  },
  medicine: {
    title: "الطب والعلوم الصحية",
    description: "أنت شخص إنساني ومتعاطف، تحب مساعدة الآخرين. مجال الطب والعلوم الصحية مناسب لك!",
    icon: "⚕️",
    color: "#10b981",
    careers: ["طبيب", "صيدلي", "ممرض", "أخصائي علاج طبيعي"],
    skills: ["التعاطف", "الدقة", "التواصل", "المعرفة الطبية"],
    salary: "10,000 - 35,000 ريال",
  },
  engineering: {
    title: "الهندسة",
    description: "أنت شخص عملي ومبتكر، تحب بناء الأشياء وحل المشكلات الهندسية. مجال الهندسة مناسب لك!",
    icon: "🏗️",
    color: "#f59e0b",
    careers: ["مهندس مدني", "مهندس كهربائي", "مهندس ميكانيكي", "مهندس معماري"],
    skills: ["التصميم الهندسي", "الرياضيات", "حل المشكلات", "الإبداع"],
    salary: "7,000 - 30,000 ريال",
  },
  design: {
    title: "التصميم والإبداع",
    description: "أنت شخص مبدع وفني، تحب التعبير عن نفسك من خلال التصميم. مجال التصميم مناسب لك!",
    icon: "🎨",
    color: "#ec4899",
    careers: ["مصمم جرافيك", "مصمم UI/UX", "مصمم داخلي", "مصور فوتوغرافي"],
    skills: ["الإبداع", "الحس الفني", "برامج التصميم", "نظرية الألوان"],
    salary: "5,000 - 20,000 ريال",
  },
  business: {
    title: "إدارة الأعمال",
    description: "أنت شخص قيادي واستراتيجي، تحب إدارة المشاريع والأعمال. مجال إدارة الأعمال مناسب لك!",
    icon: "💼",
    color: "#8b5cf6",
    careers: ["مدير أعمال", "محاسب", "مسوق", "رائد أعمال"],
    skills: ["القيادة", "التخطيط", "التواصل", "اتخاذ القرارات"],
    salary: "6,000 - 25,000 ريال",
  },
  industry: {
    title: "الصناعة والإنتاج",
    description: "أنت شخص عملي ومنظم، تحب العمل في بيئة صناعية. مجال الصناعة والإنتاج مناسب لك!",
    icon: "🏭",
    color: "#0d9488",
    careers: ["مهندس صناعي", "مدير إنتاج", "مراقب جودة", "فني صيانة"],
    skills: ["إدارة العمليات", "مراقبة الجودة", "السلامة المهنية", "حل المشكلات"],
    salary: "6,000 - 22,000 ريال",
  },
}

// Test State
let currentQuestionIndex = 0
let answers = {}

// DOM Elements
const welcomeScreen = document.getElementById("welcomeScreen")
const questionsScreen = document.getElementById("questionsScreen")
const resultsScreen = document.getElementById("resultsScreen")
const startTestBtn = document.getElementById("startTestBtn")
const questionTitle = document.getElementById("questionTitle")
const questionOptions = document.getElementById("questionOptions")
const currentQuestionSpan = document.getElementById("currentQuestion")
const progressPercent = document.getElementById("progressPercent")
const progressFill = document.getElementById("progressFill")
const prevBtn = document.getElementById("prevBtn")
const nextBtn = document.getElementById("nextBtn")
const resultsContent = document.getElementById("resultsContent")
const retakeBtn = document.getElementById("retakeBtn")

// Start Test
startTestBtn.addEventListener("click", () => {
  welcomeScreen.style.display = "none"
  questionsScreen.style.display = "block"
  showQuestion(0)
})

// Show Question
function showQuestion(index) {
  const question = questions[index]
  currentQuestionIndex = index

  questionTitle.textContent = question.question
  questionOptions.innerHTML = ""

  question.options.forEach((option, i) => {
    const optionDiv = document.createElement("div")
    optionDiv.className = "option-label"
    if (answers[question.id] === option.value) {
      optionDiv.classList.add("selected")
    }

    optionDiv.innerHTML = `
            <input type="radio" name="question${question.id}" value="${option.value}" id="option${i}" ${
              answers[question.id] === option.value ? "checked" : ""
            }>
            <label for="option${i}">${option.text}</label>
        `

    optionDiv.addEventListener("click", () => {
      answers[question.id] = option.value
      document.querySelectorAll(".option-label").forEach((el) => el.classList.remove("selected"))
      optionDiv.classList.add("selected")
      nextBtn.disabled = false
    })

    questionOptions.appendChild(optionDiv)
  })

  // Update progress
  currentQuestionSpan.textContent = index + 1
  const progress = ((index + 1) / questions.length) * 100
  progressPercent.textContent = `${Math.round(progress)}%`
  progressFill.style.width = `${progress}%`

  // Show/hide navigation buttons
  prevBtn.style.display = index > 0 ? "inline-block" : "none"
  nextBtn.textContent = index === questions.length - 1 ? "عرض النتائج" : "التالي"
  nextBtn.disabled = !answers[question.id]
}

// Previous Button
prevBtn.addEventListener("click", () => {
  if (currentQuestionIndex > 0) {
    showQuestion(currentQuestionIndex - 1)
  }
})

// Next Button
nextBtn.addEventListener("click", () => {
  if (currentQuestionIndex < questions.length - 1) {
    showQuestion(currentQuestionIndex + 1)
  } else {
    showResults()
  }
})

// Calculate Results
function calculateResults() {
  const scores = {
    it: 0,
    medicine: 0,
    engineering: 0,
    design: 0,
    business: 0,
    industry: 0,
  }

  Object.values(answers).forEach((answer) => {
    scores[answer]++
  })

  const sortedScores = Object.entries(scores).sort((a, b) => b[1] - a[1])
  return sortedScores
}

// Show Results
async function showResults() {
  const scores = calculateResults()
  const topSpecialization = scores[0][0]
  const topScore = scores[0][1]
  const info = specializationsInfo[topSpecialization]

  questionsScreen.style.display = "none"
  resultsScreen.style.display = "block"

  resultsContent.innerHTML = `
        <div class="result-card" style="border-right: 4px solid ${info.color}">
            <div class="result-icon" style="font-size: 4rem">${info.icon}</div>
            <h2 style="color: ${info.color}">${info.title}</h2>
            <p class="result-description">${info.description}</p>
            
            <div class="result-score">
                <h3>نسبة التطابق</h3>
                <div class="score-bar">
                    <div class="score-fill" style="width: ${(topScore / questions.length) * 100}%; background: ${
                      info.color
                    }"></div>
                </div>
                <p>${Math.round((topScore / questions.length) * 100)}%</p>
            </div>

            <div class="result-section">
                <h3>💼 الوظائف المقترحة</h3>
                <ul class="result-list">
                    ${info.careers.map((career) => `<li>${career}</li>`).join("")}
                </ul>
            </div>

            <div class="result-section">
                <h3>🎯 المهارات المطلوبة</h3>
                <ul class="result-list">
                    ${info.skills.map((skill) => `<li>${skill}</li>`).join("")}
                </ul>
            </div>

            <div class="result-section">
                <h3>💰 متوسط الراتب</h3>
                <p style="font-size: 1.2rem; font-weight: 600; color: ${info.color}">${info.salary}</p>
            </div>
        </div>

        <div class="other-results">
            <h3>تخصصات أخرى قد تناسبك</h3>
            <div class="other-specs">
                ${scores
                  .slice(1, 4)
                  .map(
                    ([spec, score]) => `
                    <div class="other-spec-card">
                        <span class="other-spec-icon">${specializationsInfo[spec].icon}</span>
                        <span class="other-spec-name">${specializationsInfo[spec].title}</span>
                        <span class="other-spec-score">${Math.round((score / questions.length) * 100)}%</span>
                    </div>
                `,
                  )
                  .join("")}
            </div>
        </div>
    `

  // Save results to server
  try {
    const token = localStorage.getItem("token")
    if (token) {
      await fetch(`${API_URL}/test/submit`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          specialization: topSpecialization,
          score: topScore,
          totalQuestions: questions.length,
        }),
      })
    }
  } catch (error) {
    console.error("Error saving test results:", error)
  }
}

// Retake Test
retakeBtn.addEventListener("click", () => {
  currentQuestionIndex = 0
  answers = {}
  resultsScreen.style.display = "none"
  welcomeScreen.style.display = "block"
})
