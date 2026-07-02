# Smart Agriculture IoT Monitoring Dashboard

A full-stack smart agriculture dashboard for greenhouse monitoring, integrating JWT authentication, RESTful APIs, real-time sensor visualization, weather services, and anomaly analysis.

这是一个面向实习作品集展示的智慧农业 IoT 监控 Dashboard 项目。项目以温室环境监控为场景，展示全栈开发、RESTful API 设计、登录认证、实时数据可视化、天气服务集成和异常分析等能力。

## Project Highlights

- **JWT Authentication**: 登录认证与用户身份校验
- **RESTful API**: 基于 Express 设计后端接口
- **Multi-metric Dashboard**: 温度、湿度、光照、CO2、土壤温度等多指标展示
- **Real-time Visualization**: 使用 Chart.js 展示实时趋势与历史趋势
- **Weather Integration**: 集成 Open-Meteo 天气服务
- **Anomaly Analysis**: 异常数据检测、查询、筛选与处理建议
- **CSV Export**: 支持异常记录导出
- **IoT Monitoring Workflow**: 模拟智慧农业传感器监控流程

## Demo Account

```text
Admin
Username: admin
Password: 123456

Farmer
Username: farmer
Password: farmer123
```

## Screenshots

### Dashboard Overview

![Dashboard full preview](docs/screenshots/dashboard-full-preview.png)

### Feature Screens

| Weather Forecast and Trend | Crop Growth Settings |
| --- | --- |
| ![Weather forecast and temperature trend](docs/screenshots/weather-forecast-trend.png) | ![Crop growth settings](docs/screenshots/crop-growth-settings.png) |

| Historical Anomaly Data |
| --- |
| ![Historical anomaly data](docs/screenshots/historical-anomaly-data.png) |

## Tech Stack

| Area | Technologies |
| --- | --- |
| Frontend | HTML, CSS, JavaScript, Bootstrap, Tailwind CSS, Chart.js |
| Backend | Node.js, Express |
| Authentication | JWT, bcryptjs |
| Data & API | Local sensor dataset, Open-Meteo API |
| Export | CSV export |

## Core Features

- 用户登录与身份认证
- 实时传感器数据卡片展示
- 多指标实时趋势图
- 历史数据查询与图表分析
- 异常数据检测、筛选和导出
- 天气预测与温室环境建议
- 作物生长阶段设置与展示
- 服务健康检查接口

## Local Setup

Install dependencies:

```bash
npm install
```

Create a local environment file:

```bash
cp .env.example .env
```

Start the server:

```bash
npm start
```

Open the dashboard:

```text
http://127.0.0.1:3000
```

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/health` | Service health check |
| POST | `/api/login` | User login and JWT creation |
| POST | `/api/register` | User registration |
| GET | `/api/user` | Authenticated user profile |
| GET | `/api/greenhouse/data` | Current greenhouse data |
| GET | `/api/greenhouse/history` | Historical greenhouse data |
| GET | `/api/weather` | Weather proxy endpoint |
| POST | `/api/settings` | Demo settings save endpoint |

## Project Structure

```text
smart-agriculture-iot-dashboard/
|-- public/
|   |-- index.html
|   |-- data.json
|   `-- ng_picture.jpg
|-- docs/
|   |-- screenshots/
|   |   |-- dashboard-full-preview.png
|   |   |-- weather-forecast-trend.png
|   |   |-- crop-growth-settings.png
|   |   `-- historical-anomaly-data.png
|   |-- github-upload.md
|   `-- resume.md
|-- server.js
|-- package.json
|-- package-lock.json
|-- .env.example
`-- README.md
```

## Resume Description

```text
Smart Agriculture IoT Monitoring Dashboard | Node.js / Express / Chart.js / JWT
- 开发全栈智慧农业温室监控 Dashboard，实现登录认证、实时环境数据展示、历史趋势分析、异常告警查询与 CSV 导出。
- 基于 Chart.js 实现温度、湿度、光照、CO2、土壤温度等多指标可视化，并支持实时趋势与历史数据分析。
- 使用 Express 设计 RESTful API，覆盖用户认证、传感器数据、历史数据、天气代理、系统设置和服务健康检查等模块。
- 集成 Open-Meteo 天气服务，结合温室环境指标生成作物生长建议和环境风险提示。
```

## Future Improvements

- Split the single HTML file into reusable frontend components.
- Store users and sensor data in a database.
- Add automated tests for authentication and API endpoints.
- Add deployment configuration for Render, Railway, or Fly.io.
- Add a live demo link after deployment.
