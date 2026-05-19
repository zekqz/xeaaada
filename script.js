const loginScreen = document.getElementById('login-screen');
const conferenceScreen = document.getElementById('conference-screen');
const loginForm = document.getElementById('login-form');

let localStream;
let peerConnection;
const servers = {
  iceServers: [{ urls: 'stun:stun.l.google.com:19302' }]
};

document.getElementById('login-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const password = document.getElementById('password').value;
  if (password === '133221') {
    loginScreen.classList.remove('active');
    conferenceScreen.classList.add('active');
    startMedia();
  } else {
    alert('Неверный пароль');
  }
});

async function startMedia() {
  try {
    localStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
    document.getElementById('localVideo').srcObject = localStream;

    // Инициализация WebRTC
    initWebRTC();
  } catch(err) {
    console.error('Ошибка получения медиа:', err);
  }
}

function initWebRTC() {
  peerConnection = new RTCPeerConnection(servers);

  localStream.getTracks().forEach(track => peerConnection.addTrack(track, localStream));

  peerConnection.onicecandidate = event => {
    if (event.candidate) {
      // Отправка ICE кандидатов через сервер signaling (нужно реализовать)
    }
  };

  peerConnection.ontrack = event => {
    document.getElementById('remoteVideo').srcObject = event.streams[0];
  };

  // Создаем Offer и обмениваемся через signaling - для простоты этот шаг можно реализовать через WebSocket или WebRTC Data Channel (здесь пропущено)

  // В реальности нужно реализовать signaling сервер (настроить через WebSocket)
}

// Кнопки управления
const videoBtn = document.getElementById('video-toggle');
const audioBtn = document.getElementById('audio-toggle');

let videoEnabled = true;
let audioEnabled = true;

videoBtn.onclick = () => {
  videoEnabled = !videoEnabled;
  localStream.getVideoTracks()[0].enabled = videoEnabled;
  updateButtonColor(videoBtn, videoEnabled);
};

audioBtn.onclick = () => {
  audioEnabled = !audioEnabled;
  localStream.getAudioTracks()[0].enabled = audioEnabled;
  updateButtonColor(audioBtn, audioEnabled);
};

function updateButtonColor(button, enabled) {
  button.style.backgroundColor = enabled ? 'green' : 'red';
  // Анимации можно добавлять через CSS
}