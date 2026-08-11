let highestZ = 100; const wallpapers = [`
        radial-gradient(circle at 30% 20%,#65ffca,transparent 25%),
        radial-gradient(circle at 75% 70%,#00a8ff,transparent 30%),
        linear-gradient(135deg,#001c26,#00767d,#002d50)
        `, `
        radial-gradient(circle at 75% 25%,#ff8edb,transparent 24%),
        radial-gradient(circle at 25% 80%,#8f72ff,transparent 28%),
        linear-gradient(135deg,#1b0034,#6612a5,#1a174c)
        `, `
        radial-gradient(circle at 20% 20%,#8ed8ff,transparent 25%),
        radial-gradient(circle at 80% 70%,#526dff,transparent 30%),
        linear-gradient(135deg,#06152f,#0b5d91,#697be0,#171d51)
        `, `
        radial-gradient(circle at 70% 25%,#ffcc70,transparent 25%),
        radial-gradient(circle at 25% 75%,#ff6666,transparent 28%),
        linear-gradient(135deg,#291000,#963600,#35100c)
        `]; let wallpaperIndex = Number(localStorage.getItem("webmac-wallpaper") || 0);