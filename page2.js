document.addEventListener('DOMContentLoaded', () => {
    const overlay = document.getElementById('overlay');
    
    // 1. Fungsi Membuat Elemen Melayang (Hati & Kucing)
    const createFloatingElement = () => {
        const elements = ['❤️', '✨', '🐱', '🌸', '🐾'];
        const el = document.createElement('div');
        
        el.innerHTML = elements[Math.floor(Math.random() * elements.length)];
        el.style.position = 'fixed';
        el.style.left = Math.random() * 100 + 'vw';
        el.style.top = '110vh';
        el.style.fontSize = (Math.random() * 20 + 10) + 'px';
        el.style.opacity = Math.random();
        el.style.zIndex = '-1';
        el.style.transition = `transform ${Math.random() * 5 + 5}s linear, opacity 2s`;
        
        overlay.appendChild(el);

        // Animasi ke atas
        setTimeout(() => {
            el.style.transform = `translateY(-120vh) rotate(${Math.random() * 360}deg)`;
        }, 100);

        // Hapus elemen setelah selesai agar tidak berat
        setTimeout(() => {
            el.remove();
        }, 8000);
    };

    // Jalankan hujan elemen setiap 500ms
    setInterval(createFloatingElement, 500);

    // 2. Efek Parallax Sederhana pada Kartu
    const cards = document.querySelectorAll('.card');
    document.addEventListener('mousemove', (e) => {
        const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
        const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
        
        cards.forEach(card => {
            card.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
        });
    });

    // Reset posisi kartu saat mouse tidak bergerak
    document.addEventListener('mouseleave', () => {
        cards.forEach(card => {
            card.style.transform = `rotateY(0deg) rotateX(0deg)`;
        });
    });

    // 3. Logika "No Short Text" - Alert Lucu
    // Jika Hana mencoba copy-paste atau teks terlalu pendek (simulasi)
    const secretCode = document.querySelector('.code');
    secretCode.addEventListener('click', () => {
        alert("Ingat: Jangan teks singkat ya! Ketik yang panjang biar Hana senang. ❤️");
    });

    // 4. Reveal Animation saat Scroll
    const revealOnScroll = () => {
        const sections = document.querySelectorAll('section');
        sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;
            const triggerPoint = window.innerHeight - 100;
            
            if (sectionTop < triggerPoint) {
                section.style.opacity = '1';
                section.style.transform = 'translateY(0)';
            }
        });
    };

    // Inisialisasi opacity untuk animasi scroll
    document.querySelectorAll('section').forEach(s => {
        s.style.opacity = '0';
        s.style.transform = 'translateY(30px)';
        s.style.transition = 'all 0.8s ease-out';
    });

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Jalankan sekali saat load
});