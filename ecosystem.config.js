module.exports = {
  apps: [
    {
      name: 'vietsid', // tên app tùy bạn đặt
      script: 'dist/main.js', // file cần chạy (bên trong dist)
      cwd: './', // đảm bảo working directory là thư mục gốc
      watch: false, // có thể bật true nếu muốn tự động reload khi code thay đổi
      env: {
        NODE_ENV: 'production',
      },
    },
  ],
};
