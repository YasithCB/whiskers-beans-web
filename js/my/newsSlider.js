// newsSlider.js
import { coffeeArticles } from '../data/coffeeArticles';

export function initNewsSlider(sliderId) {
    const newsSlider = document.getElementById(sliderId);

    function displayNews(articles) {
        newsSlider.innerHTML = "";
        articles.forEach(article => {
            const newsItem = document.createElement("div");
            newsItem.className = "news-item";
            newsItem.innerHTML = `
        <img src="${article.urlToImage}" alt="${article.title}">
        <h5>${article.title}</h5>
        <p>${article.description}</p>
        <a href="${article.url}" target="_blank">Read More</a>
      `;
            newsSlider.appendChild(newsItem);
        });
    }

    displayNews(coffeeArticles);
}
