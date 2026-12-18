const test = require('node:test');
const assert = require('node:assert');
const { Book, EBook } = require('./script');

test('Класс Book: инициализация и методы', () => {
    const book = new Book('1984', 'Джордж Оруэлл');
    
    assert.strictEqual(book.title, '1984', 'Название должно совпадать');
    assert.strictEqual(book.author, 'Джордж Оруэлл', 'Автор должен совпадать');
    assert.strictEqual(book.getInfo(), 'Название: 1984, Автор: Джордж Оруэлл', 'getInfo возвращает корректную строку');
    
    book.changeTitle('Скотный двор');
    assert.strictEqual(book.title, 'Скотный двор', 'changeTitle изменяет название');
});

test('Класс EBook: наследование и методы', () => {
    const ebook = new EBook('Чистый код', 'Роберт Мартин', 'pdf');
    
    assert.strictEqual(ebook.title, 'Чистый код', 'Название наследуется');
    assert.strictEqual(ebook.author, 'Роберт Мартин', 'Автор наследуется');
    assert.strictEqual(ebook.format, 'pdf', 'Формат установлен корректно');
    assert.strictEqual(ebook.getFileName(), 'Чистый код.pdf', 'getFileName возвращает имя с расширением');
    assert.ok(ebook instanceof Book, 'EBook должен быть экземпляром Book');
});