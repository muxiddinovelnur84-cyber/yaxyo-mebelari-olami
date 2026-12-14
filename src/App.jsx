import React, { useState, useEffect } from 'react'

function App() {
  // Boshlang'ich tayyor mebel kartalari
  const DEFAULT_FURNITURE = [
    {
      id: 1,
      title: "Zarbador Elegant Divan",
      desc: "Yumshoq mato, yong'oq yog'och karkas, 3 kishilik",
      price: 4200000,
      image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 2,
      title: "Klassik Shkaf-Kuppe",
      desc: "LDSP va tabiiy yog'och, oyna va tortmalari bilan",
      price: 5600000,
      image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 3,
      title: "Nafis Oshxona Stoli",
      desc: "6 kishilik stol va stullar to'plami, mustahkam yog'och",
      price: 3850000,
      image: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 4,
      title: "Shinam Yotoqxona To'plami",
      desc: "Krovat va ikkita tumbochka, zamonaviy dizayn",
      price: 7400000,
      image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80",
    },
  ]

  // Boshlang'ich saqlangan akkauntlar (o'chib ketmaydi)
  const DEFAULT_USERS = [
    {
      id: 101,
      fullName: "Yaxyo Muxiddinov",
      role: "Boshliq",
      gmail: "yaxyo.mebel@gmail.com",
      phone: "+998 90 123 45 67",
      password: "yaxyo1992",
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80",
      note: "Yangi buyurtmalarni har kuni ertalab tekshirish kerak.",
    },
    {
      id: 102,
      fullName: "Rustam Karimov",
      role: "Usta",
      gmail: "rustam.usta@gmail.com",
      phone: "+998 91 234 56 78",
      password: "usta11uzb",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
      note: "Yog'och va furnitura zaxirasini nazorat qilish.",
    },
  ]

  const BUILDER_IMAGES = {
    Shkaf: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=800&q=80",
    Divan: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80",
    Stol: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=800&q=80",
    Krovat: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80",
  }

  // localStorage orqali ma'lumotlarni doimiy saqlash
  const [furnitureList, setFurnitureList] = useState(() => {
    const saved = localStorage.getItem("yaxyo_furniture_v2")
    return saved ? JSON.parse(saved) : DEFAULT_FURNITURE
  })

  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem("yaxyo_users_v2")
    return saved ? JSON.parse(saved) : DEFAULT_USERS
  })

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem("yaxyo_current_user_v2")
    return saved ? JSON.parse(saved) : null
  })

  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem("yaxyo_orders_v2")
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem("yaxyo_furniture_v2", JSON.stringify(furnitureList))
  }, [furnitureList])

  useEffect(() => {
    localStorage.setItem("yaxyo_users_v2", JSON.stringify(users))
  }, [users])

  useEffect(() => {
    localStorage.setItem("yaxyo_current_user_v2", JSON.stringify(currentUser))
  }, [currentUser])

  useEffect(() => {
    localStorage.setItem("yaxyo_orders_v2", JSON.stringify(orders))
  }, [orders])

  const [activeTab, setActiveTab] = useState("home")

  // Profil bo'limi rejimi: "login" (Ochilgan akkga kirish) | "register" (Yangi akk ochish)
  const [authMode, setAuthMode] = useState("login")

  // Ochilgan akkauntga kirish (Login) maydonlari
  const [signInGmail, setSignInGmail] = useState("")
  const [signInPassword, setSignInPassword] = useState("")

  // Yangi akkaunt ochish (Register) maydonlari
  const [regRole, setRegRole] = useState("Mijoz")
  const [regName, setRegName] = useState("")
  const [regGmail, setRegGmail] = useState("")
  const [regPhone, setRegPhone] = useState("")
  const [regPersonalPassword, setRegPersonalPassword] = useState("")
  const [regRoleSecret, setRegRoleSecret] = useState("")
  const [regAvatar, setRegAvatar] = useState("")
  const [authError, setAuthError] = useState("")

  // Profilni tahrirlash maydonlari
  const [isEditingProfile, setIsEditingProfile] = useState(false)
  const [editName, setEditName] = useState("")
  const [editGmail, setEditGmail] = useState("")
  const [editPhone, setEditPhone] = useState("")
  const [editPassword, setEditPassword] = useState("")
  const [editAvatar, setEditAvatar] = useState("")
  const [personalNote, setPersonalNote] = useState("")

  // Boshliq xohlagan odamini qo'shish formasi
  const [bossAddRole, setBossAddRole] = useState("Mijoz")
  const [bossAddName, setBossAddName] = useState("")
  const [bossAddGmail, setBossAddGmail] = useState("")
  const [bossAddPhone, setBossAddPhone] = useState("")
  const [bossAddPassword, setBossAddPassword] = useState("")
  const [bossAddAvatar, setBossAddAvatar] = useState("")

  // Boshliq va Usta uchun yangi mebel kartasi qo'shish formasi
  const [newTitle, setNewTitle] = useState("")
  const [newDesc, setNewDesc] = useState("")
  const [newPrice, setNewPrice] = useState("")
  const [newImage, setNewImage] = useState("")

  // Yulduzcha (Mebel yasash) konstruktori
  const [customType, setCustomType] = useState("Shkaf")
  const [customMaterial, setCustomMaterial] = useState("Tabiiy Yog'och")
  const [customColor, setCustomColor] = useState("Jigarrang")
  const [customWidth, setCustomWidth] = useState(180)
  const [customHeight, setCustomHeight] = useState(210)
  const [customDrawers, setCustomDrawers] = useState(3)
  const [hasMirror, setHasMirror] = useState(true)
  const [hasSoftClose, setHasSoftClose] = useState(true)

  // Qidiruv va Sotib olish
  const [searchQuery, setSearchQuery] = useState("")
  const [checkoutItem, setCheckoutItem] = useState(null)
  const [buyerFullName, setBuyerFullName] = useState("")
  const [deliveryAddress, setDeliveryAddress] = useState("")
  const [toast, setToast] = useState("")

  const showToast = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(""), 3000)
  }

  // Qurilmadan rasm faylini o'qib Base64 ko'rinishga o'tkazish
  const handleFileUpload = (e, setter) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onloadend = () => {
      setter(reader.result)
    }
    reader.readAsDataURL(file)
  }

  // 1. OCHILGAN AKKAUNTGA KIRISH (LOGIN)
  const handleSignIn = (e) => {
    e.preventDefault()
    setAuthError("")

    const foundUser = users.find(
      (u) =>
        u.gmail.toLowerCase() === signInGmail.trim().toLowerCase() &&
        u.password === signInPassword
    )

    if (!foundUser) {
      setAuthError("Gmail yoki parol noto'g'ri! Agar akkauntingiz bo'lmasa, 'Yangi akk ochish' tugmasini bosing.")
      return
    }

    setCurrentUser(foundUser)
    setEditName(foundUser.fullName)
    setEditGmail(foundUser.gmail)
    setEditPhone(foundUser.phone)
    setEditPassword(foundUser.password)
    setEditAvatar(foundUser.avatar)
    setPersonalNote(foundUser.note || "")
    setSignInGmail("")
    setSignInPassword("")
    showToast(`Xush kelibsiz, ${foundUser.fullName}!`)
  }

  // 2. YANGI AKKAUNT OCHISH (REGISTER)
  const handleRegister = (e) => {
    e.preventDefault()
    setAuthError("")

    if (!regName.trim() || !regGmail.trim() || !regPhone.trim() || !regPersonalPassword.trim()) {
      setAuthError("Iltimos, ism-familiya, Gmail, telefon raqam va shaxsiy parolni kiriting!")
      return
    }

    if (regRole === "Boshliq" && regRoleSecret !== "yaxyo1992") {
      setAuthError("Boshliq roli uchun maxfiy parol noto'g'ri!")
      return
    }

    if (regRole === "Usta" && regRoleSecret !== "usta11uzb") {
      setAuthError("Usta roli uchun maxfiy parol noto'g'ri!")
      return
    }

    const alreadyExists = users.some(
      (u) => u.gmail.toLowerCase() === regGmail.trim().toLowerCase()
    )
    if (alreadyExists) {
      setAuthError("Bu Gmail bilan akkaunt allaqachon ochilgan! 'Ochilgan akkga kirish' bo'limidan kiring.")
      return
    }

    const newUser = {
      id: Date.now(),
      fullName: regName.trim(),
      role: regRole,
      gmail: regGmail.trim(),
      phone: regPhone.trim(),
      password: regPersonalPassword,
      avatar:
        regAvatar ||
        "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80",
      note: "",
    }

    setUsers((prev) => [newUser, ...prev])
    setCurrentUser(newUser)
    setEditName(newUser.fullName)
    setEditGmail(newUser.gmail)
    setEditPhone(newUser.phone)
    setEditPassword(newUser.password)
    setEditAvatar(newUser.avatar)
    setPersonalNote("")

    setRegName("")
    setRegGmail("")
    setRegPhone("")
    setRegPersonalPassword("")
    setRegRoleSecret("")
    setRegAvatar("")
    showToast("Yangi akkaunt yaratildi va saqlandi!")
  }

  // 3. BOSHLIQ XOHLAGAN ODAMINI QO'SHISHI
  const handleBossAddPerson = (e) => {
    e.preventDefault()
    if (!bossAddName.trim() || !bossAddGmail.trim() || !bossAddPhone.trim() || !bossAddPassword.trim()) {
      showToast("Yangi foydalanuvchi uchun barcha maydonlarni to'ldiring!")
      return
    }

    const exists = users.some(
      (u) => u.gmail.toLowerCase() === bossAddGmail.trim().toLowerCase()
    )
    if (exists) {
      showToast("Bu Gmail bilan foydalanuvchi bazada bor!")
      return
    }

    const addedPerson = {
      id: Date.now(),
      fullName: bossAddName.trim(),
      role: bossAddRole,
      gmail: bossAddGmail.trim(),
      phone: bossAddPhone.trim(),
      password: bossAddPassword,
      avatar:
        bossAddAvatar ||
        "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80",
      note: "",
    }

    setUsers((prev) => [addedPerson, ...prev])
    setBossAddName("")
    setBossAddGmail("")
    setBossAddPhone("")
    setBossAddPassword("")
    setBossAddAvatar("")
    showToast(`${addedPerson.fullName} (${addedPerson.role}) bazaga qo'shildi!`)
  }

  // Profil ma'lumotlari, rasm va parolni tahrirlash
  const handleSaveProfile = () => {
    if (!editName.trim() || !editGmail.trim() || !editPhone.trim() || !editPassword.trim()) {
      showToast("Maydonlar bo'sh bo'lmasligi kerak!")
      return
    }
    const updatedUser = {
      ...currentUser,
      fullName: editName.trim(),
      gmail: editGmail.trim(),
      phone: editPhone.trim(),
      password: editPassword,
      avatar: editAvatar || currentUser.avatar,
      note: personalNote,
    }
    setCurrentUser(updatedUser)
    setUsers((prev) => prev.map((u) => (u.id === updatedUser.id ? updatedUser : u)))
    setIsEditingProfile(false)
    showToast("Profil ma'lumotlari va parol yangilandi!")
  }

  const handleSaveNote = () => {
    if (!currentUser) return
    const updatedUser = { ...currentUser, note: personalNote }
    setCurrentUser(updatedUser)
    setUsers((prev) => prev.map((u) => (u.id === updatedUser.id ? updatedUser : u)))
    showToast("Shaxsiy izoh saqlandi!")
  }

  const handleAddFurnitureCard = (e) => {
    e.preventDefault()
    if (!currentUser || (currentUser.role !== "Boshliq" && currentUser.role !== "Usta")) {
      showToast("Karta qo'shish faqat Boshliq va Usta uchun!")
      return
    }
    if (!newTitle.trim() || !newPrice) {
      showToast("Mebel nomi va narxini kiriting!")
      return
    }

    const card = {
      id: Date.now(),
      title: newTitle.trim(),
      desc: newDesc.trim() || "Buyurtma asosida tayyorlangan sifatli mebel",
      price: Number(newPrice),
      image:
        newImage ||
        "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80",
    }

    setFurnitureList((prev) => [card, ...prev])
    setNewTitle("")
    setNewDesc("")
    setNewPrice("")
    setNewImage("")
    showToast("Yangi mebel kartasi asosiy menyuga qo'shildi!")
  }

  const calculateCustomPrice = () => {
    let base = 2200000
    if (customType === "Divan") base = 3200000
    if (customType === "Stol") base = 1900000
    if (customType === "Krovat") base = 3500000

    const materialMult = customMaterial === "Tabiiy Yog'och" ? 1.45 : 1.0
    const sizeExtra = (customWidth - 100) * 8000 + (customHeight - 100) * 5000
    const drawersExtra = customDrawers * 180000
    const mirrorExtra = hasMirror ? 350000 : 0
    const softCloseExtra = hasSoftClose ? 250000 : 0

    return Math.max(
      1200000,
      Math.round((base + sizeExtra) * materialMult + drawersExtra + mirrorExtra + softCloseExtra)
    )
  }

  const openCheckoutModal = (item) => {
    if (!currentUser) {
      showToast("Mebel sotib olish uchun avval Profil orqali kiring!")
      setActiveTab("profile")
      return
    }
    setCheckoutItem(item)
    setBuyerFullName(currentUser.fullName || "")
    setDeliveryAddress("")
  }

  const handleConfirmOrder = (e) => {
    e.preventDefault()
    if (!buyerFullName.trim() || !deliveryAddress.trim()) {
      showToast("Iltimos, ism-familiya va yetkazib berish manzilini yozing!")
      return
    }

    const newOrder = {
      id: Date.now(),
      furnitureTitle: checkoutItem.title,
      furnitureImage: checkoutItem.image,
      price: checkoutItem.price,
      details: checkoutItem.details || checkoutItem.desc,
      buyerName: buyerFullName.trim(),
      buyerPhone: currentUser.phone,
      buyerGmail: currentUser.gmail,
      address: deliveryAddress.trim(),
      createdAt: new Date().toLocaleTimeString(),
    }

    setOrders((prev) => [newOrder, ...prev])
    setCheckoutItem(null)
    setBuyerFullName("")
    setDeliveryAddress("")
    showToast("Buyurtma rasmiylashtirildi va Boshliqqa yuborildi!")
  }

  const handleBuyCustomFurniture = () => {
    const customFurniture = {
      id: Date.now(),
      title: `Maxsus ${customType} (${customMaterial}, ${customColor})`,
      desc: `${customWidth}x${customHeight} sm, ${customDrawers} tortma${hasMirror ? ", oyna" : ""}${
        hasSoftClose ? ", yumshoq yopiluvchi" : ""
      }`,
      details: `${customWidth}x${customHeight} sm | ${customDrawers} ta tortma`,
      price: calculateCustomPrice(),
      image: BUILDER_IMAGES[customType] || BUILDER_IMAGES.Shkaf,
    }
    openCheckoutModal(customFurniture)
  }

  const q = searchQuery.trim().toLowerCase()
  const matchingUsers = q
    ? users.filter(
        (u) =>
          u.fullName.toLowerCase().includes(q) ||
          u.gmail.toLowerCase().includes(q) ||
          u.phone.toLowerCase().includes(q)
      )
    : []

  const matchingFurniture = q
    ? furnitureList.filter(
        (f) => f.title.toLowerCase().includes(q) || f.desc.toLowerCase().includes(q)
      )
    : furnitureList

  return (
    <div className="min-h-screen bg-stone-100 text-stone-900 pb-24">
      {/* Yuqori sarlavha */}
      <header className="sticky top-0 z-20 bg-amber-950 text-amber-50 px-4 py-3.5 shadow flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold tracking-wide">Yaxyo Mebellari Olami</h1>
          <p className="text-xs text-amber-200">Sifatli mebellar va individual buyurtmalar</p>
        </div>
        <button
          onClick={() => setActiveTab("profile")}
          className="bg-amber-800 hover:bg-amber-700 text-xs font-semibold px-3 py-1.5 rounded-full border border-amber-600 flex items-center gap-2"
        >
          {currentUser && (
            <img
              src={currentUser.avatar}
              alt=""
              className="w-5 h-5 rounded-full object-cover"
            />
          )}
          <span>
            {currentUser ? `${currentUser.role}: ${currentUser.fullName.split(" ")[0]}` : "Mehmon (Kirish)"}
          </span>
        </button>
      </header>

      {toast && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 bg-stone-900 text-white text-sm px-4 py-2.5 rounded-xl shadow-lg">
          {toast}
        </div>
      )}

      <main className="max-w-4xl mx-auto p-4">
        {/* 1. ASOSIY MENYU */}
        {activeTab === "home" && (
          <div className="space-y-6">
            {currentUser && (currentUser.role === "Boshliq" || currentUser.role === "Usta") && (
              <form
                onSubmit={handleAddFurnitureCard}
                className="bg-white rounded-2xl p-4 shadow-sm border border-amber-200 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <h2 className="font-bold text-amber-950">
                    Yangi mebel kartasi qo'shish ({currentUser.role})
                  </h2>
                  <span className="text-xs bg-amber-100 text-amber-900 px-2.5 py-1 rounded-full font-medium">
                    Faol huquq
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Mebel nomi (masalan: Loft Stol)"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="border rounded-xl px-3 py-2 text-sm"
                  />
                  <input
                    type="number"
                    placeholder="Narxi (so'mda)"
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    className="border rounded-xl px-3 py-2 text-sm"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Qisqacha tavsif (material, o'lcham)"
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  className="w-full border rounded-xl px-3 py-2 text-sm"
                />
                <div>
                  <label className="block text-xs font-semibold text-stone-600 mb-1">
                    Mebel rasmini qurilmadan tanlang:
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileUpload(e, setNewImage)}
                    className="w-full text-xs border rounded-xl p-2 bg-stone-50"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full sm:w-auto bg-amber-900 hover:bg-amber-800 text-white text-sm font-semibold px-5 py-2.5 rounded-xl"
                >
                  Kartani asosiy menyuga joylash
                </button>
              </form>
            )}

            <div>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-base font-bold text-stone-800">Mavjud mebellar</h2>
                {!currentUser && (
                  <span className="text-xs text-stone-500">Mehmon rejimida ko'ryapsiz</span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {furnitureList.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-2xl overflow-hidden shadow-sm border border-stone-200 flex flex-col"
                  >
                    <img src={item.image} alt={item.title} className="w-full h-48 object-cover" />
                    <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                      <div>
                        <h3 className="font-bold text-base text-stone-900">{item.title}</h3>
                        <p className="text-xs text-stone-500 mt-1">{item.desc}</p>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-stone-100">
                        <span className="font-bold text-amber-900">
                          {item.price.toLocaleString()} so'm
                        </span>
                        <button
                          onClick={() => openCheckoutModal(item)}
                          className="bg-amber-900 hover:bg-amber-800 text-white text-xs font-semibold px-4 py-2 rounded-xl"
                        >
                          Sotib olish
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 2. YULDUZCHA (MEBEL YASASH) */}
        {activeTab === "star" && (
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-stone-200 space-y-5">
            <div>
              <h2 className="text-lg font-bold text-amber-950">O'zingiz xohlagan mebelni yasang</h2>
              <p className="text-xs text-stone-500">
                Mebel turi, material, rang, o'lcham va qo'shimcha detallarni tanlang.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-3">
                <img
                  src={BUILDER_IMAGES[customType] || BUILDER_IMAGES.Shkaf}
                  alt={customType}
                  className="w-full h-56 object-cover rounded-2xl border"
                />
                <div className="bg-amber-50 p-3.5 rounded-xl border border-amber-200 text-xs space-y-1">
                  <p className="font-bold text-amber-950 text-sm">Loyiha ma'lumotlari:</p>
                  <p>Turi: {customType}</p>
                  <p>Materiali: {customMaterial}</p>
                  <p>Rangi: {customColor}</p>
                  <p>O'lchami: {customWidth} sm × {customHeight} sm</p>
                  <p>Tortmalar soni: {customDrawers} ta</p>
                  <p>
                    Furnitura: {hasMirror ? "Oyna" : "Oynasiz"},{" "}
                    {hasSoftClose ? "Yumshoq yopiluvchi" : "Oddiy"}
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-sm">
                <div>
                  <label className="block font-semibold mb-1">Mebel turi</label>
                  <div className="grid grid-cols-2 gap-2">
                    {Object.keys(BUILDER_IMAGES).map((type) => (
                      <button
                        type="button"
                        key={type}
                        onClick={() => setCustomType(type)}
                        className={`py-2 px-3 rounded-xl border font-medium ${
                          customType === type
                            ? "bg-amber-900 text-white border-amber-900"
                            : "bg-stone-50 text-stone-700"
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold mb-1">Material</label>
                    <select
                      value={customMaterial}
                      onChange={(e) => setCustomMaterial(e.target.value)}
                      className="w-full border rounded-xl px-3 py-2"
                    >
                      <option value="Tabiiy Yog'och">Tabiiy Yog'och</option>
                      <option value="LDSP / MDF">LDSP / MDF</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Rang</label>
                    <select
                      value={customColor}
                      onChange={(e) => setCustomColor(e.target.value)}
                      className="w-full border rounded-xl px-3 py-2"
                    >
                      <option value="Jigarrang">Jigarrang</option>
                      <option value="Oq">Oq</option>
                      <option value="Yong'oq rang">Yong'oq rang</option>
                      <option value="Kulrang">Kulrang</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-semibold mb-1">Eni: {customWidth} sm</label>
                  <input
                    type="range"
                    min="100"
                    max="320"
                    step="10"
                    value={customWidth}
                    onChange={(e) => setCustomWidth(Number(e.target.value))}
                    className="w-full accent-amber-900"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1">Bo'yi: {customHeight} sm</label>
                  <input
                    type="range"
                    min="100"
                    max="260"
                    step="10"
                    value={customHeight}
                    onChange={(e) => setCustomHeight(Number(e.target.value))}
                    className="w-full accent-amber-900"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1">Tortmalar soni: {customDrawers}</label>
                  <input
                    type="range"
                    min="0"
                    max="8"
                    value={customDrawers}
                    onChange={(e) => setCustomDrawers(Number(e.target.value))}
                    className="w-full accent-amber-900"
                  />
                </div>

                <div className="flex flex-wrap gap-4 pt-1">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={hasMirror}
                      onChange={(e) => setHasMirror(e.target.checked)}
                      className="accent-amber-900"
                    />
                    <span>Oyna qo'shish</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={hasSoftClose}
                      onChange={(e) => setHasSoftClose(e.target.checked)}
                      className="accent-amber-900"
                    />
                    <span>Yumshoq yopiluvchi mexanizm</span>
                  </label>
                </div>

                <div className="pt-3 border-t flex items-center justify-between">
                  <div>
                    <span className="text-xs text-stone-500 block">Hisoblangan narx:</span>
                    <span className="text-lg font-bold text-amber-950">
                      {calculateCustomPrice().toLocaleString()} so'm
                    </span>
                  </div>
                  <button
                    onClick={handleBuyCustomFurniture}
                    className="bg-amber-900 hover:bg-amber-800 text-white font-semibold px-5 py-2.5 rounded-xl"
                  >
                    Sotib olish
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 3. QIDIRUV */}
        {activeTab === "search" && (
          <div className="space-y-6">
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-stone-200">
              <label className="block text-sm font-bold text-stone-800 mb-2">
                Gmail orqali telefon raqam yoki mebel sarlavhasini qidirish
              </label>
              <input
                type="text"
                placeholder="Masalan: rustam.usta@gmail.com yoki Divan..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full border rounded-xl px-4 py-2.5 text-sm"
              />
            </div>

            {q && (
              <div className="space-y-3">
                <h3 className="font-bold text-stone-800">Foydalanuvchilar natijasi</h3>
                {matchingUsers.length === 0 ? (
                  <p className="text-sm text-stone-500 bg-white p-4 rounded-2xl">
                    Bunday Gmail yoki ism bo'yicha foydalanuvchi topilmadi.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {matchingUsers.map((person) => (
                      <div
                        key={person.id}
                        className="bg-white p-4 rounded-2xl shadow-sm border border-stone-200 flex flex-col items-center text-center"
                      >
                        <img
                          src={person.avatar}
                          alt={person.fullName}
                          className="w-20 h-20 rounded-full object-cover border-2 border-amber-800"
                        />
                        <h4 className="font-bold text-stone-900 mt-2">{person.fullName}</h4>
                        <span className="text-xs bg-amber-100 text-amber-900 px-2.5 py-0.5 rounded-full mt-1">
                          {person.role}
                        </span>
                        <div className="mt-3 space-y-1 text-sm">
                          <p className="font-medium text-stone-800">{person.gmail}</p>
                          <p className="font-semibold text-amber-900">{person.phone}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="space-y-3">
              <h3 className="font-bold text-stone-800">Mebellar</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {matchingFurniture.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-2xl overflow-hidden shadow-sm border border-stone-200 flex gap-3 p-3 items-center"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-20 h-20 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1">
                      <h4 className="font-bold text-sm text-stone-900">{item.title}</h4>
                      <p className="text-xs text-stone-500 line-clamp-2">{item.desc}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs font-bold text-amber-900">
                          {item.price.toLocaleString()} so'm
                        </span>
                        <button
                          onClick={() => openCheckoutModal(item)}
                          className="text-xs bg-amber-900 text-white px-3 py-1 rounded-lg"
                        >
                          Sotib olish
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 4. PROFIL */}
        {activeTab === "profile" && (
          <div className="space-y-6">
            {!currentUser ? (
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-stone-200 space-y-4 max-w-lg mx-auto">
                {/* Kirish yoki Yangi akk ochish tanlovi */}
                <div className="grid grid-cols-2 gap-2 bg-stone-100 p-1 rounded-xl">
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode("login")
                      setAuthError("")
                    }}
                    className={`py-2 rounded-lg text-xs font-bold ${
                      authMode === "login"
                        ? "bg-amber-900 text-white shadow"
                        : "text-stone-600"
                    }`}
                  >
                    Ochilgan akkga kirish
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode("register")
                      setAuthError("")
                    }}
                    className={`py-2 rounded-lg text-xs font-bold ${
                      authMode === "register"
                        ? "bg-amber-900 text-white shadow"
                        : "text-stone-600"
                    }`}
                  >
                    Yangi akk ochish
                  </button>
                </div>

                {/* A) OCHILGAN AKKAUNTGA KIRISH FORMASI */}
                {authMode === "login" && (
                  <form onSubmit={handleSignIn} className="space-y-4">
                    <h2 className="text-base font-bold text-amber-950">
                      Mavjud akkauntga kirish
                    </h2>
                    <div>
                      <label className="block text-xs font-semibold text-stone-600 mb-1">
                        Gmail manzilingiz
                      </label>
                      <input
                        type="email"
                        placeholder="namuna@gmail.com"
                        value={signInGmail}
                        onChange={(e) => setSignInGmail(e.target.value)}
                        className="w-full border rounded-xl px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-stone-600 mb-1">
                        Shaxsiy parolingiz
                      </label>
                      <input
                        type="password"
                        placeholder="Parolni kiriting"
                        value={signInPassword}
                        onChange={(e) => setSignInPassword(e.target.value)}
                        className="w-full border rounded-xl px-3 py-2 text-sm"
                      />
                    </div>

                    {authError && <p className="text-xs font-semibold text-red-600">{authError}</p>}

                    <button
                      type="submit"
                      className="w-full bg-amber-900 hover:bg-amber-800 text-white font-semibold py-2.5 rounded-xl text-sm"
                    >
                      Akkauntga kirish
                    </button>

                    {/* Tez kirish uchun saqlangan akkauntlar ro'yxati */}
                    <div className="pt-3 border-t">
                      <p className="text-xs text-stone-500 mb-2">
                        Saqlangan akkauntlar ({users.length} ta):
                      </p>
                      <div className="space-y-1.5 max-h-40 overflow-y-auto">
                        {users.map((u) => (
                          <div
                            key={u.id}
                            onClick={() => setSignInGmail(u.gmail)}
                            className="flex items-center justify-between p-2 rounded-xl bg-stone-50 hover:bg-amber-50 cursor-pointer border text-xs"
                          >
                            <div className="flex items-center gap-2">
                              <img
                                src={u.avatar}
                                alt=""
                                className="w-7 h-7 rounded-full object-cover"
                              />
                              <div>
                                <p className="font-bold">{u.fullName}</p>
                                <p className="text-stone-500">{u.gmail}</p>
                              </div>
                            </div>
                            <span className="bg-amber-100 text-amber-900 px-2 py-0.5 rounded-full font-semibold">
                              {u.role}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </form>
                )}

                {/* B) YANGI AKKAUNT OCHISH FORMASI */}
                {authMode === "register" && (
                  <form onSubmit={handleRegister} className="space-y-3.5">
                    <h2 className="text-base font-bold text-amber-950">
                      Yangi akkaunt yaratish
                    </h2>

                    <div>
                      <label className="block text-xs font-semibold text-stone-600 mb-1">
                        Rolni tanlang
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {["Mijoz", "Usta", "Boshliq"].map((role) => (
                          <button
                            type="button"
                            key={role}
                            onClick={() => {
                              setRegRole(role)
                              setAuthError("")
                            }}
                            className={`py-2 rounded-xl text-xs font-semibold border ${
                              regRole === role
                                ? "bg-amber-900 text-white border-amber-900"
                                : "bg-stone-50 text-stone-700"
                            }`}
                          >
                            {role}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Odam o'z profil rasmini qurilmadan yuklaydi */}
                    <div>
                      <label className="block text-xs font-semibold text-stone-600 mb-1">
                        O'z profil rasmingizni tanlang
                      </label>
                      <div className="flex items-center gap-3">
                        {regAvatar && (
                          <img
                            src={regAvatar}
                            alt="Preview"
                            className="w-12 h-12 rounded-full object-cover border"
                          />
                        )}
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleFileUpload(e, setRegAvatar)}
                          className="w-full text-xs border rounded-xl p-2 bg-stone-50"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-600 mb-1">
                        Ism-familiya
                      </label>
                      <input
                        type="text"
                        placeholder="Ism va familiyangiz"
                        value={regName}
                        onChange={(e) => setRegName(e.target.value)}
                        className="w-full border rounded-xl px-3 py-2 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-600 mb-1">
                        Gmail manzili
                      </label>
                      <input
                        type="email"
                        placeholder="namuna@gmail.com"
                        value={regGmail}
                        onChange={(e) => setRegGmail(e.target.value)}
                        className="w-full border rounded-xl px-3 py-2 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-600 mb-1">
                        Telefon raqam
                      </label>
                      <input
                        type="tel"
                        placeholder="+998 90 000 00 00"
                        value={regPhone}
                        onChange={(e) => setRegPhone(e.target.value)}
                        className="w-full border rounded-xl px-3 py-2 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-600 mb-1">
                        O'zingiz uchun shaxsiy parol qo'ying
                      </label>
                      <input
                        type="password"
                        placeholder="Keyin kirish uchun shaxsiy parol"
                        value={regPersonalPassword}
                        onChange={(e) => setRegPersonalPassword(e.target.value)}
                        className="w-full border rounded-xl px-3 py-2 text-sm"
                      />
                    </div>

                    {(regRole === "Boshliq" || regRole === "Usta") && (
                      <div>
                        <label className="block text-xs font-semibold text-amber-900 mb-1">
                          {regRole} bo'lish uchun maxfiy kodni kiriting
                        </label>
                        <input
                          type="password"
                          placeholder={`${regRole} maxfiy paroli`}
                          value={regRoleSecret}
                          onChange={(e) => setRegRoleSecret(e.target.value)}
                          className="w-full border border-amber-400 rounded-xl px-3 py-2 text-sm bg-amber-50/40"
                        />
                      </div>
                    )}

                    {authError && <p className="text-xs font-semibold text-red-600">{authError}</p>}

                    <button
                      type="submit"
                      className="w-full bg-amber-900 hover:bg-amber-800 text-white font-semibold py-2.5 rounded-xl text-sm"
                    >
                      Akkauntni yaratish va kirish
                    </button>
                  </form>
                )}
              </div>
            ) : (
              <div className="space-y-6">
                {/* KIRGAN FOYDALANUVCHI PROFILI */}
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-stone-200 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={currentUser.avatar}
                        alt={currentUser.fullName}
                        className="w-16 h-16 rounded-full object-cover border-2 border-amber-800"
                      />
                      <div>
                        <span className="text-xs bg-amber-100 text-amber-900 font-semibold px-2.5 py-0.5 rounded-full">
                          {currentUser.role}
                        </span>
                        <h2 className="text-lg font-bold text-stone-900 mt-1">
                          {currentUser.fullName}
                        </h2>
                        <p className="text-xs text-stone-600">
                          {currentUser.gmail} • {currentUser.phone}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => setIsEditingProfile(!isEditingProfile)}
                        className="text-xs bg-stone-100 hover:bg-stone-200 px-3 py-2 rounded-xl font-semibold"
                      >
                        {isEditingProfile ? "Bekor qilish" : "Tahrirlash"}
                      </button>
                      <button
                        onClick={() => setCurrentUser(null)}
                        className="text-xs bg-red-50 text-red-600 hover:bg-red-100 px-3 py-2 rounded-xl font-semibold"
                      >
                        Chiqish (Akkaunt saqlanadi)
                      </button>
                    </div>
                  </div>

                  {/* Profil ma'lumotlari, rasm va parolni tahrirlash */}
                  {isEditingProfile && (
                    <div className="pt-3 border-t space-y-3">
                      <div>
                        <label className="block text-xs font-semibold text-stone-600 mb-1">
                          Yangi profil rasmi tanlash
                        </label>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleFileUpload(e, setEditAvatar)}
                          className="w-full text-xs border rounded-xl p-2 bg-stone-50"
                        />
                      </div>
                      <input
                        type="text"
                        placeholder="Ism-familiya"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="w-full border rounded-xl px-3 py-2 text-sm"
                      />
                      <input
                        type="email"
                        placeholder="Gmail"
                        value={editGmail}
                        onChange={(e) => setEditGmail(e.target.value)}
                        className="w-full border rounded-xl px-3 py-2 text-sm"
                      />
                      <input
                        type="tel"
                        placeholder="Telefon raqam"
                        value={editPhone}
                        onChange={(e) => setEditPhone(e.target.value)}
                        className="w-full border rounded-xl px-3 py-2 text-sm"
                      />
                      <input
                        type="text"
                        placeholder="Shaxsiy parol"
                        value={editPassword}
                        onChange={(e) => setEditPassword(e.target.value)}
                        className="w-full border rounded-xl px-3 py-2 text-sm"
                      />
                      <button
                        onClick={handleSaveProfile}
                        className="bg-amber-900 text-white text-xs font-semibold px-4 py-2 rounded-xl"
                      >
                        O'zgarishlarni saqlash
                      </button>
                    </div>
                  )}

                  {/* Shaxsiy izoh */}
                  <div className="pt-3 border-t space-y-2">
                    <label className="block text-xs font-bold text-stone-700">
                      O'zim uchun shaxsiy izoh
                    </label>
                    <textarea
                      rows="2"
                      placeholder="Eslatma yoki izoh yozing..."
                      value={personalNote}
                      onChange={(e) => setPersonalNote(e.target.value)}
                      className="w-full border rounded-xl px-3 py-2 text-sm"
                    />
                    <button
                      onClick={handleSaveNote}
                      className="bg-stone-800 text-white text-xs font-semibold px-4 py-2 rounded-xl"
                    >
                      Izohni saqlash
                    </button>
                  </div>
                </div>

                {/* BOSHLIQ XOHLAGAN ODAMINI QO'SHISHI VA KELIB TUSHGAN BUYURTMALAR */}
                {currentUser.role === "Boshliq" && (
                  <>
                    {/* Boshliq yangi odam qo'shish paneli */}
                    <form
                      onSubmit={handleBossAddPerson}
                      className="bg-white rounded-2xl p-5 shadow-sm border border-amber-200 space-y-3"
                    >
                      <h3 className="text-base font-bold text-amber-950">
                        Boshliq paneli: Xohlagan odamni tizimga qo'shish
                      </h3>

                      <div className="grid grid-cols-3 gap-2">
                        {["Mijoz", "Usta", "Boshliq"].map((r) => (
                          <button
                            type="button"
                            key={r}
                            onClick={() => setBossAddRole(r)}
                            className={`py-1.5 rounded-xl text-xs font-semibold border ${
                              bossAddRole === r
                                ? "bg-amber-900 text-white border-amber-900"
                                : "bg-stone-50 text-stone-700"
                            }`}
                          >
                            {r}
                          </button>
                        ))}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          placeholder="Ism-familiya"
                          value={bossAddName}
                          onChange={(e) => setBossAddName(e.target.value)}
                          className="border rounded-xl px-3 py-2 text-sm"
                        />
                        <input
                          type="email"
                          placeholder="Gmail manzili"
                          value={bossAddGmail}
                          onChange={(e) => setBossAddGmail(e.target.value)}
                          className="border rounded-xl px-3 py-2 text-sm"
                        />
                        <input
                          type="tel"
                          placeholder="Telefon raqami"
                          value={bossAddPhone}
                          onChange={(e) => setBossAddPhone(e.target.value)}
                          className="border rounded-xl px-3 py-2 text-sm"
                        />
                        <input
                          type="text"
                          placeholder="Uning paroli"
                          value={bossAddPassword}
                          onChange={(e) => setBossAddPassword(e.target.value)}
                          className="border rounded-xl px-3 py-2 text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-stone-600 mb-1">
                          Profil rasmini yuklash (ixtiyoriy):
                        </label>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleFileUpload(e, setBossAddAvatar)}
                          className="w-full text-xs border rounded-xl p-2 bg-stone-50"
                        />
                      </div>

                      <button
                        type="submit"
                        className="bg-amber-900 hover:bg-amber-800 text-white text-xs font-semibold px-5 py-2.5 rounded-xl"
                      >
                        Odamni bazaga qo'shish
                      </button>
                    </form>

                    {/* Kelib tushgan buyurtmalar */}
                    <div className="bg-white rounded-2xl p-5 shadow-sm border border-amber-200 space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="text-base font-bold text-amber-950">
                          Kelib tushgan buyurtmalar
                        </h3>
                        <span className="text-xs bg-amber-100 text-amber-900 font-bold px-3 py-1 rounded-full">
                          {orders.length} ta buyurtma
                        </span>
                      </div>

                      {orders.length === 0 ? (
                        <p className="text-sm text-stone-500">
                          Hozircha yangi buyurtmalar kelib tushmagan.
                        </p>
                      ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {orders.map((order) => (
                            <div
                              key={order.id}
                              className="border border-stone-200 rounded-2xl overflow-hidden bg-stone-50"
                            >
                              <img
                                src={order.furnitureImage}
                                alt={order.furnitureTitle}
                                className="w-full h-40 object-cover"
                              />
                              <div className="p-3.5 space-y-1.5 text-xs">
                                <h4 className="font-bold text-sm text-stone-900">
                                  {order.furnitureTitle}
                                </h4>
                                <p className="font-bold text-amber-900">
                                  Narxi: {order.price.toLocaleString()} so'm
                                </p>
                                <p>
                                  <span className="font-semibold">Mijoz:</span> {order.buyerName}
                                </p>
                                <p>
                                  <span className="font-semibold">Yetkazib berish manzili:</span>{" "}
                                  {order.address}
                                </p>
                                <p className="text-stone-500">
                                  {order.buyerPhone} • {order.buyerGmail} • {order.createdAt}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        )}
      </main>

      {/* SOTIB OLISH OYNA MODAL */}
      {checkoutItem && (
        <div className="fixed inset-0 z-40 bg-black/50 flex items-center justify-center p-4">
          <form
            onSubmit={handleConfirmOrder}
            className="bg-white rounded-2xl max-w-md w-full p-5 space-y-4 shadow-xl"
          >
            <div className="flex items-center gap-3">
              <img
                src={checkoutItem.image}
                alt={checkoutItem.title}
                className="w-16 h-16 rounded-xl object-cover"
              />
              <div>
                <h3 className="font-bold text-stone-900 text-sm">{checkoutItem.title}</h3>
                <p className="text-sm font-bold text-amber-900">
                  {checkoutItem.price.toLocaleString()} so'm
                </p>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                Mijozning ism-familiyasi
              </label>
              <input
                type="text"
                placeholder="Ism va familiyangizni yozing"
                value={buyerFullName}
                onChange={(e) => setBuyerFullName(e.target.value)}
                className="w-full border rounded-xl px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                Qayerga yetkazib berish kerak? (Manzil)
              </label>
              <input
                type="text"
                placeholder="Shahar, tuman, ko'cha va uy raqami"
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
                className="w-full border rounded-xl px-3 py-2 text-sm"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setCheckoutItem(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-stone-100 text-stone-700"
              >
                Bekor qilish
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-amber-900 text-white"
              >
                Buyurtmani yuborish
              </button>
            </div>
          </form>
        </div>
      )}

      {/* PASTKI 4 TA IKONKALI MENYU */}
      <nav className="fixed bottom-0 inset-x-0 z-30 bg-white border-t border-stone-200 shadow-lg">
        <div className="max-w-4xl mx-auto grid grid-cols-4 py-2 text-center">
          <button
            onClick={() => setActiveTab("home")}
            className={`flex flex-col items-center gap-1 py-1 text-xs font-semibold ${
              activeTab === "home" ? "text-amber-900" : "text-stone-400"
            }`}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1v-9.5z" />
            </svg>
            <span>Asosiy</span>
          </button>

          <button
            onClick={() => setActiveTab("star")}
            className={`flex flex-col items-center gap-1 py-1 text-xs font-semibold ${
              activeTab === "star" ? "text-amber-900" : "text-stone-400"
            }`}
          >
            <svg
              className="w-6 h-6"
              fill={activeTab === "star" ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
              />
            </svg>
            <span>Yulduzcha</span>
          </button>

          <button
            onClick={() => setActiveTab("search")}
            className={`flex flex-col items-center gap-1 py-1 text-xs font-semibold ${
              activeTab === "search" ? "text-amber-900" : "text-stone-400"
            }`}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <span>Search</span>
          </button>

          <button
            onClick={() => setActiveTab("profile")}
            className={`flex flex-col items-center gap-1 py-1 text-xs font-semibold ${
              activeTab === "profile" ? "text-amber-900" : "text-stone-400"
            }`}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span>Profil</span>
          </button>
        </div>
      </nav>
    </div>
  )
}

export default App