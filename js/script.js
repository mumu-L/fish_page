/* ========================================================
   鱼类品种展示平台 - JavaScript
   ======================================================== */

// ===== 状态 =====
let fishSpecies = [];
let currentCategory = '全部';

// ===== DOM 引用 =====
const grid = document.getElementById('speciesGrid');
const filterBar = document.getElementById('filterBar');
const modal = document.getElementById('speciesModal');
const overlay = document.getElementById('modalOverlay');
const modalBody = document.getElementById('modalBody');
const closeBtn = document.getElementById('modalClose');

// ===== 从 JSON 加载数据 =====
async function loadSpecies() {
    try {
        const res = await fetch('data/species.json');
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        fishSpecies = await res.json();
        init();
    } catch (err) {
        console.error('加载品种数据失败:', err);
        grid.innerHTML = '<p style="text-align:center;color:red;padding:40px;">数据加载失败，请稍后重试。</p>';
    }
}

// ===== 初始化 =====
function init() {
    renderFilters();
    renderCards();
}

// ===== 提取分类列表 =====
function getCategories() {
    const cats = fishSpecies.map(f => f.category);
    return ['全部', ...new Set(cats)];
}

// ===== 渲染分类筛选按钮 =====
function renderFilters() {
    const categories = getCategories();
    filterBar.innerHTML = categories.map(cat => `
        <button class="filter-btn${cat === currentCategory ? ' active' : ''}" data-category="${cat}">${cat}</button>
    `).join('');
}

// ===== 渲染卡片（按当前分类过滤） =====
function renderCards() {
    const filtered = currentCategory === '全部'
        ? fishSpecies
        : fishSpecies.filter(f => f.category === currentCategory);

    if (filtered.length === 0) {
        grid.innerHTML = '<p style="text-align:center;color:#999;padding:40px;">暂无可展示的品种。</p>';
        return;
    }

    grid.innerHTML = filtered.map(fish => `
        <div class="species-card" data-id="${fish.id}">
            <div class="card-img-wrap">
                <img src="${fish.image}" alt="${fish.name}" loading="lazy">
            </div>
            <div class="card-body">
                <h3 class="card-name">${fish.name}</h3>
                <p class="card-desc">${fish.desc}</p>
            </div>
        </div>
    `).join('');
}

// ===== 切换分类 =====
function switchCategory(category) {
    if (category === currentCategory) return;
    currentCategory = category;
    renderFilters();
    renderCards();
}

// ===== 打开 Modal =====
function openModal(fish) {
    modalBody.innerHTML = `
        <img class="modal-img" src="${fish.image}" alt="${fish.name}">
        <div class="modal-info">
            <h2>${fish.name}</h2>
            <div class="detail-row">
                <span class="detail-label">分类</span>
                <span class="detail-value">${fish.category}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">来源</span>
                <span class="detail-value">${fish.origin}</span>
            </div>
            <div class="detail-desc">${fish.desc}</div>
        </div>
    `;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// ===== 关闭 Modal =====
function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// ===== 事件绑定 =====

// 分类按钮点击（事件委托）
filterBar.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (btn) switchCategory(btn.dataset.category);
});

// 卡片点击（事件委托）
grid.addEventListener('click', (e) => {
    const card = e.target.closest('.species-card');
    if (!card) return;
    const id = parseInt(card.dataset.id, 10);
    const fish = fishSpecies.find(f => f.id === id);
    if (fish) openModal(fish);
});

// 关闭按钮
closeBtn.addEventListener('click', closeModal);

// 点击遮罩关闭
overlay.addEventListener('click', closeModal);

// ESC 键关闭
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
    }
});

// ===== 导航栏高亮（修复版：使用 getBoundingClientRect） =====
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id], footer[id]');

function updateActiveNav() {
    console.log('11111111')
    let currentId = '';
    const threshold = 150; // 元素顶部距视口顶部 150px 以内即认为进入该区域

    sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= threshold) {
            currentId = section.id;
        }
    });

    navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });
window.addEventListener('load', updateActiveNav);
window.addEventListener('resize', updateActiveNav);

// ===== 启动 =====
document.addEventListener('DOMContentLoaded', loadSpecies);
