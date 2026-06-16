const express = require("express")
const app = express()
const PORT = 3000;
const path = require("path")
const cors = require("cors")
const cookieParser = require("cookie-parser")
const crypto = require("crypto")
const fs = require('fs').promises;

const dataFilePath = path.join(__dirname, 'data.json')
const usersFilePath = path.join(__dirname, 'users.json');

async function readDataFile() {
    try {
        const fileContent = await fs.readFile(dataFilePath, 'utf8')
        return JSON.parse(fileContent)
    } catch (error) {
        return { categories: [], promotions: [], products: [] }
    }
}

async function writeDataFile(fileData) {
    await fs.writeFile(dataFilePath, JSON.stringify(fileData, null, 2), 'utf8')
}

const isProduction = process.env.NODE_ENV === 'production'
const cookieOptions = {
    httpOnly: true,
    sameSite: isProduction ? 'none' : 'lax',
    secure: isProduction,
}

const corsOptions = {
    origin: 'http://localhost:5173',
    credentials: true,
    optionSuccessStatus: 200
}

const sessions = {}

app.use(express.json())
app.use(express.static('static'))
app.use(cors(corsOptions))
app.use(cookieParser())

function parseNumber(value, fallback) {
    const parsed = Number.parseInt(value, 10)
    return Number.isNaN(parsed) ? fallback : parsed
}

function sortProducts(list, sortKey, order) {
    if (!sortKey) return list

    const sorted = [...list]
    const direction = order === 'desc' ? -1 : 1

    sorted.sort((a, b) => {
        const left = a[sortKey]
        const right = b[sortKey]

        if (typeof left === 'string' && typeof right === 'string') {
            return left.localeCompare(right) * direction
        }

        if (typeof left === 'number' && typeof right === 'number') {
            return (left - right) * direction
        }

        return 0
    })

    return sorted
}

async function readUsersData() {
    try {
        const fileContent = await fs.readFile(usersFilePath, 'utf8')
        return JSON.parse(fileContent)
    } catch (error) {
        return { users: [] }
    }
}

async function writeUsersData(usersData) {
    await fs.writeFile(usersFilePath, JSON.stringify(usersData, null, 2), 'utf8')
}

function sanitizeUser(user) {
    if (!user) return null
    const { password, cart, ...rest } = user
    return rest
}

function getCurrentSessionEmail(req) {
    const sessionId = req.cookies && req.cookies.sessionId
    return sessionId ? sessions[sessionId] : null
}

async function getCurrentUser(req) {
    const email = getCurrentSessionEmail(req)
    if (!email) return null
    const usersData = await readUsersData()
    return usersData.users.find(u => u.email === email) || null
}

app.get('/products', async (req, res) => {
    const {
        name = '',
        category = '',
        _sort = 'name',
        _order = 'asc',
        _page = '1',
        _limit = '10'
    } = req.query

    const data = await readDataFile()
    const products = Array.isArray(data.products) ? data.products : []
    let filtered = products

    if (name) {
        const lowered = String(name).toLowerCase()
        filtered = filtered.filter(product =>
            String(product.name || '').toLowerCase().includes(lowered)
        )
    }

    if (category) {
        const loweredCategory = String(category).toLowerCase()
        filtered = filtered.filter(product =>
            String(product.category || '').toLowerCase() === loweredCategory
        )
    }

    const total = filtered.length
    const ordered = sortProducts(filtered, _sort, _order)

    const page = parseNumber(_page, 1)
    const limit = parseNumber(_limit, 10)
    const startIndex = Math.max((page - 1) * limit, 0)
    const paginatedData = ordered.slice(startIndex, startIndex + limit)

    res.json({ data: paginatedData, total })
})

app.get('/categories', async (req, res) => {
    const data = await readDataFile()
    if (Array.isArray(data.categories) && data.categories.length > 0) {
        return res.json(data.categories)
    }

    const products = Array.isArray(data.products) ? data.products : []
    const categories = Array.from(
        new Set(
            products
                .map(product => String(product.category || '').trim())
                .filter(Boolean)
        )
    )

    res.json(categories)
})

app.get('/similar/:category', async (req, res) => {
    const data = await readDataFile()
    const products = Array.isArray(data.products) ? data.products : []
    const category = String(req.params.category || '').toLowerCase()

    const similar = products.filter(product =>
        String(product.category || '').toLowerCase() === category
    )

    res.json(similar)
})

app.get("/promotions", async (req, res) => {
    const data = await readDataFile()
    res.json(data)
})

app.post('/loginUser', async (req, res) => {
    const { email, password } = req.body
    if (!email || !password) {
        return res.status(400).json({ message: "Invalid login payload" })
    }

    const usersData = await readUsersData()
    const user = usersData.users.find(u => u.email === email && u.password === password)

    if (!user) {
        return res.status(401).json({ message: "Invalid credentials" })
    }

    if (!Array.isArray(user.cart)) {
        user.cart = []
        await writeUsersData(usersData)
    }

    const sessionId = crypto.randomBytes(16).toString('hex')
    sessions[sessionId] = user.email
    res.cookie('sessionId', sessionId, cookieOptions)

    res.json(sanitizeUser(user))
})

app.post('/logoutUser', (req, res) => {
    const sessionId = req.cookies && req.cookies.sessionId
    if (sessionId) {
        delete sessions[sessionId]
    }
    res.clearCookie('sessionId', cookieOptions)
    res.json({ status: 'ok' })
})

app.get('/getCurrentUser', async (req, res) => {
    const user = await getCurrentUser(req)
    if (!user) {
        return res.json({})
    }
    res.json(sanitizeUser(user))
})

app.get("/promotion/:id", async (req, res) => {
    const id = req.params.id;
    const data = await readDataFile()
    const promotion = Array.isArray(data.promotions) ? data.promotions.find(promo => promo.id == id) : null;
    if (!promotion) {
        return res.status(404).json({ message: "Promotion not found" });
    }
    res.json(promotion);
});

app.get("/product/:id", async (req, res) => {
    const id = req.params.id;
    const data = await readDataFile()
    const product = Array.isArray(data.products) ? data.products.find(p => p.id == id) : null;
    if (!product) {
        return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
});

app.post('/updateProduct/:id', async (req, res) => {
    const user = await getCurrentUser(req)
    if (!user) {
        return res.status(401).json({ message: 'Unauthorized' })
    }
    if (user.role !== 'admin') {
        return res.status(403).json({ message: 'Forbidden' })
    }

    const productId = req.params.id
    const updatePayload = req.body
    if (!productId || !updatePayload) {
        return res.status(400).json({ message: 'Invalid product payload' })
    }

    const data = await readDataFile()
    const product = Array.isArray(data.products) ? data.products.find(p => p.id === productId) : null
    if (!product) {
        return res.status(404).json({ message: 'Product not found' })
    }

    const allowedKeys = ['name', 'category', 'price', 'shortDescription', 'description', 'image', 'rate', 'ratesNumber']
    allowedKeys.forEach(key => {
        if (Object.prototype.hasOwnProperty.call(updatePayload, key)) {
            product[key] = updatePayload[key]
        }
    })

    await writeDataFile(data)
    res.json(product)
})

app.post('/deleteProduct/:id', async (req, res) => {
    const user = await getCurrentUser(req)
    if (!user) {
        return res.status(401).json({ message: 'Unauthorized' })
    }
    if (user.role !== 'admin') {
        return res.status(403).json({ message: 'Forbidden' })
    }

    const productId = req.params.id
    const data = await readDataFile()
    const products = Array.isArray(data.products) ? data.products : []
    const index = products.findIndex(p => p.id === productId)
    if (index === -1) {
        return res.status(404).json({ message: 'Product not found' })
    }

    products.splice(index, 1)
    data.products = products
    await writeDataFile(data)
    res.json({ status: 'ok' })
})

app.get("/cart", async (req, res) => {
    const user = await getCurrentUser(req)
    if (!user) {
        return res.json({ products: [] })
    }

    res.json({ products: Array.isArray(user.cart) ? user.cart : [] })
})

app.post("/postCartProduct", async (req, res) => {
    const product = req.body
    if (!product || !product.id) {
        return res.status(400).json({ message: "Invalid product" })
    }

    const usersData = await readUsersData()
    const user = await getCurrentUser(req)
    if (!user) {
        return res.status(401).json({ message: "Unauthorized" })
    }

    const currentUser = usersData.users.find(u => u.email === user.email)
    currentUser.cart = Array.isArray(currentUser.cart) ? currentUser.cart : []

    const existing = currentUser.cart.find(item => item.id === product.id)
    if (existing) {
        existing.quantity = (typeof existing.quantity === 'number' ? existing.quantity : 1) + 1
    } else {
        currentUser.cart.push({ ...product, quantity: 1 })
    }

    await writeUsersData(usersData)
    res.json({ status: "ok", products: currentUser.cart })
})

app.post("/updateCartProduct", async (req, res) => {
    const { productId, quantity } = req.body
    if (!productId || typeof quantity !== 'number') {
        return res.status(400).json({ message: "Invalid update payload" })
    }

    const usersData = await readUsersData()
    const user = await getCurrentUser(req)
    if (!user) {
        return res.status(401).json({ message: "Unauthorized" })
    }

    const currentUser = usersData.users.find(u => u.email === user.email)
    currentUser.cart = Array.isArray(currentUser.cart) ? currentUser.cart : []

    const existing = currentUser.cart.find(item => item.id === productId)
    if (!existing) {
        return res.status(404).json({ message: "Product not found in cart" })
    }

    if (quantity <= 0) {
        currentUser.cart = currentUser.cart.filter(item => item.id !== productId)
    } else {
        existing.quantity = quantity
    }

    await writeUsersData(usersData)
    res.json({ status: "ok", products: currentUser.cart })
})

app.post("/deleteCartProduct", async (req, res) => {
    const productId = req.body && req.body.productId ? req.body.productId : req.body
    if (!productId) {
        return res.status(400).json({ message: "Invalid product id" })
    }

    const usersData = await readUsersData()
    const user = await getCurrentUser(req)
    if (!user) {
        return res.status(401).json({ message: "Unauthorized" })
    }

    const currentUser = usersData.users.find(u => u.email === user.email)
    currentUser.cart = Array.isArray(currentUser.cart) ? currentUser.cart : []
    currentUser.cart = currentUser.cart.filter(item => item.id !== productId)

    await writeUsersData(usersData)
    res.json({ status: "ok", products: currentUser.cart })
})

app.post("/createUser", async (req, res) => {
    try {
        // odczyt obecnych userów z pliku
        let usersData = { users: [] };
        try {
            const fileContent = await fs.readFile(usersFilePath, 'utf8');
            usersData = JSON.parse(fileContent);
        } catch (e) {
            // plik nie istnieje jeszcze - zaczniemy z pustą tablicą
        }

        const newUser = req.body;

        // sprawdzamy czy user już istnieje (np. po emailu)
        const exists = usersData.users.find(u => u.email == newUser.email);
        if (exists) {
            return res.json({ status: "already_exists" });
        }

        // dodajemy nowego usera
        usersData.users.push({ ...newUser, cart: [], role: 'user' });

        // zapis do pliku
        await fs.writeFile(usersFilePath, JSON.stringify(usersData, null, 2), 'utf8');

        res.json({ status: "registered" });

    } catch (error) {
        console.error(error);
        res.status(500).json({ status: "error", message: "Błąd serwera" });
    }
});

app.listen(PORT, () => {
  console.log(`Serwer działa na http://localhost:${PORT}`);
});
