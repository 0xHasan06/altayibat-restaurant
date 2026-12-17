document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("contactForm");
    if (!form) return;
    const feedback = document.getElementById("formFeedback");
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function show(text, type, fieldId) {
        feedback.textContent = text;
        feedback.className = "form-feedback " + type;
        if (fieldId) document.getElementById(fieldId).focus();
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        const name = document.getElementById("userName").value.trim();
        const email = document.getElementById("userEmail").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        if (name.length < 3) return show("اكتب اسمك الكامل (ثلاثة أحرف على الأقل).", "error", "userName");
        if (!emailPattern.test(email)) return show("صيغة البريد الإلكتروني غير صحيحة، مثال: name@example.com", "error", "userEmail");
        if (subject === "") return show("يرجى إدخال موضوع الرسالة.", "error", "subject");
        if (message.length < 10) return show("الرسالة قصيرة جداً، اكتب عشرة أحرف على الأقل.", "error", "message");

  
        show("شكراً لك يا " + name + "، تم استلام رسالتك بنجاح!", "success");
        form.reset();
    });
});
