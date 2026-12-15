module.exports = {
  apps: [
    {
      name: 'scrum-backend',
      cwd: __dirname,
      script: 'node_modules/.bin/tsx',
      args: 'src/index.ts',
      env: {
        NODE_ENV: 'production',
        SCRUM_PORT: 4177,
        SCRUM_BIND: '127.0.0.1',
        SCRUM_DB_PATH: process.env.SCRUM_DB_PATH || require('node:path').join(require('node:os').homedir(), '.scrum', 'scrum.sqlite'),
      },
      watch: false,
      autorestart: true,
      max_restarts: 10,
    },
    {
      name: 'scrum-frontend',
      cwd: require('node:path').join(__dirname, 'frontend'),
      script: 'node_modules/.bin/vite',
      args: 'preview --port 5174 --host 127.0.0.1',
      env: {
        NODE_ENV: 'production',
      },
      watch: false,
      autorestart: true,
      max_restarts: 10,
    },
  ],
};
