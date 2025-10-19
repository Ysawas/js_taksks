// Task 3: طباعة الأرقام الزوجية من 1 إلى 30
document.write("<h3>الأرقام الزوجية من 1 إلى 30:</h3>");

for (let i = 1; i <= 30; i++) {
  if (i % 2 === 0) {
    document.write(i + " ");
  }
}
