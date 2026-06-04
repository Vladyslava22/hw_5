// – створити функцію, яка обчислює та повертає площу прямокутника зі сторонами а і б
const rectangleArea = (a,b) => a * b;
console.log(rectangleArea(5,10));

// – створити функцію, яка обчислює та повертає площу кола з радіусом r
const circleArea = (r) => Math.PI * r * r;
console.log(circleArea(4));

// – створити функцію, яка обчислює та повертає площу циліндру висотою h, та радіусом r
 const cylinderArea = (h,r) => 2 * Math.PI * r * (h+r);
 console.log(cylinderArea(10, 3));

 // – створити функцію, яка приймає масив та виводить кожен його елемент
const showArray = (arr) => {
    for (const item of arr) {
        console.log(item);
    }
};
showArray([1,2,3,4]);

// – створити функцію, яка створює параграф з текстом. Текст задати через аргумент
const createParagraph = (text) => {
    document.write(`<p>${text}</p>`);
}
createParagraph ("Hello");

// – створити функцію, яка створює ul з трьома елементами li. Текст li задати через аргумент всім однаковий
const createList = (text) => {
    document.write(`
<ul>
<li>${text}</li>
<li>${text}</li>
<li>${text}</li>
</ul>
`);
};
createList("hello");

// – створити функцію, яка створює ul з трьома елементами li. Текст li задати через аргумент всім однаковий. Кількість li визначається другим аргументом, який є числовим (тут використовувати цикл)
//
const createListCount = (text, count) => {
    document.write(`<ul>`);

    for (let i = 0; i < count; i++) {
        document.write(`<li>${text}</li>`);
    }

    document.write(`</ul>`);
}
createListCount('JS',5);

// – створити функцію, яка приймає масив примітивних елементів (числа,стрінги,булеві), та будує для них список
const buildList = (arr) => {
    document.write(`<ul>`)

    for (const item of arr) {
       document.write(`<li>${item}</li>`);
    }
    document.write(`</ul>`)
};
buildList([1, 'hello', true, 25]);

// – створити функцію, яка приймає масив об’єктів з наступними полями id,name,age , та виводить їх в документ. Для кожного об’єкту окремий блок.
const showUsers = (users) => {
    for (const user of users) {
        document.write(`
        <div>
        <p>ID: ${user.id}</p>
        <p>Name: ${user.name}</p>
        <p>Age: ${user.age}</p>
</div>
<hr>
        `);
    }
};
showUsers([
    { id: 1, name: 'Anna', age: 20},
    { id: 2, name: 'Oleg', age: 25},
    { id: 3, name: 'Max', age: 30}
]);

// – створити функцію, яка повертає найменше число з масиву
const minNumber = (arr) => {
    let min = arr[0];

    for (const num of arr) {
        if (num < min) {
            min = num;
        }
    }
    return min;
};
console.log(minNumber([5, 2, 9, 1, 7,]));

// – створити функцію sum(arr), яка приймає масив чисел, сумує значення елементів масиву та повертає його. Приклад sum([1,2,10]) //->13
const sum = (arr) => {
    let result = 0;

    for (const num of arr) {
        result += num;
    }
    return result;
};
console.log(sum([1, 2, 10]));

// – створити функцію swap(arr,index1,index2). Функція міняє місцями значення у відповідних індексах
const swap  = (arr,index1, index2) => {
    let temp = arr[index1];
    arr[index1] = arr[index2];
    arr[index2] = temp;
    return arr;
};
console.log(swap([11, 22, 33, 44]));

// – Написати функцію обміну валюти exchange(sumUAH,currencyValues,exchangeCurrency)
//
// Приклад exchange(10000,[{currency:’USD’,value:40},{currency:’EUR’,value:42}],’USD’) // => 250
const exchange = (sumUAH, currencyValues, exchangeCurrency) => {

    for (const item of currencyValues) {
        if (item.currency === exchangeCurrency) {
            return sumUAH / item.value;
        }
    }
};
console.log(
    exchange(
        10000,
        [
            { currency: 'USD', value: 40 },
            { currency: 'EUR', value: 42 }
        ],
        'USD'
    )
);
