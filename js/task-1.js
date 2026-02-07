const friends = ['Mango', 'Poly', 'Kiwi', 'Ajax'];

let string = '';

for (let i = 0; i <= friends.length - 1; i++) {
    string += friends[i];

    if (i < friends.length - 1) {
        string += ',';
    }
}
console.log(string);

const string1 = friends.join(',');
console.log(string1);
