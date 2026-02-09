document.addEventListener('DOMContentLoaded', () => {
    const memoInput = document.getElementById('memo-input');
    const addBtn = document.getElementById('add-btn');
    const memoList = document.getElementById('memo-list');

    // Load memos from local storage
    let memos = JSON.parse(localStorage.getItem('memos')) || [];

    function saveMemos() {
        localStorage.setItem('memos', JSON.stringify(memos));
    }

    function renderMemos() {
        memoList.innerHTML = '';
        memos.forEach((memo, index) => {
            const memoCard = document.createElement('div');
            memoCard.className = 'memo-card';
            
            const memoContent = document.createElement('div');
            memoContent.className = 'memo-content';
            memoContent.textContent = memo;

            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'delete-btn';
            deleteBtn.innerHTML = '&times;';
            deleteBtn.ariaLabel = 'Delete memo';
            deleteBtn.onclick = () => deleteMemo(index);

            memoCard.appendChild(memoContent);
            memoCard.appendChild(deleteBtn);
            memoList.appendChild(memoCard);
        });
    }

    function addMemo() {
        const text = memoInput.value.trim();
        if (text) {
            memos.unshift(text); // Add new memo to the beginning
            saveMemos();
            renderMemos();
            memoInput.value = '';
        }
    }

    function deleteMemo(index) {
        memos.splice(index, 1);
        saveMemos();
        renderMemos();
    }

    addBtn.addEventListener('click', addMemo);

    // Allow adding memo with Ctrl+Enter
    memoInput.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.key === 'Enter') {
            addMemo();
        }
    });

    // Initial render
    renderMemos();
});
