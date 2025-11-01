const articles = [
    {
        title: "Exploring the Origins of Coffee in Arabia",
        img: "https://focus.hidubai.com/content/images/2025/03/Picture---2025-03-17T125144.759.jpg",
        date: "November 1, 2023",
        views: 1245,
        comments: 12,
        description: "Discover how coffee first spread across Arabia and became a global phenomenon.",
        link: "single-post.html"
    },
    {
        title: "The Perfect Espresso at Home",
        img: "https://assets.epicurious.com/photos/62741684ef40ea9d3866a0be/3:2/w_4998,h_3332,c_limit/breville-bambino-espresso-maker_HERO_050422_8449_VOG_Badge_final.jpg",
        date: "October 25, 2023",
        views: 876,
        comments: 8,
        description: "Learn step-by-step how to make a rich, creamy espresso without leaving your kitchen.",
        link: "single-post.html"
    },
    {
        title: "Top 5 Latte Art Designs for Beginners",
        img: "https://essencecoffee.ie/wp-content/uploads/2025/08/beginners-guide-to-latte-art-at-home-1024x576.webp",
        date: "October 18, 2023",
        views: 954,
        comments: 5,
        description: "A beginner-friendly guide to creating beautiful latte art patterns at home or in cafés.",
        link: "single-post.html"
    },
    {
        title: "Healthy Summer Smoothies",
        img: "https://www.eatingwell.com/thmb/Q6ZZshsAJU34H4a0PzDvc0PWFFg=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/aloe-smoothie-151265e420ef4daa99ab253d241227e3.jpg",
        date: "October 10, 2023",
        views: 635,
        comments: 2,
        description: "Try these delicious, refreshing, and nutritious smoothies perfect for hot summer days.",
        link: "single-post.html"
    },
    {
        title: "Cappuccino vs. Latte: What’s the Difference?",
        img: "https://eu-central-1-jde.graphassets.com/AiQ00hd1mTUe8afHSH6YFz/output=format:webp/gK2mYXNoQhmSOd8aLR9w",
        date: "October 5, 2023",
        views: 798,
        comments: 7,
        description: "A complete guide to understanding the subtle differences between cappuccino and latte.",
        link: "single-post.html"
    },
    {
        title: "The Best Coffee Shops in Europe",
        img: "https://blog.trip-my-france.com/wp-content/uploads/2021/03/Best-European-Cafes-Cafe-New-York-Budapest-Flickr.jpg",
        date: "September 28, 2023",
        views: 1123,
        comments: 14,
        description: "From Vienna to Paris, explore the most iconic and Instagram-worthy coffee shops in Europe.",
        link: "single-post.html"
    },
    {
        title: "Decaf Coffee: Myths and Facts",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjyUkzY44fRgeDvDhh2OqkA1V2Aqu_iNIciA&s",
        date: "September 22, 2023",
        views: 543,
        comments: 3,
        description: "Separating fact from fiction when it comes to decaf coffee and its health benefits.",
        link: "single-post.html"
    },
    {
        title: "How to Store Coffee Beans Properly",
        img: "https://grandmotherroastery.com/wp-content/uploads/2025/04/Home-Coffee-Bean-Storage-Hacks-img.jpg",
        date: "September 15, 2023",
        views: 689,
        comments: 1,
        description: "Keep your coffee fresh longer with these essential storage tips for beans and grounds.",
        link: "single-post.html"
    },
    {
        title: "The Rise of Cold Brew Coffee",
        img: "https://static.vecteezy.com/system/resources/thumbnails/015/759/897/small/cold-brew-iced-coffee-in-glass-bottles-photo.jpg",
        date: "September 7, 2023",
        views: 832,
        comments: 4,
        description: "Cold brew coffee is everywhere—learn how it’s made and why it’s so popular.",
        link: "single-post.html"
    },
    {
        title: "5 Easy Coffee-Based Desserts",
        img: "https://cdn.shopify.com/s/files/1/0445/3321/9490/files/tasty-homemade-tiramisu-cake_1_480x480.jpg?v=1689916886",
        date: "August 30, 2023",
        views: 478,
        comments: 2,
        description: "Delicious coffee-flavored desserts you can prepare in under 30 minutes.",
        link: "single-post.html"
    },
    {
        title: "Sustainable Coffee Farming Explained",
        img: "https://www.foodbeverage-outlook.com/media/Main-Image-FOB1-1-jpg.webp",
        date: "August 22, 2023",
        views: 915,
        comments: 6,
        description: "Learn about sustainable coffee farming and how it benefits the environment and communities.",
        link: "single-post.html"
    },
    {
        title: "Coffee Trends to Watch in 2024",
        img: "https://etimg.etb2bimg.com/photo/113047605.cms",
        date: "August 15, 2023",
        views: 1024,
        comments: 10,
        description: "Stay ahead of the curve with the latest coffee trends predicted for the upcoming year.",
        link: "single-post.html"
    }
];


// Render articles
const grid = document.getElementById('articleGrid');

articles.forEach(article => {
    const card = document.createElement('article');
    card.className = 'article-card';

    card.innerHTML = `
        <img src="${article.img}" alt="${article.title}">
        <div class="article-content">
            <h3>${article.title}</h3>
            <div class="article-meta">
                <span>📅 ${article.date}</span>
                <span>👁 ${article.views} • 💬 ${article.comments}</span>
            </div>
            <p>${article.description}</p>
            <a href="${article.link}" class="read-more">Read more →</a>
        </div>
    `;
    grid.appendChild(card);
});
