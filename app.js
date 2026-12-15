const taskForm = document.querySelector('#task-form');
const titleInput = document.querySelector('#task-title');
const taskScheduleFields = document.querySelector('#task-schedule-fields');
const taskDateLabel = document.querySelector('#task-date-label');
const taskTimeInput = document.querySelector('#task-time');
const repeatInput = document.querySelector('#task-repeat');
const repeatUntilField = document.querySelector('#repeat-until-field');
const repeatUntilInput = document.querySelector('#task-repeat-until');
const saveTaskButton = document.querySelector('#save-task');
const taskEditOptions = document.querySelector('#task-edit-options');
const taskPriority = document.querySelector('#task-priority');
const cancelTaskEdit = document.querySelector('#cancel-task-edit');
const taskList = document.querySelector('#task-list');
const emptyMessage = document.querySelector('#empty-message');
const coinCount = document.querySelector('#coin-count');
const drawButton = document.querySelector('#draw-button');
const drawResult = document.querySelector('#draw-result');
const drawPreviews = document.querySelector('#draw-previews');
const drawWardrobePreviews = document.querySelector('#draw-wardrobe-previews');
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
const characterWalk = document.querySelector('#character-walk');
const wardrobeSelects = [...document.querySelectorAll('[data-wardrobe-slot]')];
const characterLevel = document.querySelector('#character-level');
const characterGrowth = document.querySelector('#character-growth');
const characterProgress = document.querySelector('#character-progress');
const characterShards = document.querySelector('#character-shards');
const growCharacter = document.querySelector('#grow-character');
const characterStatus = document.querySelector('#character-status');
const completedCount = document.querySelector('#completed-count');
const currentTitle = document.querySelector('#current-title');
const taskReward = document.querySelector('#task-reward');
const achievementProgress = document.querySelector('#achievement-progress');
const achievementList = document.querySelector('#achievement-list');
const scheduleDay = document.querySelector('#schedule-day');
const scheduleList = document.querySelector('#schedule-list');
const scheduleEmpty = document.querySelector('#schedule-empty');
const weekRange = document.querySelector('#week-range');
const weekDays = document.querySelector('#week-days');
const weekTimes = document.querySelector('#week-times');
const navigationLinks = [...document.querySelectorAll('.navigation a')];
const views = [...document.querySelectorAll('[data-view]')];

const storageKey = 'study-planner';
const taskPriorities = new Map([
  ['high', { label: '높음', rank: 0 }],
  ['normal', { label: '보통', rank: 1 }],
  ['low', { label: '낮음', rank: 2 }]
]);
const taskRows = new Map();
const itemSprites = {
  '작은 화분': [
    '.kk..kk.', 'kggkkggk', 'kggggggk', '.kkggkk.', 'kkkkkkkk', '.koyyok.', '.kooyok.', '..kkkk..'
  ],
  '책상 조명': [
    '..kkkk..', '.kyyyyk.', '.kyyook.', 'kyyooook', 'kkkkkkkk', '...kk...', '...kk...', '.kkkkkk.'
  ],
  '벽시계': [
    '..kkkk..', '.kwwwwk.', 'kwwkwwwk', 'kwwkwwwk', 'kwwkkwwk', 'kwwwwwwk', '.kwwwwk.', '..kkkk..'
  ],
  '쿠션': [
    '.kkkkkk.', 'kppppppk', 'kpwwpppk', 'kppppppk', 'kppovppk', 'kvvvvppk', '.kkkkkk.', '........'
  ],
  '책장': [
    'kkkkkkkk', 'kgkykppk', 'kgkykppk', 'kkkkkkkk', 'kyypkgkk', 'kyypkgkk', 'kkkkkkkk', 'k......k'
  ],
  '러그': [
    '........', '.kkkkkk.', 'kpkypkpk', 'kppyyppk', 'kppyyppk', 'kpkypkpk', '.kkkkkk.', '........'
  ]
};
const spriteColors = { k: '#302a43', g: '#53a98d', o: '#ce7753', y: '#f3c45f', w: '#fff4d5', p: '#c878a1', v: '#8b4f85' };
const prizes = Object.keys(itemSprites);
function pixelShadows(rows) {
  // 도안의 한 칸을 4px 정사각형으로 그린다.
  const pixels = rows.flatMap((row, y) =>
    Array.from(row).flatMap((color, x) => spriteColors[color] ? [`${x * 4}px ${y * 4}px ${spriteColors[color]}`] : [])
  );
  return pixels.join(', ');
}

const spriteShadows = new Map(prizes.map((name) => [name, pixelShadows(itemSprites[name])]));
const characterBase = [
  '............', '............', '....kkkk....', '...koooook..',
  '..kooooook..', '..kowwwwok..', '..kwwwwwwk..', '..kwwwwwwk..',
  '...kkkkkk...', '............', '............', '............',
  '...kk..kk...', '..kkk..kkk..'
];
const defaultOutfit = { hat: 'no-hat', face: 'smile', clothes: 'work-shirt' };
const wardrobeItems = [
  { id: 'no-hat', slot: 'hat', name: '모자 없음', y: 0, rows: [] },
  { id: 'smile', slot: 'face', name: '기본 미소', y: 6, rows: ['..kwkwwkwk..', '..kwwowwwk..'] },
  { id: 'work-shirt', slot: 'clothes', name: '기본 작업복', y: 9, rows: ['..kggyyggk..', '..kwggggwk..', '...kggggk...'] },
  { id: 'trail-vest', slot: 'clothes', name: '탐험 조끼', y: 9, rows: ['..koyyyook..', '..kwoyyowk..', '...kooyok...'] },
  { id: 'star-armor', slot: 'clothes', name: '별빛 갑옷', y: 9, rows: ['..kvpyypvk..', '..kpyyypwk..', '...kvyyvk...'] },
  { id: 'leaf-cap', slot: 'hat', name: '새싹 모자', draw: true, y: 0, rows: ['......kgk...', '.....kggk...', '....kggk....', '...kkkkkk...'] },
  { id: 'sun-hat', slot: 'hat', name: '햇살 모자', draw: true, y: 0, rows: ['....kkkk....', '...kyyyyk...', '..kyowoyyk..', '.kkkkkkkkkk.'] },
  { id: 'wink', slot: 'face', name: '윙크', draw: true, y: 6, rows: ['..kwkwwwwk..', '..kwwkkwwk..'] },
  { id: 'surprise', slot: 'face', name: '깜짝 표정', draw: true, y: 6, rows: ['..kwkwwkwk..', '..kwwkkwwk..'] },
  { id: 'violet-knit', slot: 'clothes', name: '보라 니트', draw: true, y: 9, rows: ['..kvppppvk..', '..kwvpvpwk..', '...kvvvvk...'] },
  { id: 'mint-cape', slot: 'clothes', name: '민트 망토', draw: true, y: 9, rows: ['..kggyyggk..', '.kggwggwggk.', '.kggggggggk.'] }
];
const wardrobeById = new Map(wardrobeItems.map((item) => [item.id, item]));
const drawWardrobe = wardrobeItems.filter((item) => item.draw);
const wardrobeCategories = { hat: '모자', face: '표정', clothes: '옷' };
const characterStages = [
  { experience: 0, name: '새싹' },
  { experience: 3, name: '탐험가', reward: 'trail-vest' },
  { experience: 8, name: '별빛 기사', reward: 'star-armor' }
];
const achievements = [
  { count: 1, title: '첫걸음' },
  { count: 5, title: '작은 습관' },
  { count: 10, title: '꾸준한 실천가' },
  { count: 25, title: '할 일 해결사' },
  { count: 50, title: '꾸준함의 달인' }
];
const state = {
  tasks: [],
  coins: 0,
  items: [],
  room: [],
  roomWallpaper: roomWallpaper.value,
  roomFloor: roomFloor.value,
  completedCount: 0,
  characterExperience: 0,
  growthShards: 0,
  characterWalking: true,
  outfit: { ...defaultOutfit },
  drawnWardrobe: []
};
let selectedItem = null;
let arrangingRoom = false;
let editingTask = null;
let taskDate = null;
const roomItemButtons = new Map();
const inventoryGroups = new Map();

try {
  // 이전 데이터에 방 배치가 없으면 빈 방으로 시작한다.
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (saved) {
    state.tasks = saved.tasks;
    state.coins = saved.coins;
    state.items = saved.items;
    // 이전 데이터는 남은 코인과 뽑은 물건을 합쳐 완료 횟수를 복원한다.
    state.completedCount = saved.completedCount ?? (state.coins + state.items.length);
    state.characterExperience = saved.characterExperience ?? 0;
    state.growthShards = saved.growthShards ?? 0;
    state.characterWalking = saved.characterWalking !== false;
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
    storageMessage.hidden = true;
  } catch {
    storageMessage.hidden = false;
  }
}

function refreshStatus() {
  emptyMessage.hidden = state.tasks.length > 0;
  inventoryEmpty.hidden = inventoryGroups.size > 0;
  coinCount.textContent = `${state.coins}개`;
  drawButton.disabled = state.coins < 1;
}

function refreshAchievements() {
  // 누적 완료 횟수가 기준에 도달한 칭호만 공개한다.
  const earned = achievements.filter(({ count }) => state.completedCount >= count);
  const latest = earned.at(-1);
  const next = achievements[earned.length];
  completedCount.textContent = `${state.completedCount}개`;
  currentTitle.textContent = latest ? `최근 획득 칭호 · ${latest.title}` : '아직 획득한 칭호가 없어요.';
  achievementProgress.textContent = next
    ? `칭호 ${earned.length}/${achievements.length}개 획득 · 다음 칭호까지 ${next.count - state.completedCount}개`
    : '모든 칭호를 획득했어요.';

  achievementList.replaceChildren();
  achievements.forEach(({ count, title }) => {
    const unlocked = state.completedCount >= count;
    const row = document.createElement('li');
    row.classList.toggle('is-earned', unlocked);
    const name = document.createElement('strong');
    name.textContent = unlocked ? title : '잠긴 칭호';
    const condition = document.createElement('span');
    condition.textContent = `할 일 ${count}개 완료`;
    row.append(name, condition);
    achievementList.append(row);
  });
}

function showView(moveFocus = false) {
  const activeLink = navigationLinks.find((link) => link.hash === window.location.hash) ?? navigationLinks[0];
  const viewName = activeLink.hash.slice(1);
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
  updateRepeatField();
  taskEditOptions.hidden = true;
  taskScheduleFields.hidden = true;
  taskScheduleFields.disabled = true;
  saveTaskButton.textContent = '추가';
  cancelTaskEdit.hidden = true;
  titleInput.focus();
}

cancelTaskEdit.addEventListener('click', resetTaskForm);

function setTaskDate(date) {
  taskDate = date;
  taskDateLabel.textContent = date;
}

function showTaskSchedule(task) {
  setTaskDate(task?.date ?? activeScheduleDate);
  taskTimeInput.value = task?.time ?? '';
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
  refreshScheduleList();
}

function refreshWeek() {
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
    if (date === todayDate) button.setAttribute('aria-current', 'date');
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
document.querySelector('#current-week').addEventListener('click', () => showScheduleDate(todayDate));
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

function priorityFor(task) {
  return taskPriorities.get(task.priority) ?? taskPriorities.get('normal');
}

function sortTaskRows() {
  const sortedTasks = [...state.tasks].sort((first, second) => priorityFor(first).rank - priorityFor(second).rank);
  sortedTasks.forEach((task) => taskList.append(taskRows.get(task).row));
}

function editTask(task, focusField = titleInput) {
  editingTask = task;
  titleInput.value = task.title;
  repeatInput.checked = Boolean(task.repeating);
  repeatUntilInput.value = task.repeatUntil ?? '';
  updateRepeatField();
  taskPriority.value = taskPriorities.has(task.priority) ? task.priority : 'normal';
  taskEditOptions.hidden = false;
  showTaskSchedule(task);
  focusField.focus();
  if (focusField === titleInput) titleInput.select();
}

function addTaskRow(task) {
  const row = document.createElement('li');
  row.className = 'task';

  const label = document.createElement('div');
  label.className = 'task-title';
  const priorityBadge = document.createElement('span');
  priorityBadge.className = 'task-priority-badge';
  const repeatBadge = document.createElement('span');
  repeatBadge.className = 'task-repeat-badge';
  const title = document.createElement('span');
  label.append(priorityBadge, repeatBadge, title);

  function updateLabel() {
    title.textContent = task.title;
    priorityBadge.textContent = `우선순위 ${priorityFor(task).label}`;
    priorityBadge.dataset.priority = task.priority ?? 'normal';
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
    const index = state.tasks.indexOf(task);
    if (index === -1) return;

    state.tasks.splice(index, 1);
    taskRows.delete(task);
    row.remove();
    if (completed) {
      // 목록에 있던 할 일을 완료할 때만 코인 한 개를 지급한다.
      state.coins += 1;
      state.completedCount += 1;
      const unlocked = achievements.find(({ count }) => count === state.completedCount);
      taskReward.textContent = unlocked
        ? `코인 1개와 새 칭호 ‘${unlocked.title}’을 획득했어요!`
        : '할 일을 완료해서 코인 1개를 받았어요.';
      refreshAchievements();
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
  roomStatus.textContent = '';
  refreshRoom();
});

function createItemSprite(name) {
  const icon = document.createElement('span');
  icon.className = 'item-sprite';
  icon.setAttribute('aria-hidden', 'true');
  icon.style.setProperty('--item-pixels', spriteShadows.get(name) ?? 'none');
  return icon;
}

function characterStageIndex() {
  return characterStages.findLastIndex((stage) => state.characterExperience >= stage.experience);
}

function characterPixels(outfit) {
  const rows = [...characterBase];
  Object.keys(defaultOutfit).forEach((slot) => {
    const item = wardrobeById.get(outfit[slot]);
    item.rows.forEach((row, index) => { rows[item.y + index] = row; });
  });
  return pixelShadows(rows);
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
  roomCharacter.style.setProperty('--character-pixels', characterPixels(state.outfit));
}

wardrobeSelects.forEach((select) => {
  select.addEventListener('change', () => {
    const item = wardrobeById.get(select.value);
    if (!item || item.slot !== select.dataset.wardrobeSlot || !ownsWardrobeItem(item)) return;
    state.outfit[item.slot] = item.id;
    roomCharacter.style.setProperty('--character-pixels', characterPixels(state.outfit));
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

growCharacter.addEventListener('click', () => {
  if (growCharacter.disabled) return;
  const before = characterStageIndex();
  state.growthShards -= 1;
  state.characterExperience += 1;
  const after = characterStageIndex();
  if (after > before) {
    const reward = wardrobeById.get(characterStages[after].reward);
    characterStatus.textContent = `레벨 ${after + 1}! 옷장에 ‘${reward.name}’이 추가됐어요.`;
    refreshWardrobe();
  } else {
    characterStatus.textContent = '경험치 1을 얻었어요.';
  }
  saveState();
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
  placedButton.type = 'button';
  placedButton.className = 'inventory-placed';
  const discardButton = document.createElement('button');
  discardButton.type = 'button';
  discardButton.className = 'inventory-discard';
  discardButton.textContent = '1개 처분';
  discardButton.setAttribute('aria-label', `보관 중인 중복 ${name} 1개 처분`);
  const group = { indexes: [itemIndex], button, count, placedButton, discardButton };
  inventoryGroups.set(name, group);

  button.addEventListener('click', () => {
    if (!arrangingRoom) return;
    const available = group.indexes.find((index) => !roomItemButtons.has(index));
    if (available !== undefined) selectRoomItem(available);
  });
  placedButton.addEventListener('click', () => {
    if (!arrangingRoom) return;
    const placed = group.indexes.filter((index) => roomItemButtons.has(index));
    if (!placed.length) return;
    const next = (placed.indexOf(selectedItem) + 1) % placed.length;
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

  item.append(button, placedButton, discardButton);
  inventory.append(item);
}

function selectRoomItem(itemIndex) {
  selectedItem = itemIndex;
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
  roomActions.hidden = !arrangingRoom;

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

  inventoryGroups.forEach(({ indexes, button, count, placedButton, discardButton }, name) => {
    const placed = indexes.filter((index) => roomItemButtons.has(index));
    const available = indexes.length - placed.length;
    const selectedHere = indexes.includes(selectedItem);
    button.disabled = !arrangingRoom || available === 0;
    button.setAttribute('aria-pressed', String(selectedHere && !placed.includes(selectedItem)));
    button.setAttribute('aria-label', `${name}, 총 ${indexes.length}개, 배치 가능 ${available}개`);
    count.hidden = indexes.length === 1;
    count.textContent = `×${indexes.length}`;
    placedButton.hidden = placed.length === 0;
    placedButton.disabled = !arrangingRoom;
    placedButton.textContent = `배치 ${placed.length}개`;
    placedButton.setAttribute('aria-label', `방에 배치한 ${name} ${placed.length}개 중 선택`);
    placedButton.setAttribute('aria-pressed', String(placed.includes(selectedItem)));
    discardButton.hidden = indexes.length < 2;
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
  if (taskScheduleFields.hidden) {
    showTaskSchedule();
    taskTimeInput.focus();
    return;
  }
  const date = taskDate;
  const { value: time } = taskTimeInput;
  if (!date || !time) return;

  if (editingTask) {
    Object.assign(editingTask, {
      title: titleInput.value,
      date,
      time,
      priority: taskPriority.value,
      repeating: repeatInput.checked,
      repeatUntil: repeatInput.checked ? repeatUntilInput.value : ''
    });
    taskRows.get(editingTask).updateLabel();
  } else {
    const task = { title: titleInput.value, priority: 'normal', date, time };
    state.tasks.push(task);
    addTaskRow(task);
  }
  sortTaskRows();
  saveState();
  refreshStatus();
  resetTaskForm();
  showScheduleDate(date);
});

document.querySelector('#open-draw').addEventListener('click', () => drawDialog.showModal());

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
    sprite.style.setProperty('--character-pixels', characterPixels({ ...defaultOutfit, [item.slot]: item.id }));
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
sortTaskRows();
state.items.forEach(addInventoryItem);
refreshStatus();
updateRoomDecor();
refreshRoom();
refreshCharacter();
refreshCharacterWalk();
refreshWardrobe();
refreshDrawWardrobePreviews();
refreshAchievements();
refreshScheduleList();
