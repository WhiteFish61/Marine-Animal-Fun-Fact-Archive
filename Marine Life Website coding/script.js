    // 初始化注释内容
    document.querySelectorAll('.grid-item').forEach(item => {
      const noteText = item.getAttribute('data-note');
      const noteElement = item.querySelector('.note-text');
      if (noteElement && noteText) {
        noteElement.textContent = noteText;
      }

      // 点击切换注释显示
      item.addEventListener('click', () => {
        item.classList.toggle('active');
      });
    });