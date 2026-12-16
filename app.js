const taskForm = document.querySelector('#task-form');
const titleInput = document.querySelector('#task-title');
const taskFormError = document.querySelector('#task-form-error');
const taskScheduleFields = document.querySelector('#task-schedule-fields');
const taskDateLabel = document.querySelector('#task-date-label');
const taskTimeInput = document.querySelector('#task-time');
const repeatInput = document.querySelector('#task-repeat');
const repeatUntilField = document.querySelector('#repeat-until-field');
const repeatUntilInput = document.querySelector('#task-repeat-until');
const saveTaskButton = document.querySelector('#save-task');
const taskEditOptions = document.querySelector('#task-edit-options');
const cancelTaskEdit = document.querySelector('#cancel-task-edit');
const taskList = document.querySelector('#task-list');
const emptyMessage = document.querySelector('#empty-message');
const coinCount = document.querySelector('#coin-count');
const drawButton = document.querySelector('#draw-button');
const drawResult = document.querySelector('#draw-result');
const drawPreviews = document.querySelector('#draw-previews');
const drawWardrobePreviews = document.querySelector('#draw-wardrobe-previews');
const drawCoin = document.querySelector('.pixel-coin');
const drawDialog = document.querySelector('#draw-dialog');
const inventory = document.querySelector('#inventory');
const inventoryEmpty = document.querySelector('#inventory-empty');
const storageMessage = document.querySelector('#storage-message');
const room = document.querySelector('#room');
const roomWallpaper = document.querySelector('#room-wallpaper');
const roomFloor = document.querySelector('#room-floor');
const arrangeRoomButton = document.querySelector('#room-arrange');
const roomHelp = document.querySelector('#room-help');
const roomActions = document.querySelector('#room-actions');
const roomItemScale = document.querySelector('#room-item-scale');
const roomScaleValue = document.querySelector('#room-scale-value');
const placeRoomCenter = document.querySelector('#place-room-center');
const roomStatus = document.querySelector('#room-status');
const storeItem = document.querySelector('#store-item');
const roomCharacter = document.querySelector('#room-character');
const roomCharacterTitle = document.querySelector('#room-character-title');
const characterTaskSpeech = document.querySelector('#character-task-speech');
const characterChat = document.querySelector('#character-chat');
const roomAgenda = document.querySelector('#room-agenda-list');
const roomAgendaEmpty = document.querySelector('#room-agenda-empty');
const characterWalk = document.querySelector('#character-walk');
const wardrobeSelects = [...document.querySelectorAll('[data-wardrobe-slot]')];
const characterLevel = document.querySelector('#character-level');
const characterGrowth = document.querySelector('#character-growth');
const characterProgress = document.querySelector('#character-progress');
const characterShards = document.querySelector('#character-shards');
const growCharacter = document.querySelector('#grow-character');
const characterMeals = document.querySelector('#character-meals');
const mealCoins = document.querySelector('#meal-coins');
const buyCharacterMeal = document.querySelector('#buy-character-meal');
const feedCharacter = document.querySelector('#feed-character');
const characterStatus = document.querySelector('#character-status');
const taskReward = document.querySelector('#task-reward');
const scheduleDay = document.querySelector('#schedule-day');
const scheduleList = document.querySelector('#schedule-list');
const scheduleEmpty = document.querySelector('#schedule-empty');
const weekRange = document.querySelector('#week-range');
const weekDays = document.querySelector('#week-days');
const weekTimes = document.querySelector('#week-times');
const navigationLinks = [...document.querySelectorAll('.navigation a')];
const views = [...document.querySelectorAll('[data-view]')];

const storageKey = 'study-planner';
const liveRoomOrigin = 'http://127.0.0.1:8765';
const isLiveRoomHost = location.origin === liveRoomOrigin;
const isLiveEditor = isLiveRoomHost || location.origin === 'http://127.0.0.1:5500';
const isWallpaperView = isLiveRoomHost && new URLSearchParams(location.search).has('wallpaper');
document.documentElement.classList.toggle('wallpaper-view', isWallpaperView);
let wallpaperWrite = Promise.resolve();
let mayPublishWallpaper = false;
let mealMotionUntil = 0;
let mealMotionTimer;
const taskRows = new Map();
const itemSprites = {
  '작은 화분': [
    '', '.......kk', '..kGGk.ggGk', '.kGccgkGccGfk',
    'kggGGggccGggfk', '.kfgggggGGgffk', '..kkfggGgffkk', '....kfgfk',
    'kkkkkkkkkkkk', 'klllssoootok', 'kkkkkkkkkkkk', 'kllloossttk',
    'klsoloohhtk', 'ksooooohhk', 'kkkkkkkk'
  ],
  '책상 조명': [
    '', 'kkkkkk', 'kYYyyok', 'kYYYyook',
    'kYYYYyoook', 'kYYYYyyooook', 'kwwYYYyyoook', 'kkkkkkkkkkkkkk',
    'kyyYyyYyok', 'kkoookk', 'kYok', 'kyok',
    'kyok', 'kYYyoook', 'kYYyyooook', 'kkkkkkkkkkkk'
  ],
  '벽시계': [
    '', 'kkkkkk', 'kYYyyyyok', 'kYwwwwwwwoyk',
    'kYwwwtwlllyok', 'kYwwwwkwlllyok', 'kywwwwkwlllyok', 'kywtwwkkkltook',
    'kywwwllllllook', 'kywwwwtllllook', 'kywwwlllllook', 'koyllllllook',
    'koyyyoooook', 'kkkkkkkk'
  ],
  '쿠션': [
    '', '', '', 'kk....kk',
    'kPpkkkkppPk', 'kPPPPPPppppk', 'kPPwPPPPppppvk', 'kPPPPPppppppvvk',
    'kpPPppPppppvvvk', 'kpppppppppvvvvk', 'kvppppvvvpvvvkk', 'kvvppvvvvvvvkk',
    'kkkkkk..kkkk'
  ],
  '책장': [
    'kkkkkkkkkkkkkk', 'ktlllllttttthk', 'kthhhhhhhhhhhk', 'ktkGgkYykPpkhk',
    'ktkGgkyokPpkhk', 'ktkGfkyokPvhkk', 'kthhhhhhhhhhhk', 'ktlllllttttthk',
    'kthhhhhhhhhhhk', 'ktkBbkGgkYykhk', 'ktkBbkGgkYykhk', 'ktkbkbfkkykhhk',
    'kthhhhhhhhhhhk', 'ktlllllttttthk', 'kkkkkkkkkkkkkk', 'kk..........kk'
  ],
  '러그': [
    '', '', '', 'ktktktktktkt',
    'kkkkkkkkkkkkkk', 'kyyyyyyyyyyyyook', 'kypvpppPpppvpook', 'kypvppPYPppvpook',
    'kypvpPYYYpPvook', 'kypvppPYPppvpook', 'kypvpppPpppvpook', 'kooooooooooooook',
    'kkkkkkkkkkkkkk', 'ktktktktktkt'
  ],
  '푹신한 소파': [
    '', '', '', 'kkkkkkkkkkkk', 'kGGGGGGGGGGgk', 'kGggggggggGgk',
    'kGggggggggGgk', 'kkGGGGGGGGggkk', 'kGGGGGGGGGGGGggk', 'kggggggggggggggk',
    'kffffffffffffffk', 'kkkkkkkkkkkkkkkk', 'kk..........kk'
  ],
  '나무 협탁': [
    '', '', 'kkkkkkkkkkkk', 'kllttttttthk', 'kkkkkkkkkkkkkk', 'ktosssssssohk',
    'ktolllYlllohk', 'ktooooooooohk', 'kthhhhhhhhhhk', 'ktolllllllohk',
    'ktossYssssohk', 'ktooooooooohk', 'kkkkkkkkkkkk', 'kk........kk'
  ],
  '구름 창문': [
    'kkkkkkkk', 'kkttttttkk', 'ktBBBBBBBBtk', 'ktBBwwBBBBtk',
    'ktBwwwBwwBtk', 'ktBBBBwwwwtk', 'kttttttttttk', 'ktBBBaBBBBtk',
    'ktBBaaBBBatk', 'ktBBBaBBBBtk', 'ktGggGGggGtk', 'kttttttttttk', 'kkkkkkkkkkkk'
  ],
  '작은 수조': [
    '', '', 'kkkkkkkkkkkkkk', 'kBBBBBBBBBBBBk', 'kBBwwBBBBBBBBk', 'kBBaBBBBBBBaBk',
    'kBBBYyBBBaaBBk', 'kBBYYYYoBBBBBk', 'kBBBBYoBBBGBBk', 'kBBaBBBBBBGGBk',
    'kBGGaaaaaaaGak', 'kltlltttttttlk', 'kkkkkkkkkkkkkk', 'ktthhhhhhhhttk'
  ]
};
const spriteColors = {
  k: '#2a2339', h: '#65404a', r: '#995348', o: '#c57753', t: '#aa8069',
  s: '#dfa075', l: '#ffd29e', e: '#d98078', w: '#fff0cf', y: '#edb352',
  Y: '#ffe48b', f: '#285957', g: '#4c927c', G: '#89bf91', c: '#bddb9b',
  b: '#4d5e87', B: '#82afc8', d: '#394266', v: '#85537f', p: '#be76a3',
  P: '#efadba', R: '#dc4252', O: '#f58036', a: '#36b9bf', n: '#2859b8',
  W: '#ffffff', S: '#92929f'
};
const prizes = Object.keys(itemSprites);

function spriteImage(width, height, rows) {
  // 한 칸을 한 픽셀로 그려서 크기가 바뀌어도 도트의 경계가 선명하다.
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');

  rows.forEach((row, y) => {
    const left = Math.floor((width - row.length) / 2);
    Array.from(row).forEach((code, x) => {
      if (code === '.') return;
      context.fillStyle = spriteColors[code];
      context.fillRect(left + x, y, 1, 1);
    });
  });

  return `url("${canvas.toDataURL()}")`;
}

const spriteImages = new Map(prizes.map((name) => [name, spriteImage(16, 16, itemSprites[name])]));
const coinSprite = [
  '', '', 'kkkkkkkkkk', 'kkYYYYYYYYYykk',
  'kYYyyyyyyyyyyyok', 'kYyykkkkkkkkkyyok', 'kYykYYYYYYyyykyyok', 'kYykYYYYYYYYykyyook',
  'kYykYYYYYyYYYYkyyook', 'kYykYYYYyyyYYYkyyook', 'kYykYYyyyyyyyYkyyook', 'kYykYYYYyyyYyykyyook',
  'kYykYYYyyoyyyykyyook', 'kyykYYyooyyyyykyoook', 'kyykYyyyyyyyyykyook', 'koyykYYYYyyyykyook',
  'koyyykkkkkkkyoook', 'koyyyyyyyyoooook', 'kkoyoooooooookk', 'kkkkkkkkkk'
];
const characterBase = [
  '', '', 'kkkkkkkk', 'kkrrrrrhkk',
  'krooorrrrhhk', 'kroorroorrrhhk', 'krrrrolsrrrrrhhk', 'krhollssllhrrrhhk',
  'krhllwlllllhrhhk', 'khhllwwlllllrhhk', 'ksllwllllllslhk', 'kslllllllllslhk',
  'ksllsllllsllshk', 'ksllllllllsssk', 'kssllllllsssk', 'kslsssssssk',
  'kkkksskkk', 'ksssk', '', '',
  '', '', 'kddddb...bddddk', 'kdbbbk...kbbddk',
  'kdhhhk...khhddk', 'khhhhk...khhhhk', 'krohhk...khohhk', 'kkkkkk...kkkkkk'
];
const defaultOutfit = { hat: 'no-hat', face: 'smile', clothes: 'work-shirt' };
const wardrobeItems = [
  { id: 'no-hat', slot: 'hat', name: '모자 없음', y: 0, rows: [] },
  { id: 'smile', slot: 'face', name: '기본 미소', y: 10, rows: [
    'kw....wk', 'kk....kk', 'ee........ee', '...k..k...',
    '...kk...'
  ] },
  { id: 'work-shirt', slot: 'clothes', name: '기본 작업복', y: 17, rows: [
    'kkgllgkk', 'kGGgwwgGGk', 'kGGgywgGgggk', 'ksfgwggggffsk',
    'ksfGGgggGffsk', 'kkfggyyggfkk', 'kkfffffkk'
  ] },
  { id: 'trail-vest', slot: 'clothes', name: '탐험 조끼', y: 17, rows: [
    'kofllfok', 'kloffggook', 'koooGGgoooook', 'ksogfggfgohsk',
    'ksoGfgGfoghsk', 'kkooyyooohkk', 'kkhhhhhok'
  ] },
  { id: 'star-armor', slot: 'clothes', name: '별빛 갑옷', y: 17, rows: [
    'kpBllBpk', 'kkPBbBBbpkk', 'kYPbbYbbPyyk', 'kspbYYbbpbsk',
    'kspbbYbbpbsk', 'kkbbByBbbkk', 'kkdbbbdkk'
  ] },
  { id: 'forest-coat', slot: 'clothes', name: '숲빛 코트', y: 17, rows: [
    'kGGllGGk', 'kGgYllYgGk', 'kGGgYfgGGGk', 'ksGgYfgGffsk',
    'ksGgYfgGffsk', 'kkGgYfgGffkk', 'kkfffffkk'
  ] },
  { id: 'moon-robe', slot: 'clothes', name: '달빛 로브', y: 17, rows: [
    'kBBllBBk', 'kWBbwwbBWk', 'kWBbbYbbBWk', 'ksBbYbbBbBsk',
    'ksBbYYbBbBsk', 'kkBbbbbBbBkk', 'kkddddddkk'
  ] },
  { id: 'dawn-cloak', slot: 'clothes', name: '새벽 망토', y: 17, rows: [
    'kRYllYRk', 'kPYYYyRRRk', 'kPOYYyRORRk', 'kPOOYyROOOhk',
    'kROOYyROOOhk', 'kkROoORRhhkk', 'kkhhhhhhkk'
  ] },
  { id: 'leaf-cap', slot: 'hat', name: '새싹 모자', draw: true, y: 0, rows: [
    '.........kGGk', '........kGccfk', '...kkkkkGccfk.', '..kGGGGggffk..',
    '.kGGcGGGggggk.', 'kGGGGgGGggggfk', 'kgGGGGgggffffk', 'kkkkkkkkkkkkkk'
  ] },
  { id: 'sun-hat', slot: 'hat', name: '햇살 모자', draw: true, y: 0, rows: [
    '', 'kkkkkk', 'kYYYYyyk', 'kYYYYyyyok',
    'kYYYYyyyoook', 'kYYYYyyyoook', 'krrrhhrrrrhhk', 'kkYYYyyyyyoooookk',
    'kkkkkkkkkkkkkkkkkk'
  ] },
  { id: 'wink', slot: 'face', name: '윙크', draw: true, y: 10, rows: [
    'kw......', 'kk....kk', 'ee........ee', '...okkk...',
    '...kk...'
  ] },
  { id: 'surprise', slot: 'face', name: '깜짝 표정', draw: true, y: 10, rows: [
    'wk......kw', 'kk......kk', 'ee...kk...ee', '....kok...',
    '...kk...'
  ] },
  { id: 'violet-knit', slot: 'clothes', name: '보라 니트', draw: true, y: 17, rows: [
    'kkpllpkk', 'kPPwwPPppk', 'kPPvppvppppk', 'kspPpppppvvsk',
    'kspvppvppvvsk', 'kkvppppvvvkk', 'kkvvvvvkk'
  ] },
  { id: 'mint-cape', slot: 'clothes', name: '민트 망토', draw: true, y: 17, rows: [
    'kfGllGfk', 'kGGcyygGGk', 'kGGcYyggGGGk', 'kGGGGwggggggfk',
    'kGGcggGgggfffk', 'kgggggggffffffk', 'kfffff.fkkffffk'
  ] }
];
const wardrobeById = new Map(wardrobeItems.map((item) => [item.id, item]));
const drawWardrobe = wardrobeItems.filter((item) => item.draw);
const wardrobeCategories = { hat: '모자', face: '표정', clothes: '옷' };
const characterStages = [
  { experience: 0, name: '새싹' },
  { experience: 3, name: '탐험가', reward: 'trail-vest' },
  { experience: 8, name: '별빛 기사', reward: 'star-armor' },
  { experience: 15, name: '숲의 수호자', reward: 'forest-coat' },
  { experience: 25, name: '달빛 여행자', reward: 'moon-robe' },
  { experience: 40, name: '새벽의 영웅', reward: 'dawn-cloak' }
];
const achievements = [
  { count: 1, title: '첫걸음' },
  { count: 5, title: '작은 습관' },
  { count: 10, title: '꾸준한 실천가' },
  { count: 25, title: '할 일 해결사' },
  { count: 50, title: '꾸준함의 달인' },
  { count: 75, title: '집중의 장인' },
  { count: 100, title: '백 번의 성취' },
  { count: 150, title: '성실함의 별' },
  { count: 200, title: '꾸준함의 전설' }
];
const state = {
  tasks: [],
  coins: 0,
  items: [],
  room: [],
  roomWallpaper: roomWallpaper.value,
  roomFloor: roomFloor.value,
  completedCount: 0,
  lastDailyCompletion: null,
  lastDailyFailure: null,
  characterExperience: 0,
  growthShards: 0,
  characterMeals: 0,
  characterWalking: true,
  customCharacter: null,
  mealCharacter: null,
  chatCharacter: null,
  characterPresets: [],
  useCustomCharacter: false,
  outfit: { ...defaultOutfit },
  drawnWardrobe: []
};
let selectedItem = null;
let selectedInventory = null;
let arrangingRoom = false;
let editingTask = null;
let taskDate = null;
const roomItemButtons = new Map();
const inventoryGroups = new Map();

function isCharacterArt(rows) {
  return Array.isArray(rows) && rows.length === 28 &&
    rows.every((row) => typeof row === 'string' && row.length === 24 &&
      [...row].every((code) => code === '.' || Object.hasOwn(spriteColors, code)));
}

try {
  // 이전 데이터에 방 배치가 없으면 빈 방으로 시작한다.
  const transfer = isLiveRoomHost && !isWallpaperView && location.hash.startsWith('#transfer=');
  const existing = localStorage.getItem(storageKey);
  const saved = JSON.parse(existing ?? (transfer ? decodeURIComponent(location.hash.slice(10)) : 'null'));
  mayPublishWallpaper = Boolean(saved);
  if (transfer) {
    if (!existing && saved) localStorage.setItem(storageKey, JSON.stringify(saved));
    history.replaceState(null, '', '/#my-room');
  }
  if (saved) {
    state.tasks = saved.tasks;
    state.coins = saved.coins;
    state.items = saved.items;
    // 이전 데이터는 남은 코인과 뽑은 물건을 합쳐 완료 횟수를 복원한다.
    state.completedCount = saved.completedCount ?? (state.coins + state.items.length);
    state.lastDailyCompletion = saved.lastDailyCompletion ?? null;
    state.lastDailyFailure = saved.lastDailyFailure ?? null;
    state.characterExperience = saved.characterExperience ?? 0;
    state.growthShards = saved.growthShards ?? 0;
    state.characterMeals = saved.characterMeals ?? 0;
    state.characterWalking = saved.characterWalking !== false;
    if (isCharacterArt(saved.customCharacter)) {
      state.customCharacter = saved.customCharacter;
      state.useCustomCharacter = saved.useCustomCharacter === true;
    }
    if (isCharacterArt(saved.mealCharacter)) state.mealCharacter = saved.mealCharacter;
    if (isCharacterArt(saved.chatCharacter)) state.chatCharacter = saved.chatCharacter;
    if (Array.isArray(saved.characterPresets)) {
      state.characterPresets = saved.characterPresets.filter((preset) =>
        typeof preset?.name === 'string' && isCharacterArt(preset.rows)
      );
    }
    Object.assign(state.outfit, saved.outfit);
    if (Array.isArray(saved.drawnWardrobe)) {
      state.drawnWardrobe = [...new Set(saved.drawnWardrobe)];
    }
    if (Array.isArray(saved.room)) {
      // 이전 칸 배치는 해당 칸의 중앙에 맞춰 자유 배치 좌표로 옮긴다.
      state.room = saved.room.flatMap((placement, index) => {
        if (placement === null) return [];
        if (!Number.isInteger(placement)) return [placement];
        return [{
          itemIndex: placement,
          x: ((index % 3) + 0.5) * 100 / 3,
          y: (Math.floor(index / 3) + 0.5) * 100 / 3,
          scale: 100
        }];
      });
    }
    if (Array.from(roomWallpaper.options).some((option) => option.value === saved.roomWallpaper)) {
      state.roomWallpaper = saved.roomWallpaper;
    }
    if (Array.from(roomFloor.options).some((option) => option.value === saved.roomFloor)) {
      state.roomFloor = saved.roomFloor;
    }
  }
} catch {
  storageMessage.hidden = false;
}

function saveState() {
  try {
    // 할 일, 보상, 방 배치와 캐릭터 성장을 한 번에 저장한다.
    localStorage.setItem(storageKey, JSON.stringify(state));
    mayPublishWallpaper = true;
    storageMessage.hidden = true;
    publishWallpaperRoom();
  } catch {
    storageMessage.hidden = false;
  }
}

function publishWallpaperRoom() {
  if (!isLiveEditor || isWallpaperView || !mayPublishWallpaper) return;
  const body = JSON.stringify({
    items: state.items, room: state.room, roomWallpaper: state.roomWallpaper, roomFloor: state.roomFloor,
    outfit: state.outfit, drawnWardrobe: state.drawnWardrobe, customCharacter: state.customCharacter,
    useCustomCharacter: state.useCustomCharacter, characterWalking: state.characterWalking,
    chatCharacter: state.chatCharacter, mealCharacter: state.mealCharacter,
    speechOpen: !characterTaskSpeech.hidden, mealMotionUntil,
    characterExperience: state.characterExperience, completedCount: state.completedCount,
    tasks: todayRoomTasks().map(({ date, time, title }) => ({ date, time, title })),
    lastDailyCompletion: state.lastDailyCompletion, lastDailyFailure: state.lastDailyFailure
  });
  wallpaperWrite = wallpaperWrite.then(() => fetch(`${liveRoomOrigin}/room-state`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body
  })).catch(() => {});
}

function todayRoomTasks(today = dateKey(new Date())) {
  return state.tasks.filter((task) => task.date === today)
    .sort((first, second) => (first.time ?? '').localeCompare(second.time ?? ''));
}

function refreshCharacterTaskSpeech() {
  const today = dateKey(new Date());
  const remaining = todayRoomTasks(today);
  let message = '오늘 예정된 할 일이 없어요.';
  if (remaining.length) {
    const titles = remaining.slice(0, 2).map((task) => `‘${task.title}’`).join(', ');
    const extra = remaining.length > 2 ? ` 외 ${remaining.length - 2}개` : '';
    message = `오늘은 ${titles}${extra} 남았어요!`;
  } else if (state.lastDailyFailure === today) {
    message = '오늘 놓친 일정이 있어요. 다음 일정에서 다시 해 봐요!';
  } else if (state.lastDailyCompletion === today) {
    message = '오늘 할 일을 모두 끝냈네요. 정말 수고하셨어요!';
  }
  if (characterTaskSpeech.textContent !== message) characterTaskSpeech.textContent = message;
  roomAgendaEmpty.hidden = remaining.length > 0;
  roomAgenda.replaceChildren();
  remaining.forEach((task) => {
    const item = document.createElement('li');
    const time = document.createElement('time');
    time.textContent = task.time ?? '';
    if (task.time) time.dateTime = task.time;
    const title = document.createElement('span');
    title.textContent = task.title;
    item.append(time, title);
    roomAgenda.append(item);
  });
}

function setCharacterSpeech(open) {
  characterTaskSpeech.hidden = !open;
  roomCharacter.classList.toggle('is-talking', open);
  characterChat.setAttribute('aria-expanded', String(open));
}

characterChat.addEventListener('click', (event) => {
  event.stopPropagation();
  refreshCharacterTaskSpeech();
  setCharacterSpeech(characterTaskSpeech.hidden);
  publishWallpaperRoom();
});

window.addEventListener('focus', refreshCharacterTaskSpeech);

function refreshStatus() {
  refreshCharacterTaskSpeech();
  emptyMessage.hidden = state.tasks.length > 0;
  inventoryEmpty.hidden = inventoryGroups.size > 0;
  coinCount.textContent = `${state.coins}개`;
  drawButton.disabled = state.coins < 1;
  mealCoins.textContent = `${state.coins}개`;
  buyCharacterMeal.disabled = state.coins < 1;
  characterMeals.textContent = `${state.characterMeals}개`;
  feedCharacter.disabled = state.characterMeals < 1;
}

function refreshCharacterTitle() {
  // 누적 완료 횟수가 기준에 도달한 칭호만 공개한다.
  const latest = achievements.findLast(({ count }) => state.completedCount >= count);
  roomCharacterTitle.textContent = latest?.title ?? '';
  roomCharacterTitle.hidden = !latest;
}

function showView(moveFocus = false) {
  const activeLink = navigationLinks.find((link) => link.hash === window.location.hash) ?? navigationLinks[0];
  const viewName = isWallpaperView ? 'my-room' : activeLink.hash.slice(1);
  if (viewName === 'my-room') refreshCharacterTaskSpeech();
  if (viewName !== 'my-room' && drawDialog.open) drawDialog.close();
  navigationLinks.forEach((link) => {
    if (link === activeLink) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  views.forEach((view) => {
    view.hidden = view.dataset.view !== viewName;
  });
  if (moveFocus) {
    const heading = views.find((view) => !view.hidden).querySelector('h2');
    heading.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

window.addEventListener('hashchange', () => showView(true));
showView();

function resetTaskForm() {
  editingTask = null;
  taskDate = null;
  taskForm.reset();
  clearTaskFormError();
  updateTaskTimeLimit();
  updateRepeatField();
  taskEditOptions.hidden = true;
  taskScheduleFields.hidden = true;
  taskScheduleFields.disabled = true;
  saveTaskButton.textContent = '추가';
  cancelTaskEdit.hidden = true;
  titleInput.focus();
}

cancelTaskEdit.addEventListener('click', resetTaskForm);

function clearTaskFormError() {
  taskFormError.textContent = '';
  titleInput.removeAttribute('aria-invalid');
  taskTimeInput.removeAttribute('aria-invalid');
}

function showTaskFormError(message, input, focus = true) {
  clearTaskFormError();
  taskFormError.textContent = message;
  if (input) {
    input.setAttribute('aria-invalid', 'true');
    if (focus) input.focus();
  }
}

function timeKey(date) {
  return [date.getHours(), date.getMinutes()].map((part) => String(part).padStart(2, '0')).join(':');
}

function updateTaskTimeLimit(now = new Date()) {
  const today = dateKey(now);
  taskTimeInput.disabled = taskDate !== null && taskDate < today;
  taskTimeInput.min = taskDate === today ? timeKey(now) : '';
}

function keepsExistingSchedule() {
  return editingTask && editingTask.date === taskDate && editingTask.time === taskTimeInput.value;
}

const pastDateError = '지난 날짜에는 등록할 수 없어요. 시간표에서 오늘 이후 날짜를 선택하세요.';

function taskScheduleError(now = new Date()) {
  updateTaskTimeLimit(now);
  const unchangedSchedule = keepsExistingSchedule();
  if (taskTimeInput.disabled && !unchangedSchedule) return pastDateError;
  if (!taskTimeInput.value) return '시간을 입력하세요.';
  if (taskTimeInput.validity.rangeUnderflow && !unchangedSchedule) {
    return `지난 시간이에요. ${taskTimeInput.min} 이후 시간을 입력하세요.`;
  }
  return '';
}

titleInput.addEventListener('input', clearTaskFormError);
taskTimeInput.addEventListener('input', clearTaskFormError);
taskTimeInput.addEventListener('focus', () => updateTaskTimeLimit());
taskTimeInput.addEventListener('change', () => {
  const error = taskScheduleError();
  if (error && taskTimeInput.value) showTaskFormError(error, taskTimeInput, false);
});

function setTaskDate(date) {
  taskDate = date;
  taskDateLabel.textContent = date;
  clearTaskFormError();
  updateTaskTimeLimit();
  if (taskTimeInput.disabled && !keepsExistingSchedule()) {
    showTaskFormError(pastDateError);
  }
}

function showTaskSchedule(task) {
  taskTimeInput.value = task?.time ?? '';
  setTaskDate(task?.date ?? activeScheduleDate);
  taskScheduleFields.hidden = false;
  taskScheduleFields.disabled = false;
  saveTaskButton.textContent = '저장';
  cancelTaskEdit.hidden = false;
}

function updateRepeatField() {
  repeatUntilField.hidden = !repeatInput.checked;
  repeatUntilInput.disabled = !repeatInput.checked;
}

repeatInput.addEventListener('change', updateRepeatField);

function repeatLabel(task) {
  return task.repeatUntil ? `반복 · ${task.repeatUntil}까지` : '반복 · 기한 미정';
}

function dateKey(date) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0')
  ].join('-');
}

function offsetDate(value, days) {
  const date = new Date(`${value}T12:00:00`);
  date.setDate(date.getDate() + days);
  return dateKey(date);
}

const todayDate = dateKey(new Date());
let activeScheduleDate = todayDate;

const oldSchedules = state.tasks.filter((task) => Number.isInteger(task.hour));
if (oldSchedules.length) {
  // 날짜 없이 저장한 기존 시간은 오늘 일정으로 옮긴다.
  oldSchedules.forEach((task) => {
    task.date = todayDate;
    task.time = `${String(task.hour).padStart(2, '0')}:00`;
    delete task.hour;
  });
  saveState();
}

function showScheduleDate(date) {
  activeScheduleDate = date;
  if (taskScheduleFields.hidden) clearTaskFormError();
  refreshScheduleList();
}

function refreshWeek() {
  const currentDate = dateKey(new Date());
  const weekday = new Date(`${activeScheduleDate}T12:00:00`).getDay();
  const monday = offsetDate(activeScheduleDate, -((weekday + 6) % 7));
  const days = Array.from({ length: 7 }, (_, index) => offsetDate(monday, index));
  const names = ['월', '화', '수', '목', '금', '토', '일'];
  const tasks = state.tasks.filter((task) => task.time && days.includes(task.date));
  const times = [...new Set(tasks.map((task) => task.time))].sort();

  weekRange.textContent = `${days[0]} ~ ${days[6]}`;
  const timeHeading = document.createElement('th');
  timeHeading.scope = 'col';
  timeHeading.textContent = '시간';
  weekDays.replaceChildren(timeHeading);

  days.forEach((date, index) => {
    const heading = document.createElement('th');
    heading.scope = 'col';
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = `${names[index]} ${date.slice(5).replace('-', '/')}`;
    button.setAttribute('aria-label', `${date} ${names[index]}요일`);
    button.setAttribute('aria-pressed', String(date === activeScheduleDate));
    if (date === currentDate) button.setAttribute('aria-current', 'date');
    button.addEventListener('click', () => {
      if (!taskScheduleFields.hidden) setTaskDate(date);
      showScheduleDate(date);
      weekDays.children[index + 1].firstElementChild.focus();
    });
    heading.append(button);
    weekDays.append(heading);
  });

  weekTimes.replaceChildren();
  if (!times.length) {
    const row = document.createElement('tr');
    const empty = document.createElement('td');
    empty.colSpan = 8;
    empty.textContent = '이 주에 등록한 일정이 없어요.';
    row.append(empty);
    weekTimes.append(row);
    return;
  }

  times.forEach((time) => {
    const row = document.createElement('tr');
    const heading = document.createElement('th');
    heading.scope = 'row';
    heading.textContent = time;
    row.append(heading);
    days.forEach((date) => {
      const cell = document.createElement('td');
      tasks.filter((task) => task.date === date && task.time === time).forEach((task) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = task.title;
        button.addEventListener('click', () => editTask(task, taskTimeInput));
        cell.append(button);
      });
      row.append(cell);
    });
    weekTimes.append(row);
  });
}

document.querySelector('#previous-week').addEventListener('click', () => {
  showScheduleDate(offsetDate(activeScheduleDate, -7));
});
document.querySelector('#current-week').addEventListener('click', () => showScheduleDate(dateKey(new Date())));
document.querySelector('#next-week').addEventListener('click', () => {
  showScheduleDate(offsetDate(activeScheduleDate, 7));
});

function refreshScheduleList() {
  refreshWeek();
  const date = activeScheduleDate;
  scheduleDay.textContent = `${date} 일정`;
  const dailyTasks = state.tasks
    .filter((task) => task.date === date && task.time)
    .sort((first, second) => first.time.localeCompare(second.time));

  scheduleEmpty.hidden = dailyTasks.length > 0;
  scheduleList.replaceChildren();
  dailyTasks.forEach((task) => {
    const row = document.createElement('li');
    const time = document.createElement('time');
    time.dateTime = task.time;
    time.textContent = task.time;
    const entry = document.createElement('span');
    entry.className = 'schedule-entry';
    entry.textContent = task.repeating ? `${task.title} · ${repeatLabel(task)}` : task.title;
    const change = document.createElement('button');
    change.type = 'button';
    change.textContent = '변경';
    change.addEventListener('click', () => editTask(task, taskTimeInput));
    row.append(time, entry, change);
    scheduleList.append(row);
  });
}

function editTask(task, focusField = titleInput) {
  editingTask = task;
  titleInput.value = task.title;
  repeatInput.checked = Boolean(task.repeating);
  repeatUntilInput.value = task.repeatUntil ?? '';
  updateRepeatField();
  taskEditOptions.hidden = false;
  showTaskSchedule(task);
  const input = focusField.disabled ? titleInput : focusField;
  input.focus();
  if (input === titleInput) titleInput.select();
}

function removeTaskRow(task) {
  taskRows.get(task)?.row.remove();
  taskRows.delete(task);
}

function expireOverdueTasks() {
  if (isWallpaperView) return;
  const now = new Date();
  const today = dateKey(now);
  const minute = timeKey(now);
  const expired = state.tasks.filter((task) => task.date && task.time &&
    (task.date < today || (task.date === today && task.time < minute)));
  if (!expired.length) return;

  const expiredTasks = new Set(expired);
  state.tasks = state.tasks.filter((task) => !expiredTasks.has(task));
  expired.forEach(removeTaskRow);
  if (expired.some((task) => task.date === today)) state.lastDailyFailure = today;
  if (expiredTasks.has(editingTask)) resetTaskForm();
  taskReward.textContent = `시간이 지난 할 일 ${expired.length}개를 실패로 처리했어요.`;
  saveState();
  refreshStatus();
  refreshScheduleList();
}

function addTaskRow(task) {
  const row = document.createElement('li');
  row.className = 'task';

  const label = document.createElement('div');
  label.className = 'task-title';
  const repeatBadge = document.createElement('span');
  repeatBadge.className = 'task-repeat-badge';
  const title = document.createElement('span');
  label.append(repeatBadge, title);

  function updateLabel() {
    title.textContent = task.title;
    repeatBadge.hidden = !task.repeating;
    repeatBadge.textContent = task.repeating ? repeatLabel(task) : '';
  }
  updateLabel();

  const completeButton = document.createElement('button');
  completeButton.type = 'button';
  completeButton.textContent = '완료';

  const editButton = document.createElement('button');
  editButton.type = 'button';
  editButton.textContent = '수정';
  editButton.addEventListener('click', () => editTask(task));

  const deleteButton = document.createElement('button');
  deleteButton.type = 'button';
  deleteButton.textContent = '삭제';

  function removeTask(completed) {
    expireOverdueTasks();
    const index = state.tasks.indexOf(task);
    if (index === -1) return;

    state.tasks.splice(index, 1);
    removeTaskRow(task);
    if (completed) {
      const today = dateKey(new Date());
      if (task.date === today && !state.tasks.some((remaining) => remaining.date === today)) {
        state.lastDailyCompletion = today;
      }
      // 목록에 있던 할 일을 완료할 때만 코인 한 개를 지급한다.
      state.coins += 1;
      state.completedCount += 1;
      const unlocked = achievements.find(({ count }) => count === state.completedCount);
      taskReward.textContent = unlocked
        ? `코인 1개와 새 칭호 ‘${unlocked.title}’을 획득했어요!`
        : '할 일을 완료해서 코인 1개를 받았어요.';
      refreshCharacterTitle();
    }
    saveState();
    refreshStatus();
    refreshScheduleList();
    if (editingTask === task) resetTaskForm();
    else if (taskScheduleFields.hidden) titleInput.focus();
  }

  completeButton.addEventListener('click', () => removeTask(true));
  deleteButton.addEventListener('click', () => removeTask(false));

  row.append(label, completeButton, editButton, deleteButton);
  taskRows.set(task, { row, updateLabel });
  taskList.append(row);
}

function updateRoomDecor() {
  roomWallpaper.value = state.roomWallpaper;
  roomFloor.value = state.roomFloor;
  room.dataset.wallpaper = state.roomWallpaper;
  room.dataset.floor = state.roomFloor;
}

roomWallpaper.addEventListener('change', () => {
  state.roomWallpaper = roomWallpaper.value;
  updateRoomDecor();
  saveState();
});

roomFloor.addEventListener('change', () => {
  state.roomFloor = roomFloor.value;
  updateRoomDecor();
  saveState();
});

arrangeRoomButton.addEventListener('click', () => {
  arrangingRoom = !arrangingRoom;
  selectedItem = null;
  selectedInventory = null;
  roomStatus.textContent = '';
  refreshRoom();
});

function createItemSprite(name) {
  const icon = document.createElement('span');
  icon.className = 'item-sprite';
  icon.setAttribute('aria-hidden', 'true');
  icon.style.setProperty('--item-image', spriteImages.get(name) ?? 'none');
  return icon;
}

function characterStageIndex() {
  return characterStages.findLastIndex((stage) => state.characterExperience >= stage.experience);
}

function characterImage(outfit, walking = false) {
  const width = 24;
  // 걷는 프레임에서는 오른쪽 발을 들어 올린다.
  const base = walking
    ? [...characterBase.slice(0, 24), 'khhhhk...krohk', 'krohhk...kkkkk', 'kkkkkk......', '............']
    : characterBase;
  const rows = base.map(() => Array(width).fill('.'));

  function paint(layer, top) {
    layer.forEach((row, y) => {
      const left = Math.floor((width - row.length) / 2);
      Array.from(row).forEach((code, x) => {
        if (code !== '.') rows[top + y][left + x] = code;
      });
    });
  }

  paint(base, 0);
  Object.keys(defaultOutfit).forEach((slot) => {
    const item = wardrobeById.get(outfit[slot]);
    paint(item.rows, item.y);
  });
  return spriteImage(width, rows.length, rows);
}

function refreshCharacterSprite() {
  const custom = state.useCustomCharacter && state.customCharacter;
  const image = custom ? spriteImage(24, 28, custom) : characterImage(state.outfit);
  roomCharacter.style.setProperty('--character-image', image);
  roomCharacter.style.setProperty('--character-step-image', custom ? image : characterImage(state.outfit, true));
  roomCharacter.style.setProperty('--character-meal-image', state.mealCharacter ? spriteImage(24, 28, state.mealCharacter) : image);
  roomCharacter.style.setProperty('--character-chat-image', state.chatCharacter ? spriteImage(24, 28, state.chatCharacter) : image);
  wardrobeSelects.forEach((select) => { select.disabled = Boolean(custom); });
}

function ownsWardrobeItem(item) {
  if (item.draw) return state.drawnWardrobe.includes(item.id);
  const rewardStage = characterStages.find((stage) => stage.reward === item.id);
  return !rewardStage || state.characterExperience >= rewardStage.experience;
}

function refreshWardrobe() {
  wardrobeSelects.forEach((select) => {
    const slot = select.dataset.wardrobeSlot;
    const owned = wardrobeItems.filter((item) => item.slot === slot && ownsWardrobeItem(item));
    if (!owned.some((item) => item.id === state.outfit[slot])) {
      state.outfit[slot] = defaultOutfit[slot];
    }
    select.replaceChildren();
    owned.forEach((item) => {
      const option = document.createElement('option');
      option.value = item.id;
      option.textContent = item.name;
      select.append(option);
    });
    select.value = state.outfit[slot];
  });
  refreshCharacterSprite();
}

wardrobeSelects.forEach((select) => {
  select.addEventListener('change', () => {
    const item = wardrobeById.get(select.value);
    if (!item || item.slot !== select.dataset.wardrobeSlot || !ownsWardrobeItem(item)) return;
    state.outfit[item.slot] = item.id;
    refreshCharacterSprite();
    saveState();
  });
});

function refreshCharacterWalk() {
  roomCharacter.classList.toggle('is-walking', state.characterWalking);
  characterWalk.setAttribute('aria-pressed', String(state.characterWalking));
}

characterWalk.addEventListener('click', () => {
  state.characterWalking = !state.characterWalking;
  refreshCharacterWalk();
  saveState();
});

function refreshCharacter() {
  const index = characterStageIndex();
  const stage = characterStages[index];
  const next = characterStages[index + 1];
  characterLevel.textContent = `레벨 ${index + 1} · ${stage.name}`;
  characterGrowth.textContent = next
    ? `경험치 ${state.characterExperience} · 다음 레벨까지 ${next.experience - state.characterExperience}`
    : `최고 레벨 · 경험치 ${state.characterExperience}`;
  characterProgress.max = next ? next.experience - stage.experience : 1;
  characterProgress.value = next ? state.characterExperience - stage.experience : 1;
  characterShards.textContent = `${state.growthShards}개`;
  growCharacter.disabled = state.growthShards < 1 || !next;
}

function gainCharacterExperience(message) {
  const before = characterStageIndex();
  state.characterExperience += 1;
  const after = characterStageIndex();
  if (after > before) {
    const reward = wardrobeById.get(characterStages[after].reward);
    characterStatus.textContent = `레벨 ${after + 1}! 옷장에 ‘${reward.name}’이 추가됐어요.`;
    refreshWardrobe();
  } else {
    characterStatus.textContent = message;
  }
}

growCharacter.addEventListener('click', () => {
  if (growCharacter.disabled) return;
  state.growthShards -= 1;
  gainCharacterExperience('경험치 1을 얻었어요.');
  saveState();
  refreshCharacter();
});

buyCharacterMeal.addEventListener('click', () => {
  if (state.coins < 1) return;
  // 밥 한 개를 살 때 코인 한 개를 사용한다.
  state.coins -= 1;
  state.characterMeals += 1;
  characterStatus.textContent = '밥 1개를 샀어요.';
  saveState();
  refreshStatus();
});

function showMealMotion(until) {
  clearTimeout(mealMotionTimer);
  const remaining = until - Date.now();
  roomCharacter.classList.toggle('is-eating', remaining > 0);
  if (remaining > 0) {
    mealMotionTimer = setTimeout(() => roomCharacter.classList.remove('is-eating'), remaining);
  }
}

feedCharacter.addEventListener('click', () => {
  if (state.characterMeals < 1) return;
  state.characterMeals -= 1;
  mealMotionUntil = Date.now() + 2000;
  showMealMotion(mealMotionUntil);
  if (characterStageIndex() < characterStages.length - 1) {
    gainCharacterExperience('밥을 먹고 경험치 1을 얻었어요.');
  } else {
    characterStatus.textContent = '캐릭터가 밥을 먹었어요. 현재 최고 레벨이에요.';
  }
  saveState();
  refreshStatus();
  refreshCharacter();
});

function addInventoryItem(name, itemIndex) {
  if (name === null) return;
  const existingGroup = inventoryGroups.get(name);
  if (existingGroup) {
    existingGroup.indexes.push(itemIndex);
    return;
  }

  const item = document.createElement('li');
  const button = document.createElement('button');
  button.type = 'button';
  const count = document.createElement('span');
  count.className = 'inventory-count';
  button.append(name, count);

  const placedButton = document.createElement('button');
  const placeButton = document.createElement('button');
  placeButton.type = 'button';
  placeButton.textContent = '배치';
  placedButton.type = 'button';
  placedButton.className = 'inventory-placed';
  const discardButton = document.createElement('button');
  discardButton.type = 'button';
  discardButton.className = 'inventory-discard';
  discardButton.textContent = '1개 처분';
  discardButton.setAttribute('aria-label', `보관 중인 중복 ${name} 1개 처분`);
  const group = { indexes: [itemIndex], button, count, placeButton, placedButton, discardButton };
  inventoryGroups.set(name, group);

  button.addEventListener('click', () => {
    selectedInventory = selectedInventory === name ? null : name;
    selectedItem = null;
    roomStatus.textContent = '';
    refreshRoom();
  });
  placeButton.addEventListener('click', () => {
    const available = group.indexes.find((index) => !roomItemButtons.has(index));
    if (available === undefined) return;
    arrangingRoom = true;
    selectRoomItem(available);
  });
  placedButton.addEventListener('click', () => {
    const placed = group.indexes.filter((index) => roomItemButtons.has(index));
    if (!placed.length) return;
    const next = (placed.indexOf(selectedItem) + 1) % placed.length;
    arrangingRoom = true;
    selectRoomItem(placed[next]);
  });
  discardButton.addEventListener('click', () => {
    if (group.indexes.length < 2) return;
    const discarded = group.indexes.findLast((index) => !roomItemButtons.has(index));
    if (discarded === undefined) return;

    // 처분한 위치를 비워 둬 다른 가구의 저장된 배치 번호를 유지한다.
    state.items[discarded] = null;
    group.indexes.splice(group.indexes.indexOf(discarded), 1);
    if (selectedItem === discarded) {
      selectedItem = null;
      roomStatus.textContent = '';
    }
    state.growthShards += 1;
    characterStatus.textContent = '중복 가구를 처분해 성장 조각 1개를 얻었어요.';
    saveState();
    refreshRoom();
    refreshCharacter();
    if (discardButton.hidden || discardButton.disabled) {
      (growCharacter.disabled ? arrangeRoomButton : growCharacter).focus();
    }
  });

  item.append(button, placeButton, placedButton, discardButton);
  inventory.append(item);
}

function selectRoomItem(itemIndex) {
  selectedItem = itemIndex;
  selectedInventory = state.items[itemIndex];
  roomStatus.textContent = roomItemButtons.has(itemIndex)
    ? '물건을 끌거나 방 안을 눌러 옮길 수 있어요.'
    : '물건을 놓을 위치를 누르세요.';
  refreshRoom();
}

function clampRoomPosition(value) {
  return Math.min(100, Math.max(0, value));
}

function roomPosition(clientX, clientY) {
  const bounds = room.getBoundingClientRect();
  return {
    x: clampRoomPosition((clientX - bounds.left - room.clientLeft) * 100 / room.clientWidth),
    y: clampRoomPosition((clientY - bounds.top - room.clientTop) * 100 / room.clientHeight)
  };
}

function showRoomItem(button, { x, y, scale }) {
  button.style.setProperty('--room-x', `${x}%`);
  button.style.setProperty('--room-y', `${y}%`);
  button.style.setProperty('--room-scale', scale / 100);
  button.style.setProperty('--room-item-size', `${Math.max(32, 32 * scale / 100)}px`);
}

function createRoomItemButton(placement) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'room-item';
  button.setAttribute('aria-label', state.items[placement.itemIndex]);
  button.append(createItemSprite(state.items[placement.itemIndex]));
  button.addEventListener('click', () => {
    if (arrangingRoom) selectRoomItem(placement.itemIndex);
  });

  let drag = null;
  button.addEventListener('pointerdown', (event) => {
    if (!arrangingRoom || !event.isPrimary || event.button !== 0) return;
    const bounds = button.getBoundingClientRect();
    drag = {
      pointerId: event.pointerId,
      offsetX: event.clientX - (bounds.left + bounds.width / 2),
      offsetY: event.clientY - (bounds.top + bounds.height / 2),
      position: null
    };
    button.setPointerCapture(event.pointerId);
    selectRoomItem(placement.itemIndex);
  });

  button.addEventListener('pointermove', (event) => {
    if (drag?.pointerId !== event.pointerId) return;
    drag.position = roomPosition(event.clientX - drag.offsetX, event.clientY - drag.offsetY);
    showRoomItem(button, { ...drag.position, scale: placement.scale });
  });

  button.addEventListener('pointerup', (event) => {
    if (drag?.pointerId !== event.pointerId) return;
    if (drag.position) {
      Object.assign(placement, drag.position);
      saveState();
    }
    drag = null;
  });

  button.addEventListener('lostpointercapture', () => {
    if (!drag) return;
    drag = null;
    showRoomItem(button, placement);
  });

  button.addEventListener('keydown', (event) => {
    const directions = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    const direction = directions[event.key];
    if (!arrangingRoom || !direction) return;
    event.preventDefault();
    const step = event.shiftKey ? 10 : 2;
    placement.x = clampRoomPosition(placement.x + direction[0] * step);
    placement.y = clampRoomPosition(placement.y + direction[1] * step);
    selectRoomItem(placement.itemIndex);
    saveState();
  });

  return button;
}

function refreshRoom() {
  room.classList.toggle('is-arranging', arrangingRoom);
  arrangeRoomButton.setAttribute('aria-pressed', String(arrangingRoom));
  roomHelp.hidden = !arrangingRoom;
  roomActions.hidden = !arrangingRoom || selectedItem === null;

  state.room.forEach((placement) => {
    const { itemIndex } = placement;
    let button = roomItemButtons.get(itemIndex);
    if (!button) {
      button = createRoomItemButton(placement);
      roomItemButtons.set(itemIndex, button);
      room.append(button);
    }
    button.disabled = !arrangingRoom;
    button.setAttribute('aria-pressed', String(itemIndex === selectedItem));
    showRoomItem(button, placement);
  });

  inventoryGroups.forEach(({ indexes, button, count, placeButton, placedButton, discardButton }, name) => {
    const placed = indexes.filter((index) => roomItemButtons.has(index));
    const available = indexes.length - placed.length;
    const selectedHere = selectedInventory === name;
    button.setAttribute('aria-expanded', String(selectedHere));
    placeButton.hidden = !selectedHere || available === 0;
    button.setAttribute('aria-label', `${name}, 총 ${indexes.length}개, 배치 가능 ${available}개`);
    count.hidden = indexes.length === 1;
    count.textContent = `×${indexes.length}`;
    placedButton.hidden = !selectedHere || placed.length === 0;
    placedButton.textContent = `배치 ${placed.length}개`;
    placedButton.setAttribute('aria-label', `방에 배치한 ${name} ${placed.length}개 중 선택`);
    placedButton.setAttribute('aria-pressed', String(placed.includes(selectedItem)));
    discardButton.hidden = !selectedHere || indexes.length < 2;
    discardButton.disabled = available === 0;
  });

  const placement = state.room.find((item) => item.itemIndex === selectedItem);
  placeRoomCenter.hidden = selectedItem === null || Boolean(placement);
  storeItem.disabled = !placement;
  roomItemScale.disabled = !placement;
  roomItemScale.value = placement?.scale ?? 100;
  roomScaleValue.textContent = `${roomItemScale.value}%`;
}

function placeSelectedItem(position) {
  if (!arrangingRoom || selectedItem === null) return;
  const placement = state.room.find((item) => item.itemIndex === selectedItem);
  if (placement) Object.assign(placement, position);
  else state.room.push({ itemIndex: selectedItem, ...position, scale: 100 });
  saveState();
  refreshRoom();
  roomStatus.textContent = '물건을 배치했어요.';
  roomItemButtons.get(selectedItem).focus({ preventScroll: true });
}

room.addEventListener('click', (event) => {
  if (event.target === room && arrangingRoom) {
    placeSelectedItem(roomPosition(event.clientX, event.clientY));
  }
});

placeRoomCenter.addEventListener('click', () => placeSelectedItem({ x: 50, y: 50 }));

roomItemScale.addEventListener('input', () => {
  const placement = state.room.find((item) => item.itemIndex === selectedItem);
  if (!placement) return;
  placement.scale = Number(roomItemScale.value);
  roomScaleValue.textContent = `${placement.scale}%`;
  showRoomItem(roomItemButtons.get(selectedItem), placement);
});

roomItemScale.addEventListener('change', saveState);

storeItem.addEventListener('click', () => {
  if (!arrangingRoom || selectedItem === null) return;
  const itemIndex = selectedItem;
  const placementIndex = state.room.findIndex((item) => item.itemIndex === itemIndex);
  if (placementIndex === -1) return;
  state.room.splice(placementIndex, 1);
  roomItemButtons.get(itemIndex).remove();
  roomItemButtons.delete(itemIndex);
  selectedItem = null;
  roomStatus.textContent = '물건을 보관함으로 돌려놓았어요.';
  saveState();
  refreshRoom();
  inventoryGroups.get(state.items[itemIndex]).button.focus();
});

taskForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const wasEditing = editingTask;
  expireOverdueTasks();
  if (wasEditing && !editingTask) return;
  const title = titleInput.value.trim();
  if (!title) {
    showTaskFormError('할 일 제목을 입력하세요.', titleInput);
    return;
  }

  const now = new Date();
  const today = dateKey(now);
  if (taskScheduleFields.hidden) {
    if (activeScheduleDate < today) {
      showTaskFormError(pastDateError);
      return;
    }
    showTaskSchedule();
    taskTimeInput.focus();
    return;
  }

  const scheduleError = taskScheduleError(now);
  if (scheduleError) {
    showTaskFormError(scheduleError, taskTimeInput.disabled ? undefined : taskTimeInput);
    return;
  }
  const date = taskDate;
  const { value: time } = taskTimeInput;

  if (editingTask) {
    Object.assign(editingTask, {
      title,
      date,
      time,
      repeating: repeatInput.checked,
      repeatUntil: repeatInput.checked ? repeatUntilInput.value : ''
    });
    taskRows.get(editingTask).updateLabel();
  } else {
    const task = { title, date, time };
    state.tasks.push(task);
    addTaskRow(task);
  }
  saveState();
  refreshStatus();
  resetTaskForm();
  showScheduleDate(date);
});

const characterEditor = document.querySelector('#character-editor');
const characterCanvas = document.querySelector('#character-canvas');
const characterInk = document.querySelector('#character-ink');
let selectedInk = 'k';
const useCustomCharacter = document.querySelector('#use-custom-character');
const editorMessage = document.querySelector('#character-editor-message');
const editorContext = characterCanvas.getContext('2d');
const undoCharacterArt = document.querySelector('#undo-character-art');
const characterPresets = document.querySelector('#character-presets');
const loadCharacterPreset = document.querySelector('#load-character-preset');
const characterPresetName = document.querySelector('#character-preset-name');
const characterUndoHistory = [];
let recordedStroke = false;
let draftPixels;
let cursorX = 0;
let cursorY = 0;
const lassoButton = document.querySelector('#character-lasso');
const deleteCharacterSelection = document.querySelector('#delete-character-selection');
let selection = [];
let selectionArea = [];
let lassoGesture = null;

function setCharacterSelection(pixels, area = pixels) {
  selection = pixels;
  selectionArea = pixels.length ? area : [];
  deleteCharacterSelection.disabled = selection.length === 0;
}

lassoButton.addEventListener('click', () => {
  const enabled = lassoButton.getAttribute('aria-pressed') !== 'true';
  lassoButton.setAttribute('aria-pressed', String(enabled));
  lassoGesture = null;
  setCharacterSelection([]);
  editorMessage.textContent = enabled ? '도트를 둘러싼 뒤 선택한 도트를 끌어 옮기세요.' : '';
  renderCharacterDraft();
});

[
  ['k', '먹색'], ['S', '회색'], ['W', '흰색'], ['w', '크림'],
  ['l', '연살구'], ['s', '살구'], ['t', '모래색'], ['r', '갈색'], ['h', '짙은 갈색'],
  ['P', '분홍'], ['p', '진분홍'], ['e', '산호색'], ['R', '빨강'],
  ['o', '황토색'], ['O', '주황'], ['y', '금색'], ['Y', '노랑'],
  ['c', '연두'], ['G', '민트'], ['g', '초록'], ['f', '짙은 초록'],
  ['a', '청록'], ['B', '하늘'], ['n', '파랑'], ['b', '남색'], ['d', '짙은 남색'],
  ['v', '보라'], ['.', '지우개']
].forEach(([code, label]) => {
  const swatch = document.createElement('button');
  swatch.type = 'button';
  swatch.title = label;
  swatch.setAttribute('aria-label', label);
  swatch.setAttribute('aria-pressed', String(code === selectedInk));
  if (code === '.') swatch.textContent = '×';
  else swatch.style.setProperty('--swatch-color', spriteColors[code]);
  swatch.addEventListener('click', () => {
    characterInk.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed', 'false');
    swatch.setAttribute('aria-pressed', 'true');
    selectedInk = code;
  });
  characterInk.append(swatch);
});

function renderCharacterDraft() {
  editorContext.clearRect(0, 0, characterCanvas.width, characterCanvas.height);
  const offset = lassoGesture?.offset;
  const moving = offset && (offset.x || offset.y);
  const movingPixels = moving ? new Set(selection.map(({ x, y }) => y * 24 + x)) : null;
  draftPixels.forEach((row, y) => row.forEach((code, x) => {
    if (code === '.' || movingPixels?.has(y * 24 + x)) return;
    editorContext.fillStyle = spriteColors[code];
    editorContext.fillRect(x, y, 1, 1);
  }));
  if (moving) {
    selection.forEach(({ x, y }) => {
      editorContext.fillStyle = spriteColors[draftPixels[y][x]];
      editorContext.fillRect(x + offset.x, y + offset.y, 1, 1);
    });
  }
  editorContext.fillStyle = '#8264ff65';
  selectionArea.forEach(({ x, y }) => editorContext.fillRect(x + (offset?.x ?? 0), y + (offset?.y ?? 0), 1, 1));
  if (lassoGesture?.path) {
    traceCharacterLasso(lassoGesture.path);
    editorContext.strokeStyle = '#682cdf';
    editorContext.lineWidth = 0.2;
    editorContext.stroke();
  }
  if (characterCanvas.matches(':focus-visible')) {
    editorContext.strokeStyle = '#8264ff';
    editorContext.lineWidth = 0.25;
    editorContext.strokeRect(cursorX + 0.125, cursorY + 0.125, 0.75, 0.75);
  }
}

function paintCharacterDot() {
  if (draftPixels[cursorY][cursorX] === selectedInk) return;
  if (!recordedStroke) {
    characterUndoHistory.push(draftPixels.map((row) => [...row]));
    recordedStroke = true;
    undoCharacterArt.disabled = false;
  }
  draftPixels[cursorY][cursorX] = selectedInk;
  editorMessage.textContent = '';
  renderCharacterDraft();
}

function characterPointer(event) {
  const bounds = characterCanvas.getBoundingClientRect();
  return {
    x: Math.min(24, Math.max(0, (event.clientX - bounds.left) * 24 / bounds.width)),
    y: Math.min(28, Math.max(0, (event.clientY - bounds.top) * 28 / bounds.height))
  };
}

function paintPointerDot({ x, y }) {
  cursorX = Math.min(23, Math.floor(x));
  cursorY = Math.min(27, Math.floor(y));
  paintCharacterDot();
}

function traceCharacterLasso(path) {
  editorContext.beginPath();
  editorContext.moveTo(path[0].x, path[0].y);
  path.slice(1).forEach(({ x, y }) => editorContext.lineTo(x, y));
}

function changeSelectedDots(offset) {
  characterUndoHistory.push(draftPixels.map((row) => [...row]));
  undoCharacterArt.disabled = false;
  const pixels = selection.map(({ x, y }) => ({ x, y, color: draftPixels[y][x] }));
  pixels.forEach(({ x, y }) => { draftPixels[y][x] = '.'; });
  if (offset) {
    pixels.forEach(({ x, y, color }) => { draftPixels[y + offset.y][x + offset.x] = color; });
  }
  if (offset) {
    const translate = ({ x, y }) => ({ x: x + offset.x, y: y + offset.y });
    setCharacterSelection(pixels.map(translate), selectionArea.map(translate).filter(({ x, y }) =>
      x >= 0 && x < 24 && y >= 0 && y < 28
    ));
  } else setCharacterSelection([]);
  renderCharacterDraft();
}

deleteCharacterSelection.addEventListener('click', () => changeSelectedDots(null));

characterCanvas.addEventListener('pointerdown', (event) => {
  if (event.button !== 0) return;
  recordedStroke = false;
  characterCanvas.setPointerCapture(event.pointerId);
  const point = characterPointer(event);
  if (lassoButton.getAttribute('aria-pressed') !== 'true') {
    paintPointerDot(point);
    return;
  }
  if (selectionArea.some(({ x, y }) => x === Math.floor(point.x) && y === Math.floor(point.y))) {
    lassoGesture = { start: point, offset: { x: 0, y: 0 } };
  } else {
    setCharacterSelection([]);
    lassoGesture = { path: [point] };
  }
  renderCharacterDraft();
});
function updateCharacterGesture(event) {
  if (!characterCanvas.hasPointerCapture(event.pointerId)) return;
  const point = characterPointer(event);
  if (lassoGesture?.path) lassoGesture.path.push(point);
  else if (lassoGesture) {
    const dx = Math.floor(point.x) - Math.floor(lassoGesture.start.x);
    const dy = Math.floor(point.y) - Math.floor(lassoGesture.start.y);
    lassoGesture.offset = {
      x: Math.min(23 - Math.max(...selection.map(({ x }) => x)), Math.max(-Math.min(...selection.map(({ x }) => x)), dx)),
      y: Math.min(27 - Math.max(...selection.map(({ y }) => y)), Math.max(-Math.min(...selection.map(({ y }) => y)), dy))
    };
  } else {
    if (lassoButton.getAttribute('aria-pressed') !== 'true') paintPointerDot(point);
    return;
  }
  renderCharacterDraft();
}

characterCanvas.addEventListener('pointermove', updateCharacterGesture);
characterCanvas.addEventListener('pointerup', (event) => {
  if (!lassoGesture) return;
  updateCharacterGesture(event);
  const { path, offset } = lassoGesture;
  lassoGesture = null;
  if (path) {
    traceCharacterLasso(path);
    editorContext.closePath();
    const area = draftPixels.flatMap((row, y) =>
      row.flatMap((_, x) => editorContext.isPointInPath(x + 0.5, y + 0.5) ? [{ x, y }] : [])
    );
    setCharacterSelection(area.filter(({ x, y }) => draftPixels[y][x] !== '.'), area);
  } else if (offset.x || offset.y) changeSelectedDots(offset);
  renderCharacterDraft();
});
characterCanvas.addEventListener('lostpointercapture', () => {
  lassoGesture = null;
  renderCharacterDraft();
});
characterCanvas.addEventListener('focus', renderCharacterDraft);
characterCanvas.addEventListener('blur', renderCharacterDraft);
characterCanvas.addEventListener('keydown', (event) => {
  const direction = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key];
  if (direction) {
    event.preventDefault();
    cursorX = Math.min(23, Math.max(0, cursorX + direction[0]));
    cursorY = Math.min(27, Math.max(0, cursorY + direction[1]));
    renderCharacterDraft();
  } else if (event.key === 'Delete' && selection.length) {
    event.preventDefault();
    changeSelectedDots(null);
  } else if (event.key === ' ' && lassoButton.getAttribute('aria-pressed') !== 'true') {
    event.preventDefault();
    recordedStroke = false;
    paintCharacterDot();
  }
});

function undoCharacterStroke() {
  if (!characterUndoHistory.length) return;
  draftPixels = characterUndoHistory.pop();
  lassoGesture = null;
  setCharacterSelection([]);
  recordedStroke = false;
  undoCharacterArt.disabled = !characterUndoHistory.length;
  renderCharacterDraft();
}

undoCharacterArt.addEventListener('click', undoCharacterStroke);
characterEditor.addEventListener('keydown', (event) => {
  if (!(event.ctrlKey || event.metaKey) || event.shiftKey || event.key.toLowerCase() !== 'z') return;
  event.preventDefault();
  undoCharacterStroke();
});

useCustomCharacter.checked = state.useCustomCharacter;
useCustomCharacter.disabled = !state.customCharacter;
useCustomCharacter.addEventListener('change', () => {
  state.useCustomCharacter = useCustomCharacter.checked;
  refreshCharacterSprite();
  saveState();
});

let editingCharacterPose = null;
function openCharacterEditor(pose, label) {
  editingCharacterPose = pose;
  document.querySelector('#character-editor-title').textContent = pose ? `${label} 그리기` : '캐릭터 도트 그리기';
  document.querySelector('#save-character-art').textContent = pose ? `${label} 저장` : '저장하고 사용';
  characterEditor.querySelectorAll('[data-character-preset-controls]').forEach((controls) => {
    controls.hidden = Boolean(pose);
  });
  lassoGesture = null;
  setCharacterSelection([]);
  lassoButton.setAttribute('aria-pressed', 'false');
  characterUndoHistory.length = 0;
  undoCharacterArt.disabled = true;
  const art = (pose ? state[pose] : null) ?? state.customCharacter;
  draftPixels = art
    ? art.map((row) => [...row])
    : Array.from({ length: 28 }, () => Array(24).fill('.'));
  editorMessage.textContent = '';
  characterPresetName.value = '';
  refreshCharacterPresets();
  characterEditor.showModal();
  renderCharacterDraft();
}

document.querySelector('#open-character-editor').addEventListener('click', () => openCharacterEditor(null));
document.querySelector('#open-meal-editor').addEventListener('click', () => openCharacterEditor('mealCharacter', '먹는 자세'));
document.querySelector('#open-chat-editor').addEventListener('click', () => openCharacterEditor('chatCharacter', '말하는 자세'));

function currentCharacterArt() {
  if (draftPixels.every((row) => row.every((code) => code === '.'))) {
    editorMessage.textContent = '도트를 한 칸 이상 그려 주세요.';
    return null;
  }
  return draftPixels.map((row) => row.join(''));
}

function refreshCharacterPresets(selected = '') {
  characterPresets.replaceChildren(new Option('저장한 그림 선택', ''));
  state.characterPresets.forEach((preset, index) => characterPresets.add(new Option(preset.name, String(index))));
  characterPresets.value = selected;
  loadCharacterPreset.disabled = !characterPresets.value;
}

characterPresets.addEventListener('change', () => {
  loadCharacterPreset.disabled = !characterPresets.value;
});

loadCharacterPreset.addEventListener('click', () => {
  const preset = state.characterPresets[characterPresets.value];
  if (!preset) return;
  characterUndoHistory.push(draftPixels.map((row) => [...row]));
  undoCharacterArt.disabled = false;
  recordedStroke = false;
  draftPixels = preset.rows.map((row) => [...row]);
  lassoGesture = null;
  setCharacterSelection([]);
  editorMessage.textContent = `‘${preset.name}’을 불러왔어요.`;
  renderCharacterDraft();
});

document.querySelector('#save-character-preset').addEventListener('click', () => {
  const name = characterPresetName.value.trim();
  if (!name || state.characterPresets.some((preset) => preset.name === name)) {
    editorMessage.textContent = name ? '이미 사용 중인 이름이에요.' : '프리셋 이름을 입력하세요.';
    characterPresetName.focus();
    return;
  }
  const rows = currentCharacterArt();
  if (!rows) return;
  state.characterPresets.push({ name, rows });
  saveState();
  refreshCharacterPresets(String(state.characterPresets.length - 1));
  characterPresetName.value = '';
  editorMessage.textContent = `‘${name}’을 프리셋에 저장했어요.`;
});

document.querySelector('#save-character-art').addEventListener('click', () => {
  const rows = currentCharacterArt();
  if (!rows) return;
  if (editingCharacterPose) {
    state[editingCharacterPose] = rows;
    refreshCharacterSprite();
    saveState();
    characterEditor.close();
    return;
  }
  state.customCharacter = rows;
  useCustomCharacter.disabled = false;
  useCustomCharacter.checked = true;
  state.useCustomCharacter = true;
  refreshCharacterSprite();
  saveState();
  characterEditor.close();
});

document.querySelector('#open-draw').addEventListener('click', () => drawDialog.showModal());

drawCoin.style.setProperty('--coin-image', spriteImage(24, 24, coinSprite));
prizes.forEach((name) => {
  const preview = document.createElement('li');
  preview.append(createItemSprite(name), name);
  drawPreviews.append(preview);
});

function refreshDrawWardrobePreviews() {
  drawWardrobePreviews.replaceChildren();
  drawWardrobe.forEach((item) => {
    const preview = document.createElement('li');
    const sprite = document.createElement('span');
    sprite.className = 'character-sprite';
    sprite.setAttribute('aria-hidden', 'true');
    sprite.style.setProperty('--character-image', characterImage({ ...defaultOutfit, [item.slot]: item.id }));
    const label = document.createElement('small');
    const category = wardrobeCategories[item.slot];
    label.textContent = ownsWardrobeItem(item) ? `${category} · 획득함` : category;
    preview.append(sprite, item.name, label);
    drawWardrobePreviews.append(preview);
  });
}

drawButton.addEventListener('click', () => {
  if (state.coins < 1) return;

  const remainingWardrobe = drawWardrobe.filter((item) => !ownsWardrobeItem(item));
  const roll = Math.floor(Math.random() * (prizes.length + remainingWardrobe.length));
  // 뽑기 한 번에 코인 한 개를 사용한다.
  state.coins -= 1;
  if (roll < prizes.length) {
    const prize = prizes[roll];
    state.items.push(prize);
    addInventoryItem(prize, state.items.length - 1);
    drawResult.textContent = `‘${prize}’ 획득! 보관함에 넣었어요.`;
  } else {
    const item = remainingWardrobe[roll - prizes.length];
    state.drawnWardrobe.push(item.id);
    drawResult.textContent = `‘${item.name}’ 획득! 옷장에 넣었어요.`;
    refreshWardrobe();
    refreshDrawWardrobePreviews();
  }
  saveState();
  refreshStatus();
  refreshRoom();
});

state.tasks.forEach(addTaskRow);
expireOverdueTasks();
if (!isWallpaperView) {
  setInterval(expireOverdueTasks, 1000);
  window.addEventListener('focus', expireOverdueTasks);
}
state.items.forEach(addInventoryItem);
refreshStatus();
updateRoomDecor();
refreshRoom();
refreshCharacter();
refreshCharacterWalk();
refreshWardrobe();
refreshDrawWardrobePreviews();
refreshCharacterTitle();
refreshScheduleList();

document.querySelector('#open-live-wallpaper').addEventListener('click', () => {
  if (isLiveEditor) {
    publishWallpaperRoom();
    window.open(`${liveRoomOrigin}/?wallpaper#my-room`, '_blank', 'noopener');
  } else {
    const transfer = encodeURIComponent(JSON.stringify(state));
    window.open(`${liveRoomOrigin}/#transfer=${transfer}`, '_blank', 'noopener');
  }
});

if (isWallpaperView) {
  let version = -1;
  async function syncWallpaperRoom() {
    try {
      const incoming = await (await fetch('/room-state')).json();
      if (incoming.room && incoming.version !== version) {
        const { speechOpen, mealMotionUntil: mealEnd, ...roomSnapshot } = incoming.room;
        roomItemButtons.forEach((button) => button.remove());
        roomItemButtons.clear();
        Object.assign(state, roomSnapshot);
        updateRoomDecor();
        refreshRoom();
        refreshCharacterWalk();
        refreshCharacterSprite();
        refreshCharacterTitle();
        refreshCharacterTaskSpeech();
        setCharacterSpeech(speechOpen === true);
        showMealMotion(mealEnd ?? 0);
        version = incoming.version;
      }
    } catch {
      version = -1;
    }
    setTimeout(syncWallpaperRoom, 400);
  }
  syncWallpaperRoom();
} else {
  publishWallpaperRoom();
}
