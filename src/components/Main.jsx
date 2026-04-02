import { useEffect, useState, useRef } from "react"
import bg from "../assets/1.png"

/* 🌠 ЗВЕЗДЫ */
function StarRain() {
  useEffect(() => {
    const create = () => {
      const s = document.createElement("div")
      s.className = "star"
      s.style.left = Math.random() * window.innerWidth + "px"
      s.style.animationDuration = 2 + Math.random() * 3 + "s"
      document.body.appendChild(s)
      setTimeout(() => s.remove(), 4000)
    }
    const i = setInterval(create, 120)
    return () => clearInterval(i)
  }, [])
  return null
}

/* NAVBAR */
function Navbar({ toggleCart, count, loginAdmin }) {
  return (
    <nav className="nav glass">
      <h2>📚 BookStore</h2>

      <div className="navBtns">
        <button className="cartBtn" onClick={toggleCart}>
          🛒 {count}
        </button>
        <button onClick={loginAdmin}>⚙️</button>
      </div>
    </nav>
  )
}

/* CARD */
function BookCard({ book, addToCart, toggleLike, liked, flyToCart, playSound }) {
  return (
    <div className="card glass">
      <img
        src={book.image}
        onError={(e) => {
          e.target.src =
            "https://upload.wikimedia.org/wikipedia/commons/6/65/No-Image-Placeholder.svg"
        }}
      />

      <div className="cardTop">
        <h3>{book.title}</h3>
        <span onClick={() => toggleLike(book)}>
          {liked ? "❤️" : "🤍"}
        </span>
      </div>

      <p>{book.price}</p>

      <button
        onClick={(e) => {
          playSound()
          addToCart(book)
          flyToCart(e)
        }}
      >
        Сатын алуу
      </button>
    </div>
  )
}

/* MAIN */
function Main() {
  const [books, setBooks] = useState([
    {
      id: 1,
      title: "Саманчынын жолу",
      price: "$10",
      image:
        "https://upload.wikimedia.org/wikipedia/ru/3/3d/%D0%A1%D0%B0%D0%BC%D0%B0%D0%BD%D1%87%D1%8B%D0%BD%D1%8B%D0%BD_%D0%B6%D0%BE%D0%BB%D1%83.jpg",
      sold: 0,
    },
    {
      id: 2,
      title: "Ак кеме",
      price: "$20",
      image:
        "https://bookhouse.kg/media/galleryphoto/2019/9/c7761f15-1144-4f64-929e-472450a1cd72.jpg",
      sold: 0,
    },
    {
      id: 3,
      title: "Кылым карытар бир күн",
      price: "$15",
      image:
        "https://cdn.eksmo.ru/v2/.../cover1__w820.jpg",
      sold: 0,
    },
  ])

  const [cart, setCart] = useState([])
  const [likes, setLikes] = useState([])
  const [search, setSearch] = useState("")
  const [showCart, setShowCart] = useState(false)
  const [showAdmin, setShowAdmin] = useState(false)
  const [isAdmin, setIsAdmin] = useState(false)

  const soundRef = useRef(null)

  useEffect(() => {
    soundRef.current = new Audio(
      "https://www.soundjay.com/buttons/sounds/button-16.mp3"
    )
  }, [])

  const playSound = () => {
    if (!soundRef.current) return
    soundRef.current.currentTime = 0
    soundRef.current.play()
  }

  /* 🔐 ADMIN */
  const loginAdmin = () => {
    const pass = prompt("Введите пароль")
    if (pass === "1234") {
      setIsAdmin(true)
      setShowAdmin(true)
    } else {
      alert("❌ Неверный пароль")
    }
  }

  /* 💥 АНИМАЦИЯ */
  const flyToCart = (e) => {
    const cartBtn = document.querySelector(".cartBtn")
    const card = e.target.closest(".card")
    if (!card) return

    const img = card.querySelector("img")
    if (!img || !cartBtn) return

    const clone = img.cloneNode(true)
    const rect = img.getBoundingClientRect()
    const cartRect = cartBtn.getBoundingClientRect()

    clone.style.position = "fixed"
    clone.style.left = rect.left + "px"
    clone.style.top = rect.top + "px"
    clone.style.width = rect.width + "px"
    clone.style.zIndex = 999

    document.body.appendChild(clone)

    clone.animate(
      [
        { left: rect.left + "px", top: rect.top + "px", opacity: 1 },
        {
          left: cartRect.left + "px",
          top: cartRect.top + "px",
          width: "20px",
          opacity: 0,
        },
      ],
      {
        duration: 600,
        easing: "ease-in-out",
      }
    )

    setTimeout(() => clone.remove(), 600)
  }

  /* ❤️ LIKE */
  const toggleLike = (book) => {
    const exist = likes.find((b) => b.id === book.id)
    if (exist) {
      setLikes(likes.filter((b) => b.id !== book.id))
    } else {
      setLikes([...likes, book])
    }
  }

  /* 🛒 CART */
  const addToCart = (book) => {
    const exist = cart.find((i) => i.id === book.id)

    if (exist) {
      setCart(
        cart.map((i) =>
          i.id === book.id ? { ...i, qty: i.qty + 1 } : i
        )
      )
    } else {
      setCart([...cart, { ...book, qty: 1 }])
    }

    setBooks(
      books.map((b) =>
        b.id === book.id ? { ...b, sold: b.sold + 1 } : b
      )
    )
  }

  const increase = (id) => {
    setCart(
      cart.map((i) =>
        i.id === id ? { ...i, qty: i.qty + 1 } : i
      )
    )
  }

  const decrease = (id) => {
    setCart(
      cart
        .map((i) =>
          i.id === id ? { ...i, qty: i.qty - 1 } : i
        )
        .filter((i) => i.qty > 0)
    )
  }

  const remove = (id) => {
    setCart(cart.filter((i) => i.id !== id))
  }

  const total = cart.reduce(
    (s, i) =>
      s + parseInt(i.price.replace("$", "")) * i.qty,
    0
  )

  return (
    <>
      <div className="bg" style={{ backgroundImage: `url(${bg})` }} />
      <div className="overlay"></div>

      <StarRain />

      <Navbar
        toggleCart={() => setShowCart(!showCart)}
        count={cart.length}
        loginAdmin={loginAdmin}
      />

      <input
        className="search glass"
        placeholder="Поиск..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="container">
        <div className="grid">
          {books
            .filter((b) =>
              b.title
                .toLowerCase()
                .includes(search.toLowerCase())
            )
            .map((b) => (
              <BookCard
                key={b.id}
                book={b}
                addToCart={addToCart}
                toggleLike={toggleLike}
                liked={likes.some((l) => l.id === b.id)}
                flyToCart={flyToCart}
                playSound={playSound}
              />
            ))}
        </div>

        {/* ⚙️ ADMIN */}
        {showAdmin && isAdmin && (
          <div className="admin glass">
            <h2>⚙️ ADMIN PANEL</h2>

            <button
              onClick={() => {
                const t = prompt("Название")
                const p = prompt("Цена")
                const i = prompt("URL")

                if (!t) return

                setBooks([
                  ...books,
                  {
                    id: Date.now(),
                    title: t,
                    price: p,
                    image: i,
                    sold: 0,
                  },
                ])
              }}
            >
              ➕ Добавить
            </button>

            <hr />

            {books.map((b) => (
              <div key={b.id}>
                {b.title} | {b.price} 🔥 {b.sold}

                <button
                  onClick={() => {
                    const p = prompt("Цена", b.price)
                    setBooks(
                      books.map((x) =>
                        x.id === b.id
                          ? { ...x, price: p }
                          : x
                      )
                    )
                  }}
                >
                  ✏️
                </button>

                <button
                  onClick={() => {
                    const t = prompt("Название", b.title)
                    setBooks(
                      books.map((x) =>
                        x.id === b.id
                          ? { ...x, title: t }
                          : x
                      )
                    )
                  }}
                >
                  📝
                </button>

                <button
                  onClick={() => {
                    if (!confirm("Удалить?")) return
                    setBooks(
                      books.filter((x) => x.id !== b.id)
                    )
                    setCart(
                      cart.filter((x) => x.id !== b.id)
                    )
                  }}
                >
                  ❌
                </button>
              </div>
            ))}

            <h3>🏆 ТОП</h3>
            {[...books]
              .sort((a, b) => b.sold - a.sold)
              .slice(0, 3)
              .map((b) => (
                <p key={b.id}>
                  {b.title} 🔥 {b.sold}
                </p>
              ))}

            <button onClick={() => setShowAdmin(false)}>
              Закрыть
            </button>
          </div>
        )}

        {/* 🛒 CART */}
        {showCart && (
          <div className="cart glass">
            <h2>Корзина</h2>

            {cart.length === 0 && <p>🛒 Пусто</p>}

            {cart.map((i) => (
              <div key={i.id}>
                {i.title} {i.price} x {i.qty}

                <button onClick={() => increase(i.id)}>
                  ➕
                </button>
                <button onClick={() => decrease(i.id)}>
                  ➖
                </button>
                <button onClick={() => remove(i.id)}>
                  ❌
                </button>
              </div>
            ))}

            <h3>💰 ${total}</h3>
          </div>
        )}
      </div>
    </>
  )
}

export default Main