let products = [
    {
        title: "Banan",
        price: 170,
        weight: 3,
        color: "yellow",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRt5NHKXzub-a7O8CSKA5m7KMi6JVtrjOAJDg&s"
    },
    {
        title: "Strawberry",
        price: 270,
        weight: 1,
        color: "red",
        image: "https://buybc.gov.bc.ca/app/uploads/sites/386/2024/03/Strawberries_115562145.png"
    },
    {
        title: "Apple",
        price: 120,
        weight: 2,
        color: "green",
        image: "https://upload.wikimedia.org/wikipedia/commons/1/15/Red_Apple.jpg"
    },
    {
        title: "Orange",
        price: 210,
        weight: 2,
        color: "orange",
        image: "https://upload.wikimedia.org/wikipedia/commons/c/c4/Orange-Fruit-Pieces.jpg"
    },
    {
        title: "Watermelon",
        price: 500,
        weight: 7,
        color: "green",
        image: "https://snaped.fns.usda.gov/sites/default/files/styles/crop_ratio_7_5/public/seasonal-produce/2018-05/watermelon.jpg.webp?itok=4TjwcpU9"
    },
    {
        title: "Kiwi",
        price: 340,
        weight: 1,
        color: "brown",
        image: "https://upload.wikimedia.org/wikipedia/commons/d/d3/Kiwi_aka.jpg"
    },
    {
        title: "Tomato",
        price: 150,
        weight: 2,
        color: "red",
        image: "https://upload.wikimedia.org/wikipedia/commons/8/89/Tomato_je.jpg"
    },
    {
        title: "Potato",
        price: 90,
        weight: 5,
        color: "brown",
        image: "https://upload.wikimedia.org/wikipedia/commons/a/ab/Patates.jpg"
    },
    {
        title: "Mango",
        price: 430,
        weight: 1,
        color: "yellow",
        image: "https://upload.wikimedia.org/wikipedia/commons/9/90/Hapus_Mango.jpg"
    },
    {
        title: "Milk",
        price: 110,
        weight: 1,
        color: "white",
        image: "https://upload.wikimedia.org/wikipedia/commons/0/0e/Milk_glass.jpg"
    },
    {
        title: "Bread",
        price: 50,
        weight: 1,
        color: "brown",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrvAhYz2DOfuLk4oOqYZPkWqPUABiu8cWaNA&s"
    },
    {
        title: "Cheese",
        price: 350,
        weight: 1,
        color: "yellow",
        image: "https://voca-land.sgp1.cdn.digitaloceanspaces.com/43844/1651569103865/4e902888364142c807a89c0d2d2e2eee640b7666875681bff68351f2ae9c307f.jpg"
    },
    {
        title: "Pizza",
        price: 800,
        weight: 2,
        color: "orange",
        image: "https://upload.wikimedia.org/wikipedia/commons/d/d3/Supreme_pizza.jpg"
    },
    {
        title: "Burger",
        price: 450,
        weight: 1,
        color: "brown",
        image: "https://upload.wikimedia.org/wikipedia/commons/4/4d/Cheeseburger.jpg"
    },
    {
        title: "Cola",
        price: 95,
        weight: 1,
        color: "black",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHQKxL7IQsZ3tthbzioGqmlMDQdJ1Iv8kzWw&s"
    }
]

let cont = document.querySelector(".cont")

products.forEach((product) => {
    cont.innerHTML += `
    <div class="card">
    <img style="width:170px;" src="${product.image}">
    <span>Название: ${product.title}</span>
    <span>Цена: ${product.price} сом</span>
    <span>Вес: ${product.weight} kg</span>
    <span>Цвет: ${product.color}</span>
    </div>
`
})