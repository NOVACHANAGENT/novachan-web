const connectBtn = document.getElementById('connectBtn');
const disconnectBtn = document.getElementById('disconnectBtn');
const connectionStatus = document.getElementById('connectionStatus');
const publicKeyEl = document.getElementById('publicKey');
const latencyEl = document.getElementById('latency');
const latencyTelemetry = document.getElementById('latencyTelemetry');
const missionsCount = document.getElementById('missionsCount');
const creditsEl = document.getElementById('credits');
const solvencyEl = document.getElementById('solvency');
const decoyRatioEl = document.getElementById('decoyRatio');
const guardianUptimeEl = document.getElementById('guardianUptime');
const overridesEl = document.getElementById('overrides');
const complianceEl = document.getElementById('compliance');
const missionFeed = document.getElementById('missionFeed');
const specterFeed = document.getElementById('specterFeed');
const consoleLog = document.getElementById('consoleLog');
const miniFeed = document.getElementById('miniFeed');

const missionTemplates = [
  'Blue Tunnel #{id} channeled {amount} USDC in {ms} ms.',
  'Glacier Pool {pool} exit notarized for {amount} SHDW.',
  'Echo Relay delivered to stealth wallet after biometric check.',
  'Specter rerouted mission #{id} due to validator {validator} congestion.'
];

const specterTemplates = [
  'Override #{id}: guardian quorum raised decoy ratio to {ratio}:1.',
  'Latency spike detected; pinned to validator {validator}.',
  'Compliance ticket auto-closed after detour.',
  'Automation credits burned: {amount} units.'
];

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomKey() {
  const chars = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
  return Array.from({ length: 44 }, () => chars[randomInt(0, chars.length - 1)]).join('');
}

function formatTemplate(template) {
  return template
    .replace('{amount}', `${randomInt(10, 400)}k`)
    .replace('{pool}', `#${randomInt(200, 999)}`)
    .replace('{ms}', randomInt(40, 120))
    .replace('{id}', randomInt(1000, 9999))
    .replace('{validator}', randomInt(1, 50))
    .replace('{ratio}', (Math.random() * 3 + 1).toFixed(1));
}

function pushLog(container, message) {
  const li = document.createElement('li');
  li.textContent = `[${new Date().toLocaleTimeString()}] ${message}`;
  container.prepend(li);
  while (container.children.length > 5) container.removeChild(container.lastChild);
}

function pushConsole(message) {
  const row = document.createElement('div');
  row.textContent = `[${new Date().toLocaleTimeString()}] ${message}`;
  consoleLog.prepend(row);
  while (consoleLog.children.length > 20) consoleLog.removeChild(consoleLog.lastChild);
}

function refreshTelemetry() {
  latencyEl.textContent = `${randomInt(45, 85)} ms`;
  latencyTelemetry.textContent = latencyEl.textContent;
  missionsCount.textContent = randomInt(12, 30);
  creditsEl.textContent = randomInt(120, 300);
  solvencyEl.textContent = `${randomInt(108, 122)}%`;
  decoyRatioEl.textContent = `${(Math.random() * 3 + 1).toFixed(1)} : 1`;
  guardianUptimeEl.textContent = `${(99 + Math.random() * 0.8).toFixed(3)}%`;
  overridesEl.textContent = randomInt(2, 10);
  complianceEl.textContent = `${randomInt(0, 2)} / ${randomInt(4, 9)}`;
}

function seedFeeds() {
  missionFeed.innerHTML = '';
  specterFeed.innerHTML = '';
  miniFeed.innerHTML = '';
  for (let i = 0; i < 4; i++) {
    pushLog(missionFeed, formatTemplate(missionTemplates[randomInt(0, missionTemplates.length - 1)]));
    pushLog(specterFeed, formatTemplate(specterTemplates[randomInt(0, specterTemplates.length - 1)]));
    pushLog(miniFeed, `Console heartbeat ${i + 1}`);
  }
}

function simulateActivity() {
  pushLog(missionFeed, formatTemplate(missionTemplates[randomInt(0, missionTemplates.length - 1)]));
  pushLog(specterFeed, formatTemplate(specterTemplates[randomInt(0, specterTemplates.length - 1)]));
  pushConsole('Specter heartbeat acknowledged.');
}

function connectSession() {
  connectionStatus.textContent = 'Connected';
  publicKeyEl.textContent = randomKey();
  connectBtn.disabled = true;
  disconnectBtn.disabled = false;
  pushConsole('Operator session activated.');
  pushLog(miniFeed, 'Session connected. Ready for missions.');
}

function disconnectSession() {
  connectionStatus.textContent = 'Standby';
  publicKeyEl.textContent = 'Not linked';
  connectBtn.disabled = false;
  disconnectBtn.disabled = true;
  pushConsole('Session terminated by operator.');
  pushLog(miniFeed, 'Session closed. Vaults idle.');
}

connectBtn?.addEventListener('click', connectSession);
disconnectBtn?.addEventListener('click', disconnectSession);

refreshTelemetry();
seedFeeds();
setInterval(refreshTelemetry, 5000);
setInterval(simulateActivity, 6000);
