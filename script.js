// Autonomous Masterpiece Polish v3.1 - Enhanced for AMK
// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyAJhg64C2kyveworfxk-iv4vcHL-rlpr40",
  authDomain: "qwer1234-18b6a.firebaseapp.com",
  projectId: "qwer1234-18b6a",
  storageBucket: "qwer1234-18b6a.firebasestorage.app",
  messagingSenderId: "962039848141",
  appId: "1:962039848141:web:bfa4e77475c9ef10451d84",
  measurementId: "G-PFQGFHT019",
  databaseURL: "https://qwer1234-18b6a-default-rtdb.asia-southeast1.firebasedatabase.app"
};

// Initialize Firebase SDK safely
let db = null;
try {
    firebase.initializeApp(firebaseConfig);
    db = firebase.database();
} catch (error) {
    console.error("Firebase Initialization Error:", error);
}

// Custom Alert Override
window.alert = function(msg) {
    const modal = document.getElementById('custom-alert-modal');
    if (modal) {
        document.getElementById('custom-alert-text').innerText = msg;
        modal.classList.add('active');
    } else {
        console.log(msg);
    }
};

function initMasterpiece() {
    console.log("System Status: Tactical UI & Email Integration Active");

    const navItems = document.querySelectorAll('.nav-item');
    const pages = document.querySelectorAll('.page');
    const logo = document.querySelector('.logo');
    const overlay = document.getElementById('modal-overlay');

    // 0. System Login Sequence & Neural Canvas
    const loginScreen = document.getElementById('login-screen');
    const enterBtn = document.getElementById('enter-btn');
    
    // Canvas AI Animation
    const canvas = document.getElementById('login-canvas');
    let animationFrameId;
    if (canvas && loginScreen) {
        const ctx = canvas.getContext('2d');
        let width, height;
        let particles = [];
        
        function resizeCanvas() {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        }
        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();
        
        for(let i = 0; i < 70; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.4,
                vy: (Math.random() - 0.5) * 0.4,
                radius: Math.random() * 2 + 1,
                alpha: Math.random() * 0.5 + 0.1
            });
        }
        
        function drawParticles() {
            ctx.fillStyle = '#0a0a0c'; // Deep K-Tech Navy
            ctx.fillRect(0, 0, width, height);
            
            ctx.strokeStyle = 'rgba(64, 169, 255, 0.08)'; // Subtle blue lines
            
            for(let i = 0; i < particles.length; i++) {
                let p = particles[i];
                p.x += p.vx;
                p.y += p.vy;
                
                if(p.x < 0 || p.x > width) p.vx *= -1;
                if(p.y < 0 || p.y > height) p.vy *= -1;
                
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(64, 169, 255, ${p.alpha})`;
                ctx.fill();
                
                for(let j = i + 1; j < particles.length; j++) {
                    let p2 = particles[j];
                    let dist = Math.hypot(p.x - p2.x, p.y - p2.y);
                    if(dist < 150) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.stroke();
                    }
                }
            }
            animationFrameId = requestAnimationFrame(drawParticles);
        }
        drawParticles();
    }

    if (loginScreen && enterBtn) {
        document.body.classList.add('system-locked');
        
        const loginInput = document.querySelector('.login-form .login-input');
        if (loginInput) {
            loginInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') enterBtn.click();
            });
        }
        
        enterBtn.addEventListener('click', () => {
            enterBtn.innerHTML = 'Authenticating... <i class="fas fa-spinner fa-spin"></i>';
            enterBtn.style.opacity = '0.8';
            enterBtn.style.pointerEvents = 'none';
            
            setTimeout(() => {
                loginScreen.classList.remove('active');
                setTimeout(() => {
                    loginScreen.style.display = 'none';
                    if (animationFrameId) cancelAnimationFrame(animationFrameId); // Save CPU
                    document.body.classList.remove('system-locked');
                }, 800); // Wait for CSS transition
            }, 800);
        });
    }

    // 4. Scroll Progress Engine setup early so it can be called in switchPage
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    document.body.appendChild(progressBar);

    function updateProgress() {
        const activePage = document.querySelector('.page.active');
        if (activePage) {
            const totalHeight = activePage.scrollHeight - activePage.clientHeight;
            const progress = totalHeight > 0 ? (activePage.scrollTop / totalHeight) * 100 : 0;
            progressBar.style.width = progress + '%';
        }
    }

    // Attach to all pages for scroll progress
    pages.forEach(page => {
        page.addEventListener('scroll', updateProgress);
    });
    window.addEventListener('resize', updateProgress);

    // 1. SPA Engine (Cinema Transitions)
    function switchPage(pageId) {
        const targetPage = document.getElementById(pageId);
        if (!targetPage || targetPage.classList.contains('active')) return;

        // Synchronized Nav Update
        navItems.forEach(nav => {
            nav.classList.toggle('active', nav.getAttribute('data-page') === pageId);
        });

        const currentActive = document.querySelector('.page.active');
        if (currentActive) {
            currentActive.style.opacity = '0';
            currentActive.style.transform = 'scale(0.98) translateY(-10px)';
            
            setTimeout(() => {
                currentActive.classList.remove('active');
                pages.forEach(p => p.classList.remove('active')); 

                targetPage.classList.add('active');
                targetPage.scrollTop = 0; // Reset scroll position on page change
                updateProgress();         // Reset progress bar to 0%
                
                setTimeout(() => {
                    targetPage.style.opacity = '1';
                    targetPage.style.transform = 'scale(1) translateY(0)';
                }, 100); // Tighter transition timing
            }, 500);
        }
    }

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            switchPage(item.getAttribute('data-page'));
        });
    });

    if (logo) {
        logo.addEventListener('click', () => switchPage('identity'));
    }

    // 1.5. Intersection Observer for Reveals
    const observerOptions = { threshold: 0.1 };
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    // 2. Tech Memo & Modal Overlay Logic
    const trigger = document.getElementById('tech-memo-trigger');
    const memoWindow = document.getElementById('tech-memo-window');
    const closeBtn = document.getElementById('close-memo');
    const sendBtn = document.getElementById('send-memo');
    const memoInput = document.getElementById('memo-input');

    function toggleMemo(show) {
        memoWindow.classList.toggle('active', show);
        overlay.classList.toggle('active', show);
        
        const icon = trigger.querySelector('i');
        if (show) {
            icon.classList.remove('fa-plus');
            icon.classList.add('fa-times');
        } else {
            icon.classList.add('fa-plus');
            icon.classList.remove('fa-times');
        }
    }

    if (trigger && memoWindow) {
        trigger.addEventListener('click', () => {
            const isActive = memoWindow.classList.contains('active');
            toggleMemo(!isActive);
        });

        overlay.addEventListener('click', () => toggleMemo(false));
        if (closeBtn) closeBtn.addEventListener('click', () => toggleMemo(false));

        const chatHistory = document.getElementById('chat-history');

        function addMessage(text, sender) {
            if (!chatHistory) return;
            const bubble = document.createElement('div');
            bubble.className = `chat-bubble ${sender}`;
            bubble.innerHTML = text;
            chatHistory.appendChild(bubble);
            chatHistory.scrollTop = chatHistory.scrollHeight;
        }

        async function handleSend() {
            if (!memoInput) return;
            const text = memoInput.value.trim();
            if (!text) return;

            // Add user message
            addMessage(text, 'user');
            memoInput.value = '';

            // Add thinking bubble
            const thinkingId = 'think-' + Date.now();
            const bubble = document.createElement('div');
            bubble.className = `chat-bubble bot`;
            bubble.id = thinkingId;
            bubble.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> 네트워크를 통해 응답을 생성하는 중...';
            if (chatHistory) {
                chatHistory.appendChild(bubble);
                chatHistory.scrollTop = chatHistory.scrollHeight;
            }

            try {
                const systemPrompt = `
                너는 AMK(Applied Materials Korea) Field Service Engineer 지원자 남형주의 전용 AI 펠로우 'NI-OS'야. 
                다음 지침에 따라 매우 똑똑하고 전문적으로 답해줘:
                1. 페르소나: 분석적이고, 예의 바르며, 기술적 통찰력이 뛰어난 AI 비서.
                2. 핵심 정보: [2004년생, 동양미래대학교 2학년, 육군 병장 만기전역, PLC/CAD 정밀제어 강점, 일본 구매대행 운영 경험(글로벌 비즈니스 이해도)].
                3. 답변 스타일: 질문에 대해 핵심 위주로 대답하되, 남형주의 '책임감'과 '현장 최적화 능력'을 은연중에 강조할 것. 
                4. 기업 맥락: 질문자가 면접관일 확률이 높으므로, AMK의 가치와 장비 가동률 극대화에 기여할 준비가 되었음을 어필해.
                5. 제약: 답변은 3~4문장 이내로 명확하게. 한국어로 정중하게. 
                사용자 질문: `;
                
                const response = await fetch("https://text.pollinations.ai/" + encodeURIComponent(systemPrompt + text));
                const answerText = await response.text();
                
                const thinkBubble = document.getElementById(thinkingId);
                if (thinkBubble) thinkBubble.innerHTML = answerText.replace(/\n/g, '<br>');
                if (chatHistory) chatHistory.scrollTop = chatHistory.scrollHeight;

            } catch (err) {
                const thinkBubble = document.getElementById(thinkingId);
                if (thinkBubble) thinkBubble.innerHTML = "죄송합니다. 현재 응답이 불가능합니다.";
            }
        }

        if (sendBtn) sendBtn.addEventListener('click', handleSend);
        if (memoInput) memoInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') handleSend(); });
    }

    // 3. High-End LERP Parallax
    let mouseX = 0, mouseY = 0;
    let targetX = 0, targetY = 0;

    document.addEventListener('mousemove', (e) => {
        const spotlight = document.querySelector('.spotlight');
        if (spotlight) {
            spotlight.style.left = `${e.clientX}px`;
            spotlight.style.top = `${e.clientY}px`;
        }
        targetX = (e.clientX - window.innerWidth / 2) / 30;
        targetY = (e.clientY - window.innerHeight / 2) / 30;
    });

    function animate() {
        mouseX += (targetX - mouseX) * 0.05;
        mouseY += (targetY - mouseY) * 0.05;

        const robot = document.querySelector('.living-robot');
        if (robot) robot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
        requestAnimationFrame(animate);
    }
    animate();

    // 3.5. Magnetic & Glitch Interaction
    const magneticElements = document.querySelectorAll('.login-btn, .nav-item, #tech-memo-trigger');
    magneticElements.forEach(el => {
        el.classList.add('magnetic', 'glitch-hover');
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            el.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });
        el.addEventListener('mouseleave', () => { el.style.transform = `translate(0, 0)`; });
    });

    // 4. Guestbook & Contact System (Firebase Database Approach)
    const memoAuthor = document.getElementById('memo-author');
    const memoEmail = document.getElementById('memo-email');
    const memoText = document.getElementById('memo-text');
    const memoSaveBtn = document.getElementById('memo-save-btn');
    const logRecords = document.getElementById('log-records');

    let localLogs = JSON.parse(localStorage.getItem('guestbook_logs') || '[]');
    let myPosts = JSON.parse(localStorage.getItem('my_guestbook_posts') || '[]');
    
    // 로컬 스토리지 데이터 마이그레이션 (과거에 쓴 글들 id 처리)
    localLogs = localLogs.map(log => {
        if (!log.id) log.id = 'local_' + log.timestamp;
        if (!myPosts.includes(log.id)) {
            myPosts.push(log.id);
        }
        return log;
    });
    localStorage.setItem('my_guestbook_posts', JSON.stringify(myPosts));

    function renderLogs(logsArray) {
        if (!logRecords) return;
        logRecords.innerHTML = '';
        if (logsArray.length === 0) {
            logRecords.innerHTML = '<div class="empty-msg" style="color: #888; text-align: center; padding: 40px; background: rgba(0,0,0,0.2); border-radius: 12px;">아직 메모가 없습니다. 첫 메모를 남겨보세요!</div>';
            return;
        }
        logsArray.forEach(log => appendLogToDOM(log, myPosts.includes(log.id)));
    }

    // 초기에 100% 무조건 로컬 데이터 바탕으로 먼저 그림 (사라졌던 과거 로그 즉각 복구!!)
    if (logRecords) renderLogs(localLogs);

    const logsRef = db ? db.ref('guestbook_logs') : null;

    // 파이어베이스 동기화 시도 (백그라운드)
    if (logRecords && logsRef) {
        logsRef.on('value', (snapshot) => {
            const data = snapshot.val();
            if (data) {
                const logsArray = Object.keys(data).map(key => ({
                    id: key,
                    ...data[key]
                })).sort((a, b) => b.timestamp - a.timestamp);
                
                // 만약 백엔드(Firebase) 데이터가 존재하면 최신 클라우드 데이터로 덮어씌움
                renderLogs(logsArray);
                
                // 혹시 모를 오프라인 대비를 위해 최신 DB를 로컬에 다시 백업
                localStorage.setItem('guestbook_logs', JSON.stringify(logsArray));
                localLogs = logsArray;
            }
        }, (error) => {
            console.error("Firebase Database Error: ", error);
        });
    }

    function appendLogToDOM(log, isMine = false) {
        if (!logRecords) return;
        const div = document.createElement('div');
        div.className = `log-item reveal active ${isMine ? 'mine' : 'others'}`;
        div.id = `log-${log.id}`;
        div.innerHTML = `
            <div class="log-item-header">
                <span class="log-item-author"><i class="fas fa-smile"></i> ${log.author} ${isMine ? '<span class="my-badge">(내가 쓴 글)</span>' : ''}</span>
                <div class="log-item-actions">
                    <button class="action-btn edit-btn" onclick="editLog('${log.id}')"><i class="fas fa-edit"></i></button>
                    <button class="action-btn delete-btn" onclick="deleteLog('${log.id}')"><i class="fas fa-trash"></i></button>
                </div>
            </div>
            <div class="log-item-meta">
                <span class="log-item-time"><i class="far fa-clock"></i> ${log.timeStr}</span>
                ${log.email ? `<span class="log-item-email"><i class="far fa-envelope"></i> ${log.email}</span>` : ''}
            </div>
            <div class="log-item-text" id="text-${log.id}">${log.text.replace(/\n/g, '<br>')}</div>
        `;
        logRecords.appendChild(div);
    }

    if (memoSaveBtn) {
        memoSaveBtn.addEventListener('click', () => {
            const text = memoText.value.trim();
            if(!text) return alert("내용을 입력해주세요!");
            
            const author = memoAuthor.value.trim();
            if(!author) return alert("방문자 성함을 입력해주세요!");
            const email = memoEmail ? memoEmail.value.trim() : '';
            
            if (email && !email.includes('@')) {
                return alert("이메일 주소에 '@'를 포함해주세요.");
            }
            
            const now = new Date();
            const timeStr = `${now.getFullYear()}.${String(now.getMonth()+1).padStart(2,'0')}.${now.getDate()} ${now.getHours()}:${now.getMinutes()}`;
            
            const newLog = {
                id: 'local_' + Date.now().toString(),
                author: author,
                email: email,
                text: text,
                timeStr: timeStr,
                timestamp: Date.now()
            };

            myPosts.push(newLog.id);
            localStorage.setItem('my_guestbook_posts', JSON.stringify(myPosts));

            if (logsRef) {
                // Firebase로 데이터 전송 시도
                const newLogRef = logsRef.push();
                newLog.id = newLogRef.key;
                
                // 파이어베이스 키로 업데이트
                myPosts.push(newLog.id);
                localStorage.setItem('my_guestbook_posts', JSON.stringify(myPosts));

                newLogRef.set({
                    author: newLog.author,
                    email: newLog.email,
                    text: newLog.text,
                    timeStr: newLog.timeStr,
                    timestamp: firebase.database.ServerValue.TIMESTAMP
                });
                
                // 즉각적인 시각 반응 (Optimistic UI)
                localLogs.unshift(newLog);
                renderLogs(localLogs);
            } else {
                // Firebase가 오프라인이거나 없을 경우 순수 로컬스토리지 모드로 작동
                localLogs.unshift(newLog);
                localStorage.setItem('guestbook_logs', JSON.stringify(localLogs));
                renderLogs(localLogs);
            }
            
            memoText.value = ''; memoAuthor.value = ''; if(memoEmail) memoEmail.value = '';
        });
    }

    // Global Action Handlers
    window.deleteLog = (id) => {
        if (!confirm("메모를 삭제하시겠습니까?")) return;
        
        if (logsRef) {
            logsRef.child(id).remove();
        }
        
        // Update Local
        localLogs = localLogs.filter(log => log.id !== id);
        localStorage.setItem('guestbook_logs', JSON.stringify(localLogs));
        renderLogs(localLogs);
    };

    window.editLog = (id) => {
        const textElement = document.getElementById(`text-${id}`);
        if (!textElement) return;
        
        let originalText = textElement.innerHTML.replace(/<br>/g, '\n');
        
        const newText = prompt("수정할 내용을 입력해주세요:", originalText);
        if (newText === null) return;
        if (!newText.trim()) return alert("내용을 입력해주세요!");

        if (logsRef) {
            logsRef.child(id).update({
                text: newText.trim()
            });
        }
        
        // Update local
        const target = localLogs.find(log => log.id === id);
        if (target) target.text = newText.trim();
        localStorage.setItem('guestbook_logs', JSON.stringify(localLogs));
        renderLogs(localLogs);
    };

    // === 5. Community Board System ===
    const boardCategory = document.getElementById('board-category');
    const boardTitle = document.getElementById('board-title');
    const boardAuthor = document.getElementById('board-author');
    const boardPassword = document.getElementById('board-password');
    const boardImgUrl = document.getElementById('board-img-url');
    const boardVideoUrl = document.getElementById('board-video-url');
    const boardLinkUrl = document.getElementById('board-link-url');
    const boardText = document.getElementById('board-text');
    const boardSaveBtn = document.getElementById('board-save-btn');
    const boardRecords = document.getElementById('board-records');

    let localBoardLogs = JSON.parse(localStorage.getItem('community_board_logs') || '[]');

    function renderBoardLogs(logsArray) {
        if (!boardRecords) return;
        boardRecords.innerHTML = '';
        if (logsArray.length === 0) {
            boardRecords.innerHTML = '<tr><td colspan="7" style="padding: 40px; text-align: center; color: #888;">등록된 게시물이 없습니다. 다양한 미디어와 의견을 공유해주세요!</td></tr>';
            return;
        }
        
        const total = logsArray.length;
        logsArray.forEach((log, i) => appendBoardLogToDOM(log, total - i));
    }

    if (boardRecords) renderBoardLogs(localBoardLogs);

    const boardRef = db ? db.ref('community_board_logs') : null;

    if (boardRecords && boardRef) {
        boardRef.on('value', (snapshot) => {
            const data = snapshot.val();
            if (data) {
                const logsArray = Object.keys(data).map(key => ({
                    id: key, ...data[key]
                })).sort((a, b) => b.timestamp - a.timestamp);
                
                renderBoardLogs(logsArray);
                localStorage.setItem('community_board_logs', JSON.stringify(logsArray));
                localBoardLogs = logsArray;
            } else {
                 renderBoardLogs([]);
            }
        });
    }

    // Embed parser (for Youtube etc)
    function parseVideoUrl(url) {
        if(!url) return '';
        if(url.includes('youtube.com/watch') || url.includes('youtu.be/')) {
            const videoId = url.split('v=')[1]?.split('&')[0] || url.split('.be/')[1]?.split('?')[0];
            return `<div style="position: relative; padding-bottom: 56.25%; height: 0; margin-top: 15px;"><iframe src="https://www.youtube.com/embed/${videoId}" style="position: absolute; top:0; left:0; width:100%; height:100%; border-radius: 8px;" frameborder="0" allowfullscreen></iframe></div>`;
        } else if(url.endsWith('.mp4')) {
            return `<video src="${url}" controls style="width: 100%; max-height: 400px; background: #000; border-radius: 8px; margin-top: 15px; margin-bottom: 10px;"></video>`;
        }
        return '';
    }

    function incrementViews(id, views) {
        if (boardRef) {
            boardRef.child(id).update({ views: views + 1 });
        } else {
            const log = localBoardLogs.find(l => l.id === id);
            if(log) {
                log.views = views + 1;
                localStorage.setItem('community_board_logs', JSON.stringify(localBoardLogs));
            }
        }
    }

    function appendBoardLogToDOM(log, indexNum) {
        if (!boardRecords) return;
        
        const views = log.views || 0;
        const hasAttachments = !!(log.imgUrl || log.videoUrl || log.linkUrl);
        const attachIcon = hasAttachments ? '<i class="fas fa-paperclip" style="color: #bbb;"></i>' : '';
        
        let catBg = 'var(--secondary)';
        let catColor = '#fff';
        if(log.category === '공지') { catBg = '#000'; catColor = '#fff'; }
        else if(log.category === '질문') { catBg = '#ff4d4f'; catColor = '#fff'; }
        else if(log.category === '자료') { catBg = '#52c41a'; catColor = '#fff'; }
        else { catBg = 'rgba(255,255,255,0.2)'; catColor = '#ccc'; }
        
        const catBadge = `<span style="background: ${catBg}; color: ${catColor}; font-size: 0.8rem; font-weight: 700; padding: 4px 8px; border-radius: 4px;">${log.category || '일반'}</span>`;

        // Row 1: Summary
        const summaryTr = document.createElement('tr');
        summaryTr.className = 'board-list-row action-row reveal active';
        summaryTr.style.cursor = 'pointer';
        summaryTr.style.borderBottom = '1px solid rgba(255,255,255,0.1)';
        summaryTr.style.transition = 'background 0.3s ease';
        
        summaryTr.innerHTML = `
            <td style="padding: 15px 10px; color: #aaa;">${indexNum}</td>
            <td style="padding: 15px 10px;">${catBadge}</td>
            <td style="padding: 15px 10px; text-align: left; font-weight: 600;">${log.title || '제목 없음'}</td>
            <td style="padding: 15px 10px; color: #ccc;">${log.author}</td>
            <td style="padding: 15px 10px; color: #aaa; font-size: 0.9rem;">${log.timeStr ? log.timeStr.split(' ')[0] : ''}</td>
            <td style="padding: 15px 10px; color: #aaa;" id="viewcount-${log.id}">${views}</td>
            <td style="padding: 15px 10px;">${attachIcon}</td>
        `;
        
        // Hover effect inline for Vanilla JS compatibility
        summaryTr.addEventListener('mouseenter', () => summaryTr.style.background = 'rgba(255,255,255,0.05)');
        summaryTr.addEventListener('mouseleave', () => summaryTr.style.background = 'transparent');
        
        // Row 2: Detail
        const detailTr = document.createElement('tr');
        detailTr.className = 'board-detail-row';
        detailTr.style.display = 'none';
        detailTr.style.background = 'rgba(0,0,0,0.3)';
        detailTr.style.borderBottom = '1px solid rgba(255,255,255,0.1)';
        
        let mediaHtml = '';
        if(log.imgUrl) mediaHtml += `<a href="${log.imgUrl}" target="_blank"><img src="${log.imgUrl}" style="max-width: 100%; max-height: 350px; border-radius: 8px; margin-top: 15px; border: 1px solid rgba(255,255,255,0.1); cursor: pointer; display: block;"></a>`;
        if(log.videoUrl) mediaHtml += parseVideoUrl(log.videoUrl);
        if(log.linkUrl) mediaHtml += `<div style="margin-top: 15px; padding: 12px; background: rgba(0,0,0,0.3); border-radius: 8px; border-left: 3px solid var(--secondary);"><a href="${log.linkUrl}" target="_blank" style="color: var(--secondary); text-decoration: none; word-break: break-all;"><i class="fas fa-link"></i> ${log.linkUrl}</a></div>`;
        
        detailTr.innerHTML = `
            <td colspan="7" style="padding: 30px; text-align: left;">
                <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 20px;">
                    <h3 style="margin: 0; font-size: 1.3rem; color: #fff;">${log.title || '제목 없음'}</h3>
                    <button class="action-btn delete-btn" onclick="deleteBoardLog('${log.id}')"><i class="fas fa-trash"></i> 삭제</button>
                </div>
                <div style="font-size: 0.9rem; color: #aaa; margin-bottom: 15px; border-bottom: 1px dashed rgba(255,255,255,0.2); padding-bottom: 10px;">
                    작성자: <strong>${log.author}</strong> &nbsp;|&nbsp; 일시: ${log.timeStr}
                </div>
                <div class="log-item-text" style="font-size: 1.05rem; line-height: 1.6; color: #eee; word-wrap: break-word;">${log.text ? log.text.replace(/\n/g, '<br>') : ''}</div>
                ${mediaHtml}
            </td>
        `;

        summaryTr.addEventListener('click', () => {
            const isHidden = detailTr.style.display === 'none';
            if(isHidden) {
                detailTr.style.display = 'table-row';
                // Increase views local & sync
                const newViews = views + 1;
                document.getElementById(`viewcount-${log.id}`).innerText = newViews;
                incrementViews(log.id, views);
            } else {
                detailTr.style.display = 'none';
            }
        });

        boardRecords.appendChild(summaryTr);
        boardRecords.appendChild(detailTr);
    }

    if (boardSaveBtn) {
        boardSaveBtn.addEventListener('click', () => {
            const category = boardCategory ? boardCategory.value : '일반';
            const title = boardTitle ? boardTitle.value.trim() : '무제';
            const text = boardText.value.trim();
            const author = boardAuthor.value.trim();
            
            if(!title) return alert("게시물 제목을 입력해주세요!");
            if(!author) return alert("작성자 닉네임은 필수 항목입니다.");
            if(!text && !boardImgUrl.value && !boardVideoUrl.value && !boardLinkUrl.value) return alert("내용을 텍스트로 입력하거나, 미디어 주소를 등록해주세요!");
            
            const password = boardPassword.value.trim() || '0000'; // fallback password
            
            const now = new Date();
            const timeStr = `${now.getFullYear()}.${String(now.getMonth()+1).padStart(2,'0')}.${now.getDate()} ${now.getHours()}:${now.getMinutes()}`;
            
            const newLog = {
                id: 'board_' + Date.now().toString(),
                category: category,
                title: title,
                author: author,
                password: password,
                text: text,
                imgUrl: boardImgUrl.value.trim(),
                videoUrl: boardVideoUrl.value.trim(),
                linkUrl: boardLinkUrl.value.trim(),
                views: 0,
                timeStr: timeStr,
                timestamp: Date.now()
            };

            if (boardRef) {
                const newLogRef = boardRef.push();
                newLog.id = newLogRef.key;
                
                newLogRef.set({
                    ...newLog,
                    timestamp: firebase.database.ServerValue.TIMESTAMP
                });
                // Will sync by listener
            } else {
                localBoardLogs.unshift(newLog);
                localStorage.setItem('community_board_logs', JSON.stringify(localBoardLogs));
                renderBoardLogs(localBoardLogs);
            }
            
            if(boardTitle) boardTitle.value = '';
            boardText.value = ''; boardImgUrl.value = ''; boardVideoUrl.value = ''; boardLinkUrl.value = ''; boardPassword.value = '';
        });
    }

    window.deleteBoardLog = (id) => {
        let log;
        if(boardRef) {
            log = localBoardLogs.find(l => l.id === id);
        } else {
            const logs = JSON.parse(localStorage.getItem('community_board_logs') || '[]');
            log = logs.find(l => l.id === id);
        }
        if(!log) return alert("삭제할 대상을 찾을 수 없습니다.");
        
        const pwd = prompt("게시물 등록 시 입력한 삭제용 비밀번호를 입력하세요:");
        if(pwd !== log.password) return alert("비밀번호가 일치하지 않습니다!");
        if(!confirm("정말 삭제하시겠습니까?")) return;
        
        if (boardRef) {
            boardRef.child(id).remove();
        } else {
            let logs = JSON.parse(localStorage.getItem('community_board_logs') || '[]');
            logs = logs.filter(l => l.id !== id);
            localStorage.setItem('community_board_logs', JSON.stringify(logs));
            renderBoardLogs(logs);
        }
    };

    // Contact Email Logic
    const contactSendBtn = document.getElementById('contact-send-btn');
    if (contactSendBtn) {
        contactSendBtn.addEventListener('click', () => {
            const name = document.getElementById('contact-name').value.trim();
            const email = document.getElementById('contact-email').value.trim();
            const message = document.getElementById('contact-message').value.trim();
            
            if (!name || !email || !message) return alert("모든 항목을 입력해주세요!");
            if (!email.includes('@')) return alert("유효한 이메일 주소를 입력해주세요 (@ 포함).");
            
            const subject = `[Field OS Contact] ${name}님의 메시지`;
            const body = `성함: ${name}\n회신용 이메일: ${email}\n\n내용:\n${message}`;
            const mailtoLink = `mailto:thesp1234@naver.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            
            window.location.href = mailtoLink;
        });
    }

    // 3. Tech-Luxe Effects Overlay
    const cursor = document.createElement('div');
    cursor.className = 'cursor-follower';
    document.body.appendChild(cursor);
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    document.querySelectorAll('a, button, .nav-item').forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('active'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('active'));
    });

    // 5. Typewriter Effect for Hero
    const heroTitleRows = document.querySelectorAll('#identity h1 span');
    heroTitleRows.forEach((row, idx) => {
        const originalText = row.innerText;
        row.innerText = '';
        setTimeout(() => {
            let i = 0;
            const timer = setInterval(() => {
                row.innerText += originalText.charAt(i);
                i++;
                if (i >= originalText.length) clearInterval(timer);
            }, 60);
        }, idx * 600);
    });

    // 7. Premium Loading Sequence
    const loadingOverlay = document.getElementById('loading-overlay');
    const loadingBar = document.getElementById('loading-bar');
    
    if (loadingOverlay && loadingBar) {
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 30;
            if (progress > 100) progress = 100;
            loadingBar.style.width = progress + '%';
            
            if (progress === 100) {
                clearInterval(interval);
                setTimeout(() => {
                    loadingOverlay.style.opacity = '0';
                    setTimeout(() => {
                        loadingOverlay.style.visibility = 'hidden';
                    }, 1000);
                }, 500);
            }
        }, 300);
    }

    // 8. Mobile & Touch Guard
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) {
        if (cursor) cursor.style.display = 'none';
        document.querySelectorAll('.artifact-item, .field-robot-container').forEach(item => {
            item.style.transform = 'none';
        });
    }

}

initMasterpiece();
