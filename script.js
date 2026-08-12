// =========================
// DATA
// =========================

let habits = JSON.parse(localStorage.getItem("habitQuestHabits")) || [];

let player = JSON.parse(localStorage.getItem("habitQuestPlayer")) || {
    xp: 0,
    level: 1
};

let selectedCategory = "all";
let editingHabitId = null;


// =========================
// DOM ELEMENTS
// =========================

const habitList = document.getElementById("habitList");
const emptyState = document.getElementById("emptyState");
const habitCount = document.getElementById("habitCount");

const levelElement = document.getElementById("level");
const heroLevel = document.getElementById("heroLevel");
const xpText = document.getElementById("xpText");
const xpBar = document.getElementById("xpBar");

const modal = document.getElementById("habitModal");
const modalTitle = document.getElementById("modalTitle");

const habitForm = document.getElementById("habitForm");
const habitName = document.getElementById("habitName");
const habitCategory = document.getElementById("habitCategory");
const habitXP = document.getElementById("habitXP");

const addHabitBtn = document.getElementById("addHabitBtn");
const emptyAddBtn = document.getElementById("emptyAddBtn");
const closeModal = document.getElementById("closeModal");
const cancelBtn = document.getElementById("cancelBtn");

const filterButtons = document.querySelectorAll(".filter-btn");


// =========================
// LOCAL STORAGE
// =========================

function saveData() {
    localStorage.setItem(
        "habitQuestHabits",
        JSON.stringify(habits)
    );

    localStorage.setItem(
        "habitQuestPlayer",
        JSON.stringify(player)
    );
}


// =========================
// XP SYSTEM
// =========================

const XP_PER_LEVEL = 100;

function addXP(amount) {

    player.xp += amount;

    while (player.xp >= XP_PER_LEVEL) {
        player.xp -= XP_PER_LEVEL;
        player.level++;
    }

    saveData();
    updatePlayerUI();
}


function removeXP(amount) {

    player.xp -= amount;

    if (player.xp < 0) {
        player.xp = 0;
    }

    saveData();
    updatePlayerUI();
}


function updatePlayerUI() {

    levelElement.textContent = player.level;
    heroLevel.textContent = player.level;

    xpText.textContent =
        `${player.xp} / ${XP_PER_LEVEL}`;

    const percentage =
        (player.xp / XP_PER_LEVEL) * 100;

    xpBar.style.width = `${percentage}%`;
}


// =========================
// DATE FUNCTIONS
// =========================

function getToday() {
    return new Date().toISOString().split("T")[0];
}


function getYesterday() {

    const date = new Date();

    date.setDate(date.getDate() - 1);

    return date.toISOString().split("T")[0];
}


// =========================
// STREAK SYSTEM
// =========================

function updateStreak(habit) {

    const today = getToday();
    const yesterday = getYesterday();

    if (habit.lastCompleted === yesterday) {
        habit.streak++;
    } else if (habit.lastCompleted !== today) {
        habit.streak = 1;
    }

    habit.lastCompleted = today;
}


// =========================
// COMPLETE HABIT
// =========================

function completeHabit(id) {

    const habit = habits.find(
        item => item.id === id
    );

    if (!habit) {
        return;
    }

    const today = getToday();

    // Prevent completing the same habit
    // multiple times in one day.
    if (habit.completedDate === today) {
        return;
    }

    updateStreak(habit);

    habit.completedDate = today;

    addXP(Number(habit.xp));

    saveData();

    renderHabits();
}


// =========================
// UN-COMPLETE HABIT
// =========================

function undoHabit(id) {

    const habit = habits.find(
        item => item.id === id
    );

    if (!habit) {
        return;
    }

    const today = getToday();

    if (habit.completedDate !== today) {
        return;
    }

    removeXP(Number(habit.xp));

    habit.completedDate = null;

    saveData();

    renderHabits();
}


// =========================
// CREATE HABIT
// =========================

function createHabit(event) {

    event.preventDefault();

    const name = habitName.value.trim();
    const category = habitCategory.value;
    const xp = Number(habitXP.value);

    if (!name) {
        return;
    }

    const newHabit = {
        id: Date.now(),
        name: name,
        category: category,
        xp: xp,
        streak: 0,
        lastCompleted: null,
        completedDate: null
    };

    habits.push(newHabit);

    saveData();

    closeHabitModal();

    renderHabits();
}


// =========================
// EDIT HABIT
// =========================

function editHabit(id) {

    const habit = habits.find(
        item => item.id === id
    );

    if (!habit) {
        return;
    }

    editingHabitId = id;

    modalTitle.textContent = "Edit Habit";

    habitName.value = habit.name;
    habitCategory.value = habit.category;
    habitXP.value = habit.xp;

    modal.classList.remove("hidden");
}


// =========================
// UPDATE HABIT
// =========================

function updateHabit(event) {

    event.preventDefault();

    if (editingHabitId === null) {
        createHabit(event);
        return;
    }

    const habit = habits.find(
        item => item.id === editingHabitId
    );

    if (!habit) {
        return;
    }

    habit.name = habitName.value.trim();
    habit.category = habitCategory.value;
    habit.xp = Number(habitXP.value);

    saveData();

    closeHabitModal();

    renderHabits();
}


// =========================
// DELETE HABIT
// =========================

function deleteHabit(id) {

    const habit = habits.find(
        item => item.id === id
    );

    if (!habit) {
        return;
    }

    const today = getToday();

    // If the habit was completed today,
    // remove its XP before deleting it.
    if (habit.completedDate === today) {
        removeXP(Number(habit.xp));
    }

    habits = habits.filter(
        item => item.id !== id
    );

    saveData();

    renderHabits();
}


// =========================
// MODAL
// =========================

function openHabitModal() {

    editingHabitId = null;

    modalTitle.textContent = "Create Habit";

    habitForm.reset();

    modal.classList.remove("hidden");
}


function closeHabitModal() {

    modal.classList.add("hidden");

    editingHabitId = null;

    habitForm.reset();
}


// =========================
// RENDER HABITS
// =========================

function renderHabits() {

    habitList.innerHTML = "";

    const today = getToday();

    let filteredHabits = habits;

    if (selectedCategory !== "all") {

        filteredHabits = habits.filter(
            habit =>
                habit.category === selectedCategory
        );
    }

    habitCount.textContent =
        `${habits.length} ${habits.length === 1 ? "habit" : "habits"}`;

    if (filteredHabits.length === 0) {

        emptyState.classList.remove("hidden");

        if (habits.length > 0) {
            emptyState.querySelector("h3").textContent =
                "No quests in this category";

            emptyState.querySelector("p").textContent =
                "Try selecting another category.";
        } else {
            emptyState.querySelector("h3").textContent =
                "No quests yet";

            emptyState.querySelector("p").textContent =
                "Create your first habit and start your adventure.";
        }

        return;
    }

    emptyState.classList.add("hidden");

    filteredHabits.forEach(habit => {

        const isCompleted =
            habit.completedDate === today;

        const card = document.createElement("article");

        card.className =
            `habit-card ${isCompleted ? "completed" : ""}`;

        card.innerHTML = `
            <button
                class="habit-check"
                aria-label="Complete ${escapeHTML(habit.name)}"
                data-action="complete"
                data-id="${habit.id}"
            >
                ${isCompleted ? "✓" : ""}
            </button>

            <div class="habit-info">

                <h3>${escapeHTML(habit.name)}</h3>

                <div class="habit-meta">

                    <span class="category">
                        ${escapeHTML(habit.category)}
                    </span>

                    <span class="xp-reward">
                        +${habit.xp} XP
                    </span>

                    <span class="streak">
                        🔥 ${habit.streak} day
                        ${habit.streak === 1 ? "" : "s"}
                    </span>

                </div>

            </div>

            <div class="habit-actions">

                <button
                    class="edit-btn"
                    data-action="edit"
                    data-id="${habit.id}"
                >
                    Edit
                </button>

                <button
                    class="delete-btn"
                    data-action="delete"
                    data-id="${habit.id}"
                >
                    Delete
                </button>

            </div>
        `;

        habitList.appendChild(card);
    });
}


// =========================
// SECURITY HELPER
// =========================

function escapeHTML(value) {

    const div = document.createElement("div");

    div.textContent = value;

    return div.innerHTML;
}


// =========================
// HABIT CLICK HANDLING
// =========================

function handleHabitClick(event) {

    const button =
        event.target.closest("button");

    if (!button) {
        return;
    }

    const id = Number(button.dataset.id);
    const action = button.dataset.action;

    if (action === "complete") {

        const habit = habits.find(
            item => item.id === id
        );

        if (!habit) {
            return;
        }

        if (habit.completedDate === getToday()) {
            undoHabit(id);
        } else {
            completeHabit(id);
        }
    }

    if (action === "edit") {
        editHabit(id);
    }

    if (action === "delete") {
        deleteHabit(id);
    }
}


// =========================
// CATEGORY FILTER
// =========================

function filterHabits(event) {

    selectedCategory =
        event.currentTarget.dataset.category;

    filterButtons.forEach(button => {
        button.classList.remove("active");
    });

    event.currentTarget.classList.add("active");

    renderHabits();
}


// =========================
// EVENT LISTENERS
// =========================

addHabitBtn.addEventListener(
    "click",
    openHabitModal
);

emptyAddBtn.addEventListener(
    "click",
    openHabitModal
);

closeModal.addEventListener(
    "click",
    closeHabitModal
);

cancelBtn.addEventListener(
    "click",
    closeHabitModal
);

habitForm.addEventListener(
    "submit",
    updateHabit
);

habitList.addEventListener(
    "click",
    handleHabitClick
);

filterButtons.forEach(button => {

    button.addEventListener(
        "click",
        filterHabits
    );
});


// Close modal by clicking outside it

modal.addEventListener("click", event => {

    if (event.target === modal) {
        closeHabitModal();
    }
});


// =========================
// INITIALIZE APP
// =========================

updatePlayerUI();
renderHabits();