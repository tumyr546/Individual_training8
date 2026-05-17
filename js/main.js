const games = [
  "Starfield",
  "Baldur's Gate 3",
  "Cyberpunk 2077: Phantom Liberty",
  "Hogwarts Legacy",
  "Alan Wake 2",
  "Spider-Man 2",
  "Diablo IV",
  "Final Fantasy XVI",
  "Resident Evil 4 Remake",
  "The Legend of Zelda: Tears of the Kingdom"
];

// 1) Перевірка наявності гри "Need for speed 2015"
const hasTargetGame = games.includes("Need for speed 2015");

// 2) Об'єднання всіх ігор в один рядок із розділювачем "—#—"
const gameList = games.join("—#—");
console.log("Список ігор:", gameList);

// 3) Пошук індексу гри "Spider-Man 2"
const spiderManIndex = games.indexOf("Spider-Man 2");
console.log("Індекс гри 'Spider-Man 2':", spiderManIndex);
