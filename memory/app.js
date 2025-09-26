document.addEventListener('DOMContentLoaded', () => {
  const cardArray = [
    {
      name: '薯条',
      img: 'images/fries.png'
    },
    {
      name: '汉堡',
      img: 'images/cheeseburger.png'
    },
    {
      name: '热狗',
      img: 'images/hotdog.png'
    },
    {
      name: '冰淇淋',
      img: 'images/ice-cream.png'
    },
    {
      name: '奶昔',
      img: 'images/milkshake.png'
    },
    {
      name: '披萨',
      img: 'images/pizza.png'
    },
    {
      name: '薯条',
      img: 'images/fries.png'
    },
    {
      name: '汉堡',
      img: 'images/cheeseburger.png'
    },
    {
      name: '热狗',
      img: 'images/hotdog.png'
    },
    {
      name: '冰淇淋',
      img: 'images/ice-cream.png'
    },
    {
      name: '奶昔',
      img: 'images/milkshake.png'
    },
    {
      name: '披萨',
      img: 'images/pizza.png'
    }
  ]

  cardArray.sort(() => 0.5 - Math.random())
  const grid = document.querySelector('#grid')
  const resultDisplay = document.querySelector('#result')
  let cardsChosen = []
  let cardsChosenId = []
  let cardsWon = []
  function createBoard() {
    for (let i = 0; i < cardArray.length; i++) {
      const card = document.createElement('img')
      card.setAttribute('src', 'images/blank.png')
      card.setAttribute('data-id', i)
      card.addEventListener('click', flipCard)
      grid.appendChild(card)
    }
  }
  function checkForMatch() {
    const cards = document.querySelectorAll('img')
    const optionOneId = cardsChosenId[0]
    const optionTwoId = cardsChosenId[1]
    
    if(optionOneId == optionTwoId) {
      cards[optionOneId].setAttribute('src', 'images/blank.png')
      cards[optionTwoId].setAttribute('src', 'images/blank.png')
      alert('相同图片')
    }
    else if (cardsChosen[0] === cardsChosen[1]) {
      alert('你找到了一对')
      cards[optionOneId].setAttribute('src', 'images/white.png')
      cards[optionTwoId].setAttribute('src', 'images/white.png')
      cards[optionOneId].removeEventListener('click', flipCard)
      cards[optionTwoId].removeEventListener('click', flipCard)
      cardsWon.push(cardsChosen)
    } else {
      cards[optionOneId].setAttribute('src', 'images/blank.png')
      cards[optionTwoId].setAttribute('src', 'images/blank.png')
      alert('请继续尝试')
    }
    cardsChosen = []
    cardsChosenId = []
    resultDisplay.textContent = cardsWon.length
    if  (cardsWon.length === cardArray.length/2) {
      resultDisplay.textContent = '恭喜，已全部匹配'
    }
  }

  function flipCard() {
    let cardId = this.getAttribute('data-id')
    cardsChosen.push(cardArray[cardId].name)
    cardsChosenId.push(cardId)
    this.setAttribute('src', cardArray[cardId].img)
    if (cardsChosen.length ===2) {
      setTimeout(checkForMatch, 500)
    }
  }

  createBoard()
})