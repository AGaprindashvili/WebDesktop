const terminalInput = document.getElementById("terminalInput"), terminalOutput = document.getElementById("terminalOutput"); function terminalCommand(t) {
    terminalOutput.textContent += `
user@webmac % ${t}
`, t.toLowerCase(), document.getElementById("terminal").scrollTop = document.getElementById("terminal").scrollHeight
} terminalInput.addEventListener("keydown", t => { if ("Enter" !== t.key) return; let e = terminalInput.value.trim(); terminalInput.value = "", terminalCommand(e) });