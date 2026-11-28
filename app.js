let Conversation;

const AGENT_ID = 'agent_8101m8gyntxvfpy88p5frn67b8s4';
const talkButton = document.querySelector('#talkButton');
const talkButtonText = document.querySelector('#talkButtonText');
const voiceStatus = document.querySelector('#voiceStatus');
const exitButton = document.querySelector('#exitVoice');
let conversation = null;
let connecting = false;
let exiting = false;
let startAttempt = 0;

function setStatus(message) {
  voiceStatus.textContent = message;
}

function setConnected(connected) {
  talkButton.classList.toggle('is-active', connected);
  talkButtonText.textContent = connected ? 'End conversation' : 'Start talking';
  talkButton.disabled = false;
}

async function endConversation() {
  const activeConversation = conversation;
  conversation = null;
  connecting = false;
  if (activeConversation) {
    try {
      await activeConversation.endSession();
    } catch (error) {
      console.error('Could not end the FreshGPT conversation:', error);
    }
  }
  setConnected(false);
}

async function startConversation() {
  if (connecting || conversation) return;
  connecting = true;
  const attempt = ++startAttempt;
  talkButton.disabled = true;
  setStatus('Connecting to FreshGPT…');

  try {
    if (!Conversation) {
      const sdk = await import('https://cdn.jsdelivr.net/npm/@elevenlabs/client@1.36.1/+esm');
      Conversation = sdk.Conversation;
    }
    if (attempt !== startAttempt) return;

    const session = await Conversation.startSession({
      agentId: AGENT_ID,
      connectionType: 'webrtc',
      onConnect: () => {
        if (attempt !== startAttempt) return;
        setStatus('Connected. Go ahead and ask FreshGPT anything about your kitchen.');
      },
      onDisconnect: () => {
        if (attempt !== startAttempt) return;
        conversation = null;
        connecting = false;
        setConnected(false);
        if (!exiting) setStatus('Conversation ended. Start again whenever you’re ready.');
      },
      onModeChange: (mode) => {
        if (attempt !== startAttempt) return;
        const state = typeof mode === 'string' ? mode : mode?.mode;
        if (state === 'speaking') setStatus('FreshGPT is speaking…');
        else if (state === 'listening') setStatus('Listening. Your turn.');
      },
      onError: () => {
        if (attempt !== startAttempt) return;
        setStatus('The connection had a problem. Check your microphone and try again.');
      },
    });

    if (attempt !== startAttempt) {
      await session.endSession();
      return;
    }
    conversation = session;
    connecting = false;
    setConnected(true);
    setStatus('Connected. Go ahead and ask FreshGPT anything about your kitchen.');
  } catch (error) {
    if (attempt !== startAttempt) return;
    connecting = false;
    setConnected(false);
    if (error?.name === 'NotAllowedError') {
      setStatus('Microphone access is blocked. Allow it in your browser settings, then try again.');
    } else {
      setStatus('Could not connect to FreshGPT. Please try again in a moment.');
      console.error('FreshGPT connection error:', error);
    }
  }
}

talkButton.addEventListener('click', () => {
  if (conversation) {
    endConversation();
    setStatus('Conversation ended. Start again whenever you’re ready.');
  } else {
    startConversation();
  }
});

exitButton.addEventListener('click', async () => {
  startAttempt += 1;
  connecting = false;
  exiting = true;
  exitButton.disabled = true;
  await endConversation();
  setStatus('Voice session ended. You’re back on the website.');
  const cleanUrl = window.location.pathname + window.location.search;
  window.history.replaceState(null, '', cleanUrl);
  document.querySelector('#top').scrollIntoView({ behavior: 'smooth', block: 'start' });
  exiting = false;
  exitButton.disabled = false;
});
