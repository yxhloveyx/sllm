# 使用 Node.js 官方镜像（根据项目需求选择版本）
FROM node:14

# 设置工作目录
WORKDIR /app

# 先复制依赖文件并安装（利用 Docker 缓存层加速）
COPY package*.json ./
RUN npm install

# 复制项目代码到容器
COPY . .

# 暴露项目运行的端口（根据实际项目调整）
EXPOSE 3000

# 启动命令
CMD ["npm", "run", "start"]
