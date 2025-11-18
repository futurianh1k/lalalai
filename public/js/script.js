// File Upload Functionality
document.addEventListener('DOMContentLoaded', function() {
    const uploadBox = document.getElementById('uploadBox');
    const fileInput = document.getElementById('fileInput');
    const uploadBtn = document.getElementById('uploadBtn');

    // Click to upload
    uploadBtn.addEventListener('click', function() {
        fileInput.click();
    });

    uploadBox.addEventListener('click', function() {
        fileInput.click();
    });

    // File selection handler
    fileInput.addEventListener('change', function(e) {
        handleFiles(e.target.files);
    });

    // Drag and drop handlers
    uploadBox.addEventListener('dragover', function(e) {
        e.preventDefault();
        e.stopPropagation();
        uploadBox.classList.add('dragover');
    });

    uploadBox.addEventListener('dragleave', function(e) {
        e.preventDefault();
        e.stopPropagation();
        uploadBox.classList.remove('dragover');
    });

    uploadBox.addEventListener('drop', function(e) {
        e.preventDefault();
        e.stopPropagation();
        uploadBox.classList.remove('dragover');

        const files = e.dataTransfer.files;
        handleFiles(files);
    });

    // Handle file processing
    function handleFiles(files) {
        if (files.length === 0) return;

        const file = files[0];

        // Validate file type
        const validTypes = ['audio/mpeg', 'audio/wav', 'audio/flac', 'audio/ogg', 'audio/mp3'];
        const validExtensions = ['.mp3', '.wav', '.flac', '.ogg'];
        const fileName = file.name.toLowerCase();
        const hasValidExtension = validExtensions.some(ext => fileName.endsWith(ext));

        if (!validTypes.includes(file.type) && !hasValidExtension) {
            alert('지원하지 않는 파일 형식입니다. MP3, WAV, FLAC, OGG 파일을 선택해주세요.');
            return;
        }

        // Validate file size (100MB)
        const maxSize = 100 * 1024 * 1024; // 100MB in bytes
        if (file.size > maxSize) {
            alert('파일 크기가 너무 큽니다. 100MB 이하의 파일을 선택해주세요.');
            return;
        }

        // Show processing state
        showProcessing(file);
    }

    function showProcessing(file) {
        const fileName = file.name;
        const fileSize = (file.size / (1024 * 1024)).toFixed(2);

        uploadBox.innerHTML = `
            <div class="upload-icon">⏳</div>
            <h3>파일 업로드 준비 완료</h3>
            <p><strong>${fileName}</strong> (${fileSize} MB)</p>
            <div style="margin-top: 1.5rem;">
                <button class="btn-primary" onclick="processFile()">분리 시작</button>
                <button class="btn-outline" onclick="resetUpload()" style="margin-left: 1rem;">다시 선택</button>
            </div>
        `;
    }

    // Expose functions globally for inline onclick handlers
    window.processFile = function() {
        uploadBox.innerHTML = `
            <div class="upload-icon">🎵</div>
            <h3>AI가 음원을 분석중입니다...</h3>
            <div style="margin: 2rem auto; width: 100%; max-width: 400px;">
                <div style="width: 100%; height: 8px; background: #e5e7eb; border-radius: 4px; overflow: hidden;">
                    <div class="progress-bar" style="width: 0%; height: 100%; background: linear-gradient(90deg, #6366f1, #ec4899); transition: width 0.5s;"></div>
                </div>
                <p style="margin-top: 1rem; color: #6b7280;">처리 중... 잠시만 기다려주세요</p>
            </div>
        `;

        // Simulate processing
        let progress = 0;
        const progressBar = document.querySelector('.progress-bar');
        const interval = setInterval(() => {
            progress += Math.random() * 15;
            if (progress > 100) progress = 100;
            progressBar.style.width = progress + '%';

            if (progress >= 100) {
                clearInterval(interval);
                showResults();
            }
        }, 500);
    };

    window.resetUpload = function() {
        location.reload();
    };

    function showResults() {
        uploadBox.innerHTML = `
            <div class="upload-icon">✅</div>
            <h3>분리 완료!</h3>
            <p>음원이 성공적으로 분리되었습니다</p>
            <div style="margin-top: 2rem; display: grid; gap: 1rem; max-width: 500px; margin-left: auto; margin-right: auto;">
                <button class="btn-outline" style="padding: 1rem;">
                    🎤 보컬 다운로드
                </button>
                <button class="btn-outline" style="padding: 1rem;">
                    🎸 악기 다운로드
                </button>
                <button class="btn-outline" style="padding: 1rem;">
                    🥁 드럼 다운로드
                </button>
                <button class="btn-outline" style="padding: 1rem;">
                    🎹 베이스 다운로드
                </button>
            </div>
            <button class="btn-primary" onclick="resetUpload()" style="margin-top: 2rem;">새 파일 업로드</button>
        `;
    }

    // Smooth scroll for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add scroll animation for sections
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all feature cards and steps
    document.querySelectorAll('.feature-card, .step, .pricing-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
});
