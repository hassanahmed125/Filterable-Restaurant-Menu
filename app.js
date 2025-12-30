const restuarentMenu = [
    {
        title: "Buttermilk Pancakes",
        price: 15.99,
        description: "This is my family’s best pancake recipe — a classic buttermilk base that’s light, tender, and just the right amount of sweet.",
        imgUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT95vdC3UH3O8KBlGuvrdofUDJrqzAU2VBybYjGWcU8Ig&s",
        category: 'Lunch'
    },
    {
        title: "Diner Double",
        price: 13.99,
        description: "vaporware iPhone mumblecore selvage raw denim slow-carb leggings gouchang helvetica man braid jianbing. Marfa thundercats",
        imgUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSO_K8bBYBHWXOuVZxxqmh9duO1VJTiUa3bnw&s",
        category: 'Lunch'
    },
    {
        title: "Godzilla Milkshake",
        price: 300,
        description: "ombucha chillwave fanny pack 3 wolf moon street art photo booth before they sold out organic viral.",
        imgUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkVGNyAEMTOFq9bvsHGxkWSN-Jyh3Zl-Kt1g&s",
        category: 'Shakes'
    },
    {
        title: "Country Delight",
        price: 20.99,
        description: "Shabby chic keffiyeh neutra snackwave  pork belly shoreditch. Prism austin milkshk truffaut",
        imgUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSulmjLNKNMdJ28p1zpbKeD8NgnuDxOhKrCEQ&s",
        category: 'Breakfast'
    },
    {
        title: "Egg Attack Burger",
        price: 22.99,
        description: "franzen began pabst bicycle rights kickstarter pinterest meditation farm to table 90's Pop-up",
        imgUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSvaUIj0vcs6BnZjFQ57tnCuh4XY-3Dg-ncg&s",
        category: 'Breakfast'
    },
    {
        title: "Oreo Dream shake",
        price: 18.00,
        description: "Portland chicharrons ethical edison bulb palo santo craft beer chia heirloom iPhone everyday",
        imgUrl: "data:image/jpeg;base64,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",
        category: 'Shakes'
    }
]

const btnArr = [
    'All',
    'Breakfast',
    'Lunch',
    'Shakes'
]

const myBtnArrayForBody = btnArr.map(function (btn){
   return `<button onclick="menu('${btn}')">${btn}</button>`
})

document.querySelector('#btns').innerHTML = myBtnArrayForBody.join('')

menu()

function menu(category){
     const myMenuHtmlForBody = restuarentMenu.filter(function(menu) {
        if(category && category.toLowerCase() != 'all') {
            return menu.category.toLowerCase() == category.toLowerCase()
        } else{
            return true
        }
      }).map(function (menu) {
     const myMenuHTML = `<div id="foodItem">
             <div class="imgDiv">
                <img src="${menu.imgUrl}">
             </div>
             <div class="titleDescription">
                <div class="titlePrice">
                    <h2>${menu.title}</h2>
                    <p>$15.99</p> 
                </div>
                 <p>${menu.description}</p>
             </div>
         </div>`

         return myMenuHTML
})
document.querySelector('#foodItems').innerHTML = myMenuHtmlForBody.join('')
}
