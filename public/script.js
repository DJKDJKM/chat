const socket = io();

const usernameScreen = document.getElementById('username-screen');
const roomScreen = document.getElementById('room-screen');
const chatScreen = document.getElementById('chat-screen');
const usernameInput = document.getElementById('username-input');
const joinBtn = document.getElementById('join-btn');
const backBtn = document.getElementById('back-btn');
const roomGrid = document.getElementById('room-grid');
const currentUsernameDisplay = document.getElementById('current-username');
const roomNumberDisplay = document.getElementById('room-number');
const userCountDisplay = document.getElementById('user-count');
const messagesContainer = document.getElementById('messages');
const messageForm = document.getElementById('message-form');
const messageInput = document.getElementById('message-input');
const typingIndicator = document.getElementById('typing-indicator');

let username = '';
let currentRoom = null;
let typingTimer;

// Create room buttons
for (let i = 1; i <= 30; i++) {
  const roomBtn = document.createElement('button');
  roomBtn.className = 'room-btn';
  roomBtn.textContent = i;
  roomBtn.addEventListener('click', () => joinRoom(i));
  roomGrid.appendChild(roomBtn);
}

joinBtn.addEventListener('click', () => {
  const inputUsername = usernameInput.value.trim();
  if (inputUsername) {
    username = inputUsername;
    usernameScreen.style.display = 'none';
    roomScreen.style.display = 'flex';
  }
});

usernameInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    const inputUsername = usernameInput.value.trim();
    if (inputUsername) {
      username = inputUsername;
      usernameScreen.style.display = 'none';
      roomScreen.style.display = 'flex';
    }
  }
});

backBtn.addEventListener('click', () => {
  roomScreen.style.display = 'none';
  usernameScreen.style.display = 'flex';
});

function joinRoom(roomNumber) {
  currentRoom = roomNumber;
  socket.emit('join room', { username, roomNumber });
  currentUsernameDisplay.textContent = username;
  roomNumberDisplay.textContent = `Room ${roomNumber}`;
  roomScreen.style.display = 'none';
  chatScreen.style.display = 'flex';
  messageInput.focus();
}

messageForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const message = messageInput.value.trim();
  if (message) {
    socket.emit('chat message', message);
    messageInput.value = '';
    socket.emit('stop typing');
  }
});

let isTyping = false;
messageInput.addEventListener('input', () => {
  if (!isTyping) {
    isTyping = true;
    socket.emit('typing');
  }

  clearTimeout(typingTimer);
  typingTimer = setTimeout(() => {
    isTyping = false;
    socket.emit('stop typing');
  }, 1000);
});

socket.on('chat message', (data) => {
  const messageDiv = document.createElement('div');
  messageDiv.className = 'message';

  const isOwnMessage = data.username === username;

  messageDiv.innerHTML = `
    <div>
      <span class="message-username">${data.username}${isOwnMessage ? ' (You)' : ''}</span>
      <span class="message-time">${data.timestamp}</span>
    </div>
    <div class="message-text">${escapeHtml(data.message)}</div>
  `;

  messagesContainer.appendChild(messageDiv);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
});

socket.on('user joined', (data) => {
  updateUserCount(data.userCount);
  if (data.username !== username) {
    addSystemMessage(`${data.username} joined the chat`);
  }
});

socket.on('user left', (data) => {
  updateUserCount(data.userCount);
  addSystemMessage(`${data.username} left the chat`);
});

socket.on('typing', (typingUsername) => {
  typingIndicator.textContent = `${typingUsername} is typing...`;
  typingIndicator.style.display = 'block';
});

socket.on('stop typing', () => {
  typingIndicator.style.display = 'none';
});

function updateUserCount(count) {
  userCountDisplay.textContent = `${count} user${count !== 1 ? 's' : ''} online`;
}

function addSystemMessage(message) {
  const messageDiv = document.createElement('div');
  messageDiv.className = 'system-message';
  messageDiv.textContent = message;
  messagesContainer.appendChild(messageDiv);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
