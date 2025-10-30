// Switch between all forms
const loginForm = document.getElementById("loginForm")
const registerForm = document.getElementById("registerForm")

// Forms for Password Reset
const forgotPasswordForm = document.getElementById("forgotPasswordForm")
const verifyCodeForm = document.getElementById("verifyCodeForm")
const resetPasswordForm = document.getElementById("resetPasswordForm")

// Buttons/Links for switching views
const showRegisterBtn = document.getElementById("showRegister")
const showLoginBtn = document.getElementById("showLogin")
const showForgotPasswordBtn = document.getElementById("showForgotPassword")
const backToLoginBtn = document.getElementById("backToLogin")

// API URL
const API_URL = "http://localhost:3000/api"

let currentResetEmail // لتخزين الإيميل أثناء عملية الاستعادة
let generatedCode // لتخزين الكود المُرسل من الخادم (لأغراض الاختبار)

// Get form elements and messages
const registerFormElement = document.getElementById("registerFormElement")
const registerMessage = document.getElementById("registerMessage")
const loginFormElement = document.getElementById("loginFormElement")
const loginMessage = document.getElementById("loginMessage")
const forgotPasswordFormElement = document.getElementById("forgotPasswordFormElement")
const forgotMessage = document.getElementById("forgotMessage")
const verifyCodeFormElement = document.getElementById("verifyCodeFormElement")
const verifyMessage = document.getElementById("verifyMessage")
const resetPasswordFormElement = document.getElementById("resetPasswordFormElement")
const resetMessage = document.getElementById("resetMessage")

// ------------------------------------------------------------------
//           منطق التبديل بين النماذج (FORM SWITCHING LOGIC)
// ------------------------------------------------------------------

// Helper function to switch forms with animation
function switchForm(hideForm, showForm) {
  hideForm.classList.remove("active")
  setTimeout(() => {
    showForm.classList.add("active")
  }, 150)
}

// Show Register
if (showRegisterBtn) {
  showRegisterBtn.addEventListener("click", (e) => {
    e.preventDefault()
    switchForm(loginForm, registerForm)
    if (registerMessage) registerMessage.textContent = ""
  })
}

// Show Login from Register
if (showLoginBtn) {
  showLoginBtn.addEventListener("click", (e) => {
    e.preventDefault()
    switchForm(registerForm, loginForm)
    if (loginMessage) loginMessage.textContent = ""
  })
}

// Show Forgot Password
if (showForgotPasswordBtn) {
  showForgotPasswordBtn.addEventListener("click", (e) => {
    e.preventDefault()
    switchForm(loginForm, forgotPasswordForm)
    if (forgotMessage) forgotMessage.textContent = ""
  })
}

// Back to Login (from Forgot Password steps)
if (backToLoginBtn) {
  backToLoginBtn.addEventListener("click", (e) => {
    e.preventDefault()
    forgotPasswordForm.classList.remove("active")
    verifyCodeForm.classList.remove("active")
    resetPasswordForm.classList.remove("active")
    loginForm.classList.add("active")
    if (loginMessage) loginMessage.textContent = ""
  })
}

// ------------------------------------------------------------------
//                       تسجيل الدخول (LOGIN)
// ------------------------------------------------------------------

if (loginFormElement) {
  loginFormElement.addEventListener("submit", async (e) => {
    e.preventDefault()

    const email = document.getElementById("loginEmail").value
    const password = document.getElementById("loginPassword").value

    loginMessage.textContent = "جاري تسجيل الدخول..."
    loginMessage.className = "form-message info"

    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "فشل تسجيل الدخول")
      }

      // Save token and user info (name, email)
      localStorage.setItem("token", data.token)
      localStorage.setItem("currentUser", JSON.stringify({ name: data.user.name, email: data.user.email }))

      loginMessage.textContent = "تم تسجيل الدخول بنجاح! جاري التحويل..."
      loginMessage.className = "form-message success"

      // Redirect to home page
      setTimeout(() => {
        window.location.href = "home.html"
      }, 1500)
    } catch (error) {
      loginMessage.textContent = error.message
      loginMessage.className = "form-message error"
    }
  })
}

// ------------------------------------------------------------------
//                     إنشاء حساب (REGISTER)
// ------------------------------------------------------------------

if (registerFormElement) {
  registerFormElement.addEventListener("submit", async (e) => {
    e.preventDefault()

    const name = document.getElementById("registerName").value
    const email = document.getElementById("registerEmail").value
    const phone = document.getElementById("registerPhone").value
    const password = document.getElementById("registerPassword").value
    const passwordConfirm = document.getElementById("registerPasswordConfirm").value

    if (password !== passwordConfirm) {
      registerMessage.textContent = "كلمة المرور وتأكيدها غير متطابقين"
      registerMessage.className = "form-message error"
      return
    }

    registerMessage.textContent = "جاري إنشاء الحساب..."
    registerMessage.className = "form-message info"

    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, phone, password }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "فشل إنشاء الحساب")
      }

      registerMessage.textContent = data.message + " يمكنك تسجيل الدخول الآن."
      registerMessage.className = "form-message success"
      registerFormElement.reset()

      // Optionally switch to login screen
      setTimeout(() => {
        switchForm(registerForm, loginForm)
        loginMessage.textContent = "يرجى إدخال بياناتك للدخول."
        loginMessage.className = "form-message info"
      }, 2500)
    } catch (error) {
      registerMessage.textContent = error.message
      registerMessage.className = "form-message error"
    }
  })
}

// ------------------------------------------------------------------
//                نسيت كلمة المرور (FORGOT PASSWORD)
// ------------------------------------------------------------------

if (forgotPasswordFormElement) {
  forgotPasswordFormElement.addEventListener("submit", async (e) => {
    e.preventDefault()

    const email = document.getElementById("forgotEmail").value
    currentResetEmail = email

    forgotMessage.textContent = "جاري إرسال كود التحقق..."
    forgotMessage.className = "form-message info"

    try {
      const response = await fetch(`${API_URL}/auth/forgot-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "فشل إرسال الكود")
      }

      generatedCode = data.code

      forgotMessage.textContent =
        "تم إرسال كود التحقق بنجاح إلى بريدك الإلكتروني. يرجى التحقق من الرسائل الواردة أو صندوق الرسائل غير الهامة (Spam)."
      forgotMessage.className = "form-message success"

      setTimeout(() => {
        switchForm(forgotPasswordForm, verifyCodeForm)
        verifyMessage.textContent = ""
      }, 4000)
    } catch (error) {
      forgotMessage.textContent = error.message
      forgotMessage.className = "form-message error"
    }
  })
}

// ------------------------------------------------------------------
//                  التحقق من الكود (VERIFY CODE)
// ------------------------------------------------------------------

if (verifyCodeFormElement) {
  verifyCodeFormElement.addEventListener("submit", async (e) => {
    e.preventDefault()

    const code = document.getElementById("verificationCode").value

    verifyMessage.textContent = "جاري التحقق من الكود..."
    verifyMessage.className = "form-message info"

    if (!generatedCode || code !== generatedCode) {
      verifyMessage.textContent = "كود التحقق غير صحيح."
      verifyMessage.className = "form-message error"
      return
    }

    verifyMessage.textContent = "تم التحقق بنجاح. يمكنك الآن تعيين كلمة مرور جديدة."
    verifyMessage.className = "form-message success"

    setTimeout(() => {
      switchForm(verifyCodeForm, resetPasswordForm)
    }, 1500)
  })
}

// ------------------------------------------------------------------
//             إعادة تعيين كلمة المرور (RESET PASSWORD)
// ------------------------------------------------------------------

if (resetPasswordFormElement) {
  resetPasswordFormElement.addEventListener("submit", async (e) => {
    e.preventDefault()

    const newPassword = document.getElementById("newPassword").value
    const newPasswordConfirm = document.getElementById("newPasswordConfirm").value

    if (newPassword !== newPasswordConfirm) {
      resetMessage.textContent = "كلمة المرور وتأكيدها غير متطابقين"
      resetMessage.className = "form-message error"
      return
    }

    resetMessage.textContent = "جاري تغيير كلمة المرور..."
    resetMessage.className = "form-message info"

    try {
      const response = await fetch(`${API_URL}/auth/reset-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: currentResetEmail, newPassword }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "فشل تغيير كلمة المرور")
      }

      resetMessage.textContent = data.message + " سيتم تحويلك إلى شاشة الدخول."
      resetMessage.className = "form-message success"
      resetPasswordFormElement.reset()

      setTimeout(() => {
        switchForm(resetPasswordForm, loginForm)
        loginMessage.textContent = "تم تغيير كلمة المرور بنجاح. يرجى تسجيل الدخول."
        loginMessage.className = "form-message success"
      }, 3000)
    } catch (error) {
      resetMessage.textContent = error.message
      resetMessage.className = "form-message error"
    }
  })
}

// ------------------------------------------------------------------
//             Password Toggle Functionality
// ------------------------------------------------------------------

document.querySelectorAll(".password-toggle").forEach((button) => {
  button.addEventListener("click", function () {
    const input = this.parentElement.querySelector("input")
    const type = input.getAttribute("type") === "password" ? "text" : "password"
    input.setAttribute("type", type)

    // Toggle icon (optional - you can add different SVG for hidden state)
    this.classList.toggle("active")
  })
})
