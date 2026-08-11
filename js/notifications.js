function showNotification(t, i) {
    let e = document.getElementById("notificationsEnabled")?.checked !== !1; if (!e) return; let n = document.getElementById("notifications"), a = document.createElement("div"); a.className = "notification", a.innerHTML = `
            <div class="notification-title">
                ${escapeHTML(t)}
            </div>
            <div class="notification-text">
                ${escapeHTML(i)}
            </div>
        `, n.appendChild(a), setTimeout(() => { a.style.opacity = "0", a.style.transform = "translateX(100px)", setTimeout(() => a.remove(), 300) }, 3500)
}