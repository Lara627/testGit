document.addEventListener('DOMContentLoaded', () => {
    const blocks = document.querySelectorAll('pre');
    
    blocks.forEach(block => {
        const button = document.createElement('button');
        button.innerText = 'Copier';
        button.className = 'copy-btn';
        
        block.style.position = 'relative';
        block.appendChild(button);
        
        button.addEventListener('click', () => {
            const code = block.querySelector('code').innerText;
            navigator.clipboard.writeText(code).then(() => {
                button.innerText = 'Copié !';
                button.classList.add('copied');
                setTimeout(() => {
                    button.innerText = 'Copier';
                    button.classList.remove('copied');
                }, 2000);
            });
        });
    });
});
