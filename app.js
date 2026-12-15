const taskForm = document.querySelector('#task-form');
const titleInput = document.querySelector('#task-title');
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
const completedCount = document.querySelector('#completed-count');
const currentTitle = document.querySelector('#current-title');
const taskReward = document.querySelector('#task-reward');
const achievementProgress = document.querySelector('#achievement-progress');
const achievementList = document.querySelector('#achievement-list');
const scheduleDate = document.querySelector('#schedule-date');
const scheduleDay = document.querySelector('#schedule-day');
const scheduleForm = document.querySelector('#schedule-form');
const scheduleTask = document.querySelector('#schedule-task');
const scheduleTime = document.querySelector('#schedule-time');
const scheduleSave = document.querySelector('#schedule-save');
const scheduleList = document.querySelector('#schedule-list');
const scheduleEmpty = document.querySelector('#schedule-empty');
const scheduleStatus = document.querySelector('#schedule-status');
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
const spriteShadows = new Map(prizes.map((name) => {
  // 도안의 한 칸을 4px 정사각형으로 그린다.
  const pixels = itemSprites[name].flatMap((row, y) =>
    Array.from(row).flatMap((color, x) => spriteColors[color] ? [`${x * 4}px ${y * 4}px ${spriteColors[color]}`] : [])
  );
  return [name, pixels.join(', ')];
}));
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
  completedCount: 0
};
let selectedItem = null;
let arrangingRoom = false;
let editingTask = null;
let selectedScheduleTask = null;
const roomItemButtons = new Map();
const inventoryButtons = [];

try {
  // 이전 데이터에 방 배치가 없으면 빈 방으로 시작한다.
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (saved) {
    state.tasks = saved.tasks;
    state.coins = saved.coins;
    state.items = saved.items;
    // 이전 데이터는 남은 코인과 뽑은 물건을 합쳐 완료 횟수를 복원한다.
    state.completedCount = saved.completedCount ?? (state.coins + state.items.length);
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
    // 할 일, 보상, 방 배치와 꾸미기 설정을 한 번에 저장한다.
    localStorage.setItem(storageKey, JSON.stringify(state));
    storageMessage.hidden = true;
  } catch {
    storageMessage.hidden = false;
  }
}

function refreshStatus() {
  emptyMessage.hidden = state.tasks.length > 0;
  inventoryEmpty.hidden = state.items.length > 0;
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
  taskForm.reset();
  updateRepeatField();
  taskEditOptions.hidden = true;
  saveTaskButton.textContent = '추가';
  cancelTaskEdit.hidden = true;
  titleInput.focus();
}

cancelTaskEdit.addEventListener('click', resetTaskForm);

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
scheduleDate.value = todayDate;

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
  scheduleDate.value = date;
  scheduleStatus.textContent = '';
  refreshScheduleList();
}

function refreshWeek() {
  const activeDate = scheduleDate.value || todayDate;
  const weekday = new Date(`${activeDate}T12:00:00`).getDay();
  const monday = offsetDate(activeDate, -((weekday + 6) % 7));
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
    button.setAttribute('aria-pressed', String(date === scheduleDate.value));
    if (date === todayDate) button.setAttribute('aria-current', 'date');
    button.addEventListener('click', () => {
      showScheduleDate(date);
      scheduleDate.focus();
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
        button.addEventListener('click', () => selectScheduleTask(task));
        cell.append(button);
      });
      row.append(cell);
    });
    weekTimes.append(row);
  });
}

document.querySelector('#previous-week').addEventListener('click', () => {
  showScheduleDate(offsetDate(scheduleDate.value || todayDate, -7));
});
document.querySelector('#current-week').addEventListener('click', () => showScheduleDate(todayDate));
document.querySelector('#next-week').addEventListener('click', () => {
  showScheduleDate(offsetDate(scheduleDate.value || todayDate, 7));
});

function refreshScheduleList() {
  refreshWeek();
  const date = scheduleDate.value;
  scheduleDay.textContent = date ? `${date} 일정` : '날짜를 선택하세요';
  scheduleSave.disabled = !date || !selectedScheduleTask;
  const dailyTasks = state.tasks
    .filter((task) => task.date === date && task.time)
    .sort((first, second) => first.time.localeCompare(second.time));

  scheduleEmpty.hidden = !date || dailyTasks.length > 0;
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
    change.addEventListener('click', () => selectScheduleTask(task));
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.textContent = '일정 해제';
    remove.addEventListener('click', () => {
      delete task.date;
      delete task.time;
      if (selectedScheduleTask === task) {
        selectedScheduleTask = null;
        scheduleTime.value = '';
      }
      saveState();
      refreshSchedule();
      scheduleStatus.textContent = `‘${task.title}’을 일정에서 뺐어요.`;
      scheduleTask.focus();
    });
    row.append(time, entry, change, remove);
    scheduleList.append(row);
  });
}

function refreshSchedule() {
  const placeholder = document.createElement('option');
  placeholder.value = '';
  placeholder.textContent = '할 일을 선택하세요';
  scheduleTask.replaceChildren(placeholder);
  state.tasks.forEach((task, index) => {
    const option = document.createElement('option');
    option.value = String(index);
    option.textContent = task.title;
    scheduleTask.append(option);
  });
  scheduleTask.value = selectedScheduleTask ? String(state.tasks.indexOf(selectedScheduleTask)) : '';
  scheduleTask.disabled = state.tasks.length === 0;
  refreshScheduleList();
}

function selectScheduleTask(task) {
  selectedScheduleTask = task;
  scheduleDate.value = task.date ?? (scheduleDate.value || todayDate);
  scheduleTime.value = task.time ?? '';
  scheduleStatus.textContent = '';
  refreshSchedule();
  scheduleTime.focus();
}

scheduleDate.addEventListener('change', () => {
  scheduleStatus.textContent = '';
  refreshScheduleList();
});

scheduleTask.addEventListener('change', () => {
  selectedScheduleTask = state.tasks[scheduleTask.value] ?? null;
  scheduleTime.value = selectedScheduleTask?.time ?? '';
  scheduleStatus.textContent = '';
  scheduleSave.disabled = !scheduleDate.value || !selectedScheduleTask;
});

scheduleForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!selectedScheduleTask || !scheduleDate.value || !scheduleTime.value) return;
  selectedScheduleTask.date = scheduleDate.value;
  selectedScheduleTask.time = scheduleTime.value;
  saveState();
  refreshScheduleList();
  scheduleStatus.textContent = `‘${selectedScheduleTask.title}’을 ${scheduleDate.value} ${scheduleTime.value}에 저장했어요.`;
});

function priorityFor(task) {
  return taskPriorities.get(task.priority) ?? taskPriorities.get('normal');
}

function sortTaskRows() {
  const sortedTasks = [...state.tasks].sort((first, second) => priorityFor(first).rank - priorityFor(second).rank);
  sortedTasks.forEach((task) => taskList.append(taskRows.get(task)));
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

  const scheduleButton = document.createElement('button');
  scheduleButton.type = 'button';
  scheduleButton.textContent = '일정 잡기';
  scheduleButton.addEventListener('click', () => selectScheduleTask(task));

  const editButton = document.createElement('button');
  editButton.type = 'button';
  editButton.textContent = '수정';
  editButton.addEventListener('click', () => {
    editingTask = { task, updateLabel };
    titleInput.value = task.title;
    repeatInput.checked = Boolean(task.repeating);
    repeatUntilInput.value = task.repeatUntil ?? '';
    updateRepeatField();
    taskPriority.value = taskPriorities.has(task.priority) ? task.priority : 'normal';
    taskEditOptions.hidden = false;
    saveTaskButton.textContent = '저장';
    cancelTaskEdit.hidden = false;
    titleInput.focus();
    titleInput.select();
  });

  const deleteButton = document.createElement('button');
  deleteButton.type = 'button';
  deleteButton.textContent = '삭제';

  function removeTask(completed) {
    const index = state.tasks.indexOf(task);
    if (index === -1) return;

    state.tasks.splice(index, 1);
    taskRows.delete(task);
    row.remove();
    if (selectedScheduleTask === task) {
      selectedScheduleTask = null;
      scheduleTime.value = '';
      scheduleStatus.textContent = '';
    }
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
    refreshSchedule();
    if (editingTask?.task === task) resetTaskForm();
    else if (!editingTask) titleInput.focus();
  }

  completeButton.addEventListener('click', () => removeTask(true));
  deleteButton.addEventListener('click', () => removeTask(false));

  row.append(label, completeButton, editButton, deleteButton, scheduleButton);
  taskRows.set(task, row);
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

function addInventoryItem(name) {
  const itemIndex = inventoryButtons.length;
  const item = document.createElement('li');
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = name;
  button.setAttribute('aria-pressed', 'false');
  button.addEventListener('click', () => {
    if (!arrangingRoom) return;
    selectRoomItem(itemIndex);
  });
  inventoryButtons.push(button);
  item.append(button);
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
  const icon = document.createElement('span');
  icon.className = 'room-icon';
  icon.setAttribute('aria-hidden', 'true');
  icon.style.setProperty('--item-pixels', spriteShadows.get(state.items[placement.itemIndex]) ?? 'none');
  button.append(icon);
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

  inventoryButtons.forEach((button, itemIndex) => {
    const inRoom = roomItemButtons.has(itemIndex);
    button.disabled = !arrangingRoom;
    button.textContent = inRoom ? `${state.items[itemIndex]} · 배치됨` : state.items[itemIndex];
    button.setAttribute('aria-pressed', String(itemIndex === selectedItem));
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
  inventoryButtons[itemIndex].focus();
});

taskForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (editingTask) {
    Object.assign(editingTask.task, {
      title: titleInput.value,
      priority: taskPriority.value,
      repeating: repeatInput.checked,
      repeatUntil: repeatInput.checked ? repeatUntilInput.value : ''
    });
    editingTask.updateLabel();
  } else {
    const task = { title: titleInput.value, priority: 'normal' };
    state.tasks.push(task);
    addTaskRow(task);
  }
  sortTaskRows();
  saveState();
  refreshStatus();
  resetTaskForm();
  refreshSchedule();
});

document.querySelector('#open-draw').addEventListener('click', () => drawDialog.showModal());

drawButton.addEventListener('click', () => {
  if (state.coins < 1) return;

  const prize = prizes[Math.floor(Math.random() * prizes.length)];
  // 뽑기 한 번에 코인 한 개를 사용한다.
  state.coins -= 1;
  state.items.push(prize);
  addInventoryItem(prize);
  drawResult.textContent = `‘${prize}’ 획득! 보관함에 넣었어요.`;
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
refreshAchievements();
refreshSchedule();
