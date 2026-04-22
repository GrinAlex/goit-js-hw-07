const categories = document.querySelector('ul#categories');
console.log(`Number of categories: ${categories.children.length}`);

for (const item of categories.children) {
  const categoryName = item.querySelector('h2').textContent;
  const categoryElems = item.querySelectorAll('ul li').length;
  console.log(`Category: ${categoryName}`);
  console.log(`Elements: ${categoryElems}`);
}
