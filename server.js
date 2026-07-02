const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'change-me-in-production';
const TOKEN_EXPIRES_IN = process.env.TOKEN_EXPIRES_IN || '24h';

// 中间件
const allowedLocalOrigins = new Set([
    'http://localhost:3000',
    'http://127.0.0.1:3000',
    'http://localhost:5500',
    'http://127.0.0.1:5500',
    ...(process.env.CORS_ORIGINS || '')
        .split(',')
        .map(origin => origin.trim())
        .filter(Boolean)
]);

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedLocalOrigins.has(origin)) {
            return callback(null, true);
        }
        return callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    credentials: true
}));
app.use(bodyParser.json());
app.use(express.static('public')); // 如果你的前端文件在public文件夹

app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        status: 'online',
        service: 'Pumpkin Greenhouse Monitoring API',
        timestamp: new Date().toISOString()
    });
});

// 模拟用户数据库
const users = [
    {
        id: 1,
        username: 'admin',
        // 密码: 123456 (使用bcrypt加密后的值)
        passwordHash: bcrypt.hashSync('123456', 10),
        email: 'admin@pumpkingreenhouse.com',
        role: 'admin',
        name: 'System Administrator'
    },
    {
        id: 2,
        username: 'farmer',
        // 密码: farmer123
        passwordHash: bcrypt.hashSync('farmer123', 10),
        email: 'farmer@example.com',
        role: 'user',
        name: 'John Farmer'
    }
];

// 登录路由
app.post('/api/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        
        // 验证输入
        if (!username || !password) {
            return res.status(400).json({
                success: false,
                message: 'Username and password are required'
            });
        }
        
        // 查找用户
        const user = users.find(u => u.username === username);
        
        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Invalid username or password'
            });
        }
        
        const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: 'Invalid username or password'
            });
        }

        const token = jwt.sign(
            {
                userId: user.id,
                username: user.username,
                role: user.role
            },
            JWT_SECRET,
            { expiresIn: TOKEN_EXPIRES_IN }
        );

        const userWithoutPassword = { ...user };
        delete userWithoutPassword.passwordHash;

        return res.json({
            success: true,
            message: 'Login successful',
            token,
            user: userWithoutPassword
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});

// 注册路由（可选）
app.post('/api/register', async (req, res) => {
    try {
        const { username, password, email, name } = req.body;
        
        // 验证输入
        if (!username || !password || !email) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required'
            });
        }
        
        // 检查用户是否已存在
        const existingUser = users.find(u => u.username === username);
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: 'Username already exists'
            });
        }
        
        // 在实际应用中，这里应该加密密码
        // const hashedPassword = await bcrypt.hash(password, 10);
        
        // 创建新用户
        const newUser = {
            id: users.length + 1,
            username,
            passwordHash: bcrypt.hashSync(password, 10),
            email,
            name: name || username,
            role: 'user'
        };
        
        // Demo storage: replace this in-memory array with a database in production.
        users.push(newUser);
        
        // 生成JWT token
        const token = jwt.sign(
            { 
                userId: newUser.id,
                username: newUser.username,
                role: newUser.role 
            },
            JWT_SECRET,
            { expiresIn: TOKEN_EXPIRES_IN }
        );
        
        // 返回用户信息（排除密码）
        const userWithoutPassword = { ...newUser };
        delete userWithoutPassword.passwordHash;
        
        res.status(201).json({
            success: true,
            message: 'Registration successful',
            token,
            user: userWithoutPassword
        });
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
});

// 验证token中间件
function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    
    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'Access token required'
        });
    }
    
    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({
                success: false,
                message: 'Invalid or expired token'
            });
        }
        
        req.user = user;
        next();
    });
}

// 获取用户信息（需要认证）
app.get('/api/user', authenticateToken, (req, res) => {
    const user = users.find(u => u.id === req.user.userId);
    
    if (!user) {
        return res.status(404).json({
            success: false,
            message: 'User not found'
        });
    }
    
    const userWithoutPassword = { ...user };
    delete userWithoutPassword.passwordHash;
    
    res.json({
        success: true,
        user: userWithoutPassword
    });
});

// 模拟温室数据API
app.get('/api/greenhouse/data', authenticateToken, (req, res) => {
    // 生成模拟的温室数据
    const generateMockData = () => {
        const now = new Date();
        return {
            timestamp: now.toISOString(),
            airTemperature: (20 + Math.random() * 15).toFixed(1),
            airHumidity: (50 + Math.random() * 30).toFixed(1),
            lightIntensity: Math.floor(Math.random() * 8000).toString(),
            co2: (400 + Math.random() * 300).toFixed(0),
            soilTemperature: (18 + Math.random() * 12).toFixed(1),
            irrigationStatus: Math.random() > 0.5 ? 'on' : 'off',
            ventilationStatus: Math.random() > 0.5 ? 'open' : 'closed'
        };
    };
    
    res.json({
        success: true,
        data: generateMockData()
    });
});

// 获取历史数据
app.get('/api/greenhouse/history', authenticateToken, (req, res) => {
    const { days = 7 } = req.query;
    const history = [];
    
    const now = new Date();
    
    for (let i = 0; i < 24 * days; i++) {
        const time = new Date(now.getTime() - i * 60 * 60 * 1000);
        history.push({
            timestamp: time.toISOString(),
            airTemperature: (20 + Math.random() * 10).toFixed(1),
            airHumidity: (55 + Math.random() * 20).toFixed(1),
            lightIntensity: Math.floor(Math.random() * 6000),
            co2: (450 + Math.random() * 200).toFixed(0),
            soilTemperature: (20 + Math.random() * 8).toFixed(1)
        });
    }
    
    res.json({
        success: true,
        data: history
    });
});

// 天气API代理（绕过CORS）
app.get('/api/weather', async (req, res) => {
    try {
        const { latitude = 28.9594, longitude = 118.8686 } = req.query;
        
        // 调用open-meteo.com API
        const response = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&hourly=temperature_2m,relative_humidity_2m,wind_speed_10m&timezone=Asia%2FShanghai`
        );
        
        const weatherData = await response.json();
        
        res.json({
            success: true,
            data: weatherData
        });
    } catch (error) {
        console.error('Weather API error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch weather data'
        });
    }
});

// 系统设置保存
app.post('/api/settings', authenticateToken, (req, res) => {
    // Demo endpoint: persist settings to a database in a production version.
    res.json({
        success: true,
        message: 'Settings saved successfully'
    });
});

// 主页
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

// 启动服务器
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Login with: admin/123456 or farmer/farmer123`);
});
