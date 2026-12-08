export function createButton() {
    const btn = document.createElement('button');
    btn.textContent = 'Удали меня';
    btn.addEventListener('click', function () {
        this.remove();
    });
    document.body.appendChild(btn);
}

export function createArrList(arr) {
    const ul = document.createElement('ul');
    arr.forEach(text => {
        const li = document.createElement('li');
        li.textContent = text;
        li.addEventListener('mouseover', function () {
            this.title = this.textContent;
        });
        ul.appendChild(li);
    });
    document.body.appendChild(ul);
}

export function createLink() {
    const a = document.createElement('a');
    a.href = 'https://tensor.ru/';
    a.textContent = 'tensor';

    a.addEventListener('click', function (e) {
        if (!this.hasClicked) {
            e.preventDefault();
            this.textContent += ' ' + this.getAttribute('href');
            this.hasClicked = true;
        }
    });

    document.body.appendChild(a);
}

export function createList() {
    const ul = document.createElement('ul');
    const initialLi = document.createElement('li');
    initialLi.textContent = 'Пункт';
    ul.appendChild(initialLi);

    const btn = document.createElement('button');
    btn.textContent = 'Добавить пункт';

    ul.addEventListener('click', function (e) {
        if (e.target.tagName === 'LI') {
            e.target.textContent += '!';
        }
    });

    btn.addEventListener('click', function () {
        const li = document.createElement('li');
        li.textContent = 'Пункт';
        ul.appendChild(li);
    });

    document.body.appendChild(ul);
    document.body.appendChild(btn);
}